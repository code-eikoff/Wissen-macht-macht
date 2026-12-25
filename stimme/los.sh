#!/bin/bash
# Wird von .github/workflows/stimme.yml gestartet: erzeugt die Tondateien und legt sie ins Repo.
mkdir -p stimme/proben
which ffmpeg sox >/dev/null || { sudo apt-get update -q; sudo apt-get install -yq ffmpeg sox; } >/dev/null
{
 echo "== Gemini"; python3 stimme/gemini.py
 echo "== Qwen"
 if ! ls stimme/proben/qwen-*.mp3 >/dev/null 2>&1; then
  python3 -m venv /tmp/v && /tmp/v/bin/pip install -q torch torchaudio --index-url https://download.pytorch.org/whl/cpu &&
  /tmp/v/bin/pip install -q qwen-tts && timeout 4800 /tmp/v/bin/python stimme/qwen.py
 fi
} 2>&1 | tee /tmp/log.txt
tail -c 6000 /tmp/log.txt > stimme/proben/protokoll.txt
git config user.name "Stimme"; git config user.email "stimme@users.noreply.github.com"
git add stimme/proben && git commit -qm "Neue Hörproben" && git pull -q --rebase && git push -q
