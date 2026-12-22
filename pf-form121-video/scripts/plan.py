"""Shared plan for the Form 121 demo: geometry, fills, per-line events. Used by gen_src.py (builds the demo source video) and shots_121.py."""
import json, os
SC = 1700 / 596.04; PX = 110; TM = 520; PW = 1700; PH = int(round(842.52 * SC)); GAP = 50; FPS = 30
def X(x): return PX + x * SC
def Y(p, y): return TM + p * (PH + GAP) + y * SC
L = [l.strip() for l in open('/root/pf4/script.txt') if l.strip()]
DP = os.environ.get('DURS', '/root/pf4/durs.json')
D = json.load(open(DP)) if os.path.exists(DP) else [round(len(l) / 16.5 + 0.42, 2) for l in L]
NAME = 'RAHUL KUMAR SHARMA'; PAN = 'ABCDE1234F'
# fills: id -> (page, x0, y0, x1, y1 [pt], lines, size_px, style)   style: 'b' bold pen, 's' signature
FILL = {
 'f1': (0, 232, 133.3, 562, 156.1, [NAME], 36, 'b'),
 'f2': (0, 232, 156.1, 562, 178.8, ['H.NO. 12, GALI NO. 3, SHASTRI NAGAR,', 'JAIPUR, RAJASTHAN - 302016, INDIA'], 26, 'b'),
 'f3': (0, 232, 178.8, 562, 200.4, [PAN], 36, 'b'),
 'f4': (0, 232, 200.4, 562, 223.2, ['INDIVIDUAL'], 36, 'b'),
 'f5': (0, 232, 223.2, 562, 245.9, ['RESIDENT'], 36, 'b'),
 'f5a': (0, 304, 245.9, 562, 275.2, ['NO'], 38, 'b'),
 'f6': (0, 232, 275.2, 562, 296.8, ['rahul.sample@email.com'], 34, 'b'),
 'f7a': (0, 232, 303, 304, 333.4, ['+91'], 36, 'b'),
 'f7b': (0, 304, 303, 562, 333.4, ['98765 43210'], 36, 'b'),
 'f8': (0, 232, 333.4, 562, 359.5, ['2026-27'], 38, 'b'),
 'f9': (0, 342.2, 376.4, 562, 401.4, ['PF WITHDRAWAL', '(Balance of Provident Fund)'], 27, 'b'),
 'f10': (0, 342.2, 401.4, 562, 426.5, ['Rs. 1,80,000'], 38, 'b'),
 'f11a': (0, 342.2, 452.2, 562, 477.2, ['0'], 38, 'b'),
 'f11b': (0, 342.2, 477.2, 562, 502.9, ['0'], 38, 'b'),
 'f12': (0, 342.2, 502.9, 562, 528.5, ['Rs. 1,80,000'], 38, 'b'),
 'f13': (0, 342.2, 528.5, 562, 554.2, ['Rs. 3,80,000'], 38, 'b'),
 'ty1': (0, 142, 603.5, 196, 627.7, ['2025-26'], 30, 'b'),
 'ty2': (0, 142, 627.7, 196, 651.9, ['2024-25'], 30, 'b'),
 'nf1': (0, 196, 603.5, 376, 627.7, ['NOT FILED'], 34, 'b'),
 'nf2': (0, 196, 627.7, 376, 651.9, ['NOT FILED'], 34, 'b'),
 'd1': (0, 60, 684.5, 300, 706.5, [NAME], 32, 'b'),
 'd2': (0, 440, 684.5, 548, 706.5, [PAN], 32, 'b'),
 'd3': (1, 150, 62.5, 214, 77.5, ['2026-27'], 27, 'b'),
 'd4': (1, 84, 95, 160, 110, ['2026-27'], 27, 'b'),
 'pl': (1, 62, 160.5, 130, 182, ['JAIPUR'], 30, 'b'),
 'dt': (1, 62, 201, 135, 223, ['22-12-2026'], 28, 'b'),
 'sg': (1, 262, 158, 420, 196, ['Rahul Sharma'], 54, 's'),
 'nm': (1, 280, 201, 550, 223, [NAME], 32, 'b'),
}
ROW = lambda y0, y1, p=0: (p, 34, y0, 562, y1)
# per script line (1-based): centre target (page, y_pt), events [(frac, 'fill', id, secs) | (frac, 'scroll', (page, y_pt))], highlights [(rect, f_on, f_off, col)], pill, badge
B1 = ('PART A', 'Aapki details'); B2 = ('PART A', 'Income ki details'); B3 = ('PART A', 'Declaration + Sign'); B4 = ('PART B', 'EPFO ke liye')
FORM = {
 16: dict(at=(0, 150), ev=[(0.14, 'fill', 'f1', 1.6)], hl=[(ROW(133.3, 156.1), 0.1, 1)], pill='1. Name:  PAN card jaisa POORA naam', badge=B1),
 17: dict(at=(0, 167), ev=[(0.16, 'fill', 'f2', 3.0)], hl=[(ROW(156.1, 178.8), 0.1, 1)], pill='2. Address:  Makaan, Gali, Ilaaka, Zila, Rajya, PIN', badge=B1),
 18: dict(at=(0, 190), ev=[(0.2, 'fill', 'f3', 1.2)], hl=[(ROW(178.8, 200.4), 0.1, 1)], pill='3. PAN Number  (sabse zaroori)', badge=B1),
 19: dict(at=(0, 223), ev=[(0.3, 'fill', 'f4', 1.0), (0.74, 'fill', 'f5', 0.9)], hl=[(ROW(200.4, 223.2), 0.1, 0.56), (ROW(223.2, 245.9), 0.58, 1)], pill='4. Status: INDIVIDUAL   |   5. RESIDENT', badge=B1),
 20: dict(at=(0, 260), ev=[(0.68, 'fill', 'f5a', 0.5)], hl=[(ROW(245.9, 275.2), 0.1, 1)], pill='5(a). Umar 60+ hai?   Nahi: NO   |   Haan: YES', badge=B1),
 21: dict(at=(0, 304), ev=[(0.24, 'fill', 'f6', 1.6), (0.5, 'fill', 'f7b', 1.0), (0.8, 'fill', 'f7a', 0.5)], hl=[(ROW(275.2, 296.8), 0.1, 0.46), (ROW(296.8, 333.4), 0.48, 1)], pill='6. Email   |   7. Mobile  (Country Code +91)', badge=B1),
 22: dict(at=(0, 346), ev=[(0.8, 'fill', 'f8', 0.8)], hl=[(ROW(333.4, 359.5), 0.1, 1)], pill='8. Tax Year:  April 2026 - March 2027  =  2026-27', badge=B1),
 23: dict(at=(0, 400), ev=[], hl=[(ROW(359.5, 376.4), 0.12, 1, 'R')], pill=('Income wala hissa:  dhyaan se bharein', 'R'), badge=B2),
 24: dict(at=(0, 389), ev=[(0.42, 'fill', 'f9', 1.8)], hl=[(ROW(376.4, 401.4), 0.1, 1)], pill='9. Nature of income:  PF WITHDRAWAL', badge=B2),
 25: dict(at=(0, 414), ev=[(0.42, 'fill', 'f10', 1.0)], hl=[(ROW(401.4, 426.5), 0.1, 1)], pill='10. PF se nikalne wali rakam  (Passbook dekhein)', badge=B2),
 26: dict(at=(0, 465), ev=[(0.82, 'fill', 'f11a', 0.3), (0.9, 'fill', 'f11b', 0.3)], hl=[(ROW(426.5, 502.9), 0.1, 1)], pill='11. Kahin aur Form 121 diya?   Nahi: 0  aur  0', badge=B2),
 27: dict(at=(0, 515), ev=[(0.62, 'fill', 'f12', 1.0)], hl=[(ROW(502.9, 528.5), 0.1, 1)], pill='12.  =  10  +  11(b)', badge=B2),
 28: dict(at=(0, 541), ev=[(0.78, 'fill', 'f13', 1.0)], hl=[(ROW(528.5, 554.2), 0.1, 1)], pill='13. Saal ki KUL income  (Salary + Byaaj + PF)', badge=B2),
 29: dict(at=(0, 603), ev=[(0.3, 'fill', 'ty1', 0.5), (0.38, 'fill', 'ty2', 0.5), (0.72, 'fill', 'nf1', 0.5), (0.82, 'fill', 'nf2', 0.5)], hl=[(ROW(554.2, 651.9), 0.1, 1)], pill='14. Pichhle 2 saal ka ITR   |   Nahi bhara: NOT FILED', badge=B2),
 30: dict(at=(0, 700), ev=[(0.2, 'fill', 'd1', 1.0), (0.36, 'fill', 'd2', 0.7), (0.56, 'scroll', (1, 85)), (0.72, 'fill', 'd3', 0.4), (0.83, 'fill', 'd4', 0.4)],
          hl=[(ROW(684, 712), 0.1, 0.54), (ROW(50, 114, 1), 0.68, 1)], pill='Declaration:  Naam  +  PAN  +  Tax Year (2 jagah)', badge=B3),
 31: dict(at=(1, 190), ev=[(0.1, 'fill', 'pl', 0.5), (0.26, 'fill', 'dt', 0.6), (0.44, 'fill', 'sg', 0.9), (0.7, 'fill', 'nm', 0.8)], hl=[(ROW(156, 230, 1), 0.08, 1)], pill='Place  |  Date  |  SIGNATURE  |  Name', badge=B3),
 32: dict(at=(1, 375), ev=[], hl=[((1, 34, 254, 562, 520), 0.15, 1, 'R')], pill=('PART B:  KHAALI chhodein  (EPFO bharega)', 'R'), badge=B4),
}
PRE = dict(TOP=(0.0, 4.9), SCAN=(5.0, 12.9), OVB=(13.0, 17.9))     # fixed opening segments of the demo video (seconds)
T0 = 18.0
def seg_times():
    t = T0; o = {}
    for n in sorted(FORM): o[n] = (t, t + D[n - 1]); t += D[n - 1] + 0.2
    o['OVF'] = (t + 0.1, t + 5.0); return o
OVW = 540; OVX = [110, 690, 1270]; OVY = 104        # overview layout: three pages side by side
def OVR(p, x0, y0, x1, y1):
    s = OVW / 596.04; return (OVX[p] + x0 * s, OVY + y0 * s, OVX[p] + x1 * s, OVY + y1 * s)
