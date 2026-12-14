#!/usr/bin/env bash
# Run E2E CLI tests locally against a fresh Verdaccio instance.
#
# Usage:
#   ./scripts/e2e-cli-local.sh [pm]
#
# Examples:
#   ./scripts/e2e-cli-local.sh              # defaults to npm@11
#   ./scripts/e2e-cli-local.sh npm@12
#   ./scripts/e2e-cli-local.sh pnpm@11
#   ./scripts/e2e-cli-local.sh yarn-classic
#   ./scripts/e2e-cli-local.sh yarn-modern@4
set -euo pipefail

# REGISTRY_PORT lets the script coexist with a dev server on 4873
REGISTRY_PORT="${REGISTRY_PORT:-4873}"
REGISTRY_URL="http://localhost:$REGISTRY_PORT"
PM="${1:-npm@11}"
VERDACCIO_PID=""
WORK_DIR=""

cleanup() {
  if [ -n "$VERDACCIO_PID" ] && kill -0 "$VERDACCIO_PID" 2>/dev/null; then
    echo "Stopping Verdaccio (PID $VERDACCIO_PID)..."
    kill "$VERDACCIO_PID" 2>/dev/null || true
    wait "$VERDACCIO_PID" 2>/dev/null || true
  fi
  if [ -n "$WORK_DIR" ] && [ -d "$WORK_DIR" ]; then
    echo "Cleaning up $WORK_DIR"
    rm -rf "$WORK_DIR"
  fi
}
trap cleanup EXIT

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

# Ensure the project is built
if [ ! -d "$ROOT_DIR/packages/verdaccio/build" ]; then
  echo "Build not found. Run 'pnpm build' first."
  exit 1
fi

WORK_DIR="$(mktemp -d)"
echo "Using temp storage: $WORK_DIR"

# Same config CI uses, from the battery itself, plus the mock uplink port and the
# master-only signatures flag and a throwaway signing key so every scenario runs locally too
UPLINK_PORT=4874
pnpm --silent verdaccio-e2e --print-config --uplink-port "$UPLINK_PORT" > "$WORK_DIR/config.yaml"
sed -i.bak "s#storage: ./storage#storage: $WORK_DIR/storage#; s#file: ./htpasswd#file: $WORK_DIR/htpasswd#" "$WORK_DIR/config.yaml"
rm -f "$WORK_DIR/config.yaml.bak"
openssl ecparam -name prime256v1 -genkey -noout -out "$WORK_DIR/signing-key.pem"
printf 'flags:\n  signatures: true\nsecurity:\n  signing:\n    key: ./signing-key.pem\n' >> "$WORK_DIR/config.yaml"

echo "Starting Verdaccio..."
node "$ROOT_DIR/packages/verdaccio/debug/bootstrap.js" --config "$WORK_DIR/config.yaml" --listen "$REGISTRY_PORT" &
VERDACCIO_PID=$!

for i in $(seq 1 30); do
  if curl -s "$REGISTRY_URL/-/ping" > /dev/null 2>&1; then
    echo "Verdaccio is ready (PID $VERDACCIO_PID)"
    break
  fi
  if [ "$i" -eq 30 ]; then
    echo "Verdaccio failed to start within 30s"
    exit 1
  fi
  sleep 1
done

echo ""
echo "Running E2E CLI tests: pm=$PM"
echo "---"
# same on-demand scenarios CI enables; override with E2E_PENDING_CONTRACT_CHECKS
E2E_PENDING_CONTRACT_CHECKS="${E2E_PENDING_CONTRACT_CHECKS-tarballs,tarball-disconnect}" \
  E2E_UPLINK_PORT="$UPLINK_PORT" pnpm verdaccio-e2e --registry "$REGISTRY_URL" --pm "$PM" --uplink-port "$UPLINK_PORT" -v
