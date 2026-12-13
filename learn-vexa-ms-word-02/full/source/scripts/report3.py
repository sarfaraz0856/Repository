# voice_qc_report.tsv for v3: final source take, similarity, cleaned duration, edits, large-v3-turbo transcript
import json, os, re
D = os.path.dirname(os.path.abspath(__file__))
beats = json.load(open(f'{D}/beats.json')); sel = json.load(open(f'{D}/final_sel.json')); src = json.load(open(f'{D}/src.json'))
rep = json.load(open(f'{D}/clean_report.json')); asr = json.load(open(f'{D}/asr_clean.json'))
def sim(bid, path):
    tag = os.path.dirname(path)[4:].rsplit('_', 1)[0]
    f = f'{D}/qc{tag}.json'
    if not os.path.exists(f): return ''
    v = json.load(open(f)).get(bid); return v.get('sim', '') if isinstance(v, dict) else ''
rows = ['id\ttake\tspeaker_similarity\tduration_before_s\tduration_clean_s\tmuted_regions\tpause_shortened_s\ttranscript_large_v3_turbo']
for b in beats:
    k = b['id']; take = src.get(k, sel[k]); r = rep[k]
    mu = '; '.join(f"{a}-{c}" for a, c in r['mutes']) or '-'
    rows.append(f"{k}\t{take}\t{sim(k, take)}\t{r['d0']}\t{r['d1']}\t{mu}\t{r['pause_cut']}\t{asr[k]['asr']}")
open(f'{D}/voice_qc_report_v3.tsv', 'w').write('\n'.join(rows) + '\n'); print(len(rows) - 1, 'rows')
