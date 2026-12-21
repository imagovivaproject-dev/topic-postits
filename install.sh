#!/usr/bin/env bash
set -euo pipefail

INSTALL_DIR="${HOME}/.threadpin"
REPO_URL="https://github.com/imagovivaproject-dev/topic-postits.git"

echo "📌 Installing ThreadPin (by Imagoviva)..."

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js >= 20 is required. Download it at https://nodejs.org/"
  exit 1
fi

if [ -d "${INSTALL_DIR}/.git" ]; then
  echo "Updating existing ThreadPin installation in ${INSTALL_DIR}..."
  git -C "${INSTALL_DIR}" pull --ff-only
else
  rm -rf "${INSTALL_DIR}"
  git clone --depth 1 "${REPO_URL}" "${INSTALL_DIR}"
fi

node "${INSTALL_DIR}/scripts/setup.mjs" "$@"
