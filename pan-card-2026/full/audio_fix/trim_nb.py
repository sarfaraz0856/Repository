"""Manual clean-ups on top of pick_dl.py (PFX=nb) for the SBI Net Banking registration video (run after the last pick).
Three lines are whole takes chosen by hand after transcribing every take: 53 (voice_nbc/053_2.wav),
60 (voice_nbc/060_1.wav - the picker kept a take that slurred one word) and
79 (voice_nbc/079_1.wav - the only takes of the toll-free numbers that were said completely); line 80 is the
whole first take (voice_nb/line_080.wav), because the picker cut it inside the last word.
Line 37 is spliced by hand: first sentence from voice_nb/line_037.wav (0.00-1.82 s, the only take that says
'real site' cleanly), 0.30 s of silence, then the picker's second sentence (from 2.14 s of its output):
   python trim_nb.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR).
CUTS lists, per line, the parts of voice_nbf/line_NNN.wav that are kept; everything else is a stray
sound or a noisy tail after the sentence (the ASR text of every line below is complete, so nothing
spoken is lost).
A .orig copy of each line is kept so the script can be re-run safely. If a line is picked again,
delete its .orig first (the cut times belong to the take that was scanned)."""
import os, shutil, sys
import numpy as np, soundfile as sf
K = sys.argv[1]

def fade(a, sr, ms=12):
    n = int(sr * ms / 1000); a = a.copy(); r = np.linspace(0, 1, n, dtype=np.float32)
    a[:n] *= r; a[-n:] *= r[::-1]; return a

def keep(src, dst, parts, tail=0.0, gap=0.0):
    a, sr = sf.read(src, dtype='float32')
    out = []
    for s, e in parts:   # gap = digital silence between kept parts (build_timeline.py reads >= 0.11 s as a chunk boundary)
        out += [fade(a[int(s * sr):int(e * sr) if e else len(a)], sr), np.zeros(int(gap * sr), np.float32)]
    out[-1] = np.zeros(int(tail * sr), np.float32)
    sf.write(dst, np.concatenate(out), sr); print(dst.split('/')[-1], round(sum(len(o) for o in out) / sr, 2), 's')

# tail noise found by scan_lines.py (every other line was clean); cut = last recognised word + 0.16 s
CUTS = {
    9:   [(0.0, 4.88)],   # ends 4.72, -23 dB island 5.10-5.45 (dur 5.48)
    12:  [(0.0, 2.72)],   # ends 2.56, -32 dB island 2.80-3.05 (dur 3.11)
    19:  [(0.0, 4.16)],   # ends 4.00, -23 dB island 4.30-4.60 (dur 4.63)
    23:  [(0.0, 4.03)],   # speech ends 3.95, -33 dB tail to 4.11
    45:  [(0.0, 5.56)],   # ends 5.40, -15 dB island 5.65-5.95 (dur 5.97)
    59:  [(0.0, 3.12)],   # speech ends 3.05, -33 dB island 3.50-3.70 (dur 3.75)
    64:  [(0.0, 3.24)],   # ends 3.08, -30 dB island 3.40-3.70 (dur 3.71)
    78:  [(0.0, 6.64)],   # ends 6.48, -15 dB blip 6.90-7.00 (dur 7.04)
    80:  [(0.0, 3.13)],   # whole first take; last word ends 3.10, -36 dB noise 3.40-3.65
}
# The after-login part (pick_dl.py with PFX=nc, lines numbered from 1 in voice_ncf). Two lines are whole takes chosen
# by hand: 21 (voice_nc/line_021.wav - the only take that says "all transactions" clearly) and 30 (voice_ncc/030_2.wav).
CUTS_NC = {
    5:   [(0.0, 2.68)],                # ends 2.52, noise rising from -41 to -29 dB over 2.80-3.38
    8:   [(0.0, 2.20), (2.85, 5.28)],  # -21 dB stray sound 2.30-2.60 between the sentences; blip 5.40-5.55 after the end (5.12)
    30:  [(0.0, 2.10)],                # ends 1.94, noise rising to -28 dB up to 2.91
}
# The two PAN-apply Shorts (pick_dl.py with PFX=sh). Whole takes chosen by hand after transcribing every take:
# 1 (voice_shc/001_2), 6 (006_2), 7 (007_1), 12 (012_1), 13 (013_2), 14 (014_2).
CUTS_SH = {
    6:   [(0.0, 4.68)],   # ends 4.52, -20 dB sound after it (dur 4.98)
    13:  [(0.0, 3.42)],   # ends 3.26, 1.4 s of low noise after it
    14:  [(0.0, 4.23)],   # ends 4.18, stray syllable 4.25-4.55
}
for d, cuts, gap in (('voice_nbf', CUTS, 0.0), ('voice_ncf', CUTS_NC, 0.3), ('voice_shf', CUTS_SH, 0.0)):
    for n, parts in cuts.items():
        f = f'{K}/{d}/line_{n:03d}.wav'
        if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
        keep(f + '.orig', f, parts, gap=gap)
