#!/usr/bin/env bash
# Pustaka bersama yang dibutuhkan Chrome headless Remotion, diunduh tanpa root.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APT_DIR=/tmp/apt-buffy
LIB_DIR="$ROOT/.chromelibs"
PKGS=(
  libnss3 libnspr4 libatk1.0-0t64 libatk-bridge2.0-0t64 libcups2t64
  libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2
  libgbm1 libasound2t64 libpango-1.0-0 libcairo2 libglib2.0-0t64
  libdbus-1-3 libexpat1 libx11-6 libxcb1 libxext6 libxrender1 libxshmfence1
)

mkdir -p "$APT_DIR"/{lists/partial,cache/archives/partial,etc} "$LIB_DIR"
cat > "$APT_DIR/etc/sources.list" <<'EOF'
deb http://archive.ubuntu.com/ubuntu noble main universe
deb http://archive.ubuntu.com/ubuntu noble-updates main universe
EOF

APT=(apt-get
  -o Dir::State::lists="$APT_DIR/lists"
  -o Dir::Cache="$APT_DIR/cache"
  -o Dir::Etc::sourcelist="$APT_DIR/etc/sources.list"
  -o Dir::Etc::sourceparts=-
  -o APT::Sandbox::User=root
  -o Debug::NoLocking=1)

"${APT[@]}" update -qq

uris=$("${APT[@]}" install --print-uris -y --reinstall "${PKGS[@]}" 2>/dev/null |
  grep -oE "'http[^']+\.deb'" | tr -d "'" | sort -u)

cd "$APT_DIR/cache/archives"
for uri in $uris; do
  file="${uri##*/}"
  [ -f "$file" ] || curl -fsSLO "$uri"
  dpkg-deb -x "$file" "$LIB_DIR"
done

echo "libraries ready in $LIB_DIR"
