#!/bin/bash
# Wird von .github/workflows/stimme.yml gestartet: nimmt fehlende Sätze auf und legt sie ins Repo.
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
