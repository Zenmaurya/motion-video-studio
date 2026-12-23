#!/usr/bin/env bash
# Builds every template, fails on any layout warning, then renders one film and checks it.
set -euo pipefail
cd "$(dirname "$0")"
studio=motion-video-studio/scripts/studio.mjs
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
node $studio doctor
for t in song story explainer; do
  node $studio new "$tmp/$t" $t
  node $studio check "$tmp/$t" | tee "$tmp/log"
  grep -q '^clean' "$tmp/log"
done
ffmpeg -v error -f lavfi -i "aevalsrc='0.8*sin(2*PI*90*t)*exp(-18*mod(t,0.5))':d=16" "$tmp/song/beat.wav"
node motion-video-studio/scripts/analyze-audio.mjs "$tmp/song/beat.wav" "$tmp/song" | tee "$tmp/log"
grep -q 'tempo 120 BPM' "$tmp/log"
sed -i.bak "s/audio:null/audio:'beat.wav'/" "$tmp/song/film.config.js"
node $studio render "$tmp/song"
frames=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 "$tmp/song/out/film.mp4" | tr -d '\r,')
[ "$frames" = 480 ] && echo "smoke test passed"
