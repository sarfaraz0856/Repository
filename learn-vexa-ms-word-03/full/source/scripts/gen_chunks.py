"""EP03 voice generation. Same model and EXACT settings as voice/make_voice.py, but every comma/danda chunk is
saved on its own (raw model output, 24 kHz) so each chunk can be checked, trimmed and re-taken separately.
usage: python gen_chunks.py <seed_offset> [ids...]      -> chunks/S<seed>/<id>_c<k>.wav
"""
import os, re, sys, json
THREADS = int(os.environ.get('MV_THREADS', '2'))
import numpy as np, torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
LANG = 'hi'; COND_EXAGGERATION = 0.5; EXAGGERATION = 0.45; CFG_WEIGHT = 0.6; TEMPERATURE = 0.55; CHUNK_MIN_CHARS = 26

def chunks(text):
    parts = [p.strip() for p in re.split(r'(?<=[,।?!])\s+', text) if p.strip()]
    out, cur = [], ''
    for p in parts:
        cur = f'{cur} {p}'.strip()
        if len(cur) >= CHUNK_MIN_CHARS:
            out.append(cur); cur = ''
    if cur:
        if out and len(cur) < 15: out[-1] += ' ' + cur
        else: out.append(cur)
    return out

if __name__ == '__main__':
    off = int(sys.argv[1]); want = sys.argv[2:]
    beats = json.load(open('beats.json'))
    man = {b['id']: chunks(b['hi']) for b in beats}
    json.dump(man, open('chunks.json', 'w'), ensure_ascii=False, indent=1)
    todo = []
    for w in want or list(man):                      # "id" or "id:k"
        i, _, k = w.partition(':')
        todo += [(i, int(k))] if k else [(i, kk) for kk in range(len(man[i]))]
    out = f'chunks/S{off}'; os.makedirs(out, exist_ok=True)
    torch.set_num_threads(THREADS)
    model = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    model.prepare_conditionals('voice_reference.wav', exaggeration=COND_EXAGGERATION)
    order = {b['id']: n for n, b in enumerate(beats)}
    for i, k in todo:
        dst = f'{out}/{i}_c{k}.wav'
        if os.path.exists(dst): continue
        torch.manual_seed(1000 + 100 * order[i] + k + 7919 * off)
        w = model.generate(man[i][k], language_id=LANG, exaggeration=EXAGGERATION, cfg_weight=CFG_WEIGHT, temperature=TEMPERATURE)
        ta.save(dst + '.tmp.wav', w, model.sr); os.replace(dst + '.tmp.wav', dst)
        print(f'done -> {dst} {w.shape[-1] / model.sr:.2f}s', flush=True)
    print('GEN_DONE', off, flush=True)
