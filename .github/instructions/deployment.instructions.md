---
applyTo: "{chart/**,Dockerfile,nginx.conf,.dockerignore}"
---

# Container and chart changes

- These files govern a potentially live service. Do not push images or run
  mutating Helm, Kubernetes or AWS commands without explicit approval of the
  specific operation. Read-only rendering and linting are appropriate.
- Preserve unprivileged Nginx on 8080, the read-only root filesystem and bounded
  writable `/tmp`, dropped capabilities, no service-account token, and probe
  behavior unless the task explicitly requires a reviewed change.
- Preserve SPA deep-link fallback, missing-asset 404s, `/healthz`, cache
  behavior and security headers when changing Nginx. The CSP currently blocks
  API connections and external resources.
- Review both chart defaults and `chart/values-eks.yaml`: ingress is disabled
  by default; the overlay exposes an internet-facing ALB with HTTPS redirect.
  DNS, ACM, the controller, registry and cluster are external prerequisites.
- Run `helm lint ./chart --strict` and
  `helm lint ./chart -f chart/values-eks.yaml --strict` for chart changes;
  validate affected container behavior where practical. Update the README and
  architecture documentation when deployment behavior changes.
