#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$repo_root"

DES_DIR="tests/node/peisar-sass"
PACKAGE_JSON="$DES_DIR/package.json"

[ -d "$DES_DIR" ] && rm -rf "$DES_DIR"

npx napi build --platform  --config-path napi.config.json --output-dir "$DES_DIR"

cat << 'EOF' > "$PACKAGE_JSON"
{
  "name": "peisar-sass",
  "main": "index.js",
  "types": "index.d.ts",
  "type": "commonjs"
}
EOF

sleep 3

cargo test

cd "$repo_root/tests/node"

npm test

cd "$repo_root"

echo "All tests are passed"