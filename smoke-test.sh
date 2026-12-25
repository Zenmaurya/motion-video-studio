#!/usr/bin/env bash
# Every template must be free of warnings, a film full of faults must be caught, beats must be followed, and one film must render.
set -euo pipefail
cd "$(dirname "$0")"
scripts=motion-video-studio/scripts; studio=$scripts/studio.mjs
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
export MVS_HOME="$tmp/home"
node $studio doctor
for t in blank song story explainer; do
  node $studio new "$tmp/$t" $t
  node $studio check "$tmp/$t" | tee "$tmp/log"
  grep -q '^clean' "$tmp/log"
done
# every place, weather and hairstyle draws
node $studio new "$tmp/worlds"
cp tests/worlds.js "$tmp/worlds/film.js"
node $studio check "$tmp/worlds" | tee "$tmp/log"
grep -q '^clean' "$tmp/log"
# music
mkdir "$tmp/drift"; node tests/drift.mjs "$tmp/drift"
ffmpeg -v error -f lavfi -i "aevalsrc='0.8*sin(2*PI*90*t)*exp(-18*mod(t,0.5))':d=16" "$tmp/song/beat.wav"
sed -i.bak "s/audio:null/audio:'beat.wav'/" "$tmp/song/film.config.js"
node $scripts/storyboard.mjs "$tmp/song" | tee "$tmp/log"
grep -q 'tempo 120 BPM' "$tmp/log"
# words without music
printf 'A seed fell in the desert.\nIt waited for rain.\n' > "$tmp/words.txt"
node $scripts/storyboard.mjs "$tmp/story" --script "$tmp/words.txt"
grep -q 'It waited for rain' "$tmp/story/storyboard.md"
# the inspector finds each planted fault
node $studio new "$tmp/faults"; cp tests/faults.js "$tmp/faults/film.js"; cp "$tmp/song/beat.wav" "$tmp/faults/"
sed -i.bak "s/dur:4,audio:null/dur:6,audio:'beat.wav',bpm:120,phase:0/" "$tmp/faults/film.config.js"
node $studio inspect "$tmp/faults" > "$tmp/log"; cat "$tmp/log"
for w in 'frozen picture' 'flash at 2.00' 'jumps inside shot 2 at 3.40' 'blank frame' 'shots 1 and 3' 'off the beat: 2.70'; do grep -q "$w" "$tmp/log"; done
# a full render, and a warning when the same film is made twice
node $studio render "$tmp/song"
frames=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 "$tmp/song/out/film.mp4" | tr -d '\r,')
[ "$frames" = 480 ]
node $studio new "$tmp/again" song
node $studio inspect "$tmp/again" > "$tmp/log"
grep -q '100% of its ingredients with "song"' "$tmp/log"
echo "smoke test passed"
