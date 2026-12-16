#!/bin/bash
# Cuts the ChatGPT pictures into the sizes the demos use. Run from the repository: bash scripts/demos/pictures.sh
G=/d/Projects/_tools/demo-pictures/gpt; O=assets/images/demo
w(){ ffmpeg -v error -y -i "$1" -vf "$2" -c:v libwebp -quality "${4:-80}" -frames:v 1 "$3"; }
for n in h1 h2 h3 q1 q2 q3; do w $G/tapdemo-$n.png "scale=1200:800:flags=lanczos" $O/p-$n.webp 78; done
i=0; for n in kitchen wardrobe island oven vanity study lighting install; do x=$((i%3*512+6)); y=$((i/3*341+6)); w $G/tapdemo-qgrid.png "crop=498:328:$x:$y,scale=640:400:force_original_aspect_ratio=increase:flags=lanczos,crop=640:400" $O/q-$n.webp 80; i=$((i+1)); done
for i in 0 1 2 3 4 5 6 7 8 9; do x=$((i%4*384+(384-300)/2)); y=$((i/4*341+(341-300)/2)); w $G/tapdemo-sgrid.png "crop=300:300:$x:$y,scale=176:176:flags=lanczos" $O/s-$i.webp 80; done
ls -la $O | awk '{print $5,$9}'
