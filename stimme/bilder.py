# Prüft alle Bilder der Bilderrätsel auf Schrift, die die Lösung verraten könnte, und berechnet einen Zuschnitt ohne Schrift.
# Läuft in der GitHub-Aktion, gestartet von los.sh. Ergebnis: Branch "bilderpruefung" (ergebnis.json und Übersichten).
import io, json, os, re, subprocess, sys, time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor, as_completed
os.environ["OMP_NUM_THREADS"] = "1"
import numpy as np, requests
from PIL import Image, ImageDraw, ImageFont, ImageOps
AUS = sys.argv[1]; ENDE = time.time() + 60 * float(sys.argv[2] if len(sys.argv) > 2 else 70)
URL = "https://api.nga.gov/iiif/%s/%s/!1200,1200/0/default.jpg"
OCR = None; S = None
def liste():
    js = r'''const fs=require("fs"),vm=require("vm");global.window=global;fs.readdirSync(".").filter(f=>/^(schnitt|bilder\d*)\.js$/.test(f)).sort().forEach(f=>vm.runInThisContext(fs.readFileSync(f,"utf8")));
    const q=fs.readFileSync("quellen.js","utf8"),i=q.indexOf("var ALLE=null;");vm.runInThisContext(q.slice(i,q.indexOf("// Umrisse:",i)));process.stdout.write(JSON.stringify(bilder().map(b=>[b.u,b.c+(b.g||""),b.a,b.i||""])))'''
    return json.loads(subprocess.run(["node", "-e", js], capture_output=True, check=True).stdout)
def hole(u, teil="full"):
    global S
    if S is None: S = requests.Session(); S.headers["User-Agent"] = "Wissen-macht-Macht Bilderpruefung (github.com/code-eikoff/Wissen-macht-macht)"
    for i in range(4):
        try:
            r = S.get(URL % (u, teil), timeout=40)
            if r.ok: return Image.open(io.BytesIO(r.content)).convert("RGB")
            if r.status_code in (400, 404): return None
        except Exception: pass
        time.sleep(2 + 4 * i)
    return None
def lesen(im):  # alle Schriftfelder als Anteile der Bildgröße: x0, y0, x1, y1, Text, Sicherheit
    global OCR
    if OCR is None:
        from rapidocr_onnxruntime import RapidOCR
        OCR = RapidOCR(intra_op_num_threads=1, inter_op_num_threads=1)
    a = np.asarray(im)[:, :, ::-1]; h, w = a.shape[:2]; aus = []
    for b, t, s in (OCR(a, text_score=.3, box_thresh=.45)[0] or []):
        X = [p[0] for p in b]; Y = [p[1] for p in b]; aus.append([round(max(0, min(X) / w), 4), round(max(0, min(Y) / h), 4), round(min(1, max(X) / w), 4), round(min(1, max(Y) / h), 4), t, round(float(s), 2)])
    return aus
def lesbar(b): return len(re.findall(r"[^\W_]", b[4])) >= 2 and b[5] >= .45
def schnitt(B, rand=.008):  # größtes Rechteck ohne Schriftfeld
    if not B: return [0, 0, 1, 1]
    xs = sorted({0.} | {min(1, b[2] + rand) for b in B}); xe = sorted({1.} | {max(0, b[0] - rand) for b in B}); best = (0, None)
    ys = sorted({0.} | {min(1, b[3] + rand) for b in B}); ye = sorted({1.} | {max(0, b[1] - rand) for b in B})
    A = np.array([b[:4] for b in B], float)
    for x0 in xs:
        for x1 in xe:
            if x1 - x0 < .25: continue
            C = A[(A[:, 0] < x1) & (A[:, 2] > x0)]
            for y0 in ys:
                for y1 in ye:
                    f = (x1 - x0) * (y1 - y0)
                    if y1 - y0 < .25 or f <= best[0]: continue
                    if not ((C[:, 1] < y1) & (C[:, 3] > y0)).any(): best = (f, [x0, y0, x1, y1])
    return best[1]
def pruefe(e):
    u = e[0]; im = hole(u)
    if im is None: return u, None, None
    B = [b for b in lesen(im) if lesbar(b)]; w, h = im.size; r = {"b": B, "g": [w, h]}
    if B:
        alle = list(B); R = schnitt(alle[:40])
        for _ in range(3):  # nachlesen: im Ausschnitt fällt oft noch kleinere Schrift auf
            if not R or (R[2] - R[0]) * (R[3] - R[1]) < .3: break
            t = im.crop((int(R[0] * w), int(R[1] * h), int(R[2] * w), int(R[3] * h))); k = 1200 / max(t.size); t = t.resize((max(1, int(t.width * k)), max(1, int(t.height * k))))
            n = [b for b in lesen(t) if lesbar(b)]
            if not n: break
            dx, dy = R[2] - R[0], R[3] - R[1]; alle += [[R[0] + b[0] * dx, R[1] + b[1] * dy, R[0] + b[2] * dx, R[1] + b[3] * dy, b[4], b[5]] for b in n]; R = schnitt(alle[:40])
        r["r"] = [round(x, 3) for x in R] if R else None; r["alle"] = [[round(x, 3) if isinstance(x, float) else x for x in b] for b in alle]
    im.thumbnail((250, 250)); o = io.BytesIO(); im.save(o, "JPEG", quality=80); return u, r, o.getvalue()
def bogen(E, erg, klein, name):  # Übersicht mit eingezeichnetem Ausschnitt
    f = ImageFont.load_default()
    for n in range(0, len(E), 48):
        s = Image.new("RGB", (8 * 256, 6 * 290), "white"); d = ImageDraw.Draw(s)
        for i, e in enumerate(E[n:n + 48]):
            x, y = i % 8 * 256 + 3, i // 8 * 290 + 3; im = Image.open(io.BytesIO(klein[e[0]])); s.paste(im, (x, y)); r = erg[e[0]].get("r")
            for b in erg[e[0]].get("alle", []): d.rectangle([x + b[0] * im.width, y + b[1] * im.height, x + b[2] * im.width, y + b[3] * im.height], outline="blue")
            if r: d.rectangle([x + r[0] * im.width, y + r[1] * im.height, x + r[2] * im.width, y + r[3] * im.height], outline="red", width=2)
            d.text((x, y + 252), ("%d %s %s" % (n + i, e[1], e[2]))[:42].encode("latin-1", "replace").decode("latin-1"), fill="black", font=f); d.text((x, y + 266), " / ".join(b[4] for b in erg[e[0]].get("b", []))[:42].encode("latin-1", "replace").decode("latin-1"), fill="blue", font=f)
        s.save("%s/%s%02d.jpg" % (AUS, name, n // 48), quality=82)
if __name__ == "__main__":
    L = liste(); erg = {}; klein = {}; p = AUS + "/ergebnis.json"
    if os.path.exists(p): erg = json.load(open(p))
    offen = [e for e in L if e[0] not in erg]; print("Bilder", len(L), "offen", len(offen), flush=True)
    probe = next((e for e in L), None); t = hole(probe[0], "pct:10,10,50,40"); print("Zuschnitt vom Museum:", t and t.size, flush=True)
    with ProcessPoolExecutor(os.cpu_count()) as P:
        F = [P.submit(pruefe, e) for e in offen]; fehl = 0
        try:
            for i, f in enumerate(as_completed(F, timeout=max(1, ENDE - time.time()))):
                u, r, k = f.result()
                if r is None: fehl += 1; print("nicht geladen", u); continue
                erg[u] = r; klein[u] = k
                if i % 100 == 0: print(i, "geprüft", flush=True); json.dump(erg, open(p, "w"))
        except TimeoutError: print("Zeit um"); [f.cancel() for f in F]
    json.dump(erg, open(p, "w"), ensure_ascii=False); da = [e for e in L if e[0] in klein]
    bogen([e for e in da if erg[e[0]]["b"]], erg, klein, "schrift"); bogen([e for e in da if not erg[e[0]]["b"]], erg, klein, "ohne")
    json.dump([[e for e in da if erg[e[0]]["b"]], [e for e in da if not erg[e[0]]["b"]]], open(AUS + "/reihenfolge.json", "w"), ensure_ascii=False)
    print("fertig", len(erg), "mit Schrift", sum(1 for x in erg.values() if x["b"]), "fehlgeschlagen", fehl)
