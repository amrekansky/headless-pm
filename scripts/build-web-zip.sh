#!/bin/sh
# Packs skills/pm into dist/headless-pm.zip for upload in Claude web/desktop:
# Settings → Capabilities → Skills → Upload skill.
set -e
cd "$(dirname "$0")/.."
node scripts/build-index.js
mkdir -p dist
rm -f dist/headless-pm.zip
(cd skills && zip -rq ../dist/headless-pm.zip pm -x '*.DS_Store')
echo "dist/headless-pm.zip ($(du -h dist/headless-pm.zip | cut -f1))"
