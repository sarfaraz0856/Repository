"""A4 audio + video audit report for the "PAN card apply from mobile" video.
   python3 pm_av_report.py <out.html>      (then tools/text_st/pdf.js -> PDF)
Per-line figures come from pm_av_lines.json (made during the audit from the final voice lines and from the
per-line results of two speech-recognition models). All other numbers below were measured on 31 December 2026
on the delivered file and on the re-mixed file (release/pan-card-apply-mobile.mp4).
"""
import html, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(f"{HERE}/pm_av_lines.json", encoding="utf-8"))
e = html.escape
FIXED = {22: "\"दिखे\" पूरा किया"}
NOTE = {
    72: "स्टार्ट स्मूद किया", 74: "स्टार्ट स्मूद किया", 77: "स्टार्ट स्मूद किया",
    26: "एंड में पॉज़", 46: "एंड में पॉज़", 75: "एंड में पॉज़",
    41: "पॉइंट 6 देखिए", 44: "पॉइंट 6 देखिए",
}
mmss = lambda t: f"{int(t) // 60}:{int(t) % 60:02d}"

rows = []
for r in L:
    n = r["n"]
    st = "ठीक किया" if n in FIXED else "ठीक"
    cls = "fx" if n in FIXED else "ok"
    rows.append(f"<tr><td class=n>{n}</td><td class=n>{mmss(r['at'])}</td><td class=n>{r['dur']:.1f} s</td><td class=n>{r['rms']:.1f} dB</td>"
                f"<td class=n>{r['f0']} Hz</td><td class={cls}>{st}</td><td>{e(FIXED.get(n) or NOTE.get(n) or '')}</td></tr>")
half = (len(rows) + 1) // 2
tbl = lambda rs: ("<table class=lines><tr><th class=n>लाइन</th><th class=n>समय</th><th class=n>लंबाई</th><th class=n>लेवल</th><th class=n>पिच</th><th>रिज़ल्ट</th><th>नोट</th></tr>"
                  + "".join(rs) + "</table>")
lv = [r["rms"] for r in L]; f0 = [r["f0"] for r in L]
n_abrupt = sum(1 for r in L if r["start0"] > 0.03)

H = f"""<!doctype html><meta charset=utf-8><title>PAN card apply from mobile - audio and video audit</title><style>
@font-face{{font-family:P;font-weight:400;src:url(FONTS/poppins-devanagari-400-normal.woff2) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF}}
@font-face{{font-family:P;font-weight:400;src:url(FONTS/poppins-latin-400-normal.woff2) format('woff2')}}
@font-face{{font-family:P;font-weight:700;src:url(FONTS/poppins-devanagari-700-normal.woff2) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF}}
@font-face{{font-family:P;font-weight:700;src:url(FONTS/poppins-latin-700-normal.woff2) format('woff2')}}
@page{{size:A4;margin:15mm 14mm}}
*{{box-sizing:border-box}} body{{font-family:P,sans-serif;font-size:10.2pt;line-height:1.55;color:#14213d;margin:0}}
h1{{font-size:19pt;margin:0 0 2pt;line-height:1.25}} .sub{{color:#5b6475;margin:0 0 10pt;font-size:9.5pt}}
h2{{font-size:12.5pt;margin:14pt 0 5pt;padding:3pt 9pt;background:#FFF0B8;border-left:5pt solid #F28C1E;break-after:avoid}}
p{{margin:3pt 0}} ul{{margin:3pt 0 3pt 16pt;padding:0}} li{{margin:2pt 0}}
.box{{border:1pt solid #e3d9b5;background:#fffdf3;border-radius:5pt;padding:7pt 10pt;margin:4pt 0;break-inside:avoid}}
.good{{border-color:#9fd3b3;background:#f1fbf5}}
table{{border-collapse:collapse;width:100%;font-size:9pt;margin:4pt 0}} th,td{{border:.6pt solid #d9d2b8;padding:3pt 6pt;text-align:left;vertical-align:top}}
th{{background:#0B1B3A;color:#fff;font-weight:700}} td.n,th.n{{text-align:right;white-space:nowrap}} tr{{break-inside:avoid}}
td.ok{{color:#0B7A3E;font-weight:700}} td.fx{{color:#B45309;font-weight:700}} table.lines td.ok,table.lines td.fx{{white-space:nowrap}}
.two{{display:flex;gap:8pt;align-items:flex-start}} .two>div{{flex:1}} table.lines{{font-size:7.2pt}} table.lines td,table.lines th{{padding:1.2pt 3.5pt;white-space:nowrap}}
.small{{font-size:8.6pt;color:#5b6475}} b.up{{color:#0B7A3E}} b.dn{{color:#B45309}}
</style>
<h1>Mobile se PAN Card Apply वीडियो – आवाज़ और पिक्चर की जांच</h1>
<p class=sub>Service Queries • ऑडियो + वीडियो ऑडिट रिपोर्ट • 31 दिसंबर 2026 • फाइल: pan-card-apply-mobile.mp4 (6:41)</p>

<h2>1. नतीजा</h2>
<div class="box good"><b>आवाज़ में दो चीज़ें मिलीं, दोनों ठीक कर दी हैं। पिक्चर में कोई प्रॉब्लम नहीं मिली।</b>
<ul>
<li><b>लाइन 22 (1:42) में लास्ट शब्द "दिखे" का एंड कट गया था</b> – "चेहरा पूरा दिख" जैसा सुनाई दे रहा था। अब पूरा "दिखे" है।</li>
<li><b>कुछ लाइनें झटके से स्टार्ट हो रही थीं</b> (सबसे ज़्यादा लाइन 72, 74 और 77 में) – इससे लाइन के स्टार्ट पर हल्की "टिक" आ सकती है। अब सभी 80 लाइन का स्टार्ट और एंड स्मूद है।</li>
</ul>
वीडियो की पिक्चर और लंबाई में कुछ नहीं बदला – बस ऑडियो ट्रैक नया है, और दोनों सबटाइटल फाइल में लाइन 22 का एंड टाइम 0.15 सेकंड आगे किया है।</div>

<h2>2. आवाज़ – क्या-क्या चेक किया</h2>
<table><tr><th>चेक</th><th>कैसे</th><th>रिज़ल्ट</th></tr>
<tr><td>हर लाइन के शब्द सही हैं या नहीं (80 लाइन)</td><td>दो अलग स्पीच-रिकग्निशन मॉडल से हर लाइन सुनी, स्क्रिप्ट से मिलाई, शब्दों की गिनती भी मिलाई</td><td class=fx>79 ठीक, 1 में प्रॉब्लम (लाइन 22) – ठीक कर दी</td></tr>
<tr><td>पूरे वीडियो के ऑडियो में फालतू / छूटा हुआ शब्द</td><td>फाइनल वीडियो का पूरा ऑडियो (म्यूज़िक के साथ) मॉडल से लिखवाया और स्क्रिप्ट से मिलाया</td><td class=ok>सभी 80 लाइन मौजूद, कोई फालतू शब्द नहीं</td></tr>
<tr><td>लाइन का एंड कटा हुआ तो नहीं</td><td>हर लाइन के लास्ट शब्द की लंबाई + कट से पहले का लेवल</td><td class=fx>1 जगह (लाइन 22) – ठीक कर दी</td></tr>
<tr><td>लाइन का स्टार्ट / एंड झटके वाला</td><td>हर लाइन का पहला और लास्ट सैंपल</td><td class=fx>{n_abrupt} लाइन ज़ीरो से स्टार्ट नहीं थीं, 3 में ज़्यादा – सभी ठीक</td></tr>
<tr><td>लाइन के बीच में लंबा गैप</td><td>शब्दों के बीच 0.6 सेकंड से बड़े गैप</td><td class=ok>बस कॉमा वाले पॉज़ (लाइन 17 और 31, 0.8 s) – नॉर्मल</td></tr>
<tr><td>हर लाइन में आवाज़ का लेवल बराबर</td><td>हर लाइन का स्पीच लेवल नापा</td><td class=ok>{min(lv):.1f} से {max(lv):.1f} dB – फर्क बस {max(lv) - min(lv):.1f} dB</td></tr>
<tr><td>पूरे वीडियो में एक ही आवाज़</td><td>हर लाइन की पिच नापी</td><td class=ok>{min(f0)}–{max(f0)} Hz – एक जैसी</td></tr>
<tr><td>"स / श" की तीखी आवाज़</td><td>ऊपर की फ्रीक्वेंसी (4.5–10 kHz) और तेज़ "स" वाले पल गिने</td><td class=ok>एक मिनट में 2.0 पल (पुराने वीडियो: 2.8), लेवल −19.6 dB (पुराने: −19.5) – ठीक</td></tr>
<tr><td>आवाज़ फटना (क्लिपिंग)</td><td>पूरे ट्रैक के सैंपल गिने</td><td class=ok>0 सैंपल</td></tr>
<tr><td>लाउडनेस</td><td>YouTube वाला मीटर (LUFS)</td><td class=ok>−14.1 LUFS, पीक −1.8 dBFS, रेंज 2.0 LU</td></tr>
<tr><td>बीच में आवाज़ बंद</td><td>पूरे ट्रैक में चुप्पी ढूंढी</td><td class=ok>0.6 सेकंड से लंबी पूरी चुप्पी कहीं नहीं; सबसे लंबा धीमा हिस्सा 1.25 s (स्क्रीन पर काम चल रहा है, पीछे म्यूज़िक)</td></tr>
<tr><td>म्यूज़िक आवाज़ पर हावी तो नहीं</td><td>सेकंड-दर-सेकंड लेवल</td><td class=ok>नहीं – कोई सेकंड ज़्यादा तेज़ नहीं</td></tr>
<tr><td>टैप की आवाज़ स्क्रीन के टैप के साथ</td><td>11 टैप का टाइम रिकॉर्डिंग के टैप से मिलाया</td><td class=ok>सभी 11 में 0.00 s का फर्क</td></tr>
</table>

<h2>3. पिक्चर – क्या-क्या चेक किया</h2>
<table><tr><th>चेक</th><th>कैसे</th><th>रिज़ल्ट</th></tr>
<tr><td>फाइल सही है</td><td>पूरी फाइल डिकोड की</td><td class=ok>1920×1080, 30 fps, 12,025 फ्रेम, H.264 + AAC स्टीरियो – 0 एरर</td></tr>
<tr><td>काली / खाली स्क्रीन</td><td>पूरे वीडियो में ढूंढा</td><td class=ok>कहीं नहीं</td></tr>
<tr><td>पिक्चर अटकी हुई</td><td>6 सेकंड से ज़्यादा एक जैसी पिक्चर ढूंढी</td><td class=ok>3 जगह (1:53, 4:02, 5:34), हर बार 6–7 s – तीनों टेक्स्ट कार्ड हैं जिन पर आवाज़ चल रही है, नॉर्मल</td></tr>
<tr><td>हर लाइन पर सही स्क्रीन</td><td>80 लाइन – हर लाइन का एक फ्रेम देखा: स्क्रीन, हाइलाइट और नीचे का इंग्लिश नोट आवाज़ से मिलाया</td><td class=ok>80 में से 80 सही</td></tr>
<tr><td>ईमेल और मोबाइल नंबर ब्लर</td><td>3:16 से 3:42 तक हर आधे सेकंड का फ्रेम (48 फ्रेम) देखा</td><td class=ok>हर फ्रेम में दोनों ब्लर, फोन वाले हिस्से में भी और ज़ूम वाले हिस्से में भी</td></tr>
<tr><td>फॉर्म सबमिट नहीं हुआ</td><td>रिकॉर्डिंग के टैप और पेज का एड्रेस देखा</td><td class=ok>कंसेंट बॉक्स के बाद कोई टैप नहीं, पेज नहीं बदला; कैप्चा और Submit बस हाइलाइट हैं; स्क्रीन पर "Not submitted in this video" लिखा है</td></tr>
<tr><td>एड्रेस बार में सही साइट</td><td>चारों रिकॉर्डिंग के फ्रेम</td><td class=ok>tinpan.proteantech.in और onlineservices.proteantech.in – असली पेज</td></tr>
<tr><td>स्क्रीन का टेक्स्ट</td><td>कार्ड की फाइल में शब्द ढूंढे + फ्रेम देखे</td><td class=ok>सारा टेक्स्ट इंग्लिश में; "SAMPLE", "DEMO" कहीं नहीं; साल बस साइट के अपने नोटिस में है</td></tr>
<tr><td>सबटाइटल फाइल</td><td>टाइमिंग आवाज़ की लाइनों से मिलाई</td><td class=ok>हिंदी 80, इंग्लिश 91 लाइन; कोई ओवरलैप नहीं; स्टार्ट में 0.01 s तक का फर्क; लास्ट लाइन वीडियो के अंदर खत्म</td></tr>
<tr><td>चैप्टर के टाइम</td><td>किट के 13 चैप्टर वीडियो के सेक्शन से मिलाए</td><td class=ok>सभी 13 सही</td></tr>
<tr><td>थंबनेल</td><td>साइज़ चेक किया</td><td class=ok>तीनों 1280×720, 135 KB से कम</td></tr>
<tr><td>ऑडियो और वीडियो की लंबाई</td><td>दोनों स्ट्रीम नापीं</td><td class=ok>वीडियो 400.83 s, ऑडियो 400.85 s – सेम</td></tr>
</table>

<h2>4. जो मिला और जो ठीक किया</h2>
<div class=box><b>A. लाइन 22 – "दिखे" का एंड कटा हुआ था</b> (वीडियो में 1:42 से 1:47)<br>
लाइन: "फोटो के लिए, मोबाइल से एक क्लियर फोटो खींचिए, जिसमें चेहरा पूरा दिखे।"<br>
लाइन के एंड की फालतू आवाज़ हटाते टाइम कट थोड़ा जल्दी लग गया था, इसलिए "दिखे" का "खे" वाला हिस्सा चला गया था।
दोनों मॉडल इस शब्द को गलत सुन रहे थे (एक "दिखेंगे", दूसरा "दिक्या रहे है")। अब वही लाइन पूरे शब्द के साथ बनाई है – दोनों मॉडल "दिखे" सुन रहे हैं,
अलग लाइन में भी और पूरे वीडियो के ऑडियो में भी।
<table><tr><th>नाप</th><th class=n>पहले</th><th class=n>अब</th></tr>
<tr><td>लाइन की लंबाई</td><td class=n>4.47 s</td><td class=n>4.63 s</td></tr>
<tr><td>अगली लाइन से पहले का पॉज़ (वीडियो में)</td><td class=n>0.38 s</td><td class=n>0.24 s</td></tr>
<tr><td>लास्ट शब्द – मॉडल 1 / मॉडल 2</td><td class=n><b class=dn>दिखेंगे / दिक्या रहे है</b></td><td class=n><b class=up>दिखें / दिखें</b></td></tr>
</table>
लाइन उसी टाइम पर स्टार्ट होती है, इसलिए स्क्रीन की टाइमिंग नहीं बदली।</div>
<div class=box><b>B. लाइन का स्टार्ट झटके वाला</b><br>
आवाज़ की फाइल अगर ज़ीरो की जगह सीधे ऊंचे लेवल से स्टार्ट हो, तो वहां हल्की "टिक" सुनाई दे सकती है।
80 में से {n_abrupt} लाइन ज़ीरो से स्टार्ट नहीं हो रही थीं; ज़्यादातर में फर्क बहुत छोटा था, पर लाइन 72, 74 और 77 (5:52, 6:04 और 6:20) में ये नॉर्मल आवाज़ जितना ऊंचा था।
ठीक कैसे किया: हर लाइन के स्टार्ट और एंड पर 4 मिलीसेकंड का फेड लगाया। ये इतना छोटा है कि शब्द पर कोई असर नहीं पड़ता, और लाइन की लंबाई वही रहती है।
<table><tr><th>नाप</th><th class=n>पहले</th><th class=n>अब</th></tr>
<tr><td>ज़ीरो से स्टार्ट नहीं होने वाली लाइन</td><td class=n><b class=dn>{n_abrupt}</b></td><td class=n><b class=up>0</b></td></tr>
<tr><td>स्टार्ट का सबसे बड़ा झटका (फुल लेवल = 1.0)</td><td class=n><b class=dn>0.18</b></td><td class=n><b class=up>0.00</b></td></tr>
</table></div>

<h2>5. क्या नहीं बदला</h2>
<ul>
<li>वीडियो की पिक्चर एकदम वही है – वीडियो स्ट्रीम कॉपी हुई है (चेकसम पहले और बाद में सेम)।</li>
<li>लंबाई 6:41 वही, आवाज़ और स्क्रीन का सिंक वही (पुराने और नए ऑडियो में 0 का फर्क)।</li>
<li>लाउडनेस वही: −14.1 LUFS।</li>
<li>थंबनेल, अपलोड किट, टाइटल, डिस्क्रिप्शन, टैग और चैप्टर वही हैं। सबटाइटल फाइल में बस लाइन 22 का एंड टाइम बदला है।</li>
</ul>

<h2>6. ध्यान देने वाली बातें</h2>
<ul>
<li>ये जांच स्पीच-रिकग्निशन, ऑडियो के नाप और फ्रेम देखकर की गई है। मैं इंसान के कान की तरह सुन नहीं सकता, इसलिए अपलोड से पहले एक बार मोबाइल पर सुन लीजिए।</li>
<li><b>लाइन 44 (3:32) – "कैप्चा":</b> दोनों मॉडल इसे "capture" लिखते हैं। दोनों शब्द सुनने में लगभग एक जैसे हैं, और स्क्रीन पर "Complete the captcha" लिखा है, इसलिए नहीं बदला।</li>
<li><b>लाइन 41 (3:18) – "अब डेट ऑफ बर्थ":</b> मॉडल इसे "अपडेट ऑफ बर्थ" जैसा लिखते हैं, क्योंकि "अब" और "डेट" जुड़कर बोले गए हैं। स्क्रीन पर "Date of birth · Email ID · Mobile number" लिखा है, इसलिए नहीं बदला।</li>
<li>लाइन 26, 46 और 75 के एंड में करीब 1 सेकंड का पॉज़ है (पहले वहां से फालतू शब्द हटाया था)। सुनने में ये नॉर्मल पॉज़ जैसा है।</li>
<li>कुछ लाइनों में कॉमा वाली जगह पर बहुत धीमी सांस जैसी आवाज़ है (आवाज़ के लेवल से 32 dB या ज़्यादा नीचे)। ये म्यूज़िक के नीचे रहती है, इसलिए नहीं छेड़ा।</li>
<li>मॉडल नंबर को अंकों में ("101", "93") और इंग्लिश शब्दों को इंग्लिश स्पेलिंग में लिखते हैं – ये फर्क गलती नहीं है।</li>
<li>वॉइस का रेफरेंस सैंपल पहले की तरह पुरानी बनी हुई लाइनों से तैयार किया हुआ है (ओरिजिनल सैंपल फाइल नहीं मिली थी)।</li>
</ul>

<h2>7. लाइन-दर-लाइन</h2>
<p class=small>समय = वीडियो में लाइन कब स्टार्ट होती है, लेवल = उस लाइन की आवाज़ का औसत लेवल, पिच = आवाज़ की औसत ऊंचाई। लेवल और पिच हर लाइन में लगभग एक जैसे होने चाहिए।</p>
<div class=two><div>{tbl(rows[:half])}</div><div>{tbl(rows[half:])}</div></div>
"""
open(sys.argv[1], "w", encoding="utf-8").write(H)
print("written", sys.argv[1])
