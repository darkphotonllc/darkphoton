# Darkphoton IT

A static React + TypeScript + Vite company website. No separate API, database,
runtime environment variables, analytics, remote fonts, or third-party UI services.
Contact links open the visitor's email application; they do not submit or store data.

![Website delivery architecture](docs/assets/architecture.svg)

## Project guide

| Area | Starting point |
| --- | --- |
| Architecture and request flow | [docs/architecture.md](docs/architecture.md) |
| Content, pages and styles | [src/config/site.ts](src/config/site.ts), [src/App.tsx](src/App.tsx), [src/styles.css](src/styles.css) |
| Browser checks | [tests/site.spec.ts](tests/site.spec.ts), [playwright.config.ts](playwright.config.ts) |
| Container and deployment | [Dockerfile](Dockerfile), [nginx.conf](nginx.conf), [chart/](chart/) |
| Agent guidance | [AGENTS.md](AGENTS.md), [.github/copilot-instructions.md](.github/copilot-instructions.md) |

Preserve existing local work and use care when cleaning generated files. The
deployment commands below are examples: publishing images or running
`helm upgrade --install` changes remote systems and requires explicit approval
of the specific operation.

## Public repository and client-side security

Treat every committed file and every browser-delivered asset as public. Never
put credentials, private configuration, customer data, or sensitive identifiers
in source, `public/`, Helm values, examples, build arguments, or client-side
environment variables. Vite embeds `VITE_` variables referenced by client code
into the browser bundle; `.env` files and Docker build stages are not secret
stores. Secrets needed by a future backend must stay server-side.

The Git, Docker and Helm ignore files reduce accidental exposure but are not
complete secret scanners. Git ignores do not protect already tracked files,
forced additions, or existing history; Docker and Helm exclusions do not
prevent sensitive values embedded in included files. Before the first commit
and each publication, review `git status`, staged changes and chart contents,
and run an offline secret scan on all candidate files and any existing Git
history. Inspect generated assets before publication too. Do not commit local
environment files, even as examples; document public placeholders instead.
If a credential is ever exposed, revoke or rotate it and address all copies
and history before publishing; removing it from the latest commit is not enough.

## Local development

Use Node.js 24 LTS (minimum 22.12) and npm.

```sh
npm ci
npm run dev
```

```sh
npm run build       # TypeScript checks and production assets in dist/
npm run lint
npx playwright install chromium
npm test           # Desktop and mobile Chromium tests against the production build
helm lint ./chart --strict
helm lint ./chart -f chart/values-eks.yaml --strict
sh tests/chart-image.test.sh
```

Run `npm run build` before `npm test`. To run the same tests against a running
container instead of Vite preview:

```sh
PLAYWRIGHT_BASE_URL=http://127.0.0.1:8080 npm test
```

TypeScript is kept on the 6.0 line to respect the installed TypeScript ESLint
parser's supported range, rather than forcing incompatible peer dependencies.

## Pages and content

- `/`: landing page, including `/#about` and `/#contact` navigation sublinks.
- `/services`: GenAI / ML, Data, Cloud, and Security.
- `/services/genai-ml`, `/services/data`, `/services/cloud`, `/services/security`:
  dedicated capability pages.
- `/company`: company background and Aaron Samuel's engineering perspective.
- `/contact`: direct email contact.
- Legacy `/about`, `/ai`, `/data`, and `/cloud` URLs redirect client-side to their
  corresponding new pages. Unknown routes show an in-app not-found page.

Edit service copy and the public contact address in [src/config/site.ts](src/config/site.ts).
Page copy and layout live in [src/App.tsx](src/App.tsx); shared visual styles live
in [src/styles.css](src/styles.css). Fonts, icons, and the orbital artwork are local.
The existing image assets are preserved but aren't required by the rebuilt site.

## Container

The [Dockerfile](Dockerfile) builds the app and copies only static output into
unprivileged Nginx. Node.js and build dependencies are not in the runtime image.

```sh
docker build -t darkphoton/site:0.1.0 .
docker run --rm --read-only --tmpfs /tmp:rw,noexec,nosuid,size=32m \
  --cap-drop=ALL --security-opt=no-new-privileges \
  -p 127.0.0.1:8080:8080 darkphoton/site:0.1.0
curl --fail http://127.0.0.1:8080/healthz
```

Podman can replace Docker for local builds and runs. The container runs as UID/GID
101 on port 8080 and needs only `/tmp` writable. [nginx.conf](nginx.conf) supplies:

- SPA fallback for deep-link refreshes.
- `/healthz` for readiness, liveness, and load-balancer probes.
- Long-lived caching for hashed assets; revalidation for HTML.
- Missing-asset 404s instead of returning HTML for broken JavaScript/CSS URLs.
- Security headers and a self-only content policy with API connections disabled.

TLS terminates at the ingress/load balancer, not inside the pod.

## Kubernetes

The [chart/](chart/) directory contains a Helm v3/v4 chart with two replicas by
default, rolling updates, probes, resource requests/limits, a ClusterIP service,
and optional ingress. Pods use a read-only root filesystem, a bounded temporary
volume, no service-account token, and no Linux capabilities.

Build and push the image to a registry your cluster can pull from. Then:

```sh
helm upgrade --install darkphoton ./chart \
  --namespace darkphoton --create-namespace \
  --set image.repository=registry.example.com/darkphoton \
  --set-string image.tag=0.1.0 \
  --wait --timeout 5m

kubectl -n darkphoton rollout status deployment/darkphoton
kubectl -n darkphoton port-forward service/darkphoton 8080:80
```

For private non-ECR registries, create a pull secret separately and set
`imagePullSecrets` in your own values file. Ingress is disabled by default.
See [chart/values.yaml](chart/values.yaml) for image, replica, resource, scheduling,
service, and ingress settings. A generic ingress supports `className`, annotations,
host/path rules, and `tls` secret references.

For an immutable deployment, set `image.repository` and `image.digest` in
your values file:

```yaml
image:
  repository: registry.example.com/darkphoton
  digest: sha256:REPLACE_WITH_64_LOWERCASE_HEX_CHARACTERS
```

Replace the placeholder with the published image digest. When set, the digest
must be a `sha256` digest and takes precedence over `image.tag`; the rendered
reference is `repository@sha256:...`. With an empty digest, the existing
`repository:tag` behavior remains available. Pin the multi-architecture
manifest-list digest when deploying the same release across architectures.

## Amazon EKS with ECR and ALB

Prerequisites:

1. An existing EKS cluster and a correctly selected `kubectl` context.
2. The AWS Load Balancer Controller installed with its IAM permissions and an
   `alb` IngressClass.
3. Suitable public subnets tagged/configured for ALB discovery, or explicit subnet
   annotations in your values file.
4. An ECR repository and image-pull permissions on node roles or Fargate execution roles.
   The website itself needs no AWS credentials or pod IAM role.
5. An **issued regional ACM certificate** covering the desired hostnames, in the
   same region as the ALB, and control of DNS for those hostnames.

Example image publication (replace the account, region, and repository as needed):

```sh
export AWS_REGION=us-east-1
export AWS_ACCOUNT_ID=123456789012
export REGISTRY="$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com"
export IMAGE="$REGISTRY/darkphoton"

aws ecr get-login-password --region "$AWS_REGION" |
  docker login --username AWS --password-stdin "$REGISTRY"

docker buildx build --platform linux/amd64,linux/arm64 \
  -t "$IMAGE:0.1.0" --push .
```

The multi-architecture image supports both x86 nodes and Graviton. For a
single-architecture build, choose the architecture matching your EKS nodes;
do not push an ARM-only local build to an x86 node group.

[chart/values-eks.yaml](chart/values-eks.yaml) enables internet-facing ALB ingress
with IP targets, HTTP-to-HTTPS redirection, and host rules for `darkphotonit.io`
and `www.darkphotonit.io`. Change those hosts if needed. Set your actual certificate
ARN (or use the controller's ACM discovery for certificates matching the hosts):

```sh
export ACM_CERTIFICATE_ARN=arn:aws:acm:us-east-1:123456789012:certificate/REPLACE-ME

helm upgrade --install darkphoton ./chart \
  --namespace darkphoton --create-namespace \
  -f chart/values-eks.yaml \
  --set image.repository="$IMAGE" \
  --set-string image.tag=0.1.0 \
  --set-string "ingress.annotations.alb\\.ingress\\.kubernetes\\.io/certificate-arn=$ACM_CERTIFICATE_ARN" \
  --wait --timeout 5m

kubectl -n darkphoton get ingress darkphoton
kubectl -n darkphoton rollout status deployment/darkphoton
```

Point both hostnames at the provisioned ALB using Route 53 alias records (or
equivalent DNS records). HTTPS listeners require the ACM certificate; Helm
rendering alone does not provision certificates, DNS, a controller, or a cluster.
The chart accepts both hosts but does not redirect `www` to the apex.

Publish a new image for each release and select its digest in the deployment
configuration. If deploying by tag instead, use a unique immutable tag; an
immutable tag can still be reused if its image is deleted. Ingress changes and
AWS provisioning can take longer than the Deployment rollout; verify the ALB
address, target health, and public HTTPS separately. No live AWS or Kubernetes
deployment is performed by local tests.
