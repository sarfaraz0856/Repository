#!/usr/bin/env python3
"""
Quality check for the cloned narration (run inside the Chatterbox venv).

Final check of the joined lines (the takes themselves are checked in clone_chunks.py).
For every line_NNN.wav in KIT/voice_out:
  * speech recognition (faster-whisper large-v3-turbo, language="hi"); the transcript is
    compared with the line in KIT/script.txt (missing / extra / repeated words)
  * speaker similarity: Chatterbox VoiceEncoder cosine against KIT/voice_reference.wav
    (the kit's own target: about 0.89 or higher; short lines score a little lower)
  * longest noise burst and longest steady hum left in the line
Writes KIT/qa.json and prints the lines to look at.

Usage: python clone_voice_qa.py KIT [first_line last_line]
"""
import json, os, sys
import librosa, numpy as np, torch
from faster_whisper import WhisperModel
from huggingface_hub import hf_hub_download
from chatterbox.models.voice_encoder import VoiceEncoder

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from clone_chunks import ASR, ASR_PROMPT, BURST_S, HUM_S, burst, hum, text_match

KIT = sys.argv[1]
lines = [l.strip() for l in open(f"{KIT}/script.txt", encoding="utf-8") if l.strip()]
lo, hi = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1, len(lines))
TEXT_MIN, SIM_MIN, EXTRA_MAX = 0.85, 0.85, 1.20

ve = VoiceEncoder()
ve.load_state_dict(torch.load(hf_hub_download("ResembleAI/chatterbox", "ve.pt"), map_location="cpu", weights_only=True))
ve.eval()


def embed(path):
    w, _ = librosa.load(path, sr=16000)
    e = ve.embeds_from_wavs([w], sample_rate=16000, as_spk=True)
    return e / np.linalg.norm(e)


def bad_line(v):
    return v["text"] < TEXT_MIN or v["recall"] < TEXT_MIN or v["extra"] > EXTRA_MAX or v["sim"] < SIM_MIN or v["burst"] >= BURST_S or v["hum"] >= HUM_S


ref = embed(f"{KIT}/voice_reference.wav")
asr = WhisperModel(ASR, device="cpu", compute_type="int8")
path = f"{KIT}/qa.json"
qa = {}
for n in range(lo, hi + 1):
    wav = f"{KIT}/voice_out/line_{n:03d}.wav"
    if not os.path.exists(wav):
        continue
    audio16, _ = librosa.load(wav, sr=16000)        # pass samples: this faster-whisper/av pair fails on paths
    segs, _ = asr.transcribe(audio16, language="hi", beam_size=1, temperature=[0.0, 0.4],
                             condition_on_previous_text=False, initial_prompt=ASR_PROMPT)
    heard = " ".join(s.text.strip() for s in segs)
    text, recall, extra = text_match(lines[n - 1], heard)
    sim = float(ref @ embed(wav))
    full, sr = librosa.load(wav, sr=None)
    qa[str(n)] = dict(text=round(text, 3), recall=round(recall, 3), extra=round(extra, 2), sim=round(sim, 3),
                      burst=round(burst(full, sr), 2), hum=round(hum(full, sr)[0], 2), heard=heard)
    flag = "  <-- check" if bad_line(qa[str(n)]) else ""
    print(f"{n:2d}  text {text:.2f}  heard {recall:.2f}  extra {extra:.2f}  sim {sim:.3f}  burst {qa[str(n)]['burst']:.2f}  hum {qa[str(n)]['hum']:.2f}{flag}", flush=True)
json.dump(qa, open(path, "w"), ensure_ascii=False, indent=1)
bad = sorted(int(k) for k, v in qa.items() if bad_line(v))
sims = [v["sim"] for v in qa.values()]
print(f"{len(qa)} lines checked, mean sim {np.mean(sims):.3f}, min {min(sims):.3f}; to check: {bad}")
