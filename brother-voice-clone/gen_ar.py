"""Arabic lines in the cloned voice: N takes per line, pick best by Whisper(ar) text match + speaker similarity.
usage: gen_ar.py --ref ref.wav --text lines.txt --out dir [--takes 6]"""
import argparse, os, re, json, difflib, glob, subprocess, tempfile
import numpy as np, torch, torchaudio as ta, librosa
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from chatterbox.models.voice_encoder import VoiceEncoder
from faster_whisper import WhisperModel
ap = argparse.ArgumentParser(); ap.add_argument('--ref', required=True); ap.add_argument('--text', required=True)
ap.add_argument('--out', required=True); ap.add_argument('--takes', type=int, default=6)
ap.add_argument('--exag', type=float, default=0.45); ap.add_argument('--cfg', type=float, default=0.6); ap.add_argument('--temp', type=float, default=0.55)
a = ap.parse_args()
torch.set_num_threads(4)
model = ChatterboxMultilingualTTS.from_pretrained(device='cpu'); model.prepare_conditionals(a.ref, exaggeration=0.5); SR = model.sr
w = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=4)
ve = VoiceEncoder(); ve.load_state_dict(torch.load(glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--ResembleAI--chatterbox/snapshots/*/ve.pt'))[0], map_location='cpu')); ve.eval()
def emb(y16): e = np.asarray(ve.embeds_from_wavs([y16], sample_rate=16000)).reshape(-1); return e / np.linalg.norm(e)
refemb = emb(librosa.load(a.ref, sr=16000)[0])
def norm(s):
    s = re.sub(r'[ً-ٰٟـ]', '', s)            # harakat, shadda, tatweel
    s = re.sub(r'[إأآٱ]', 'ا', s).replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي')
    return re.sub(r'[^ء-ي]', '', s)
def trim(x, thr=10 ** (-45 / 20)):
    i = np.where(np.abs(x) > thr)[0]; x = x[max(0, i[0] - 240): i[-1] + 2400] if len(i) else x
    f = min(len(x) // 4, 480); x = x.copy(); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
os.makedirs(a.out, exist_ok=True); rep = {}
for num, line in [l.rstrip('\n').split('|', 1) for l in open(a.text, encoding='utf-8') if l.strip()]:
    n = int(num); cands = []
    for k in range(a.takes):
        torch.manual_seed(2000 + 53 * k + n)
        x = trim(model.generate(line, language_id='ar', exaggeration=a.exag, cfg_weight=a.cfg, temperature=a.temp)[0].numpy())
        y16 = librosa.resample(x.astype(np.float32), orig_sr=SR, target_sr=16000)
        got = ''.join(s.text for s in w.transcribe(y16, language='ar', beam_size=5, temperature=0.0, condition_on_previous_text=False)[0])
        tsim = difflib.SequenceMatcher(None, norm(line), norm(got), autojunk=False).ratio(); ssim = float(refemb @ emb(y16))
        dur = len(x) / SR; pace = dur / max(0.6, len(norm(line)) / 9.0)
        score = tsim + 0.5 * ssim - (0.3 if not 0.6 <= pace <= 3.5 else 0); ta.save(os.path.join(a.out, f'take_{n:03d}_{k}.wav'), torch.from_numpy(x).unsqueeze(0), SR)
        cands.append(dict(k=k, got=got.strip(), tsim=round(tsim, 3), ssim=round(ssim, 3), dur=round(dur, 2), score=round(score, 3), wav=x))
        print(f'  line {n} take {k}: text {tsim:.2f} voice {ssim:.2f} dur {dur:.1f}s | {got.strip()}', flush=True)
    cands.sort(key=lambda c: -c['score']); best = cands[0]
    dst = os.path.join(a.out, f'line_{n:03d}.wav')
    with tempfile.NamedTemporaryFile(suffix='.wav') as raw:
        ta.save(raw.name, torch.from_numpy(best['wav']).unsqueeze(0), SR)
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', raw.name, '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,aresample=48000', '-ac', '1', dst], check=True)
    for c in cands: c.pop('wav')
    rep[n] = dict(text=line, picked=best, all=cands); json.dump(rep, open(os.path.join(a.out, 'report.json'), 'w'), ensure_ascii=False, indent=1)
    print(f'LINE {n} PICK take {best["k"]} text {best["tsim"]} voice {best["ssim"]} | {best["got"]}', flush=True)
