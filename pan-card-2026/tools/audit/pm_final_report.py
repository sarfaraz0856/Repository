"""A4 FINAL audit report for the "PAN card apply from mobile" video (second, deeper round).
   python3 pm_final_report.py <out.html>      (then tools/text_st/pdf.js -> PDF)
Per-line figures come from pm_final_lines.json: every one of the 80 line windows was cut out of the DELIVERED mix
(voice + music + effects) and transcribed by two speech-recognition models; 'end' is the signal-only check of
the line ending. All other numbers were measured on 31 December 2026 on release/pan-card-apply-mobile.mp4.
"""
import html, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(f"{HERE}/pm_final_lines.json", encoding="utf-8"))
L, M = D["lines"], D["meta"]
e = html.escape
mmss = lambda t: f"{int(t) // 60}:{int(t) % 60:02d}"
FIX = {17: "एंड की फालतू आवाज़ हटाई", 27: "एंड की फालतू आवाज़ हटाई", 31: "बीच की फालतू आवाज़ हटाई", 50: "एंड की फालतू आवाज़ हटाई",
       58: "एंड की फालतू आवाज़ हटाई", 60: "एंड का शोर हटाया", 79: "एंड की टिक हटाई",
       24: "बहुत धीमी टिक हटाई", 32: "बहुत धीमी टिक हटाई", 51: "बहुत धीमी टिक हटाई", 77: "बहुत धीमी टिक हटाई"}

rows = []
for r in L:
    n = r["n"]; fx = n in FIX
    rows.append(f"<tr><td class=n>{n}</td><td class=n>{mmss(r['at'])}</td><td class=n>{r['sim_t']:.0%}</td><td class=n>{r['sim_m']:.0%}</td>"
                f"<td class=n>{r['nw']}/{r['na_t']}/{r['na_m']}</td><td class={'fx' if fx else 'ok'}>{'ठीक किया' if fx else 'ठीक'}</td>"
                f"<td>{e(FIX.get(n) or r.get('note') or '')}</td></tr>")
half = (len(rows) + 1) // 2
tbl = lambda rs: ("<table class=lines><tr><th class=n>लाइन</th><th class=n>समय</th><th class=n>मॉडल 1</th><th class=n>मॉडल 2</th><th class=n>शब्द</th><th>रिज़ल्ट</th><th>नोट</th></tr>"
                  + "".join(rs) + "</table>")

H = f"""<!doctype html><meta charset=utf-8><title>PAN card apply from mobile - final audit</title><style>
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
.good{{border-color:#9fd3b3;background:#f1fbf5}} .warn{{border-color:#f0c48a;background:#fff7ea}}
table{{border-collapse:collapse;width:100%;font-size:9pt;margin:4pt 0}} th,td{{border:.6pt solid #d9d2b8;padding:3pt 6pt;text-align:left;vertical-align:top}}
th{{background:#0B1B3A;color:#fff;font-weight:700}} td.n,th.n{{text-align:right;white-space:nowrap}} tr{{break-inside:avoid}}
td.ok{{color:#0B7A3E;font-weight:700}} td.fx{{color:#B45309;font-weight:700}}
.two{{display:flex;gap:8pt;align-items:flex-start}} .two>div{{flex:1}} table.lines{{font-size:7pt}} table.lines td,table.lines th{{padding:1.2pt 3pt;white-space:nowrap}}
.small{{font-size:8.6pt;color:#5b6475}} b.up{{color:#0B7A3E}} b.dn{{color:#B45309}}
</style>
<h1>Mobile se PAN Card Apply वीडियो – फाइनल ऑडिट</h1>
<p class=sub>Service Queries • आवाज़ + पिक्चर का दूसरा, गहरा राउंड • 31 दिसंबर 2026 • फाइल: pan-card-apply-mobile.mp4 (6:41)</p>

<h2>1. नतीजा</h2>
<div class="box warn"><b>इस राउंड में आवाज़ में एक और चीज़ मिली, जो पहली रिपोर्ट में छूट गई थी – वो ठीक कर दी है। पिक्चर में कोई प्रॉब्लम नहीं मिली।</b>
<ul>
<li><b>7 लाइन में, शब्द खत्म होने के बाद, एक छोटी फालतू आवाज़ बची हुई थी</b> – धीमी "हम्म" जैसी या हल्की "टिक" (लाइन 17, 27, 31, 50, 58, 60, 79).
सबसे साफ़ लाइन 27 (2:14), 31 (2:30), 50 (4:08) और 60 (4:58) में थी – वहां ये म्यूज़िक से 8 से 12 dB ऊपर थी। अब सातों जगह हटा दी है।</li>
<li>4 और लाइन (24, 32, 51, 77) में बहुत धीमी टिक थी, जो म्यूज़िक के नीचे दबी थी। सुनाई नहीं देती थी, फिर भी हटा दी।</li>
</ul>
पहली रिपोर्ट में ये क्यों छूटा: तब एंड की जांच शब्दों से की थी, और स्पीच मॉडल ऐसी आवाज़ को शब्द नहीं मानते, इसलिए वो कुछ लिखते ही नहीं।
इस बार हर लाइन के हर टुकड़े (138 टुकड़े) का स्टार्ट और एंड सीधे आवाज़ की वेव से जांचा है, मॉडल के भरोसे नहीं।</div>
<div class="box good"><b>ठीक करने के बाद फाइनल फाइल दोबारा पूरी जांची:</b> सभी 80 लाइन के शब्द सही, कहीं फालतू आवाज़ नहीं, लाउडनेस वही (−14.1 LUFS),
पिक्चर वही (चेकसम सेम), सिंक वही। <b>ऊपर वाली चीज़ों के अलावा कुछ नहीं बदला।</b></div>

<h2>2. जो मिला और जो ठीक किया</h2>
<p>ये आवाज़ें वॉइस बनाने वाले टूल ने खुद जोड़ी थीं: लाइन का लास्ट शब्द बोलने के बाद, थोड़ी चुप्पी, और फिर एक छोटी बिना मतलब की आवाज़।
हर जगह शब्द और इस आवाज़ के बीच चुप्पी थी, इसलिए बस वही हिस्सा साइलेंट किया है – किसी शब्द को नहीं छुआ।</p>
<table style="table-layout:fixed"><colgroup><col style="width:11%"><col style="width:13%"><col style="width:37%"><col style="width:10%"><col style="width:11%"><col style="width:18%"></colgroup><tr><th class=n>लाइन</th><th class=n>वीडियो में</th><th>कहां</th><th class=n>लंबाई</th><th class=n>कितनी तेज़<br>(आवाज़ से)</th><th class=n>उस पल का लेवल<br>पहले → अब</th></tr>
<tr><td class=n>27</td><td class=n>2:14</td><td>"…फाइनल मानिए।" के बाद</td><td class=n>0.21 s</td><td class=n><b class=dn>−5 dB</b></td><td class=n>−23.6 → <b class=up>−34.3 dB</b></td></tr>
<tr><td class=n>31</td><td class=n>2:30</td><td>"…चुनने पर," के बाद, पॉज़ के बीच में</td><td class=n>0.53 s</td><td class=n><b class=dn>−4 dB</b></td><td class=n>−28.7 → <b class=up>−48.1 dB</b></td></tr>
<tr><td class=n>50</td><td class=n>4:08</td><td>"…भेजने होते हैं।" के बाद</td><td class=n>0.23 s</td><td class=n><b class=dn>−6 dB</b></td><td class=n>−25.1 → <b class=up>−35.1 dB</b></td></tr>
<tr><td class=n>60</td><td class=n>4:58</td><td>"…ऑप्शन मिलता है।" के बाद (शोर जैसा)</td><td class=n>0.50 s</td><td class=n><b class=dn>−7 dB</b></td><td class=n>−26.8 → <b class=up>−39.4 dB</b></td></tr>
<tr><td class=n>58</td><td class=n>4:50</td><td>"…एक्सेल फाइल में दी हैं।" के बाद</td><td class=n>0.14 s</td><td class=n>−11 dB</td><td class=n>−30.6 → <b class=up>−45.6 dB</b></td></tr>
<tr><td class=n>17</td><td class=n>1:21</td><td>"…डॉक्यूमेंट रखिए।" के बाद (टिक + धीमा शोर)</td><td class=n>0.22 s</td><td class=n>−12 dB</td><td class=n>−31.8 → <b class=up>−33.9 dB</b></td></tr>
<tr><td class=n>79</td><td class=n>6:33</td><td>"…सेव करके रखिए।" के बाद (टिक)</td><td class=n>0.04 s</td><td class=n>−19 dB</td><td class=n>−32.5 → <b class=up>−33.8 dB</b></td></tr>
<tr><td class=n style="white-space:normal">24, 32, 51, 77</td><td class=n style="white-space:normal">1:58, 2:36, 4:12, 6:22</td><td>टुकड़े के एंड पर</td><td class=n>0.02–0.06 s</td><td class=n style="white-space:normal">−26 से −30 dB</td><td class=n style="white-space:normal">म्यूज़िक के नीचे थी; अब ज़ीरो</td></tr>
</table>
<p class=small>"कितनी तेज़" = उसी लाइन की बोलने वाली आवाज़ के लेवल से तुलना (0 dB = आवाज़ जितनी तेज़)। "उस पल का लेवल" = फाइनल वीडियो के ऑडियो में ठीक उस जगह का लेवल;
वहां पीछे का म्यूज़िक करीब −34 से −36 dB पर रहता है, यानी अब वहां बस म्यूज़िक है।</p>
<div class=box><b>लाइन 31 (2:28) में एक छोटा बदलाव और:</b> यहां फालतू आवाज़ लाइन के बीच वाले पॉज़ में थी ("ई के वाई सी या ई साइन चुनने पर, &lt;आवाज़&gt; पांच रुपये नब्बे पैसे का…").
बस आवाज़ हटाने से वहां 1 सेकंड की खाली जगह रह जाती, इसलिए लाइन का दूसरा हिस्सा 0.43 सेकंड पहले कर दिया। अब कॉमा के बाद 0.54 सेकंड का नॉर्मल पॉज़ है।
लाइन उसी टाइम पर स्टार्ट होती है और अगली लाइन भी अपने टाइम पर है।</div>
<p>किसी भी लाइन की लंबाई नहीं बदली – हटाई गई जगह पर चुप्पी है, और पीछे म्यूज़िक चलता रहता है। इसलिए स्क्रीन की टाइमिंग, सबटाइटल और चैप्टर वही हैं।</p>

<h2>3. आवाज़ – इस राउंड में क्या-क्या चेक किया</h2>
<table><tr><th>चेक</th><th>कैसे</th><th>रिज़ल्ट</th></tr>
<tr><td>हर टुकड़े का एंड – शब्द के बाद फालतू आवाज़</td><td>80 लाइन के 138 टुकड़े; हर टुकड़े को उसकी ओरिजिनल रिकॉर्डिंग से मिलाया; लास्ट पक्की आवाज़ के बाद चुप्पी-फिर-आवाज़ या लंबा शोर ढूंढा</td><td class=fx>7 लाइन में मिली + 4 में बहुत धीमी – सभी हटाई; दोबारा स्कैन में 0</td></tr>
<tr><td>हर टुकड़े का एंड – शब्द कटा हुआ</td><td>जहां-जहां कट लगा है (46 जगह), कट के ठीक पहले और बाद का लेवल देखा</td><td class=ok>कोई शब्द कटा नहीं (लाइन 22 पहले ही ठीक हो चुकी है – दोबारा चेक, "दिखे" पूरा है)</td></tr>
<tr><td>हर टुकड़े का स्टार्ट</td><td>स्टार्ट में अलग पड़ी छोटी आवाज़ ढूंढी</td><td class=ok>13 जगह अलग आवाज़ है, सब असली शब्द हैं ("अब,", "तो," जैसे) – फालतू कुछ नहीं</td></tr>
<tr><td>लाइन के बीच में अलग पड़ी आवाज़ें</td><td>सभी 80 लाइन में चुप्पी से घिरी हर आवाज़ (305) का लेवल और टोन नापा</td><td class=fx>1 फालतू मिली (लाइन 31) – हटाई; बाकी शब्द हैं या बहुत धीमी सांस (−18 dB से नीचे, 0.1 s तक)</td></tr>
<tr><td>शक वाली हर आवाज़ अकेले में सुनवाई</td><td>10 आवाज़ें काटकर दोनों मॉडल को अलग से दीं</td><td class=ok>7 फालतू निकलीं (कोई शब्द नहीं) – हटाईं; 3 असली शब्द थे ("फोटो", "जेंडर", "तो") – रखे</td></tr>
<tr><td>फाइनल वीडियो के ऑडियो में हर लाइन के शब्द</td><td>डिलीवर होने वाली फाइल के ऑडियो (म्यूज़िक के साथ) को 80 लाइन में काटा, दो मॉडल से सुना, स्क्रिप्ट से मिलाया, शब्द भी गिने</td><td class=ok>{M['ok_lines']} में से 80 लाइन सही</td></tr>
<tr><td>लाउडनेस</td><td>YouTube वाला मीटर (LUFS)</td><td class=ok>−14.1 LUFS, पीक −1.8 dBFS, रेंज 2.0 LU – पहले जैसा</td></tr>
<tr><td>आवाज़ फटना (क्लिपिंग)</td><td>पूरे ट्रैक के सैंपल गिने</td><td class=ok>0 सैंपल; सबसे ऊंचा सैंपल 0.81 (लिमिट 1.0)</td></tr>
<tr><td>"स / श" की तीखी आवाज़</td><td>तेज़ "स" वाले पल गिने</td><td class=ok>एक मिनट में 2.0 पल, लेवल −19.6 dB – पहले जैसा</td></tr>
<tr><td>बीच में आवाज़ बंद</td><td>पूरे ट्रैक में चुप्पी ढूंढी</td><td class=ok>0.6 सेकंड से लंबी पूरी चुप्पी कहीं नहीं; सबसे लंबा धीमा हिस्सा 1.25 s (पीछे म्यूज़िक)</td></tr>
<tr><td>आवाज़ और स्क्रीन का सिंक</td><td>नए और पिछले ऑडियो का उतार-चढ़ाव मिलाया</td><td class=ok>0 का फर्क; लेवल बस 2:30–2:33 पर बदला (लाइन 31 का हिस्सा आगे आया)</td></tr>
<tr><td>कौन-कौन सी लाइन बदली</td><td>नई और पिछली 80 लाइन सैंपल-दर-सैंपल मिलाईं</td><td class=ok>बस 11 लाइन बदलीं (ऊपर वाली); बाकी 69 एकदम वही</td></tr>
</table>

<h2>4. पिक्चर – दोबारा चेक</h2>
<table><tr><th>चेक</th><th>कैसे</th><th>रिज़ल्ट</th></tr>
<tr><td>पिक्चर वही है</td><td>वीडियो स्ट्रीम का चेकसम तीनों फाइल में (पहली, पिछली, फाइनल)</td><td class=ok>तीनों में सेम – पिक्चर का एक भी फ्रेम नहीं बदला</td></tr>
<tr><td>फाइल सही है</td><td>पूरी फाइनल फाइल डिकोड की</td><td class=ok>{M['decode']}</td></tr>
<tr><td>काली / खाली स्क्रीन</td><td>पूरे वीडियो में ढूंढा</td><td class=ok>{M['black']}</td></tr>
<tr><td>पिक्चर अटकी हुई</td><td>6 सेकंड से ज़्यादा एक जैसी पिक्चर</td><td class=ok>{M['freeze']}</td></tr>
<tr><td>सेक्शन बदलते टाइम फ्लैश</td><td>12 सेक्शन-चेंज के आगे-पीछे 4-4 फ्रेम + वीडियो के पहले और लास्ट फ्रेम देखे (54 फ्रेम)</td><td class=ok>हर जगह स्मूद फेड; काला या खाली फ्रेम कहीं नहीं; लास्ट में नॉर्मल फेड-आउट</td></tr>
<tr><td>ईमेल और मोबाइल नंबर ब्लर; फॉर्म सबमिट नहीं</td><td>3:16 से 3:42 तक के फ्रेम दोबारा देखे</td><td class=ok>दोनों ब्लर; कंसेंट बॉक्स टिक होता है; कैप्चा और Submit बस हाइलाइट; "Not submitted in this video" लिखा है</td></tr>
<tr><td>सबटाइटल फाइल</td><td>टाइमिंग लाइनों से मिलाई</td><td class=ok>{M['srt']}</td></tr>
<tr><td>ऑडियो और वीडियो की लंबाई</td><td>दोनों स्ट्रीम नापीं</td><td class=ok>वीडियो 400.83 s, ऑडियो 400.85 s – सेम</td></tr>
<tr><td>ज़िप फाइल</td><td>ज़िप खोलकर टेस्ट की</td><td class=ok>{M['zip']}</td></tr>
</table>
<p class=small>पहली रिपोर्ट के बाकी पिक्चर चेक (हर लाइन पर सही स्क्रीन – 80 में 80, स्क्रीन का टेक्स्ट इंग्लिश में, "SAMPLE" / "DEMO" कहीं नहीं, चैप्टर के 13 टाइम, थंबनेल का साइज़, टैप की आवाज़ का टाइम)
पिक्चर पर हुए थे, और पिक्चर वही है, इसलिए वो रिज़ल्ट वैसे ही लागू हैं।</p>

<h2>5. ध्यान देने वाली बातें</h2>
<ul>
<li>ये जांच आवाज़ की वेव के नाप, स्पीच-रिकग्निशन और फ्रेम देखकर की गई है। मैं इंसान के कान की तरह सुन नहीं सकता। पहली रिपोर्ट में एक चीज़ छूटी थी, इसलिए अपलोड से पहले एक बार मोबाइल पर पूरा सुन लीजिए –
खासकर 2:14, 2:30, 4:08 और 4:58 पर।</li>
<li><b>लाइन 44 (3:32) – "कैप्चा"</b> को मॉडल "capture" लिखते हैं, और <b>लाइन 41 (3:18) – "अब डेट ऑफ बर्थ"</b> को "अपडेट ऑफ बर्थ" जैसा। दोनों सुनने में लगभग एक जैसे हैं और स्क्रीन पर सही टेक्स्ट लिखा है, इसलिए नहीं बदला (पहली रिपोर्ट जैसा)।</li>
<li><b>लाइन 24 और 25 (1:52, 1:59) – "पचास के बी से कम" / "तीन सौ के बी से कम":</b> म्यूज़िक के साथ वाले ऑडियो में एक मॉडल "के बी से" को "के 20 से" लिखता है, क्योंकि "बी से" और "बीस से" सुनने में पास-पास हैं।
अकेली आवाज़ में वही मॉडल "के B से" लिखता है, और स्क्रीन पर "under 50 KB" / "under 300 KB" लिखा है, इसलिए नहीं बदला।</li>
<li>लाइन 26, 46 और 75 के एंड में करीब 1 सेकंड का पॉज़ है – वहां सिर्फ म्यूज़िक है, फालतू आवाज़ नहीं।</li>
<li>कुछ लाइनों के बीच में कॉमा पर बहुत धीमी सांस जैसी आवाज़ है (−18 dB या नीचे, 0.1 सेकंड तक)। ये बोलने का नॉर्मल हिस्सा है और म्यूज़िक के नीचे रहती है, इसलिए नहीं छेड़ा।</li>
<li>मॉडल नंबर को अंकों में ("101", "93", "26") और इंग्लिश शब्दों को इंग्लिश स्पेलिंग में लिखते हैं, इसलिए कुछ लाइनों में मिलान 100% से कम दिखता है – हर ऐसी लाइन अलग से पढ़कर देखी है।</li>
</ul>

<h2 style="break-before:page;margin-top:0">6. लाइन-दर-लाइन (फाइनल वीडियो के ऑडियो पर)</h2>
<p class=small>समय = वीडियो में लाइन कब स्टार्ट होती है। मॉडल 1 / मॉडल 2 = दो अलग स्पीच मॉडल ने जो सुना उसका स्क्रिप्ट से मिलान (आवाज़ के हिसाब से)।
शब्द = स्क्रिप्ट में / मॉडल 1 ने / मॉडल 2 ने कितने शब्द गिने (नंबर और जुड़े हुए शब्दों की वजह से थोड़ा फर्क नॉर्मल है)।</p>
<div class=two><div>{tbl(rows[:half])}</div><div>{tbl(rows[half:])}</div></div>
"""
open(sys.argv[1], "w", encoding="utf-8").write(H)
print("written", sys.argv[1])
