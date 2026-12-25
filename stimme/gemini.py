# Hörproben mit Google Gemini. Der Schlüssel kommt nur aus dem GitHub-Geheimnis GEMINI_API_KEY.
import base64, json, os, subprocess, sys, time, urllib.error, urllib.request
KEY = os.environ.get("GEMINI_API_KEY", "").strip()
URL = os.environ.get("GEMINI_URL", "https://generativelanguage.googleapis.com/v1beta/interactions")
STIL = ("Deutscher Showmaster einer frechen Quizsendung am Samstagabend. Muttersprachler, akzentfreies Hochdeutsch, "
        "warm, trocken-ironisch, lebendige Satzmelodie, klare Betonung der Pointen, natürliches Sprechtempo.")
TEXT = ("Willkommen im Thronsaal! <short pause> Ich bin Herold Trarabert, und ich führe euch durch den Abend. <long pause> "
        "Alle richtig? <short pause> Wer hat hier gespickt! <long pause> Welche Sprache spricht man in Brasilien?")

def ton(o):  # sucht die Audiodaten in der Antwort
    if isinstance(o, dict):
        d = o.get("data")
        if isinstance(d, str) and len(d) > 1000: return d
        o = list(o.values())
    if isinstance(o, list):
        for x in o:
            d = ton(x)
            if d: return d

def sprich(text, stimme, ziel, modell="gemini-3.8-flash-tts", stil=STIL):
    body = {"model": modell, "input": [{"type": "user_input", "content": [{"type": "text", "text": text,
            "annotations": [{"type": "speech_metadata", "style": stil}]}]}],
            "response_format": {"type": "audio"}, "generation_config": {"speech_config": [{"voice": stimme}]}}
    for versuch in range(4):
        r = urllib.request.Request(URL, json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": KEY})
        try:
            d = ton(json.load(urllib.request.urlopen(r, timeout=180)))
            if not d: raise ValueError("Antwort ohne Ton")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "-", "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "96k", ziel],
                           input=base64.b64decode(d), check=True)
            print("fertig:", ziel); return True
        except urllib.error.HTTPError as e:
            print(stimme, e.code, e.read().decode("utf-8", "replace")[:600])
            if e.code not in (429, 500, 502, 503): return False
        except Exception as e: print(stimme, type(e).__name__, e)
        time.sleep(float(os.environ.get("PAUSE", 35)))
    return False

if __name__ == "__main__":
    if not KEY: print("Kein GEMINI_API_KEY hinterlegt, Gemini wird übersprungen."); sys.exit()
    for s, name in (("Charon", "sachlich"), ("Algieba", "weich"), ("Sadachbia", "lebhaft"), ("Algenib", "rau")):
        sprich(TEXT, s, "stimme/proben/gemini-%s-%s.mp3" % (s.lower(), name))
