"""Title / description / tags (Hindi) for the PAN application status video. Chapters come from the timeline (1.1x output).
python make_text.py <timeline.json> <out.txt>"""
import json, sys
tl = json.load(open(sys.argv[1])); S = tl['segments']; SPEED = 1.1
def at(seg, line=None):
    t = S[seg]['offset'] + (S[seg]['lines'][line]['start'] - 0.3 if line is not None else 0)
    t = max(0, t) / SPEED; return f"{int(t // 60)}:{int(t % 60):02d}"
TITLE = "PAN Card Status कैसे चेक करें | Acknowledgement Number से | Protean (NSDL) | Service Queries"
ALT = ["PAN कार्ड कहां तक पहुंचा? ऑनलाइन स्टेटस चेक करें | SMS और Call से भी | Service Queries",
       "PAN Card Application Status Check | घर बैठे, स्टेप बाय स्टेप | Service Queries"]
chap = [("0:00", "इंट्रो"),
        (at('SN'), "स्टेटस चेक करने के लिए क्या चाहिए"),
        (at('S1'), "ऑफिशियल वेबसाइट – Know Status Of PAN Application बटन"),
        (at('S2'), "एप्लीकेशन टाइप चुनना और एक्नॉलेजमेंट नंबर भरना"),
        (at('S3'), "स्टेटस स्क्रीन पर"),
        (at('ST'), "स्टेटस में क्या क्या लिखा आता है"),
        (at('SM'), "SMS और Call से स्टेटस | UTI वाला PAN"),
        (at('SI'), "रीकैप और आउट्रो")]
TAGS = ("पैन कार्ड स्टेटस, पैन कार्ड स्टेटस कैसे चेक करें, पैन कार्ड कहां तक पहुंचा, पैन कार्ड स्टेटस एक्नॉलेजमेंट नंबर से, घर बैठे पैन कार्ड स्टेटस, "
        "PAN card status, PAN card status check, PAN card status kaise check kare, PAN application status, track PAN card, "
        "PAN status by acknowledgement number, NSDL PAN status, Protean PAN status, PAN card status by SMS, Service Queries")
assert len(TITLE) <= 100, len(TITLE)
assert len(TAGS) <= 500, len(TAGS)
txt = f"""टाइटल
{TITLE}

टाइटल के और ऑप्शन
• {ALT[0]}
• {ALT[1]}

डिस्क्रिप्शन
इस वीडियो में Protean (NSDL) की ऑफिशियल वेबसाइट से PAN कार्ड की एप्लीकेशन का स्टेटस चेक करना स्टेप बाय स्टेप दिखाया गया है। स्टेटस के लिए क्या चाहिए, कौन सा ऑप्शन चुनना है, एक्नॉलेजमेंट नंबर कहां भरना है, स्टेटस में क्या क्या लिखा आता है, और SMS या Call से स्टेटस कैसे पता करें – सब कुछ एक ही वीडियो में।

ऑफिशियल लिंक:
• PAN स्टेटस (Track your PAN/TAN Application Status): https://tin.tin.proteantech.in/pantan/StatusTrack.html
• ऑनलाइन PAN पेज (ऊपर Know Status Of PAN Application बटन): https://onlineservices.proteantech.in/paam/endUserRegisterContact.html
• SMS: PTNPAN <स्पेस> 15 डिजिट का एक्नॉलेजमेंट नंबर – 57575 पर भेजें
• Protean हेल्पलाइन: 020-27218080 (सुबह 7 बजे से रात 11 बजे तक)
• UTIITSL (UTI से अप्लाई किए PAN के लिए): https://www.pan.utiitsl.com/
• India Post (स्पीड पोस्ट ट्रैक करने के लिए): https://www.indiapost.gov.in/

नया PAN कार्ड अप्लाई करने का पूरा वीडियो: [यहां अपने PAN Card Online Apply वीडियो का लिंक डालें]
e-PAN कार्ड डाउनलोड करने का वीडियो: [यहां अपने e-PAN Download वीडियो का लिंक डालें]

चैप्टर
""" + "\n".join(f"{a} {b}" for a, b in chap) + """

चेकलिस्ट
☐ 15 डिजिट का एक्नॉलेजमेंट नंबर (एक्नॉलेजमेंट स्लिप पर और ईमेल में मिलता है)
☐ स्टेटस अप्लाई करने के 3 दिन बाद दिखना शुरू होता है
☐ नॉर्मली PAN कार्ड बनकर डिस्पैच होने में लगभग 2 हफ्ते लगते हैं
☐ ऑनलाइन PAN पेज → Know Status Of PAN Application
☐ Application Type → PAN - New / Change Request
☐ एक्नॉलेजमेंट नंबर भरें → कैप्चा पूरा करें → Submit
☐ SMS से: PTNPAN <स्पेस> एक्नॉलेजमेंट नंबर → 57575
☐ Call से: Protean हेल्पलाइन 020-27218080
☐ UTI से अप्लाई किया था तो स्टेटस UTIITSL की वेबसाइट पर चेक होगा

नोट: नियम और प्रोसेस बदल सकते हैं – ऑफिशियल वेबसाइट पर चेक कर लें। वीडियो में दिखाया गया एक्नॉलेजमेंट नंबर और PAN कार्ड एग्जांपल के लिए हैं, किसी असली व्यक्ति के नहीं हैं। फॉर्म सबमिट नहीं किया गया है और कैप्चा पूरा नहीं किया गया है। Submit के बाद वाली स्टेटस स्क्रीन रीक्रिएट करके दिखाई गई है – असली साइट पर स्टेटस का मैसेज और लेआउट आपकी एप्लीकेशन के हिसाब से अलग हो सकता है। SMS भेजने पर आपके मोबाइल ऑपरेटर का चार्ज लग सकता है।

Altered or synthetic content: Yes – वीडियो की आवाज़ AI वॉइस क्लोन से बनाई गई है (क्रिएटर की अपनी आवाज़ का क्लोन)।
Voice credit: Chatterbox Multilingual by Resemble AI (MIT License).

लाइक, शेयर और सब्सक्राइब करें – Service Queries

#PANCard #PANCardStatus #पैनकार्ड #PANStatus #Protean #NSDL #ServiceQueries

टैग
""" + TAGS + "\n"
open(sys.argv[2], 'w', encoding='utf-8').write(txt)
print('title', len(TITLE), 'chars; tags', len(TAGS), 'chars'); print("\n".join(f"{a} {b}" for a, b in chap))
