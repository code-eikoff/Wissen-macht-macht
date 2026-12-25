# Hörproben mit Qwen3-TTS (Apache 2.0). Läuft ohne Schlüssel auf dem GitHub-Rechner.
import subprocess, numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
SAETZE = ["Willkommen im Thronsaal! Ich bin Herold Trarabert, und ich führe euch durch den Abend.",
          "Alle richtig? Wer hat hier gespickt!", "Welche Sprache spricht man in Brasilien?"]
STIMMEN = {
 "showmaster": "Male native German speaker, mid forties, standard High German without any accent. Charismatic TV quiz show host, warm baritone, dry ironic humour, lively intonation, clear emphasis on punchlines.",
 "herold": "Older male native German speaker, about sixty, standard High German without any accent. Deep resonant theatre actor voice, festive and slightly mocking, expressive intonation with dramatic pauses."}
for name, wie in STIMMEN.items():
    torch.manual_seed(7)
    # alles in einem Stück, damit die Stimme gleich bleibt
    w, sr = m.generate_voice_design(text=" ".join(SAETZE), instruct=wie, language="German", max_new_tokens=600)
    sf.write("/tmp/q.wav", np.asarray(w[0]), sr)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/q.wav", "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "96k", "stimme/proben/qwen-%s.mp3" % name], check=True)
    print("fertig:", name, flush=True)
