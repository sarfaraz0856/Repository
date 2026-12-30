"""A4 audio-audit report for the CSC ID (TEC) video.
   python3 csc_audio_report.py <turbo.jsonl> <medium.jsonl> <out.html>      (then tools/text_st/pdf.js -> PDF)
The two .jsonl files are the per-line results of the audit (two speech-recognition models + signal figures).
All other numbers below were measured on 30 December 2026 on the delivered file and on the re-mixed file.
"""
import html, json, sys

T = {json.loads(l)["n"]: json.loads(l) for l in open(sys.argv[1], encoding="utf-8")}
M = {json.loads(l)["n"]: json.loads(l) for l in open(sys.argv[2], encoding="utf-8")}
e = html.escape
FIXED = {11: "\"बंद है\" क्लियर वाले टेक से बदला", 54: "\"बंद है\" क्लियर वाले टेक से बदला"}
NOTE = {5: "साइट का एड्रेस बोलने से पहले 1.2 सेकंड का पॉज़ – नॉर्मल"}

rows = []
for n in sorted(T):
    t = T[n]
    st = "ठीक किया" if n in FIXED else "ठीक"
    cls = "fx" if n in FIXED else "ok"
    rows.append(f"<tr><td class=n>{n}</td><td class=n>{t['dur']:.1f} s</td><td class=n>{t['rms']:.1f} dB</td><td class=n>{t['f0']} Hz</td>"
                f"<td class={cls}>{st}</td><td>{e(FIXED.get(n) or NOTE.get(n) or '')}</td></tr>")
half = (len(rows) + 1) // 2
tbl = lambda rs: ("<table class=lines><tr><th class=n>लाइन</th><th class=n>लंबाई</th><th class=n>लेवल</th><th class=n>पिच</th><th>रिज़ल्ट</th><th>नोट</th></tr>"
                  + "".join(rs) + "</table>")
lv = [T[n]["rms"] for n in T]; f0 = [T[n]["f0"] for n in T]

H = f"""<!doctype html><meta charset=utf-8><title>CSC ID (TEC) video - audio audit</title><style>
@font-face{{font-family:P;font-weight:400;src:url(FONTS/poppins-devanagari-400-normal.woff2) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF}}
@font-face{{font-family:P;font-weight:400;src:url(FONTS/poppins-latin-400-normal.woff2) format('woff2')}}
@font-face{{font-family:P;font-weight:700;src:url(FONTS/poppins-devanagari-700-normal.woff2) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF}}
@font-face{{font-family:P;font-weight:700;src:url(FONTS/poppins-latin-700-normal.woff2) format('woff2')}}
@page{{size:A4;margin:15mm 14mm}}
*{{box-sizing:border-box}} body{{font-family:P,sans-serif;font-size:10.2pt;line-height:1.55;color:#14213d;margin:0}}
h1{{font-size:19pt;margin:0 0 2pt;line-height:1.25}} .sub{{color:#5b6475;margin:0 0 10pt;font-size:9.5pt}}
h2{{font-size:12.5pt;margin:14pt 0 5pt;padding:3pt 9pt;background:#FFF0B8;border-left:5pt solid #F28C1E;break-after:avoid}}
p{{margin:3pt 0}} ul{{margin:3pt 0 3pt 16pt;padding:0}} li{{margin:2pt 0}}
.box{{border:1pt solid #e3d9b5;background:#fffdf3;border-radius:5pt;padding:7pt 10pt;margin:4pt 0}}
.good{{border-color:#9fd3b3;background:#f1fbf5}}
table{{border-collapse:collapse;width:100%;font-size:9pt;margin:4pt 0}} th,td{{border:.6pt solid #d9d2b8;padding:3pt 6pt;text-align:left;vertical-align:top}}
th{{background:#0B1B3A;color:#fff;font-weight:700}} td.n,th.n{{text-align:right;white-space:nowrap}} tr{{break-inside:avoid}}
td.ok{{color:#0B7A3E;font-weight:700;white-space:nowrap}} td.fx{{color:#B45309;font-weight:700;white-space:nowrap}}
.two{{display:flex;gap:8pt;align-items:flex-start}} .two>div{{flex:1}} table.lines{{font-size:7.6pt}} table.lines td,table.lines th{{padding:1.6pt 4pt}}
.small{{font-size:8.6pt;color:#5b6475}} b.up{{color:#0B7A3E}} b.dn{{color:#B45309}}
</style>
<h1>CSC ID (TEC) वीडियो – आवाज़ की जांच</h1>
<p class=sub>Service Queries • ऑडियो ऑडिट रिपोर्ट • 30 दिसंबर 2026 • फाइल: csc-id-tec-certificate.mp4 (4:38)</p>

<h2>1. नतीजा</h2>
<div class="box good"><b>दो चीज़ें मिलीं, दोनों ठीक कर दी हैं। बाकी ऑडियो में कोई प्रॉब्लम नहीं मिली।</b>
<ul>
<li><b>"स / श" की आवाज़ तीखी थी</b> – पुराने वीडियो के मुकाबले काफी ज़्यादा। अब इसे पुराने वीडियो वाले लेवल पर ला दिया है।</li>
<li><b>लाइन 11 और लाइन 54 में "बंद है" पूरा क्लियर नहीं था</b> ("रजिस्ट्रेशन अभी बंद है" वाली दोनों लाइन) – दोनों को ज़्यादा क्लियर वाले टेक से बदल दिया है।</li>
</ul>
वीडियो की पिक्चर, टाइमिंग और सबटाइटल फाइल में कुछ नहीं बदला – बस ऑडियो ट्रैक नया है।</div>

<h2>2. क्या-क्या चेक किया</h2>
<table><tr><th>चेक</th><th>कैसे</th><th>रिज़ल्ट</th></tr>
<tr><td>हर लाइन के शब्द सही हैं या नहीं (55 लाइन)</td><td>दो अलग स्पीच-रिकग्निशन मॉडल से हर लाइन सुनी और स्क्रिप्ट से मिलाई</td><td class=ok>53 ठीक, 2 बदलीं (लाइन 11 और 54)</td></tr>
<tr><td>लाइन के एंड में फालतू आवाज़ / अटका हुआ शब्द</td><td>हर लाइन का लास्ट हिस्सा + पूरे वीडियो का ऑडियो दोबारा सुना</td><td class=ok>कोई नहीं</td></tr>
<tr><td>लाइन के बीच में लंबा गैप</td><td>शब्दों के बीच 0.6 सेकंड से बड़े गैप ढूंढे</td><td class=ok>1 जगह (लाइन 5, 1.2 s) – एड्रेस से पहले का नॉर्मल पॉज़</td></tr>
<tr><td>हर लाइन में आवाज़ का लेवल बराबर</td><td>हर लाइन का स्पीच लेवल नापा</td><td class=ok>{min(lv):.1f} से {max(lv):.1f} dB – फर्क बस {max(lv) - min(lv):.1f} dB</td></tr>
<tr><td>पूरे वीडियो में एक ही आवाज़</td><td>हर लाइन की पिच नापी</td><td class=ok>{min(f0)}–{max(f0)} Hz – एक जैसी</td></tr>
<tr><td>आवाज़ फटना (क्लिपिंग)</td><td>पूरे ट्रैक के सैंपल गिने</td><td class=ok>0 सैंपल</td></tr>
<tr><td>जोड़ पर क्लिक / पॉप</td><td>अचानक वाले जंप ढूंढे और हर एक को देखा</td><td class=ok>क्लिक नहीं – वो तेज़ "स" निकले (पॉइंट 3)</td></tr>
<tr><td>लाउडनेस</td><td>YouTube वाला मीटर (LUFS)</td><td class=ok>−14.1 LUFS, पीक −1.8 dBFS</td></tr>
<tr><td>बीच में आवाज़ बंद / बहुत धीमी</td><td>हर सेकंड का लेवल</td><td class=ok>बस 2 सेकंड धीमे – दोनों सेक्शन बदलने की जगह पर; 0.9 सेकंड से लंबी चुप्पी कहीं नहीं</td></tr>
<tr><td>म्यूज़िक आवाज़ पर हावी तो नहीं</td><td>सेकंड-दर-सेकंड लेवल</td><td class=ok>नहीं – कोई सेकंड ज़्यादा तेज़ नहीं</td></tr>
</table>

<h2>3. जो मिला और जो ठीक किया</h2>
<div class=box><b>A. "स / श" की तीखी आवाज़</b><br>
इस वीडियो की आवाज़ में "स", "श" और "ज़" वाले हिस्से पुराने वीडियो (SBI Net Banking, PAN Address Change) से काफी तेज़ थे।
कारण: वॉइस का नया रेफरेंस सैंपल – उसी से बनी आवाज़ में ऊपर वाली फ्रीक्वेंसी (4.5 kHz से ऊपर) ज़्यादा है।
ठीक कैसे किया: सभी 55 लाइन पर एक "डी-एसर" लगाया, जो बस तेज़ "स" वाले पल में ऊपर की फ्रीक्वेंसी को थोड़ा कम करता है। बाकी आवाज़, स्पीड और लंबाई वैसी की वैसी है।
<table><tr><th>नाप</th><th class=n>पहले</th><th class=n>अब</th><th class=n>पुराने वीडियो</th></tr>
<tr><td>तेज़ "स" वाले पल (एक मिनट में)</td><td class=n><b class=dn>27.0</b></td><td class=n><b class=up>4.8</b></td><td class=n>2.8</td></tr>
<tr><td>ऊपर की फ्रीक्वेंसी का लेवल (4.5–10 kHz)</td><td class=n><b class=dn>−16.4 dB</b></td><td class=n><b class=up>−19.3 dB</b></td><td class=n>−19.5 dB</td></tr>
<tr><td>ऊपर और नीचे की फ्रीक्वेंसी का फर्क</td><td class=n>−2.4 dB</td><td class=n>−5.7 dB</td><td class=n>−7.1 dB</td></tr>
</table></div>
<div class=box><b>B. "बंद है" वाली दो लाइन</b><br>
लाइन 11 – "इसमें लिखा है, नया TEC रजिस्ट्रेशन, अभी टेम्परेरी बंद है।"<br>
लाइन 54 – "और याद रखिए, अभी नया TEC रजिस्ट्रेशन बंद है।"<br>
इन दोनों में मॉडल को "बंद" की जगह "बन" सुनाई दे रहा था, यानी "द" हल्का था। ये वीडियो की सबसे काम की बात है, इसलिए दोनों लाइन का वो हिस्सा
ज़्यादा क्लियर वाले टेक से बदल दिया। अब अलग लाइन में भी और पूरे वीडियो के ऑडियो में भी, दोनों मॉडल "बंद है" सुन रहे हैं।
दोनों लाइन की लंबाई वही रखी है, इसलिए स्क्रीन की टाइमिंग नहीं बदली।</div>

<h2>4. क्या नहीं बदला</h2>
<ul>
<li>वीडियो की पिक्चर एकदम वही है – वीडियो स्ट्रीम कॉपी हुई है (चेकसम पहले और बाद में सेम)।</li>
<li>लंबाई 4:38 वही, आवाज़ और स्क्रीन का सिंक वही (पुराने और नए ऑडियो में 0 का फर्क)।</li>
<li>लाउडनेस वही: −14.1 LUFS।</li>
<li>हिंदी और इंग्लिश सबटाइटल फाइल, थंबनेल और अपलोड किट वही हैं।</li>
</ul>

<h2>5. ध्यान देने वाली बातें</h2>
<ul>
<li>ये जांच स्पीच-रिकग्निशन और ऑडियो के नाप से की गई है। मैं इंसान के कान की तरह सुन नहीं सकता, इसलिए अपलोड से पहले एक बार मोबाइल पर सुन लीजिए।</li>
<li>मॉडल कभी-कभी "CSC" को "CSE" या "मॉड्यूल" को अलग स्पेलिंग में लिखते हैं। ऐसे हर शब्द के सारे टेक अलग से चेक किए – आवाज़ सही निकली, इसलिए नहीं बदला।</li>
<li><b>Aadhaar Address Update वाले वीडियो</b> में भी यही नई आवाज़ है, और उसमें भी "स" तेज़ है (एक मिनट में 19.8 पल)। आप कहें तो वही फिक्स उसमें भी लगा दूं – उसे अभी छुआ नहीं है।</li>
<li>वॉइस का रेफरेंस सैंपल पहले की तरह पुरानी बनी हुई लाइनों से तैयार किया हुआ है (ओरिजिनल सैंपल फाइल नहीं मिली थी)।</li>
</ul>

<h2>6. लाइन-दर-लाइन</h2>
<p class=small>लेवल = उस लाइन की आवाज़ का औसत लेवल, पिच = आवाज़ की औसत ऊंचाई। दोनों हर लाइन में लगभग एक जैसे होने चाहिए।</p>
<div class=two><div>{tbl(rows[:half])}</div><div>{tbl(rows[half:])}</div></div>
"""
open(sys.argv[3], "w", encoding="utf-8").write(H)
print("written", sys.argv[3])
