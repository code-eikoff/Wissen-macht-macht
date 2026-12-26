# Nimmt alle Sätze des Herolds auf, die noch fehlen, und legt sie als stimme/ton/<Name>.mp3 ab.
# Mehrere Sätze pro Anfrage sparen Kontingent. Danach wird an den Pausen geschnitten, und eine Spracherkennung
# prüft, welcher Schnipsel zu welchem Satz gehört. Was nicht passt, wird verworfen und neu aufgenommen.
import difflib, io, json, os, re, subprocess, sys, time
import numpy as np, sherpa_onnx, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gemini
ENDE = time.time() + 60 * float(os.environ.get("MINUTEN", 95))
W = os.environ["WHISPER"] + "/small-"
OHR = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W + "encoder.int8.onnx", decoder=W + "decoder.int8.onnx", tokens=W + "tokens.txt", language="de", num_threads=os.cpu_count())
ROLLE = ("Deutscher Showmaster einer frechen Quizsendung am Samstagabend. Muttersprachler, akzentfreies Hochdeutsch, lebendige Satzmelodie. ")
STIL = {"spruch": ROLLE + "Triefend vor Ironie und Sarkasmus: gespielt höflich, innerlich fassungslos über die Kandidaten, süffisantes Lächeln in der Stimme, "
                  "trockenes Timing, gedehnte Betonung auf dem spöttischen Wort, Pointen knochentrocken abgesetzt. Nie albern, nie geschrien.",
        "kurz": ROLLE + "Kurze Einwürfe zwischen zwei Sätzen: spontan, trocken, spöttisch, jeder mit eigener Betonung. "
                "Jeder Einwurf steht für sich, danach folgt eine deutliche Pause.",
        "frage": ROLLE + "Liest einzelne Quizfragen vor: zügig, klar und deutlich, das wichtigste Wort betont, Stimme geht bei Fragen natürlich nach oben, "
                 "mit einem leicht süffisanten Unterton, als wüsste er schon, dass es gleich keiner weiß.",
        "name": ROLLE + "Ruft einzelne Kandidaten beim Namen auf: kurz, laut und mit süffisantem Tadel, so wie man jemanden anspricht, der gerade Unsinn gemacht hat. "
                "Jeder Name steht für sich, danach folgt eine deutliche Pause."}
# Jedes Modell hat sein eigenes Tageskontingent. Sprüche nimmt zuerst das ausdrucksstarke auf. Ist dessen Kontingent leer, springt das einfachere ein,
# das sonst für die Quizfragen da ist
STARK, EINFACH = "gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"

def rein(t): return re.sub(r"\s+", " ", re.sub(r"<[^>]*>", " ", t)).strip()
def kern(t): return re.sub(r"[^a-z0-9äöüß]", "", t.lower())
def gleich(a, b): return difflib.SequenceMatcher(None, kern(a), kern(b), autojunk=False).ratio()
def hoere(x, sr):
    if len(x) < sr * .1: return ""
    s = OHR.create_stream(); s.accept_waveform(sr, np.concatenate([np.zeros(sr // 4, np.float32), x[:sr * 28], np.zeros(sr // 2, np.float32)])); OHR.decode_stream(s); return s.result.text
def teile(x, sr, min_pause=.32):  # Abschnitte mit Ton, getrennt durch Stille
    h = sr // 100; n = len(x) // h; e = np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)); laut = e > max(.004, .03 * np.percentile(e, 95))
    aus = []; i = 0
    while i < n:
        if not laut[i]: i += 1; continue
        j = i; still = 0; k = i
        while k < n and still < min_pause * 100:
            if laut[k]: still = 0; j = k
            else: still += 1
            k += 1
        if j - i >= 6: aus.append((max(0, i - 7) * h, min(n, j + 14) * h))
        i = k
    return aus
def zuordnen(texte, stuecke):  # beste Aufteilung: jeder Satz bekommt aufeinanderfolgende Schnipsel, einzelne dürfen übrig bleiben
    N, M = len(texte), len(stuecke); B = {(0, m): (0, None) for m in range(M + 1)}
    for i in range(1, N + 1):
        for m in range(M + 1):
            best = (B[(i - 1, m)][0] - .3, (i - 1, m, None))
            if m and (i, m - 1) in B: best = max(best, (B[(i, m - 1)][0] - .05, (i, m - 1, 0)), key=lambda z: z[0])
            for g in range(1, min(7, m) + 1):
                w = B[(i - 1, m - g)][0] + gleich(" ".join(stuecke[m - g:m]), texte[i - 1])
                if w > best[0]: best = (w, (i - 1, m - g, (m - g, m)))
            B[(i, m)] = best
    aus = [None] * N; i, m = N, M
    while i:
        _, z = B[(i, m)]
        if z[2]: aus[i - 1] = z[2]
        i, m = z[0], z[1]
    return aus
def speichern(x, sr, ziel):
    f = min(int(sr * .012), len(x) // 4); x = x.copy(); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    a = np.abs(x); x *= min(.12 / (np.sqrt(np.mean(x[a > .01] ** 2)) + 1e-9), .97 / (a.max() + 1e-9))
    b = io.BytesIO(); sf.write(b, x, sr, format="WAV"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "-", "-ac", "1", "-ar", "24000", "-b:a", "56k", ziel], input=b.getvalue(), check=True)
def aufnehmen(gruppe, streng, modell):
    texte = [rein(g[1]) for g in gruppe]
    d = gemini.sprich(" <long pause> ".join(g[1] for g in gruppe) if len(gruppe) > 1 else gruppe[0][1], STIL[gruppe[0][2]], modell=modell)
    if not d: return []
    x, sr = sf.read(io.BytesIO(d), dtype="float32"); x = x if x.ndim == 1 else x.mean(1)
    T = teile(x, sr); worte = [hoere(x[a:b], sr) for a, b in T]; fertig = []
    namen = gruppe[0][2] == "name"
    if namen and len(T) == len(gruppe):  # Namen versteht die Spracherkennung oft falsch, da zählt die Reihenfolge
        aehnlich = [gleich(w, t) for w, t in zip(worte, texte)]; print("  Namen im Schnitt %.2f" % np.mean(aehnlich))
        if np.mean(aehnlich) > .45:
            for g, (a, b) in zip(gruppe, T): speichern(x[a:b], sr, "stimme/ton/%s.mp3" % g[0]); fertig.append(g[0])
            return fertig
    if gruppe[0][2] == "kurz": streng = min(streng, .72)
    if namen: streng = min(streng, .66)
    for g, t, z in zip(gruppe, texte, zuordnen(texte, worte)):
        if not z: print("  fehlt:", t); continue
        y = x[T[z[0]][0]:T[z[1] - 1][1]]; ge = hoere(y, sr); q = max(gleich(ge, t), gleich(" ".join(worte[z[0]:z[1]]), t)); tempo = len(t) / (len(y) / sr)
        if q < streng or not (3 if namen else 3.5 if g[2] == "kurz" else 5) < tempo < 30: print("  verworfen %.2f %.0f/s: %s | %s" % (q, tempo, t, ge)); continue
        speichern(y, sr, "stimme/ton/%s.mp3" % g[0]); fertig.append(g[0])
    return fertig
def liste():
    L = json.loads(subprocess.run(["node", "stimme/liste.mjs"], capture_output=True, check=True).stdout); os.makedirs("stimme/ton", exist_ok=True)
    n = {l[0] for l in L}
    for f in os.listdir("stimme/ton"):
        if f[:-4] not in n: os.remove("stimme/ton/" + f)  # Aufnahmen gelöschter Sprüche
    da = {f[:-4] for f in os.listdir("stimme/ton")}
    open("toene.js", "w").write('// Vorhandene Aufnahmen, wird von stimme/bauen.py geschrieben\nvar TOENE="%s";\n' % " ".join(sorted(da)))
    return L, da
def sichern():
    liste()
    if os.environ.get("KEIN_GIT"): return
    subprocess.run("git add stimme toene.js && (git diff --cached --quiet || git commit -qm 'Neue Aufnahmen des Herolds') && git pull -q --rebase && git push -q", shell=True)

L, da = liste(); print("gesamt", len(L), "vorhanden", len(da), flush=True); runde = 0; leer = set()
GROESSE = {"spruch": 24, "kurz": 48, "name": 76, "frage": 42}  # Reihenfolge = Vorrang: erst alle Sprüche, sonst wiederholt er sich; gratis sind je Modell nur 10 Anfragen am Tag
try:
    for streng in (.8, .74, .6):  # was beim ersten Mal nicht passt, kommt noch zweimal dran
        offen = [l for l in L if l[0] not in da]; paket = []
        for art in GROESSE: a = [l for l in offen if l[2] == art]; g = GROESSE[art]; paket += [a[i:i + g] for i in range(0, len(a), g)]
        for p in paket:
            for modell in ((EINFACH, STARK) if p[0][2] == "frage" else (STARK, EINFACH)):
                if modell in leer: continue
                if time.time() > ENDE: raise TimeoutError
                try: neu = aufnehmen(p, streng, modell)
                except gemini.Leer: print("Kontingent verbraucht:", modell, flush=True); leer.add(modell); continue
                except gemini.Nein: print("abgelehnt:", modell, flush=True); leer.add(modell); continue
                da |= set(neu); runde += 1; print("Anfrage", runde, modell[11:], p[0][2], ":", len(neu), "von", len(p), "| insgesamt", len(da), flush=True)
                if runde % 3 == 0: sichern()
                break
        if len(leer) > 1: break
except TimeoutError: print("Zeit um, der Rest folgt beim nächsten Lauf.")
sichern(); print("vorhanden", len(da), "von", len(L))
