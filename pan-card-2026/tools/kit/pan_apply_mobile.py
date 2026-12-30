"""Kit config: the "Mobile se PAN card apply kaise karein" video (official Protean site in mobile view).
Research: the keyword numbers are the vidIQ numbers (YouTube India) collected for the earlier "PAN Card Online Apply"
kit this month - no new numbers could be fetched for the "mobile" phrases (see RESEARCH_NOTE).
Facts: the official Protean pages (tinpan.proteantech.in, onlineservices.proteantech.in, proteantech.in) read on
30 December 2026 - see full/make_script_pm.py.
The chapter times and the video length are computed from the voice timeline (src/pm_timeline.json; the final
video runs at 1.1x)."""
import json, os
from common import AI, UPLOAD_BASE
NAME = "MOBILE SE PAN CARD APPLY"; NAME_EN = "PAN Card Apply on Mobile"
THUMB_FILE = "pan-apply-mobile-thumbnail-{i}.jpg"
SUB = "रिसर्च: vidIQ कीवर्ड (पहले वाली PAN रिसर्च) + Protean के ऑफिशियल पेज, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऑफिशियल पेज"

_T = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "src", "pm_timeline.json")))["segments"]
_NAMES = {"ZA": "Mobile se PAN card apply – kya kya dekhenge",
          "Z1": "Official site mobile mein – Form 93 kiske liye hai",
          "Z2": "Documents ki official list – Aadhaar se DOB proof?",
          "ZB": "Photo, signature aur PDF mobile mein ready karna",
          "ZC": "Fee – Rs 101 / Rs 66",
          "Z3": "Online form bharna – application type, naam, DOB, email",
          "ZD": "Token number aur document mode (e-KYC / e-Sign)",
          "ZE": "Form mein aage kya bharna hota hai",
          "Z4": "AO code kahan se dekhein",
          "ZF": "Confirmation, payment, e-Sign OTP, acknowledgement",
          "ZG": "Status aur delivery",
          "ZH": "Common queries",
          "ZI": "Short mein poora process"}
_t = 0.0; CHAP = []
for _k, _v in _T.items():
    CHAP.append((f"{int(_t / 1.1) // 60}:{int(_t / 1.1) % 60:02d}", _NAMES[_k])); _t += _v["dur"]
LENGTH = f"{int(_t / 1.1) // 60}:{int(_t / 1.1) % 60:02d}"

KW = [("pan card apply", 551643, 60, ""), ("pan card online apply", 405821, 56, ""), ("pan card apply online", 405821, 60, ""),
      ("how to apply pan card", 207008, 60, ""), ("new pan card", 79658, 64, ""), ("pan card photo", 58171, 43, ""),
      ("new pan card apply", 55858, 70, "+90%"), ("pan card kaise banaye", 54960, 63, "−40%"),
      ("pan card apply online new", 39350, 72, "+98%"), ("online pan card apply kaise kare", 27674, 55, ""),
      ("pan card apply kaise kare", 26373, 55, "+112%")]
TOP = ["tinpan.proteantech.in – Services → PAN → Apply Online: नए फॉर्म (Form No. 93 / 94) का नोटिस और लिंक (ऑफिशियल)",
       "tinpan.proteantech.in – Documents to be Submitted: आइडेंटिटी / एड्रेस / डेट ऑफ बर्थ प्रूफ की टेबल (ऑफिशियल)",
       "onlineservices.proteantech.in – Online PAN application: फॉर्म का पहला पेज (ऑफिशियल)",
       "tinpan.proteantech.in – Search Your AO Code, फीस टेबल, Guidelines और Instructions (ऑफिशियल)"]
FIND = ["\"pan card online apply\" की लगभग 4 लाख सर्च हर महीने होती हैं (ये नंबर इसी महीने की पहले वाली PAN रिसर्च के हैं)। \"new\" और "
        "\"kaise kare\" वाले कीवर्ड बढ़ रहे हैं, इसलिए टाइटल में \"Mobile Se PAN Card Apply Kaise Kare\" और \"New PAN Card\" दोनों हैं।",
        "पहले वाली रिसर्च में ऊपर आने वाले वीडियो में \"Complete Mobile Guide\" वाला टाइटल भी था – यानी लोग मोबाइल से अप्लाई करना ढूंढते हैं। "
        "\"mobile se\" वाले कीवर्ड के अलग नंबर इस बार नहीं मिल पाए।",
        "आपके चैनल पर पहले से \"PAN Card Online Apply (Form 93)\" वीडियो है। ये वीडियो उससे अलग रखा है: पूरा मोबाइल व्यू में है, छोटा है, "
        "और इसमें \"डॉक्यूमेंट मोबाइल में कैसे रेडी करें\" वाला हिस्सा है। टाइटल भी अलग रखा है ताकि दोनों वीडियो आपस में ना टकराएं।",
        "ऑफिशियल साइट मोबाइल के ब्राउज़र में अपने मोबाइल लेआउट में खुलती है – चारों पेज (Apply Online, Documents, फॉर्म, AO Code) मोबाइल व्यू "
        "में रिकॉर्ड हुए हैं।",
        "डॉक्यूमेंट वाली ऑफिशियल टेबल में आधार के आगे Proof of Identity – Yes, Proof of Address – Yes, और DOB – No लिखा है। ये बात "
        "बहुत लोगों को नहीं पता, इसलिए इसे वीडियो और Common Queries दोनों में रखा है।",
        "फीस Protean की फीस टेबल से है: पेपरलेस मोड में फिज़िकल कार्ड ₹101 और बस ई-पैन ₹66 (टैक्स मिलाकर); e-KYC / e-Sign चुनने पर "
        "₹5.90 का e-Sign चार्ज।",
        "\"घर बैठे\", \"फ्री\", \"2 मिनट में\" जैसी कोई बात वीडियो, टाइटल या थंबनेल में नहीं है – ऑफिशियल पेज पर ऐसा कुछ नहीं लिखा।",
        "आपके कहने के हिसाब से: असली रिकॉर्डिंग, कहीं DEMO या SAMPLE नहीं लिखा, वीडियो के अंदर का सारा टेक्स्ट इंग्लिश में, और "
        "टाइटल / टैग / थंबनेल में साल नहीं डाला।"]
RESEARCH_NOTE = ("कीवर्ड के नंबर vidIQ के अंदाज़े हैं और इसी महीने की पहले वाली PAN रिसर्च से लिए हैं – इस वीडियो के लिए नए नंबर नहीं निकल पाए "
                 "(vidIQ के क्रेडिट खत्म हैं)। \"mobile se pan card\" वाले कीवर्ड कितने बड़े हैं, ये पक्का नहीं है। कॉम्पिटिशन कम = रैंक करना आसान।")

TITLE = "Mobile Se PAN Card Apply Kaise Kare | New PAN Card Apply Online | Form 93, Fee, Documents"
ALT = ["Mobile Se PAN Card Kaise Banaye | New PAN Card Online Apply Step By Step | Form 93",
       "PAN Card Apply Online Mobile Se | Documents Kaise Ready Karein, Fee, Form Bharna | Hindi",
       "New PAN Card Apply Online From Mobile | Documents, Fee Rs 101, Form No. 93 | Hindi",
       "PAN Card Online Apply Mobile Se | Aadhaar Se DOB Proof? | Fee, AO Code, Token Number"]
DESC_TOP = ("Mobile se naya PAN card apply kaise karein – poora process Protean ki official site par, mobile ke browser mein. "
            "Is video mein official site ke page mobile view mein record kiye gaye hain.\n\n"
            "Video mein: Apply Online page aur naya Form No. 93, documents ki official list (Aadhaar identity aur address proof "
            "hai, par date of birth proof nahi), photo / signature / PDF mobile mein kaise ready karein, fee (paperless mode mein "
            "physical card Rs 101, sirf e-PAN Rs 66), online form ka pehla page (application type, naam, date of birth, email, "
            "mobile, consent, captcha), token number, document mode (e-KYC / e-Sign / physical), AO code, payment, e-Sign OTP, "
            "acknowledgement number, status aur delivery.\n\n"
            "Form is video mein submit nahi kiya gaya – Submit button sirf dikhaya gaya hai. Token number ke baad ke screen "
            "is video mein record nahi hain; unke step Protean ki official guidelines se bataye gaye hain.\n\n"
            "मोबाइल से नया पैन कार्ड अप्लाई कैसे करें – फॉर्म 93, फीस, डॉक्यूमेंट, स्टेप बाय स्टेप।")
LINKS = ["Apply Online (PAN): https://tinpan.proteantech.in/services/pan/pan-index.html",
         "Documents to be Submitted: https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html",
         "Online PAN application: https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
         "AO code: https://tinpan.proteantech.in/services/pan/pan-aocode.html",
         "Protean call centre: 020-2721 8080"]
RELATED = ["PAN Card Online Apply (Form 93) – detail video: [yahan iska link dalein]",
           "PAN Card status check video: [yahan iska link dalein]"]
STEPS_HEAD = "Process"; STEPS_NUM = True
STEPS = ["Photo, signature aur documents mobile mein ready karein (photo / signature JPEG 50 KB se kam, document PDF har page 300 KB se kam – upload page ki limit final hai)",
         "Mobile browser mein Protean ki official site par Services > PAN > Apply Online kholein",
         "Apply par tap karein, Application Type mein 'New PAN - Form No. 93 (Indian Citizen)' select karein",
         "Naam (Aadhaar ke hisaab se, bina title), date of birth, email aur mobile bharein, consent tick karein, captcha poora karke Submit karein",
         "Token number save karein, document mode select karein (e-KYC / e-Sign paperless hain)",
         "Baaki form bharein: gender, Aadhaar number, address, source of income, parents ka naam, AO code",
         "Confirmation screen par detail check karein, payment karein (debit card / credit card / net banking), e-Sign ka OTP daalein",
         "15 digit ka acknowledgement number save karein – 3 din baad isse status track hota hai"]
FAQ = [("Kya ye site mobile mein chalti hai?",
        "Haan, official site mobile ke browser mein apne mobile layout mein khulti hai – video mein wahi dikhaya gaya hai."),
       ("Fee kitni hai?",
        "Protean ki fee table ke hisaab se paperless mode mein physical PAN card Rs 101 aur sirf e-PAN Rs 66 (tax milakar). e-KYC ya e-Sign chunne par Rs 5.90 ka e-Sign charge lagta hai. Payment page par jo amount dikhe wahi final hai."),
       ("Kya Aadhaar se date of birth proof ho jata hai?",
        "Official list (Form 93) mein Aadhaar ke aage Proof of Identity – Yes, Proof of Address – Yes, aur DOB – No likha hai. Date of birth ke liye passport, driving licence, voter ID ya 10th ki mark sheet jaisa document rakhein."),
       ("PAN card kitne din mein aata hai?",
        "Protean ke hisaab se application sahi ho to PAN card normally do hafte mein dispatch hota hai. e-PAN email par PDF mein aata hai."),
       ("Form beech mein chhoot jaye to?",
        "Token number se 'Resume Application' mein jaakar form poora kar sakte hain. Token number email par bhi aata hai.")]
NOTE = ("Note: Ye channel Protean ya Income Tax Department se juda nahi hai. Site ka design, fee aur rules badal sakte hain – "
        "official site par jo dikhe wahi final maanein. Is video mein form submit nahi kiya gaya, koi captcha, OTP ya payment "
        "nahi hua; form mein bhara gaya naam kalpanik hai, email aur mobile number blur hain. Recording mobile view mein hai "
        "(phone ke size ki browser window). Apna OTP kisi ko na batayein.")
TAGS = ("mobile se pan card kaise banaye, mobile se pan card apply kaise kare, pan card apply online, pan card online apply, "
        "new pan card apply online, pan card kaise banaye, pan card apply kaise kare, how to apply pan card, pan card form 93, "
        "pan card documents, pan card fees, pan card photo signature size, ao code pan card, protean pan apply, "
        "मोबाइल से पैन कार्ड कैसे बनाएं, पैन कार्ड अप्लाई")
HASH = "#PANCard #PANCardApply #MobileSePANCard #Form93 #Protean #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "मोबाइल से", "नया PAN कार्ड – अप्लाई कैसे करें?", "फॉर्म 93 • फीस • डॉक्यूमेंट",
          "सबसे सीधी बात: \"मोबाइल से\" + \"नया PAN कार्ड\" – थंबनेल पढ़ते ही टॉपिक समझ आ जाता है।"),
         ("थंबनेल 2 (फीस वाला)", "पूरा प्रोसेस", "मोबाइल से PAN कार्ड अप्लाई", "कार्ड ₹101 • ई-पैन ₹66",
          "फीस लोग सबसे पहले पूछते हैं – दोनों अमाउंट Protean की फीस टेबल से हैं।"),
         ("थंबनेल 3 (फॉर्म 93 वाला)", "नया फॉर्म 93", "PAN कार्ड – मोबाइल से अप्लाई", "डॉक्यूमेंट • फीस • फॉर्म भरना",
          "Form 93 नया है – जो लोग नया फॉर्म ढूंढ रहे हैं उनके लिए।")]
PIN = ("मोबाइल से PAN अप्लाई करते टाइम कहीं अटक जाएं तो कमेंट में पूछिए 👇 ध्यान रखिए: ऑफिशियल लिस्ट में आधार डेट ऑफ बर्थ का प्रूफ नहीं है। "
       "ऑफिशियल साइट: https://tinpan.proteantech.in/services/pan/pan-index.html")
UPLOAD = UPLOAD_BASE + ["End screen: PAN Card Online Apply (Form 93) वाला डिटेल वीडियो + Subscribe बटन",
                        "Playlist: PAN Card (PAN वाले सारे वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें (या वो लाइनें हटा दें)",
                        "चैप्टर डिस्क्रिप्शन में हैं – अपलोड के बाद एक बार चेक कर लें कि YouTube ने पकड़ लिए हैं",
                        "अपलोड से पहले एक बार Protean की फीस टेबल देख लें – फीस बदली हो तो डिस्क्रिप्शन और थंबनेल 2 में बदल दें",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (30 दिसंबर 2026 को पढ़े गए) – Protean के ऑफिशियल पेज: "
             "(1) Apply Online पेज – 'With effect from April 01, 2026, PAN applications are required to be furnished in the new "
             "forms prescribed by ITD ... revised Form No. 93 / Form No. 94 only'; 'This form should be used when the applicant has "
             "never applied for a PAN or does not have PAN allotted to him.' "
             "(2) Documents to be Submitted (Form 93) – टेबल: AADHAAR Card – Proof of Identity: Yes, Proof of Address: Yes, DOB: No; "
             "Indian Passport / Driving licence / Elector's photo identity card – DOB: Yes; Matriculation certificate or mark sheet – "
             "DOB: Yes; Electricity bill / Bank account statement (Not more than three months old) – Proof of Address: Yes। "
             "(3) फीस टेबल – पेपरलेस मोड में फिज़िकल PAN कार्ड ₹101, बस e-PAN ₹66 (टैक्स मिलाकर); 'eSign charges Rs. 5.90 ... if eKYC "
             "and/or e-Sign Service is selected'; डिस्पैच नॉर्मली दो वीक; स्टेटस तीन दिन बाद 15 डिजिट के एक्नॉलेजमेंट नंबर से; कॉल सेंटर "
             "020-2721 8080। "
             "(4) Guidelines – टोकन नंबर स्क्रीन पर और ईमेल पर; कन्फर्मेशन स्क्रीन; पेपरलेस मोड में पेमेंट 'only through Credit Card/Debit "
             "Card or Net banking'; फिज़िकल मोड में डॉक्यूमेंट 15 दिन के अंदर पुणे; 'It is mandatory to quote Aadhaar'; एक्नॉलेजमेंट स्क्रीन "
             "और ईमेल पर। "
             "(5) Instructions – फॉर्म बस इंग्लिश में; स्टार वाले फील्ड कंपलसरी; एक से ज़्यादा PAN रखना इल्लीगल; AO कोड (Area Code, AO Type, "
             "Range Code, AO Number) कंपलसरी; नाम के आगे टाइटल नहीं; आधार वाला नाम कार्ड पर प्रिंट होता है। "
             "(6) Search Your AO Code पेज – 'It is mandatory for the applicants to mention the AO code in the PAN application'; "
             "लिस्ट रीजन के हिसाब से Excel फाइलों में। "
             "(7) Online PAN application पेज – फील्ड और लाल नोट ('If Name as per Aadhaar contains initials...')। "
             "(8) फोटो / सिग्नेचर / PDF की लिमिट – Protean (proteantech.in) का आर्टिकल 'PAN card documents scanning & uploading': "
             "फोटो और सिग्नेचर JPEG, मैक्स 50 KB; डॉक्यूमेंट PDF, हर पेज मैक्स 300 KB; सिग्नेचर प्लेन वाइट पेपर पर ब्लैक पेन से। इस आर्टिकल "
             "में फोटो के cm साइज़ पुराने नोट से अलग लिखे हैं, इसलिए वीडियो में cm साइज़ नहीं बोले – कहा है कि अपलोड पेज की लिमिट फाइनल है। "
             "वीडियो में क्या असली रिकॉर्डिंग है: Protean के चार असली पेज (Apply Online, Documents to be Submitted, Online PAN application, "
             "Search Your AO Code) – फोन के साइज़ की ब्राउज़र विंडो में (412 px चौड़ी, मोबाइल ब्राउज़र की पहचान के साथ) रिकॉर्ड किए गए, इसलिए "
             "साइट ने अपना मोबाइल लेआउट दिखाया। ये किसी असली फोन की स्क्रीन रिकॉर्डिंग नहीं है – फोन का फ्रेम, ऊपर का एड्रेस बार, टच वाला "
             "गोल निशान, लाल फ्रेम, दाईं तरफ का 'ZOOMED VIEW' (उसी रिकॉर्डिंग का बड़ा हिस्सा) और इंग्लिश नोट एडिटिंग में जोड़े गए हैं; "
             "एड्रेस बार में पेज का असली एड्रेस लिखा है। साइट के हेडर की एक इमेज साइट पर ही नहीं खुल रही थी, उसका टूटा हुआ आइकन छुपाया है। "
             "फॉर्म में भरा नाम (ROHAN KUMAR VERMA) और डेट ऑफ बर्थ कल्पनिक हैं; ईमेल और मोबाइल टाइप होने से पहले ही धुंधले किए गए हैं। "
             "कंसेंट का बॉक्स टिक किया गया, पर कैप्चा नहीं डाला और फॉर्म सबमिट नहीं किया – कोई एप्लीकेशन, OTP या पेमेंट नहीं हुआ। "
             "क्या रिकॉर्डिंग नहीं है: टोकन नंबर के बाद के स्क्रीन (डॉक्यूमेंट मोड, बाकी फॉर्म, कन्फर्मेशन, पेमेंट, e-Sign, एक्नॉलेजमेंट) – ये असली "
             "एप्लीकेशन के बिना नहीं खुलते, इसलिए सादे इंग्लिश कार्ड पर Protean की गाइडलाइन के हिसाब से बताए हैं। फीस, 'फाइलें रेडी करना', "
             "Common Queries और रीकैप भी सादे कार्ड हैं। "
             "आवाज़: इस बार भी असली वॉइस सैंपल फाइल सर्वर पर नहीं थी, इसलिए सैंपल आपकी ही पहले बनी क्लोन आवाज़ वाली लाइनों से बनाया गया, "
             "और वही Chatterbox किट उन्हीं सेटिंग पर चलाई गई। 'स' की तेज़ आवाज़ CSC वीडियो की तरह हल्की की गई है। "
             "आवाज़ की जांच: 80 की 80 लाइनें दो स्पीच-रिकग्निशन मॉडल से चेक हुईं; जिन लाइनों के आखिर में फालतू आवाज़ या शब्द आ गए थे "
             "उन्हें दूसरे टेक से बदला गया या वो हिस्सा काट दिया गया। ये मशीन की जांच है, कान से सुनकर नहीं – अपलोड से पहले एक बार "
             "पूरा वीडियो खुद सुन लीजिए।")
