"""Upload kit (Hindi) for the PAN application status video: title / description / tags / thumbnail notes, plus the
research summary. Chapters come from the timeline (1.1x output).
  python make_text.py <timeline.json> <out.txt> [<out.html>]      (the .html is the A4 kit; turn it into a PDF with pdf.js)
Research data: vidIQ keyword research + YouTube search (India), December 2026; facts from Protean's own pages."""
import html, json, sys
tl = json.load(open(sys.argv[1])); S = tl['segments']; SPEED = 1.1
def at(seg, line=None):
    t = S[seg]['offset'] + (S[seg]['lines'][line]['start'] - 0.3 if line is not None else 0)
    t = max(0, t) / SPEED; return f"{int(t // 60)}:{int(t % 60):02d}"

# ---------- research (YouTube India; monthly searches are vidIQ estimates, competition 0-100, lower = easier) ----------
KW = [("pan card status check", 35564, 38, ""), ("pan card check kaise kare", 26975, 42, ""),
      ("how to check pan card status", 17434, 32, ""), ("how to track pan card status", 8781, 32, "+97%"),
      ("pan card ka status kaise check karen", 6445, 39, "+100%"), ("track pan card status", 6141, 28, ""),
      ("pan card delivery status check", 5010, 21, ""), ("error while seeing pan card status", 4517, 15, ""),
      ("naya pan card ka status kaise check karen", 4417, 37, ""), ("pan card status out for delivery", 3657, 16, ""),
      ("pan card status check sorry no record found", 3531, 22, ""), ("how to track pan card status online", 3349, 31, "")]
COMP = [("Technology up", "Pan Card Status | Pan Card ka status kaise check kare | Pan card ka status kaise jane", "7.8 लाख", "मई 2023", "3:42"),
        ("Technology up", "Pan Card Status Kaise Check Kare | How to Check Pan Card Status Online | Pan Card Status Check Online", "69.6 हज़ार", "अगस्त 2026", "2:59"),
        ("Haseen Khadouli 2.0", "Pan Card Status Kaise Check Kare | How To Track Pan Card online", "21.5 हज़ार", "जून 2026", "5:45"),
        ("Techy SANU", "Pan Card Status Kaise Check Kare | How to Check Pan Card Status Online | Pan Card Status Check Online", "9.7 हज़ार", "जुलाई 2026", "2:06"),
        ("Online Update STM", "NSDL PAN Card Status Kaise Check Kare : Pan Card Ka Application Status Kaise Check Kare", "8.9 हज़ार", "नवंबर 2026", "4:57"),
        ("Tech Amar (3.6 हज़ार सब्सक्राइबर)", "PAN Card Status Kaise Check Kare | Full Process Step by Step | Pan status check", "7 हज़ार", "मई 2026", "4:22")]
FIND = ["लोग YouTube पर ये टॉपिक रोमन हिंग्लिश में सर्च करते हैं (pan card status check, pan card ka status kaise check karen) – देवनागरी में लगभग नहीं। इसलिए टाइटल और टैग रोमन में रखे हैं, डिस्क्रिप्शन में दोनों।",
        "सबसे बड़ा कीवर्ड \"pan card status check\" है (लगभग 35 हज़ार सर्च हर महीने, कॉम्पिटिशन 38/100 – मीडियम)। इसे टाइटल की शुरुआत में रखा है।",
        "\"track pan card status\" और \"pan card ka status kaise check karen\" – दोनों की सर्च पिछले महीने लगभग दोगुनी हुई है, इसलिए दोनों टाइटल में हैं।",
        "टॉप वीडियो 2 से 6 मिनट के हैं और लगभग सबका टाइटल \"Pan Card Status Kaise Check Kare | How to Check Pan Card Status Online\" जैसा है। हमारा वीडियो 2 मिनट का है – ठीक बैठता है।",
        "कम कॉम्पिटिशन वाले सवाल: \"delivery status\" (21/100) और \"no record found\" (15 से 22/100)। इन दोनों के जवाब डिस्क्रिप्शन के FAQ में डाले हैं ताकि वीडियो इन सर्च में भी दिखे।",
        "छोटे चैनल भी इस टॉपिक पर चल रहे हैं – 3.6 हज़ार सब्सक्राइबर वाले चैनल के वीडियो पर 7 हज़ार व्यू आए (उसके नॉर्मल से 24 गुना)।",
        "टॉप वीडियो टाइटल में साल लिखते हैं; आपके कहने के हिसाब से साल कहीं नहीं डाला है।"]

# ---------- kit ----------
TITLE = "PAN Card Status Check Kaise Kare | PAN Card Ka Status Kaise Check Karen | Track PAN Card Online"
ALT = ["How to Check PAN Card Status Online | PAN Card Status Check Kaise Kare | NSDL Protean",
       "PAN Card Status Check | पैन कार्ड का स्टेटस कैसे चेक करें | Website, SMS और Call से",
       "Naya PAN Card Ka Status Kaise Check Karen | How to Track PAN Card Status | Step by Step"]
chap = [("0:00", "इंट्रो"),
        (at('SN'), "स्टेटस चेक करने के लिए क्या चाहिए"),
        (at('S1'), "ऑफिशियल वेबसाइट – Know Status Of PAN Application बटन"),
        (at('S2'), "Application Type चुनना और Acknowledgement Number भरना"),
        (at('S3'), "स्टेटस स्क्रीन पर"),
        (at('ST'), "स्टेटस में क्या क्या लिखा आता है (Under Process, Dispatch)"),
        (at('SM'), "SMS और Call से स्टेटस | UTI वाला PAN"),
        (at('SI'), "रीकैप")]
TAGS = ("pan card status check, pan card status kaise check kare, pan card ka status kaise check karen, how to check pan card status, "
        "how to track pan card status, track pan card status, pan card check kaise kare, naya pan card ka status kaise check karen, "
        "pan card delivery status check, pan card status check online, nsdl pan card status check, pan card application status, "
        "pan card status no record found, protean pan card status, pan card tracking, पैन कार्ड स्टेटस, पैन कार्ड स्टेटस कैसे चेक करें")
HASH = "#PANCardStatus #PANCard #NSDL #Protean #पैनकार्ड #PANCardTracking #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "घर बैठे • ऑनलाइन", "PAN कार्ड स्टेटस चेक करें", "Protean (NSDL) ऑफिशियल साइट",
          "सबसे बड़ा कीवर्ड \"pan card status check\" सीधा थंबनेल पर है, इसलिए सर्च से आने वाले को तुरंत समझ आता है।"),
         ("थंबनेल 2 (सवाल वाला)", "अप्लाई कर दिया?", "PAN कार्ड कहां तक पहुंचा?", "15 डिजिट नंबर से चेक करें",
          "जो लोग कार्ड का इंतज़ार कर रहे हैं, ये सवाल उन्हीं के मन का है। सजेस्टेड वीडियो में अच्छा चल सकता है।"),
         ("थंबनेल 3 (ट्रैक वाला)", "वेबसाइट • SMS • Call", "PAN कार्ड Track करें", "डिस्पैच हुआ या नहीं?",
          "\"track\" और \"delivery status\" वाली सर्च के लिए – ये दोनों तेज़ी से बढ़ रही हैं।")]
DESC_TOP = ("PAN Card status check kaise kare? Is video mein Protean (NSDL) ki official website se PAN card ka status kaise check karen, "
            "step by step dikhaya hai – Acknowledgement Number se, SMS se aur Call se.\n\n"
            "इस वीडियो में आप सीखेंगे: स्टेटस चेक करने के लिए क्या चाहिए, वेबसाइट पर कौन सा ऑप्शन चुनना है, 15 डिजिट का एक्नॉलेजमेंट नंबर कहां भरना है, "
            "स्टेटस में क्या क्या लिखा आता है (Under Process, Dispatch), और SMS या Call से स्टेटस कैसे पता करें।")
LINKS = ["PAN स्टेटस चेक करने का पेज (Track your PAN/TAN Application Status): https://tin.tin.proteantech.in/pantan/StatusTrack.html",
         "ऑनलाइन PAN पेज (ऊपर Know Status Of PAN Application बटन): https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
         "SMS: PTNPAN <स्पेस> 15 डिजिट का एक्नॉलेजमेंट नंबर – 57575 पर भेजें",
         "Protean हेल्पलाइन: 020-27218080 (सुबह 7 बजे से रात 11 बजे तक)",
         "UTIITSL (UTI से अप्लाई किए PAN के लिए): https://www.pan.utiitsl.com/",
         "India Post (स्पीड पोस्ट ट्रैक करने के लिए): https://www.indiapost.gov.in/"]
FAQ = [("PAN card ka status kab se dikhta hai?", "अप्लाई करने के 3 दिन बाद स्टेटस दिखना शुरू होता है।"),
       ("\"No record found\" आए तो क्या करें?", "आम वजहें: अप्लाई किए अभी 3 दिन नहीं हुए, एक्नॉलेजमेंट नंबर गलत भरा है, या Application Type गलत चुना है। "
        "अगर PAN UTI से अप्लाई किया था तो स्टेटस UTIITSL की वेबसाइट पर चेक होगा। फिर भी न दिखे तो हेल्पलाइन पर कॉल करें।"),
       ("PAN card kitne din mein aata hai?", "नॉर्मली PAN कार्ड बनकर डिस्पैच होने में लगभग 2 हफ्ते लगते हैं।"),
       ("PAN card delivery status कैसे चेक करें?", "कार्ड डिस्पैच होने के बाद स्टेटस में स्पीड पोस्ट का नंबर दिखता है। उसी नंबर से India Post की वेबसाइट पर कार्ड ट्रैक कर सकते हैं।"),
       ("Acknowledgement Number कहां मिलेगा?", "PAN अप्लाई करने के बाद मिली एक्नॉलेजमेंट स्लिप पर और ईमेल में।")]
STEPS = ["ऑनलाइन PAN पेज खोलें → ऊपर Know Status Of PAN Application पर क्लिक करें",
         "Application Type में PAN - New / Change Request चुनें",
         "15 डिजिट का Acknowledgement Number भरें",
         "कैप्चा पूरा करें → Submit",
         "स्टेटस स्क्रीन पर आ जाएगा"]
NOTE = ("नोट: नियम और प्रोसेस बदल सकते हैं – ऑफिशियल वेबसाइट पर चेक कर लें। वीडियो में दिखाया गया एक्नॉलेजमेंट नंबर और PAN कार्ड एग्जांपल के लिए हैं, "
        "किसी असली व्यक्ति के नहीं हैं। फॉर्म सबमिट नहीं किया गया है और कैप्चा पूरा नहीं किया गया है। Submit के बाद वाली स्टेटस स्क्रीन रीक्रिएट करके दिखाई गई है – "
        "असली साइट पर स्टेटस का मैसेज और लेआउट आपकी एप्लीकेशन के हिसाब से अलग हो सकता है। SMS भेजने पर आपके मोबाइल ऑपरेटर का चार्ज लग सकता है।")
AI = ["Altered or synthetic content: Yes – वीडियो की आवाज़ AI वॉइस क्लोन से बनाई गई है (क्रिएटर की अपनी आवाज़ का क्लोन)।",
      "Voice credit: Chatterbox Multilingual by Resemble AI (MIT License)."]
PIN = "आपके PAN का स्टेटस क्या दिखा रहा है – Under Process या Dispatch? कमेंट में बताइए 👇 स्टेटस चेक करने का लिंक: https://tin.tin.proteantech.in/pantan/StatusTrack.html"
UPLOAD = ["Category: Education (या Howto & Style)", "Video language: Hindi", "Subtitles: साथ दी गई दोनों फाइलें अपलोड करें – Hindi (.srt) और English (.srt)",
          "Altered content: Yes चुनें (आवाज़ AI वॉइस क्लोन है)", "End screen: PAN Card Online Apply वीडियो + e-PAN Download वीडियो + Subscribe बटन",
          "Card: 1:09 के आसपास e-PAN Download वीडियो का कार्ड लगाएं", "Playlist: PAN Card (तीनों वीडियो एक साथ)",
          "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
assert len(TITLE) <= 100, len(TITLE)
assert all(len(a) <= 100 for a in ALT), [len(a) for a in ALT]
assert len(TAGS) <= 500, len(TAGS)
description = (DESC_TOP + "\n\n🔗 ऑफिशियल लिंक\n" + "\n".join("• " + l for l in LINKS)
    + "\n\n▶ नया PAN कार्ड अप्लाई करने का पूरा वीडियो: [यहां अपने PAN Card Online Apply वीडियो का लिंक डालें]"
    + "\n▶ e-PAN कार्ड डाउनलोड करने का वीडियो: [यहां अपने e-PAN Download वीडियो का लिंक डालें]"
    + "\n\n⏱ चैप्टर\n" + "\n".join(f"{a} {b}" for a, b in chap)
    + "\n\n✅ स्टेप्स\n" + "\n".join(f"{i}. {s}" for i, s in enumerate(STEPS, 1))
    + "\n\n❓ लोग ये भी पूछते हैं\n" + "\n".join(f"• {q}\n  {a}" for q, a in FAQ)
    + "\n\n" + NOTE + "\n\n" + "\n".join(AI) + "\n\nलाइक, शेयर और सब्सक्राइब करें – Service Queries\n\n" + HASH)
txt = ("PAN CARD STATUS CHECK – अपलोड किट (Service Queries)\n" + "=" * 52
    + "\n\nटाइटल (रिसर्च के हिसाब से – यही लगाएं)\n" + TITLE
    + "\n\nटाइटल के और ऑप्शन\n" + "\n".join("• " + a for a in ALT)
    + "\n\n" + "-" * 52 + "\nडिस्क्रिप्शन (पूरा कॉपी करके पेस्ट करें)\n" + "-" * 52 + "\n" + description
    + "\n\n" + "-" * 52 + "\nटैग (कॉपी करके पेस्ट करें)\n" + "-" * 52 + "\n" + TAGS
    + "\n\n" + "-" * 52 + "\nथंबनेल\n" + "-" * 52 + "\n" + "\n".join(f"{n}\n  लिखा है: {tag} | {big} | {strip}\n  क्यों: {why}" for n, tag, big, strip, why in THUMB)
    + "\n\n" + "-" * 52 + "\nपिन करने वाला कमेंट\n" + "-" * 52 + "\n" + PIN
    + "\n\n" + "-" * 52 + "\nअपलोड करते समय\n" + "-" * 52 + "\n" + "\n".join("☐ " + u for u in UPLOAD)
    + "\n\n" + "-" * 52 + "\nरिसर्च में क्या मिला (YouTube India, दिसंबर 2026)\n" + "-" * 52 + "\n" + "\n".join(f"{i}. {f}" for i, f in enumerate(FIND, 1))
    + "\n\nकीवर्ड (हर महीने की सर्च – अंदाज़ा | कॉम्पिटिशन 0 से 100)\n" + "\n".join(f"• {k} – {v:,} | {c}" + (f" | बढ़त {g}" if g else "") for k, v, c, g in KW) + "\n")
open(sys.argv[2], 'w', encoding='utf-8').write(txt)
print('title', len(TITLE), 'chars; alts', [len(a) for a in ALT], '; tags', len(TAGS), 'chars; description', len(description), 'chars')
assert len(description) <= 5000

if len(sys.argv) > 3:   # A4 kit as HTML (-> PDF with pdf.js)
    e = html.escape; br = lambda s: e(s).replace("\n", "<br>")
    rows = "".join(f"<tr><td>{e(k)}</td><td class=n>{v:,}</td><td class=n>{c}</td><td class=n>{e(g) or '–'}</td></tr>" for k, v, c, g in KW)
    comp = "".join(f"<tr><td>{e(ch)}</td><td>{e(t)}</td><td class=n>{e(v)}</td><td class=n>{e(d)}</td><td class=n>{e(l)}</td></tr>" for ch, t, v, d, l in COMP)
    th = "".join(f"<div class=th><img src='pan-card-status-check-thumbnail-{i}.jpg'><b>{e(n)}</b><p>{e(why)}</p></div>" for i, (n, tag, big, strip, why) in enumerate(THUMB, 1))
    doc = f"""<!doctype html><meta charset=utf8><title>PAN Card Status Check – Upload Kit</title><style>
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
<h1>PAN Card Status Check – अपलोड किट</h1><p class=sub>Service Queries • YouTube रिसर्च (India), दिसंबर 2026 • वीडियो: 2 मिनट, Hindi</p>
<h2>1. रिसर्च में क्या मिला</h2><ol>{"".join(f"<li>{e(f)}</li>" for f in FIND)}</ol>
<h3>कीवर्ड – YouTube India</h3><table><tr><th>कीवर्ड</th><th class=n>हर महीने सर्च (अंदाज़ा)</th><th class=n>कॉम्पिटिशन (0–100)</th><th class=n>पिछले महीने बढ़त</th></tr>{rows}</table>
<h3>इस टॉपिक के ऊपर आने वाले वीडियो</h3><table><tr><th>चैनल</th><th>टाइटल</th><th class=n>व्यू</th><th class=n>कब आया</th><th class=n>लंबाई</th></tr>{comp}</table>
<p class=small>सर्च के नंबर vidIQ के अंदाज़े हैं, पक्के नहीं। कॉम्पिटिशन कम = रैंक करना आसान। टॉप वीडियो की लिस्ट "pan card status kaise check kare" सर्च से ली है। दूसरे चैनलों के थंबनेल इस सेशन में खुल नहीं पाए, इसलिए थंबनेल की सलाह कीवर्ड और टाइटल की रिसर्च पर टिकी है।</p>
<h2>2. टाइटल</h2><div class="box title">{e(TITLE)}</div><p class=small>{len(TITLE)} अक्षर (लिमिट 100)। शुरू के 60 अक्षरों में मेन कीवर्ड आ जाता है।</p>
<h3>और ऑप्शन</h3><ul>{"".join(f"<li>{e(a)}</li>" for a in ALT)}</ul>
<h2>3. थंबनेल</h2><div class=ths>{th}</div>
<h2>4. डिस्क्रिप्शन</h2><div class=box>{br(description)}</div><p class=small>दो जगह अपने वीडियो के लिंक डालने हैं (ब्रैकेट वाली लाइनें)। कॉपी-पेस्ट के लिए साथ की .txt फाइल इस्तेमाल करें।</p>
<h2>5. टैग</h2><div class=box>{e(TAGS)}</div><p class=small>{len(TAGS)} अक्षर (लिमिट 500)। ज़्यादा सर्च वाले कीवर्ड पहले रखे हैं।</p>
<h2>6. पिन करने वाला कमेंट</h2><div class=box>{e(PIN)}</div>
<h2>7. अपलोड करते समय</h2><ul>{"".join(f"<li>{e(u)}</li>" for u in UPLOAD)}</ul>
<h2>8. किट में क्या क्या है</h2><ul><li>वीडियो (.mp4)</li><li>3 थंबनेल (.jpg)</li><li>टाइटल / डिस्क्रिप्शन / टैग (.txt)</li><li>सबटाइटल: Hindi (.srt) और English (.srt)</li><li>ये किट (.pdf)</li></ul>
<p class=small>फैक्ट्स का सोर्स: Protean की अपनी वेबसाइट (3 दिन बाद स्टेटस, SMS PTNPAN → 57575, हेल्पलाइन 020-27218080, नॉर्मली 2 हफ्ते)। स्पीड पोस्ट नंबर वाली बात बैंक/फाइनेंस साइटों की गाइड से ली है, Protean के पेज पर सीधे नहीं मिली।</p>"""
    open(sys.argv[3], 'w', encoding='utf-8').write(doc)
