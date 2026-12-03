#!/usr/bin/env bash
# Shrinks a new VSL for /trades: 720p, small file, starts playing before it has
# fully downloaded (faststart). Then makes the poster from the first frame.
# Usage: bash scripts/encode-vsl.sh path/to/new-vsl.mp4
# The 1080p original (29 MB) became 4.9 MB this way with no visible loss.
set -euo pipefail
in="$1"
ffmpeg -y -i "$in" -vf "scale=-2:720" -c:v libx264 -preset veryfast -crf 27 -maxrate 1200k -bufsize 2400k \
  -profile:v high -pix_fmt yuv420p -c:a aac -b:a 96k -ac 2 -movflags +faststart public/Integrate_VSL.mp4
ffmpeg -y -ss 0.5 -i public/Integrate_VSL.mp4 -frames:v 1 -q:v 5 public/Integrate_VSL-poster.jpg
ls -lh public/Integrate_VSL.mp4 public/Integrate_VSL-poster.jpg
