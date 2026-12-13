# map: id -> {take_name: path} for all generated takes
import os, glob, json
D = os.path.dirname(os.path.abspath(__file__))
def all_takes():
    m = {}
    for d in sorted(glob.glob(f'{D}/out_*')):
        name = os.path.basename(d)[4:]; tag, b = name.rsplit('_', 1)
        idf = f'{D}/batches/{b}.ids'
        if not os.path.exists(idf): continue
        ids = open(idf).read().split()
        for i, bid in enumerate(ids):
            p = f'{d}/line_{i + 1:03d}.wav'
            if os.path.exists(p): m.setdefault(bid, {})[tag] = p
    return m
if __name__ == '__main__':
    import sys
    m = all_takes(); sel = json.load(open(f'{D}/final_sel.json'))
    for bid in sys.argv[1:]:
        for t, p in m[bid].items():
            if os.path.relpath(p, D) != sel[bid]: print(f'{bid}@{t}={p}')
