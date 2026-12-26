# Eine Anfrage an Google Gemini. Der Schlüssel kommt nur aus dem GitHub-Geheimnis GEMINI_API_KEY.
import base64, json, os, re, time, urllib.error, urllib.request
KEY = os.environ.get("GEMINI_API_KEY", "").strip()
URL = os.environ.get("GEMINI_URL", "https://generativelanguage.googleapis.com/v1beta/interactions")
PAUSE = float(os.environ.get("PAUSE", 1))
class Leer(Exception): "Kontingent für heute verbraucht"
class Nein(Exception): "Anfrage abgelehnt"

def ton(o):  # sucht die Audiodaten in der Antwort
    if isinstance(o, dict):
        d = o.get("data")
        if isinstance(d, str) and len(d) > 1000: return d
        o = list(o.values())
    if isinstance(o, list):
        for x in o:
            d = ton(x)
            if d: return d

def sprich(text, stil, stimme="Sadachbia", modell="gemini-3.8-flash-tts"):
    body = {"model": modell, "input": [{"type": "user_input", "content": [{"type": "text", "text": text,
            "annotations": [{"type": "speech_metadata", "style": stil}]}]}],
            "response_format": {"type": "audio"}, "generation_config": {"speech_config": [{"voice": stimme}]}}
    voll = 0
    for versuch in range(7):
        warte = 20
        r = urllib.request.Request(URL, json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": KEY})
        try:
            d = ton(json.load(urllib.request.urlopen(r, timeout=300)))
            if d: return base64.b64decode(d)
            print("Antwort ohne Ton", flush=True)
        except urllib.error.HTTPError as e:
            t = e.read().decode("utf-8", "replace"); print(e.code, re.sub(r"\s+", " ", t)[:700], flush=True)
            if e.code == 429:
                voll += 1; m = re.search(r"retry(?:Delay\W+| in )([\d.]+)", t); warte = min(90, float(m.group(1)) + 2 if m else 40)
                if re.search(r"per.?day|daily", t, re.I) or voll > 4: raise Leer()
            elif e.code in (400, 401, 403, 404): raise Nein()
        except (OSError, ValueError) as e: print(type(e).__name__, e, flush=True)
        time.sleep(warte * PAUSE)
    return None
