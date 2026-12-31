#!/usr/bin/env python3
"""
Quality check for the cloned narration (run inside the Chatterbox venv).

For every line_NNN.wav in KIT/voice_out:
  * speech recognition: faster-whisper "small", language="hi"; the transcript is
    compared with the line in KIT/script.txt (missing / extra / repeated words)
  * speaker similarity: Chatterbox VoiceEncoder cosine against KIT/voice_reference.wav
    (the kit's own target: about 0.89 or higher; short lines score a little lower)
Writes KIT/qa.json and prints the lines to regenerate.

Usage: python clone_voice_qa.py KIT [first_line last_line]
"""
import difflib, json, os, re, sys
import librosa, numpy as np, torch
from faster_whisper import WhisperModel
from huggingface_hub import hf_hub_download
from chatterbox.models.voice_encoder import VoiceEncoder

KIT = sys.argv[1]
lines = [l.strip() for l in open(f"{KIT}/script.txt", encoding="utf-8") if l.strip()]
lo, hi = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1, len(lines))
# Calibrated on the kit's own sample (heard as "गुखल लिंस ...": whisper-small spells Hindi loosely,
# a clean line scores about 0.7). Truncated or repeated takes show up in the length ratio.
TEXT_MIN, SIM_MIN, LEN_OK = 0.60, 0.85, (0.80, 1.25)

ve = VoiceEncoder()
ve.load_state_dict(torch.load(hf_hub_download("ResembleAI/chatterbox", "ve.pt"), map_location="cpu", weights_only=True))
ve.eval()


def embed(path):
    w, _ = librosa.load(path, sr=16000)
    e = ve.embeds_from_wavs([w], sample_rate=16000, as_spk=True)
    return e / np.linalg.norm(e)


def norm(t):
    t = re.sub(r"[।,.!?;:\"'()\-–—]", " ", t)
    t = t.replace("\u093c", "")                     # nukta: ज़/ज, फ़/फ are spelled either way
    t = re.sub(r"[\u0901\u0902]", "\u0902", t)      # chandrabindu ~ anusvara
    return re.sub(r"\s+", "", t)


def bad_line(v):
    return v["text"] < TEXT_MIN or v["sim"] < SIM_MIN or not LEN_OK[0] <= v["len_ratio"] <= LEN_OK[1]


ref = embed(f"{KIT}/voice_reference.wav")
# ASR_MODEL=mobiuslabsgmbh/faster-whisper-large-v3-turbo for a second opinion: "small" garbles long Hindi clips
asr = WhisperModel(os.environ.get("ASR_MODEL", "small"), device="cpu", compute_type="int8")
path = f"{KIT}/qa{os.environ.get('QA_TAG', '')}.json"
qa = json.load(open(path)) if os.path.exists(path) else {}
for n in range(lo, hi + 1):
    wav = f"{KIT}/voice_out/line_{n:03d}.wav"
    if not os.path.exists(wav):
        continue
    audio16, _ = librosa.load(wav, sr=16000)        # pass samples: this faster-whisper/av pair fails on paths
    segs, _ = asr.transcribe(audio16, language="hi", beam_size=5, vad_filter=False)
    heard = " ".join(s.text.strip() for s in segs)
    a, b = norm(lines[n - 1]), norm(heard)
    text = difflib.SequenceMatcher(None, a, b).ratio()
    sim = float(ref @ embed(wav))
    qa[str(n)] = dict(text=round(text, 3), sim=round(sim, 3), len_ratio=round(len(b) / max(1, len(a)), 2), heard=heard)
    flag = "  <-- check" if bad_line(qa[str(n)]) else ""
    print(f"{n:2d}  text {text:.2f}  sim {sim:.3f}  len {qa[str(n)]['len_ratio']:.2f}{flag}", flush=True)
json.dump(qa, open(path, "w"), ensure_ascii=False, indent=1)
bad = sorted(int(k) for k, v in qa.items() if bad_line(v))
sims = [v["sim"] for v in qa.values()]
print(f"{len(qa)} lines checked, mean sim {np.mean(sims):.3f}, min {min(sims):.3f}; to check: {bad}")
