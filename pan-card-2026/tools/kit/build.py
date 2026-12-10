"""Upload kit builder (Service Queries): title / description / tags / thumbnail notes / pinned comment / upload checklist
plus the research summary, from one config module per video (apply.py, download.py, status.py, correction.py).
  python build.py <apply|download|status|correction> <out.txt> [<out.html>]     (the .html is the A4 kit; turn it into a PDF with ../text_st/pdf.js)
The description is written in Roman Hinglish on purpose: that is how people search these topics on YouTube, and it keeps the
text inside YouTube's 5000 limit even if Hindi letters are counted as bytes (asserted below as UTF-8 bytes)."""
import html, importlib, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
C = importlib.import_module(sys.argv[1])
bl = lambda s: len(s.encode('utf-8'))

assert len(C.TITLE) <= 100, len(C.TITLE)
assert all(len(a) <= 100 for a in C.ALT), [len(a) for a in C.ALT]
assert len(C.TAGS) <= 500, len(C.TAGS)
assert '2026' not in C.TITLE + C.TAGS + ''.join(C.ALT)
description = (C.DESC_TOP + "\n\n🔗 Official links\n" + "\n".join("• " + l for l in C.LINKS)
    + "\n\n" + "\n".join("▶ " + r for r in C.RELATED)
    + "\n\n⏱ Chapters\n" + "\n".join(f"{a} {b}" for a, b in C.CHAP)
    + f"\n\n✅ {C.STEPS_HEAD}\n" + "\n".join((f"{i}. {s}" if C.STEPS_NUM else "• " + s) for i, s in enumerate(C.STEPS, 1))
    + "\n\n❓ FAQ\n" + "\n".join(f"Q. {q}\n{a}" for q, a in C.FAQ)
    + "\n\n" + C.NOTE + "\n\n" + "\n".join(C.AI) + "\n\nLike, share aur subscribe karein – Service Queries\n\n" + C.HASH)
print('title', len(C.TITLE), 'chars; alts', [len(a) for a in C.ALT], '; tags', len(C.TAGS), 'chars; description', len(description), 'chars /', bl(description), 'bytes')
assert bl(description) <= 5000, bl(description)

H = "-" * 52
NUM = not isinstance(C.KW[0], str)   # a kit without keyword numbers lists the search phrases only
kw = "\n".join(f"• {k} – {v:,} | {c}" + (f" | बढ़त {g}" if g else "") for k, v, c, g in C.KW) if NUM else "\n".join("• " + k for k in C.KW)
txt = (f"{C.NAME} – अपलोड किट (Service Queries)\n" + "=" * 52
    + "\n\nटाइटल (रिसर्च के हिसाब से – यही लगाएं)\n" + C.TITLE
    + "\n\nटाइटल के और ऑप्शन\n" + "\n".join("• " + a for a in C.ALT)
    + f"\n\n{H}\nडिस्क्रिप्शन (पूरा कॉपी करके पेस्ट करें)\n{H}\n" + description
    + f"\n\n{H}\nटैग (कॉपी करके पेस्ट करें)\n{H}\n" + C.TAGS
    + f"\n\n{H}\nथंबनेल\n{H}\n" + "\n".join(f"{n}\n  लिखा है: {tag} | {big} | {strip}\n  क्यों: {why}" for n, tag, big, strip, why in C.THUMB)
    + f"\n\n{H}\nपिन करने वाला कमेंट\n{H}\n" + C.PIN
    + f"\n\n{H}\nअपलोड करते समय\n{H}\n" + "\n".join("☐ " + u for u in C.UPLOAD)
    + f"\n\n{H}\n{getattr(C, 'FIND_HEAD', 'रिसर्च में क्या मिला (YouTube India, दिसंबर 2026)')}\n{H}\n" + "\n".join(f"{i}. {f}" for i, f in enumerate(C.FIND, 1))
    + ("\n\nकीवर्ड (हर महीने की सर्च – अंदाज़ा | कॉम्पिटिशन 0 से 100)\n" if NUM else "\n\nलोग ये टॉपिक ऐसे सर्च करते हैं (सर्च के नंबर इस बार नहीं मिल पाए)\n") + kw
    + "\n\n" + getattr(C, 'TOP_HEAD', "इस टॉपिक के ऊपर आने वाले वीडियो के टाइटल") + "\n" + "\n".join("• " + (t if isinstance(t, str) else f"{t[1]} – {t[0]}, {t[2]} व्यू, {t[3]}, {t[4]}") for t in C.TOP) + "\n")
open(sys.argv[2], 'w', encoding='utf-8').write(txt)

if len(sys.argv) > 3:   # A4 kit as HTML (-> PDF with pdf.js); must sit next to the thumbnail jpgs
    e = html.escape; br = lambda s: e(s).replace("\n", "<br>")
    if NUM:
        kwh = ("<h3>कीवर्ड – YouTube India</h3><table><tr><th>कीवर्ड</th><th class=n>हर महीने सर्च (अंदाज़ा)</th><th class=n>कॉम्पिटिशन (0–100)</th><th class=n>पिछले महीने बढ़त</th></tr>"
               + "".join(f"<tr><td>{e(k)}</td><td class=n>{v:,}</td><td class=n>{c}</td><td class=n>{e(g) or '–'}</td></tr>" for k, v, c, g in C.KW) + "</table>")
    else:
        kwh = "<h3>लोग ये टॉपिक ऐसे सर्च करते हैं</h3><ul>" + "".join(f"<li>{e(k)}</li>" for k in C.KW) + "</ul>"
    if isinstance(C.TOP[0], str):
        top = "<ul>" + "".join(f"<li>{e(t)}</li>" for t in C.TOP) + "</ul>"
    else:
        top = ("<table><tr><th>चैनल</th><th>टाइटल</th><th class=n>व्यू</th><th class=n>कब आया</th><th class=n>लंबाई</th></tr>"
               + "".join(f"<tr><td>{e(ch)}</td><td>{e(t)}</td><td class=n>{e(v)}</td><td class=n>{e(d)}</td><td class=n>{e(l)}</td></tr>" for ch, t, v, d, l in C.TOP) + "</table>")
    toph = f"<h3>{e(getattr(C, 'TOP_HEAD', 'इस टॉपिक के ऊपर आने वाले वीडियो'))}</h3>{top}"
    th = "".join(f"<div class=th><img src='{C.THUMB_FILE.format(i=i)}'><b>{e(n)}</b><p>{e(why)}</p></div>" for i, (n, tag, big, strip, why) in enumerate(C.THUMB, 1))
    doc = f"""<!doctype html><meta charset=utf8><title>{e(C.NAME_EN)} – Upload Kit</title><style>
@font-face{{font-family:P;font-weight:400;src:url(FONTS/poppins-devanagari-400-normal.woff2) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF}}
@font-face{{font-family:P;font-weight:400;src:url(FONTS/poppins-latin-400-normal.woff2) format('woff2')}}
@font-face{{font-family:P;font-weight:700;src:url(FONTS/poppins-devanagari-700-normal.woff2) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF}}
@font-face{{font-family:P;font-weight:700;src:url(FONTS/poppins-latin-700-normal.woff2) format('woff2')}}
@page{{size:A4;margin:15mm 14mm}}
*{{box-sizing:border-box}} body{{font-family:P,sans-serif;font-size:10.2pt;line-height:1.55;color:#14213d;margin:0}}
h1{{font-size:19pt;margin:0 0 2pt;line-height:1.25}} .sub{{color:#5b6475;margin:0 0 10pt;font-size:9.5pt}}
h2{{font-size:12.5pt;margin:15pt 0 5pt;padding:3pt 9pt;background:#FFF0B8;border-left:5pt solid #F28C1E;break-after:avoid}}
h3{{font-size:10.5pt;margin:9pt 0 3pt;break-after:avoid}}
p{{margin:3pt 0}} ol,ul{{margin:3pt 0 3pt 16pt;padding:0}} li{{margin:2pt 0}}
.box{{border:1pt solid #e3d9b5;background:#fffdf3;border-radius:5pt;padding:7pt 10pt;margin:4pt 0;white-space:pre-wrap;word-break:break-word;font-size:9.4pt;line-height:1.5}}
.title{{font-weight:700;font-size:12pt;white-space:normal}}
table{{border-collapse:collapse;width:100%;font-size:9pt;margin:4pt 0}} th,td{{border:.6pt solid #d9d2b8;padding:3pt 6pt;text-align:left;vertical-align:top}}
th{{background:#0B1B3A;color:#fff;font-weight:700}} td.n,th.n{{text-align:right;white-space:nowrap}} tr{{break-inside:avoid}}
.ths{{display:flex;gap:8pt}} .th{{flex:1;font-size:8.6pt;line-height:1.4;break-inside:avoid}} .th img{{width:100%;border-radius:4pt;border:.6pt solid #d9d2b8;display:block;margin-bottom:3pt}} .th p{{margin:1pt 0;color:#3c4658}}
.small{{font-size:8.6pt;color:#5b6475}} a{{color:#14213d}}
</style>
<h1>{e(C.NAME_EN)} – अपलोड किट</h1><p class=sub>Service Queries • {e(getattr(C, 'SUB', 'YouTube रिसर्च (India), दिसंबर 2026'))} • वीडियो: {e(C.LENGTH)}, Hindi</p>
<h2>1. रिसर्च में क्या मिला</h2><ol>{"".join(f"<li>{e(f)}</li>" for f in C.FIND)}</ol>
{kwh}
{toph}
<p class=small>{e(C.RESEARCH_NOTE)}</p>
<h2>2. टाइटल</h2><div class="box title">{e(C.TITLE)}</div><p class=small>{len(C.TITLE)} अक्षर (लिमिट 100)। शुरू के 60 अक्षरों में मेन कीवर्ड आ जाता है।</p>
<h3>और ऑप्शन</h3><ul>{"".join(f"<li>{e(a)}</li>" for a in C.ALT)}</ul>
<h2>3. थंबनेल</h2><div class=ths>{th}</div>
<h2>4. डिस्क्रिप्शन</h2><div class=box>{br(description)}</div><p class=small>ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डालने हैं। कॉपी-पेस्ट के लिए साथ की .txt फाइल यूज़ करें। डिस्क्रिप्शन रोमन हिंग्लिश में इसलिए है क्योंकि लोग ऐसे ही सर्च करते हैं, और YouTube की 5000 वाली लिमिट में हिंदी के अक्षर ज़्यादा जगह ले सकते हैं ({bl(description):,} / 5,000)।</p>
<h2>5. टैग</h2><div class=box>{e(C.TAGS)}</div><p class=small>{len(C.TAGS)} अक्षर (लिमिट 500)। ज़्यादा सर्च वाले कीवर्ड पहले रखे हैं।</p>
<h2>6. पिन करने वाला कमेंट</h2><div class=box>{e(C.PIN)}</div>
<h2>7. अपलोड करते समय</h2><ul>{"".join(f"<li>{e(u)}</li>" for u in C.UPLOAD)}</ul>
<h2>8. किट में क्या क्या है</h2><ul><li>वीडियो (.mp4)</li><li>3 थंबनेल (.jpg)</li><li>टाइटल / डिस्क्रिप्शन / टैग (.txt)</li><li>सबटाइटल: Hindi (.srt) और English (.srt)</li><li>ये किट (.pdf)</li></ul>
<p class=small>{e(C.FACT_NOTE)}</p>"""
    open(sys.argv[3], 'w', encoding='utf-8').write(doc)
