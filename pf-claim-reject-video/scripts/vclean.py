"""Light clean-up of a generated chunk (replacement for the lost helper): drops short stray sound islands surrounded by silence."""
import numpy as np
def clean_checked(wm, w, sr): return w, [], None, None
def drop_islands(w, sr, thr_db=-40, max_len=0.13, min_gap=0.22):
    hop = sr // 100; n = len(w) // hop
    if n < 30: return w, []
    db = 20 * np.log10(np.sqrt(np.mean(w[:n * hop].reshape(n, hop) ** 2, axis=1)) + 1e-9); on = db > thr_db
    runs = []; i = 0
    while i < n:
        j = i
        while j < n and on[j] == on[i]: j += 1
        runs.append((bool(on[i]), i, j)); i = j
    rem = []; w = w.copy()
    for k, (act, a, b) in enumerate(runs):
        if not act or (b - a) * 0.01 > max_len: continue
        left = runs[k - 1] if k > 0 else None; right = runs[k + 1] if k + 1 < len(runs) else None
        lg = (left[2] - left[1]) * 0.01 if left else 9; rg = (right[2] - right[1]) * 0.01 if right else 9
        if lg >= min_gap and rg >= min_gap: w[a * hop:b * hop] = 0; rem.append((a * 0.01, b * 0.01))
    return w, rem
