#!/bin/bash
# Wird von .github/workflows/stimme.yml gestartet: prüft einmalig die Bilder, nimmt fehlende Sätze auf und legt sie ins Repo.
git config user.name "Stimme"; git config user.email "stimme@users.noreply.github.com"
# ---- Bilder auf Schrift prüfen (stimme/bilder.py), Ergebnis im Branch bilderpruefung ----
if ! { git fetch -q --depth 1 origin bilderpruefung && git cat-file -e FETCH_HEAD:ergebnis.json; } 2>/dev/null; then
 W=/tmp/pruefung; rm -rf $W; mkdir -p $W
 { pip install -q rapidocr-onnxruntime requests pillow numpy; pip uninstall -qy opencv-python; pip install -q opencv-python-headless; timeout 85m python3 stimme/bilder.py $W 75; } > /tmp/bilder.log 2>&1; tail -c 6000 /tmp/bilder.log; cp /tmp/bilder.log $W/protokoll.txt
 ( cd $W && git init -q && git config user.name "Stimme" && git config user.email "stimme@users.noreply.github.com" && gh auth setup-git && U="https://github.com/$GITHUB_REPOSITORY.git" && { git fetch -q --depth 1 "$U" bilderpruefung && git reset -q FETCH_HEAD; git add -A; } && git commit -qm "Bilder auf Schrift geprüft" && git push -q "$U" HEAD:refs/heads/bilderpruefung )
fi
[ "$(node stimme/liste.mjs | node -e 'const f=require("fs"),l=JSON.parse(f.readFileSync(0));console.log(l.filter(x=>!f.existsSync("stimme/ton/"+x[0]+".mp3")).length)')" = 0 ] && echo "Alles aufgenommen." && exit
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
