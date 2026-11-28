#!/usr/bin/env bash
# Re-creates the intro video files from a source clip. Needs ffmpeg with libx264 (and libvpx-vp9 for the optional WebM).
# Usage: ./scripts/prepare-intro.sh path/to/source.mp4
set -euo pipefail
SRC="${1:?give the source video}"
OUT="public/intro"; mkdir -p "$OUT"

LENGTH=7.06    # seconds to keep. For the current source this stops on the clean heart, before the AI-drawn logo text appears (about 7.1 s).
SIZE=720       # square size in pixels (the source is 1280x720, so 720 is the largest square)
CROP_X=280     # left edge of the square: (1280 - 720) / 2 centres it. The artwork spans x=300..967 in the source.

# Square master: no audio, centre-crop, off-white pushed to pure white (background measured at 244..253), mild luma sharpening.
ffmpeg -y -t "$LENGTH" -i "$SRC" -an \
  -vf "crop=${SIZE}:${SIZE}:${CROP_X}:0,format=rgb24,colorlevels=rimax=0.955:gimax=0.955:bimax=0.955,format=yuv420p,unsharp=5:5:0.5:5:5:0,format=yuv420p" \
  -c:v libx264 -preset slow -crf 20 -profile:v high -level 4.0 -movflags +faststart -r 24 "$OUT/birthroots-intro-720.mp4"

# 480 version for 3G connections
ffmpeg -y -i "$OUT/birthroots-intro-720.mp4" -an -vf "scale=480:480:flags=lanczos" \
  -c:v libx264 -preset slow -crf 23 -profile:v main -level 3.1 -movflags +faststart -r 24 "$OUT/birthroots-intro-480.mp4"

# Optional WebM (VP9)
ffmpeg -y -i "$OUT/birthroots-intro-720.mp4" -an -c:v libvpx-vp9 -b:v 0 -crf 32 -row-mt 1 -deadline good "$OUT/birthroots-intro-720.webm"

echo "Done. Scrub the MP4 and note when the clean heart is fully formed; set INTRO.logoStartAtSec a little before the end."
echo "If you use a new source, first check that the artwork sits inside the crop square (x from CROP_X to CROP_X+SIZE)."
