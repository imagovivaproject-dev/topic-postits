#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_DIR="${HOME}/.gemini/config/plugins/topic-postits"

if [ -f "${ROOT_DIR}/src/server.ts" ]; then
  echo "Building topic-postits..."
  (cd "${ROOT_DIR}" && npm run build)
fi

echo "Installing Antigravity plugin to ${TARGET_DIR}..."
rm -rf "${TARGET_DIR}"
mkdir -p "${TARGET_DIR}/dist"

cp -R "${ROOT_DIR}/integrations/antigravity/"* "${TARGET_DIR}/"
cp "${ROOT_DIR}/dist/server.js" "${TARGET_DIR}/dist/server.js"
cp "${ROOT_DIR}/dist/board.html" "${TARGET_DIR}/dist/board.html"
chmod +x "${TARGET_DIR}/dist/server.js"

echo "Done! Installed topic-postits plugin at ${TARGET_DIR}."
