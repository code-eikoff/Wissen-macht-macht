#!/bin/bash
# Wird von .github/workflows/stimme.yml gestartet: nimmt fehlende Sätze auf und legt sie ins Repo.
[ "$(node stimme/liste.mjs | node -e 'const f=require("fs"),l=JSON.parse(f.readFileSync(0));console.log(l.filter(x=>!f.existsSync("stimme/ton/"+x[0]+".mp3")).length)')" = 0 ] && echo "Alles aufgenommen." && exit
git config user.name "Stimme"; git config user.email "stimme@users.noreply.github.com"
{
 which ffmpeg >/dev/null || { sudo apt-get update -q; sudo apt-get install -yq ffmpeg; } >/dev/null
 pip install -q numpy soundfile sherpa-onnx
 export WHISPER=/tmp/sherpa-onnx-whisper-small
 curl -sSfL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 | tar xj -C /tmp
 git rm -rq --ignore-unmatch stimme/proben
 python3 stimme/bauen.py 2>&1 | grep --line-buffered -v -E "resampler|sample_rate|^$"
} > /tmp/log.txt 2>&1
tail -c 30000 /tmp/log.txt; tail -c 30000 /tmp/log.txt > stimme/protokoll.txt
git add stimme && git commit -qm "Protokoll der Aufnahme" && git pull -q --rebase && git push -q
# Aufnahmen veröffentlichen: Änderungen aus einem Workflow stoßen GitHub Pages nicht von selbst an
[ -n "$GH_TOKEN" ] && gh api -X POST "repos/$GITHUB_REPOSITORY/pages/builds" || true
