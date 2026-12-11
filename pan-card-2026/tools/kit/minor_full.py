"""Kit config: the long "minor (child) PAN card - full step by step" video.
Research: how the topic is searched (web search, December 2026) + the earlier PAN kits' YouTube
research; keyword numbers were not available (see RESEARCH_NOTE).
Facts: Protean's own pages (PAN General FAQ, Documents to be submitted, PAN introduction, Guidelines
for Form 93/94, Instructions for filling Form 93, AO Codes), the official Form No. 93 PDF, and
Protean's articles on the minor PAN card."""
from common import AI, UPLOAD_BASE
NAME = "BACHCHE KA PAN CARD – FULL PROCESS"; NAME_EN = "Minor PAN Card Full Process"; LENGTH = "8:15"
THUMB_FILE = "pan-card-minor-full-thumbnail-{i}.jpg"
SUB = "रिसर्च: वेब सर्च + Protean की ऑफिशियल साइट, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऊपर आने वाली गाइड (वेब सर्च)"

KW = ["bachche ka pan card kaise banaye", "minor pan card apply online step by step", "pan card for minor documents",
      "child pan card online apply", "form 93 kaise bhare", "representative assessee kya hota hai",
      "minor pan card fees", "ao code kaise pata kare", "pan card form 93 part e", "minor pan card photo signature",
      "18 saal ke baad pan card update", "pan application status check", "new born baby pan card",
      "pan card documents kahan bheje"]
TOP = ["PAN Card for Minor: How to Apply Online (Process, Documents & Fees) – PolicyBazaar",
       "Can minors get a PAN card? Who can apply, eligibility, documents – Business Today",
       "Minor PAN Card – Process to Apply, Advantages, Required Documents – BankBazaar",
       "Minor PAN card: mistakes to avoid / complete guide – Protean (official articles)",
       "Minor PAN Card application process – Tax2win / ClearTax"]
FIND = ["लोग इसे सबसे ज़्यादा \"bachche ka pan card kaise banaye\" और \"minor pan card apply online\" लिखकर सर्च करते हैं – "
        "टाइटल में दोनों तरह के शब्द रखे हैं, और इस बार \"full process / step by step\" भी जोड़ा है।",
        "छोटे वीडियो पर सबसे ज़्यादा यही पूछा जाता है कि फॉर्म के अंदर क्या क्या भरना है। इसलिए इस वीडियो में ऑफिशियल Form 93 के "
        "सारे पार्ट – A, B, C, D, E, F और G – एक एक करके दिखाए गए हैं।",
        "AO कोड पर लोग अलग से सर्च करते हैं और ज़्यादातर गाइड इसे छोड़ देती हैं। यहां Protean का अपना AO Codes पेज दिखाया गया है।",
        "दूसरा बड़ा कन्फ्यूज़न Representative Assessee का है – लोग या तो ये सेक्शन खाली छोड़ देते हैं या बच्चे की डिटेल दोबारा भर देते हैं।",
        "सबमिट के बाद क्या होता है (टोकन नंबर, चार मोड, एकनॉलेजमेंट, पुणे ऑफिस, पंद्रह दिन) – ये हिस्सा ज़्यादातर वीडियो में नहीं होता।",
        "1 अक्टूबर 2023 के बाद पैदा हुए बच्चों के लिए म्युनिसिपल बर्थ सर्टिफिकेट कंपलसरी है – ये नया रूल बहुत लोगों को देर से पता चलता है।",
        "आपके कहने के हिसाब से इस बार वीडियो के अंदर का सारा टेक्स्ट इंग्लिश में है, और टाइटल/टैग/थंबनेल में साल नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार भी कीवर्ड के सर्च नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। ये रिसर्च वेब सर्च में ऊपर आने वाली गाइड और "
                 "पिछले PAN वीडियो की YouTube रिसर्च के पैटर्न पर टिकी है – कौन सा कीवर्ड कितना बड़ा है, ये पक्का नहीं है।")

TITLE = "Bachche Ka PAN Card Kaise Banaye | Minor PAN Card Full Process Step By Step | Form 93 Complete"
ALT = ["Minor PAN Card Online Apply Full Process | Form 93 Ka Har Part, Documents, AO Code Aur Fees",
       "Bachche Ka PAN Card Step By Step | Form 93 Kaise Bhare | Representative Assessee Aur Full Process",
       "Kya Bachche Ka PAN Card Ban Sakta Hai? | Minor PAN Card A To Z Process | Protean NSDL Official"]
DESC_TOP = ("Bachche ka PAN card kaise banaye – poora step by step video. Protean (NSDL) ki official site se har step: documents, "
            "Form 93 ke sab part (A se G), AO code, fees, submit ke baad kya hota hai aur status check.\n\n"
            "PAN bachche ke naam par banta hai, par form parent bharte hain – unhe Form 93 mein Representative Assessee kehte hain.\n\n"
            "बच्चे का पैन कार्ड ऑनलाइन – पूरा स्टेप बाय स्टेप प्रोसेस।")
LINKS = ["New PAN application (Form 93): https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
         "Guidelines (Form 93 / 94): https://tinpan.proteantech.in/services/pan/form-form_93-form_94.html",
         "Documents to be submitted: https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html",
         "Form No. 93 (official PDF): https://tinpan.proteantech.in/downloads/pan/download/Form%2093.pdf",
         "AO Codes: https://tinpan.proteantech.in/services/pan/pan-aocode.html",
         "Status check: https://tin.tin.proteantech.in/pantan/StatusTrack.html",
         "Protean helpline: 020-27218080 (7 am – 11 pm)"]
RELATED = ["PAN Card online apply video: [yahan iska link dalein]",
           "PAN Card correction video: [yahan iska link dalein]",
           "PAN Card status check video: [yahan iska link dalein]",
           "Reprint PAN Card video: [yahan iska link dalein]"]
CHAP = [("0:00", "Bachche ka PAN – intro"),
        ("0:19", "Official site kholein"),
        ("0:35", "Minor PAN kaise banta hai"),
        ("1:07", "Documents ki list"),
        ("1:58", "Parent ki detail kahan"),
        ("2:11", "Part A – naam, DOB, Aadhaar"),
        ("2:38", "Address aur status"),
        ("3:09", "Part B, C – income aur parents"),
        ("3:47", "Part D – AO code kaise nikale"),
        ("4:12", "Part E – Representative Assessee"),
        ("4:37", "Part F, G – address aur proof"),
        ("5:02", "Online form bharna (live)"),
        ("5:53", "Submit ke baad kya hota hai"),
        ("6:21", "Fees kitni lagti hai"),
        ("6:48", "Acknowledgement aur posting"),
        ("7:11", "Status check karna"),
        ("7:28", "Common queries"),
        ("8:00", "Recap")]
STEPS_HEAD = "Steps"; STEPS_NUM = True
STEPS = ["Protean ki site par Services - PAN - Apply Online kholein",
         "Documents taiyar karein: bachche ka Aadhaar, parent ka proof, date of birth ka proof",
         "Part A: bachche ka naam (Aadhaar jaisa), gender, DOB, Aadhaar aur address",
         "Part B: source of income – income na ho to No Income",
         "Part C: single parent ka option, phir mata aur pita dono ke naam",
         "Part D: AO code (Area Code, AO Type, Range Code, AO Number)",
         "Part E: parent ka naam, PAN ya Aadhaar, address, mobile aur email",
         "Part F/G: card kahan bheje aur kaun se proof lagaye – sign parent karte hain",
         "Online page par Form 93 + Individual chunein aur bachche ki detail bharein",
         "Token number se form save hota hai; documents bhejne ke 4 option milte hain",
         "Fees bharein aur acknowledgement print karein",
         "Physical mode mein acknowledgement aur proof 15 din ke andar Pune bhejein",
         "Acknowledgement number se status track karein – card normally 2 hafte"]
FAQ = [("Bachche ka PAN card ban sakta hai?", "Haan. Income Tax Act 2025 ke section 303 ke hisaab se minor ko Representative Assessee "
        "represent kar sakta hai – PAN bachche ke naam par banta hai, form parent bharte hain."),
       ("Representative Assessee kya hota hai?", "Jo parent bachche ki taraf se form bharte aur sign karte hain. Form 93 ke Part E mein unka naam, "
        "PAN (ya Aadhaar), address, mobile aur email compulsory hai."),
       ("Minor PAN ke liye kaun se documents lagte hain?", "Bachche ka Aadhaar, aur parent ka koi listed document – official list ke Note 1 aur Note 3 ke hisaab se "
        "wahi identity aur address proof dono maana jata hai. Date of birth ka proof alag se."),
       ("Birth certificate compulsory hai kya?", "1 October 2023 ko ya uske baad paida hue bachchon ke liye municipal birth certificate compulsory hai."),
       ("AO code kahan se milega?", "Protean ke AO Codes page par region wise list hai – usmein se Area Code, AO Type, Range Code aur AO Number "
        "lena hai. Online form mein search ka option bhi hai."),
       ("Documents bhejne ke kitne option hain?", "Chaar: e-KYC & e-Sign, scanned images e-Sign ke saath, scanned images DSC ke saath, ya post. "
        "Paperless mode mein post nahi karna padta."),
       ("Minor ke PAN card par photo kyun nahi hoti?", "Card par photo aur signature print nahi hote – photo ki jagah \"Minor\" likha aata hai."),
       ("18 saal ke baad kya karna padta hai?", "PAN number wahi rehta hai, photo aur signature add karwane ke liye PAN update karwana hota hai."),
       ("Minor PAN ki fees kitni hai?", "Physical card India mein Rs 107 (post mode) ya Rs 101 (paperless). Sirf e-PAN ke liye Rs 72 ya Rs 66, taxes ke saath.")]
NOTE = ("Note: Rules, fees aur process badal sakte hain – apply karte time official site par jo dikhe wahi final maanein. Video ke naam, "
        "DOB, email aur mobile example hain. Form submit nahi kiya gaya – Submit sirf dikhaya gaya hai.")
TAGS = ("bachche ka pan card kaise banaye, minor pan card apply online, minor pan card full process, child pan card online apply, "
        "pan card for minor, minor pan card documents, form 93 kaise bhare, representative assessee, ao code kaise pata kare, "
        "minor pan card fees, pan card for child under 18, bacho ka pan card, nsdl minor pan card, protean pan card, "
        "pan application status check, बच्चे का पैन कार्ड, माइनर पैन कार्ड")
HASH = "#PANCard #MinorPANCard #BachcheKaPANCard #Form93 #NSDL #Protean #पैनकार्ड #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "18 साल से कम उम्र", "बच्चे का PAN कार्ड", "फुल प्रोसेस स्टेप बाय स्टेप",
          "सबसे बड़ी सर्च \"bachche ka pan card\" सीधी थंबनेल पर है, और \"फुल प्रोसेस\" लंबे वीडियो का वादा करता है।"),
         ("थंबनेल 2 (फॉर्म वाला)", "Form 93 • हर पार्ट", "Minor PAN Card", "डॉक्यूमेंट • AO कोड • फीस",
          "जो लोग फॉर्म भरने में अटकते हैं उनके लिए – AO कोड और फीस दोनों शब्द थंबनेल पर हैं।"),
         ("थंबनेल 3 (सवाल वाला)", "जवाब – हां", "क्या बच्चे का PAN बनता है?", "A to Z प्रोसेस एक वीडियो में",
          "सवाल वाली थंबनेल पर क्लिक ज़्यादा आता है, क्योंकि ज़्यादातर पेरेंट्स यही सवाल सर्च करते हैं।")]
PIN = ("आपके बच्चे की उम्र कितनी है और PAN किस काम के लिए चाहिए? कमेंट में बताइए 👇 "
       "ऑफिशियल एप्लीकेशन लिंक: https://onlineservices.proteantech.in/paam/endUserRegisterContact.html")
UPLOAD = UPLOAD_BASE + ["End screen: PAN Card Apply वीडियो + PAN Card Correction वीडियो + Subscribe बटन",
                        "Card: AO कोड वाले हिस्से में PAN Card Apply वीडियो का कार्ड लगाएं",
                        "Playlist: PAN Card (सारे वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें",
                        "चैप्टर डिस्क्रिप्शन में हैं – अपलोड के बाद एक बार चेक कर लें कि YouTube ने पकड़ लिए हैं",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (11 दिसंबर 2026 को पढ़े गए): Protean का PAN General FAQ (\"Section 303 of IT Act, 2025 ... may be represented through a "
             "Representative Assessee\"); \"Guidelines\" पेज – ऑनलाइन एप्लीकेशन के स्टेप, टोकन नंबर, चार मोड (e-KYC & e-Sign / e-Sign scanned / DSC "
             "scanned / physical), फीस टेबल, एकनॉलेजमेंट, और डॉक्यूमेंट भेजने का पता (INCOME TAX PAN SERVICES UNIT, Sapphire Chambers, Baner, Pune 411045) "
             "और \"within 15 days\" वाला रूल; \"Instructions for filling Form 93\" पेज – नाम के आगे टाइटल नहीं, आधार वाला नाम कार्ड पर प्रिंट होता है, "
             "आधार कंपलसरी, रेज़िडेंस एड्रेस कंपलसरी, ऑफिस एड्रेस ऑप्शनल (कम्युनिकेशन एड्रेस बनाने पर प्रूफ कंपलसरी), पासपोर्ट सिर्फ नॉन-रेज़िडेंट के लिए, "
             "TIN ऑप्शनल, मोबाइल और ईमेल कंपलसरी, कम से कम एक source of income, सिंगल पेरेंट को छोड़कर दोनों पेरेंट के नाम, item 15 (कार्ड पर किसका नाम), "
             "AO कोड एप्लीकेंट भरता है, Part E माइनर के लिए कंपलसरी; \"Documents to be submitted\" पेज के Note 1, Note 3 और row 23; ऑफिशियल Form No. 93 "
             "PDF के Part A से Part G; AO Codes पेज; और PAN introduction पेज से फीस (₹107 / ₹101 फिजिकल कार्ड, ₹72 / ₹66 सिर्फ e-PAN, taxes समेत) और "
             "\"normally two weeks\" वाला डिस्पैच टाइम। कार्ड पर फोटो की जगह \"Minor\" प्रिंट होने और 18 साल पर अपडेट वाली बात Protean के अपने आर्टिकल से है।")
