"""Title / description / tags (Hindi) for the e-PAN download video. Chapters come from the timeline (1.1x output).
python make_text.py <timeline.json> <out.txt>"""
import json, sys
tl = json.load(open(sys.argv[1])); S = tl['segments']; SPEED = 1.1
def at(seg, line=None):
    t = S[seg]['offset'] + (S[seg]['lines'][line]['start'] - 0.3 if line is not None else 0)
    t = max(0, t) / SPEED; return f"{int(t // 60)}:{int(t % 60):02d}"
TITLE = "PAN Card Download कैसे करें | e-PAN PDF डाउनलोड | Protean (NSDL) स्टेप बाय स्टेप | Service Queries"
ALT = ["e-PAN कार्ड डाउनलोड कैसे करें | PDF का पासवर्ड क्या है | Protean (NSDL) | Service Queries",
       "PAN कार्ड खो गया? घर बैठे e-PAN डाउनलोड करें | OTP से | Service Queries"]
chap = [("0:00", "इंट्रो"),
        (at('DN'), "e-PAN डाउनलोड के लिए क्या क्या चाहिए"),
        (at('D1'), "ऑफिशियल वेबसाइट – Download e-PAN बटन, फ्री या ₹8.26"),
        (at('D2', 3), "फॉर्म भरना – एक्नॉलेजमेंट नंबर या PAN, आधार, बर्थ का महीना और साल"),
        (at('D3'), "PAN डिटेल, OTP कहां चाहिए, OTP भरना"),
        (at('D5'), "पेमेंट (₹8.26) और PDF डाउनलोड"),
        (at('DP'), "e-PAN PDF का पासवर्ड"),
        (at('DT'), "OTP ना आए तो क्या करें | Income Tax और UTI वाला PAN"),
        (at('DI'), "रीकैप और आउट्रो")]
TAGS = ("पैन कार्ड डाउनलोड, ई पैन कार्ड डाउनलोड, पैन कार्ड डाउनलोड कैसे करें, पैन कार्ड पीडीएफ पासवर्ड, पैन कार्ड खो गया, घर बैठे पैन कार्ड डाउनलोड, "
        "PAN card download, e-PAN card download, PAN card download kaise kare, e-PAN PDF password, Protean e-PAN download, NSDL PAN card download, "
        "download e-PAN by PAN number, download e-PAN by acknowledgement number, lost PAN card download, instant e-PAN download, Service Queries")
assert len(TITLE) <= 100, len(TITLE)
assert len(TAGS) <= 500, len(TAGS)
txt = f"""टाइटल
{TITLE}

टाइटल के और ऑप्शन
• {ALT[0]}
• {ALT[1]}

डिस्क्रिप्शन
इस वीडियो में Protean (NSDL) की ऑफिशियल वेबसाइट से e-PAN कार्ड (PAN कार्ड की PDF) डाउनलोड करना स्टेप बाय स्टेप दिखाया गया है। डाउनलोड के लिए क्या क्या चाहिए, फॉर्म कैसे भरना है, OTP कहां आता है, फीस कब लगती है, PDF का पासवर्ड क्या होता है, और OTP ना आए तो क्या करें – सब कुछ एक ही वीडियो में।

ऑफिशियल लिंक:
• e-PAN डाउनलोड (Get e-PAN Card): https://onlineservices.proteantech.in/paam/requestAndDownloadEPAN.html
• ऑनलाइन PAN पेज (ऊपर Download e-PAN बटन): https://onlineservices.proteantech.in/paam/endUserRegisterContact.html
• Income Tax e-Filing (Instant e-PAN वालों के लिए): https://www.incometax.gov.in/iec/foportal/
• UTIITSL (UTI से बने PAN के लिए): https://www.pan.utiitsl.com/
• Protean हेल्पलाइन: 020-27218080 (सुबह 7 बजे से रात 11 बजे तक)

नया PAN कार्ड अप्लाई करने का पूरा वीडियो: [यहां अपने PAN Card Online Apply वीडियो का लिंक डालें]

चैप्टर
""" + "\n".join(f"{a} {b}" for a, b in chap) + """

चेकलिस्ट
☐ PAN नंबर, या 15 डिजिट का एक्नॉलेजमेंट नंबर
☐ आधार नंबर (PAN वाले ऑप्शन में), बर्थ का महीना और साल
☐ वही मोबाइल नंबर / ईमेल आईडी, जो PAN अप्लाई करते टाइम दिया था (OTP यहीं आता है)
☐ ये पेज उन्हीं के लिए है, जिनका PAN Protean (NSDL) से बना है
☐ PAN बने या PAN में चेंज हुए 30 दिन नहीं हुए – e-PAN 3 बार तक फ्री
☐ 30 दिन से ऊपर – फीस ₹8.26 (टैक्स के साथ)
☐ कैप्चा पूरा करें → Submit → OTP कहां चाहिए चुनें → Generate OTP → OTP भरें → Validate → Download PDF
☐ PDF का पासवर्ड = डेट ऑफ बर्थ, DDMMYYYY (जैसे 12 अप्रैल 1996 → 12041996), बीच में स्पेस या स्लैश नहीं
☐ Income Tax की वेबसाइट से बना Instant e-PAN: e-Filing पोर्टल → Instant e-PAN → Check Status / Download PAN
☐ UTI से बना PAN: UTIITSL की वेबसाइट से डाउनलोड करें
☐ OTP किसी के साथ शेयर ना करें

नोट: फीस और नियम बदल सकते हैं – डाउनलोड करने से पहले ऑफिशियल वेबसाइट पर चेक कर लें। वीडियो में दिखाया गया PAN नंबर, आधार नंबर, मोबाइल नंबर और ईमेल एग्जांपल के लिए हैं, किसी असली व्यक्ति के नहीं हैं। फॉर्म सबमिट नहीं किया गया है और कैप्चा पूरा नहीं किया गया है। Submit के बाद वाली स्क्रीन (PAN डिटेल, OTP, पेमेंट, Download PDF) रीक्रिएट करके दिखाई गई हैं – असली साइट पर ऐसे ही स्टेप मिलते हैं, पर लेआउट थोड़ा अलग हो सकता है; असली OTP या पेमेंट नहीं किया गया है। वीडियो में दिखाया गया PAN कार्ड एक सैंपल इलस्ट्रेशन है।

Altered or synthetic content: Yes – वीडियो की आवाज़ AI वॉइस क्लोन से बनाई गई है (क्रिएटर की अपनी आवाज़ का क्लोन)।
Voice credit: Chatterbox Multilingual by Resemble AI (MIT License).

लाइक, शेयर और सब्सक्राइब करें – Service Queries

#PANCard #ePAN #पैनकार्ड #PANCardDownload #Protean #NSDL #ServiceQueries

टैग
""" + TAGS + "\n"
open(sys.argv[2], 'w', encoding='utf-8').write(txt)
print('title', len(TITLE), 'chars; tags', len(TAGS), 'chars'); print("\n".join(f"{a} {b}" for a, b in chap))
