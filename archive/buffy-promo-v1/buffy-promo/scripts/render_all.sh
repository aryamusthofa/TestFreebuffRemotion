#!/usr/bin/env bash
# Render per segmen (batas waktu shell ~5 menit), lalu satukan dengan ffmpeg bawaan Remotion.
set -euo pipefail
cd "$(dirname "$0")/.."
export LD_LIBRARY_PATH="$PWD/.chromelibs/usr/lib/x86_64-linux-gnu"
FF=node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg
mkdir -p out
LIST=out/concat.txt
: > "$LIST"
# seg1 selalu dirender kalau belum ada (dulu dilewati -> video kehilangan 0-187 frame)
if [ ! -f out/seg1.mp4 ]; then
  npx remotion render Main out/seg1.mp4 --frames=0-187 --gl=swangle --log=error
fi
echo "file 'seg1.mp4'" >> "$LIST"
for R in 188-437 438-687 688-937 938-1124; do
  F="out/seg_$R.mp4"
  if [ ! -f "$F" ]; then
    npx remotion render Main "$F" --frames="$R" --gl=swangle --log=error
  fi
  echo "file 'seg_$R.mp4'" >> "$LIST"
done
$FF -y -f concat -safe 0 -i "$LIST" -c copy out/buffy-promo.mp4
echo DONE
