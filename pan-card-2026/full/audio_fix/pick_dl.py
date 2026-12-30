"""e-PAN download / PAN status videos: per comma-chunk, pick the cleanest take, trim leftover tail noise, verify with ASR.
Takes: kit/voice_<P>/line_NNN.wav (first take) + kit/voice_<P>c/NNN_<k>.wav (extra takes of re-done lines).
Writes kit/voice_<P>f/line_NNN.wav.   [PFX=st] python pick_dl.py [n,n,...]     (P = dl by default, st = status video)"""
import os, sys, glob, numpy as np, soundfile as sf
from chunkq import chunks, split, score, SP
from tailfix import speech_end, VOW
from qa_sk import sim
K = SP + '/kit'
P = os.environ.get('PFX', 'dl')
texts = [l.strip() for l in open(f'{K}/{P}_text.txt') if l.strip()]
only = set(int(x) for x in sys.argv[1].split(',')) if len(sys.argv) > 1 else None
from faster_whisper import WhisperModel
m = WhisperModel(os.environ.get("ASR_MODEL", "large-v3-turbo"), device="cpu", compute_type="int8", cpu_threads=4)
def asr(x, sr):
    y = np.interp(np.linspace(0, len(x) - 1, int(len(x) * 16000 / sr)), np.arange(len(x)), x).astype(np.float32)
    segs, _ = m.transcribe(y, language="hi", beam_size=5, condition_on_previous_text=False,
        initial_prompt="पैन कार्ड, ई पैन, आधार, ओ टी पी, एक्नॉलेजमेंट नंबर, पीडीएफ, डाउनलोड, प्रोटियन, कैप्चा, वैलिडेट, जी एस टी एन, यू पी आई, इंस्टेंट ई पैन, स्टेटस, एस एम एस, स्पीड पोस्ट, ट्रैकिंग नंबर, इंडिया पोस्ट, हेल्पलाइन")
    t = ' '.join(s.text.strip() for s in segs)
    if P in ('nb', 'nc'):   # SBI net banking video
        for lat, dev in (('1800 1234', 'वन एट डबल ज़ीरो, वन टू थ्री फोर'), ('1800 2100', 'वन एट डबल ज़ीरो, टू वन डबल ज़ीरो'), ('18001234', 'वन एट डबल ज़ीरो, वन टू थ्री फोर'), ('18002100', 'वन एट डबल ज़ीरो, टू वन डबल ज़ीरो'),
                         ('180', 'एक सौ अस्सी'), ('20', 'बीस'), ('SBI', 'एस बी आई'), ('ATM', 'ए टी एम'), ('QR', 'क्यू आर'), ('YONO', 'योनो'), ('Yono', 'योनो')):
            t = t.replace(lat, dev)
    if P == 'ad':   # Aadhaar address update video
        for lat, dev in (('U-I-D-A-I', 'यू आई डी ए आई'), ('UIDAI', 'यू आई डी ए आई'), ('SRN', 'एस आर एन'), ('JPG', 'जे पी जी'), ('PNG', 'पी एन जी'), ('1947', 'वन नाइन फोर सेवन'), ('75', 'पचहत्तर'),
                         ('play store', 'प्ले स्टोर'), ('Play Store', 'प्ले स्टोर'), ('app store', 'ऐप स्टोर'), ('App Store', 'ऐप स्टोर'), ('request', 'रिक्वेस्ट'), ('submit', 'सबमिट'),
                         ('acknowledgement', 'एक्नॉलेजमेंट'), ('slip', 'स्लिप'), ('family member', 'फैमिली मेंबर'), ('address update', 'एड्रेस अपडेट'), ('head of family method', 'हेड ऑफ फैमिली मेथड'),
                         ('face authentication', 'फेस ऑथेंटिकेशन'), ('track', 'ट्रैक'), ('Help', 'हेल्प'), ('PIN', 'पिन')):
            t = t.replace(lat, dev)
    if P == 'tc':   # CSC ID / TEC certificate video
        for lat, dev in (('T.E.C.', 'टी ई सी'), ('T-E-C', 'टी ई सी'), ('TEC', 'टी ई सी'), ('C.S.C.', 'सी एस सी'), ('C-S-C', 'सी एस सी'), ('CSC', 'सी एस सी'),
                         ('CCE', 'सी सी ई'), ('VLE', 'वी एल ई'), ('FAQ', 'एफ ए क्यू'), ('GST', 'जी एस टी'), ('ID', 'आई डी'), ('1300', 'तेरह सौ'),
                         ('50%', 'फिफ्टी परसेंट'), ('50', 'पचास'), ('40', 'चालीस'), ('10', 'दस'), ('18', 'अठारह'), ('24', 'चौबीस'), ('48', 'अड़तालीस'), ('5', 'पाँच')):
            t = t.replace(lat, dev)
    if P == 'pm':   # PAN apply on mobile video
        for lat, dev in (('e-KYC', 'ई के वाई सी'), ('eKYC', 'ई के वाई सी'), ('E-KYC', 'ई के वाई सी'), ('KYC', 'के वाई सी'), ('e-Sign', 'ई साइन'), ('eSign', 'ई साइन'), ('E-Sign', 'ई साइन'), ('e-sign', 'ई साइन'),
                         ('e-PAN', 'ई पैन'), ('E-PAN', 'ई पैन'), ('ePAN', 'ई पैन'), ('PAN', 'पैन'), ('A.O.', 'ए ओ'), ('AO', 'ए ओ'), ('ID', 'आई डी'), ('Protean', 'प्रोटियन'),
                         ('2026', 'दो हज़ार छब्बीस'), ('101', 'एक सौ एक'), ('300', 'तीन सौ'), ('93', 'नाइंटी थ्री'), ('66', 'छियासठ'), ('50', 'पचास'), ('15', 'पंद्रह'), ('90', 'नब्बे'),
                         ('10वीं', 'दसवीं'), ('10वी', 'दसवीं'), ('1 अप्रैल', 'एक अप्रैल'), ('3 दिन', 'तीन दिन'), ('2 वीक', 'दो वीक'), ('3 महीने', 'तीन महीने'), ('3 टाइप', 'तीन टाइप'), ('4 पार्ट', 'चार पार्ट'), ('5 रुपये', 'पांच रुपये'), ('2 पैन', 'दो पैन')):
            t = t.replace(lat, dev)
    for lat, dev in (('OTP', 'ओ टी पी'), ('PDF', 'पी डी एफ' if P in ('cs', 'ad', 'tc', 'pm') else 'पीडीएफ'), ('JPEG', 'जे पी ई जी'), ('JPG', 'जे पी ई जी'), ('DPI', 'डी पी आई'), ('KB', 'के बी'), ('kb', 'के बी'), ('e-PAN', 'ई पैन'), ('PAN', 'पैन'), ('UPI', 'यू पी आई'), ('GSTN', 'जी एस टी एन'), ('NSDL', 'एन एस डी एल'), ('UTI', 'यू टी आई'), ('ID', 'आईडी'), ('SMS', 'एस एम एस'), ('PTN', 'पी टी एन'), ('TAN', 'टैन'), ('option', 'ऑप्शन'), ('reprint', 'रीप्रिंट'), ('DSC', 'डी एस सी'), ('e-KYC', 'ई केवाईसी'), ('KYC', 'केवाईसी'), ('CR-01', 'सी आर ज़ीरो वन'), ('CR01', 'सी आर ज़ीरो वन'), ('CR 01', 'सी आर ज़ीरो वन'), ('e-Sign', 'ई साइन'), ('Protean', 'प्रोटियन'), ('Instant', 'इंस्टेंट')):
        t = t.replace(lat, dev)   # the recogniser sometimes writes abbreviations in Latin letters
    for num, dev in (('959', 'नाइन हंड्रेड फिफ्टी नाइन'), ('57575', 'फाइव सेवन फाइव सेवन फाइव' if P == 'st' else 'पांच सात पांच सात पांच'), ('8.26', 'आठ रुपये छब्बीस'), ('2026', 'दो हज़ार छब्बीस'), ('10वीं', 'दसवीं'), ('200', 'दो सौ'), ('300', 'तीन सौ'), ('1,011', 'एक हज़ार ग्यारह'), ('1011', 'एक हज़ार ग्यारह'), ('101', 'एक सौ एक'), ('107', 'एक सौ सात'), ('72', 'बहत्तर'), ('66', 'छियासठ'), ('50', 'पचास'), ('1996', 'उन्नीस सौ छियानवे'), ('30', 'तीस'), ('15', 'पंद्रह'), ('12', 'बारह'), ('10', 'दस'), ('04', 'ज़ीरो चार'), ('26', 'छब्बीस'), ('8', 'आठ'), ('6', 'छह'), ('3', 'तीन'), ('2', 'दो'), ('1', 'एक')):
        t = t.replace(num, dev)   # ... and numbers as digits
    return t
os.makedirs(f'{K}/voice_{P}f', exist_ok=True)
for n, text in enumerate(texts, 1):
    if only and n not in only: continue
    ch = chunks(text); cands = []
    for rep, p in enumerate([f'{K}/voice_{P}/line_{n:03d}.wav'] + sorted(glob.glob(f'{K}/voice_{P}c/{n:03d}_*.wav'))):
        if not os.path.exists(p): continue
        a, sr = sf.read(p, dtype='float32'); ref = np.sqrt((a[np.abs(a) > 0.02] ** 2).mean())
        sg = split(a, sr)
        if len(sg) != len(ch): print(n, 'cand', rep, 'chunk count mismatch', len(sg), len(ch)); continue
        cands.append((rep, a, sr, ref, sg))
    pieces = []; ok = True; info = []
    for k, ct in enumerate(ch):
        opts = []
        for rep, a, sr, ref, sg in cands:
            s, e = sg[k]; x = a[s:e].copy(); L = len(x) / sr
            se, lvl, o = speech_end(x, sr, ref)
            allow = 0.07 if ct.rstrip(' ,।?!')[-1] in VOW else 0.20
            cut = None
            if se is not None and L - se > allow + 0.22:
                f0 = int((se + allow) * 100); tl = lvl[f0:]
                if (tl > -45).sum() * 0.01 >= 0.12: cut = se + allow
            if cut:
                nn = int(cut * sr); f = int(0.035 * sr); x = x[:nn]; x[-f:] *= 0.5 * (1 + np.cos(np.linspace(0, np.pi, f)))
            sc = score(x, sr, ref)
            opts.append(dict(rep=rep, x=x, sr=sr, dur=len(x) / sr, bad=sc['bad'], cut=(L - cut) if cut else 0))
        exp = len(ct) / 14.5
        med = np.median([o['dur'] for o in opts]) if len(opts) > 1 else exp
        for o in opts: o['pen'] = o['bad'] + abs(o['dur'] / med - 1) * 2 + o['cut'] * 0.3
        chosen = None
        for o in sorted(opts, key=lambda o: o['pen']):
            t = asr(o['x'], o['sr']); r = sim(ct, t); o['asr'] = t; o['r'] = r
            if r >= 0.86: chosen = o; break
        if chosen is None:
            ok = False; good = [o for o in opts if o.get('r', 0) >= 0.6]
            chosen = (min(good, key=lambda o: o['pen']) if good else max(opts, key=lambda o: o.get('r', 0))) if opts else None
        if chosen is None: break
        if chosen['bad'] >= 0.3 or abs(chosen['dur'] / exp - 1) > 0.45: ok = False
        info.append(f"   c{k} take{chosen['rep']} dur={chosen['dur']:.2f}/{exp:.2f} bad={chosen['bad']} cut={chosen['cut']:.2f} r={chosen['r']:.2f} | {ct} => {chosen['asr']}")
        pieces += [chosen['x'], np.zeros(int(0.14 * chosen['sr']), np.float32)]
    if not pieces: print('NONE', n, 'NO CANDIDATES'); continue
    out = np.concatenate(pieces[:-1]); sf.write(f'{K}/voice_{P}f/line_{n:03d}.wav', out, sr, subtype='PCM_16')
    print(('OK  ' if ok else 'WEAK'), n, f'{len(out) / sr:.2f}s', len(cands), 'cands |', text); print('\n'.join(info), flush=True)
