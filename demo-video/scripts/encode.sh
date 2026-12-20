#!/usr/bin/env bash
# Encode the Cautio demo video from rendered frames + the mixed soundtrack.
#   scripts/encode.sh
# Needs: out/frames/*.png (4500), assets/mix/mix.wav
set -euo pipefail
cd "$(dirname "$0")/.."

ffmpeg -nostdin -v error -y \
  -framerate 30 -i out/frames/%06d.png \
  -i assets/mix/mix.wav \
  -map 0:v:0 -map 1:a:0 \
  -vf "scale=1920:1080:flags=lanczos,format=yuv420p" \
  -c:v libx264 -preset slow -crf 18 -profile:v high -level 4.1 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 \
  -movflags +faststart -shortest \
  out/cautio-demo.mp4

ffprobe -v error -show_entries format=duration,size:stream=codec_name,codec_type,width,height,r_frame_rate,sample_rate -of compact out/cautio-demo.mp4
