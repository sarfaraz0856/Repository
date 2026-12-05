"""Transcribe each line in silence-split chunks, no prompt. usage: chunkqc.py dir ids out.json"""
import sys, json, numpy as np, librosa, soundfile as sf
from faster_whisper import WhisperModel
d, ids, outp = sys.argv[1:4]; ids=[int(x) for x in ids.split(",")]
w = WhisperModel("medium", device="cpu", compute_type="int8"); out={}
for n in ids:
    y, sr = sf.read(f"{d}/line_{n:03d}.wav"); y=y.astype(np.float32)
    y16 = librosa.resample(y, orig_sr=sr, target_sr=16000)
    iv = librosa.effects.split(y16, top_db=35, frame_length=512, hop_length=128)
    # merge intervals separated by <180 ms
    m=[]
    for a,b in iv:
        if m and a-m[-1][1] < 0.18*16000: m[-1][1]=b
        else: m.append([a,b])
    res=[]
    for a,b in m:
        seg=y16[max(0,a-1600):b+1600]
        segs,_=w.transcribe(seg, language=__import__("os").environ.get("QCL","hi"), beam_size=5, condition_on_previous_text=False, vad_filter=False)
        t=" ".join(s.text.strip() for s in segs)
        res.append([round(a/16000,2), round(b/16000,2), t])
    out[n]=res; print(n, json.dumps(res, ensure_ascii=False), flush=True)
json.dump(out, open(outp,"w"), ensure_ascii=False, indent=0)
