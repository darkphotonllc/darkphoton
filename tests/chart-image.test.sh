#!/bin/sh
set -eu

cd "$(dirname "$0")/.."

digest="sha256:$(printf '%064d' 0)"

assert_image() {
  expected=$1
  shift
  output=$(helm template darkphoton ./chart "$@")
  if ! printf '%s\n' "$output" | grep -Fqx "          image: \"$expected\""; then
    printf 'Expected rendered image %s\n' "$expected" >&2
    exit 1
  fi
}

assert_error() {
  expected=$1
  shift
  if output=$(helm template darkphoton ./chart "$@" 2>&1); then
    printf 'Expected Helm rendering to fail: %s\n' "$expected" >&2
    exit 1
  fi
  if ! printf '%s\n' "$output" | grep -Fq "$expected"; then
    printf 'Expected error: %s\nActual output: %s\n' "$expected" "$output" >&2
    exit 1
  fi
}

assert_image "darkphoton/site:0.1.0"
assert_image "registry.example.com/site:release" \
  --set-string image.repository=registry.example.com/site --set-string image.tag=release
assert_image "registry.example.com/site@$digest" \
  --set-string image.repository=registry.example.com/site \
  --set-string image.tag=ignored --set-string "image.digest=$digest"
assert_image "darkphoton/site@$digest" \
  --set-string image.tag= --set-string "image.digest=$digest"
assert_error "image.digest must be a sha256 digest" --set-string image.digest=sha256:invalid
assert_error "image.tag is required when image.digest is empty" --set-string image.tag=
assert_error "image.repository is required" --set-string image.repository=

printf 'Chart image rendering tests passed.\n'
