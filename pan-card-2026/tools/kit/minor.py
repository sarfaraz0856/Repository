"""Kit config: minor (child) PAN card video. Research: how the topic is searched (web search, December 2026)
+ the earlier PAN kits' YouTube research; keyword numbers were not available (see RESEARCH_NOTE).
Facts: Protean's own pages (PAN General FAQ, Documents to be submitted, PAN introduction), the official
Form No. 93 PDF, and Protean's articles on the minor PAN card."""
from common import AI, UPLOAD_BASE
NAME = "BACHCHE KA PAN CARD (MINOR)"; NAME_EN = "Minor PAN Card Online Apply"; LENGTH = "LENGTH_PLACEHOLDER"
THUMB_FILE = "pan-card-minor-thumbnail-{i}.jpg"
SUB = "रिसर्च: वेब सर्च + Protean की ऑफिशियल साइट, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऊपर आने वाली गाइड (वेब सर्च)"

KW = ["bachche ka pan card kaise banaye", "minor pan card apply online", "pan card for minor documents",
      "child pan card online apply", "minor pan card kya hota hai", "pan card for child under 18",
      "representative assessee kya hota hai", "minor pan card fees", "bacho ka pan card online",
      "minor pan card photo signature", "18 saal ke baad pan card update", "new born baby pan card"]
TOP = ["PAN Card for Minor: How to Apply Online (Process, Documents & Fees) – PolicyBazaar",
       "Can minors get a PAN card? Who can apply, eligibility, documents – Business Today",
       "Minor PAN Card – Process to Apply, Advantages, Required Documents – BankBazaar",
       "Minor PAN card: mistakes to avoid / complete guide – Protean (official articles)",
       "Minor PAN Card application process – Tax2win / ClearTax"]
FIND = ["लोग इसे सबसे ज़्यादा \"bachche ka pan card kaise banaye\" और \"minor pan card apply online\" लिखकर सर्च करते हैं – "
        "टाइटल में दोनों तरह के शब्द रखे हैं।",
        "सबसे बड़ा कन्फ्यूज़न Representative Assessee वाला है। ऊपर आने वाली लगभग हर गाइड कहती है कि लोग या तो ये सेक्शन खाली छोड़ देते हैं, "
        "या उसमें फिर से बच्चे की डिटेल भर देते हैं। वीडियो में ऑफिशियल Form 93 का Part E दिखा कर ये पॉइंट अलग से समझाया है।",
        "दूसरा बड़ा सवाल – कार्ड पर फोटो क्यों नहीं है। माइनर के कार्ड पर फोटो और सिग्नेचर प्रिंट नहीं होते, फोटो की जगह \"Minor\" लिखा आता है, "
        "और 18 साल के बाद अपडेट करवाना पड़ता है। ये बात टिप्स वाले हिस्से और FAQ, दोनों में है।",
        "1 अक्टूबर 2023 के बाद पैदा हुए बच्चों के लिए म्युनिसिपल बर्थ सर्टिफिकेट कंपलसरी है – ये नया रूल बहुत लोगों को देर से पता चलता है, "
        "इसलिए ये ऑफिशियल डॉक्यूमेंट लिस्ट पर दिखा कर बताया है।",
        "फीस को लेकर अलग-अलग साइट अलग नंबर लिखती हैं। वीडियो में Protean के अपने पेज से ₹107 / ₹101 (फिजिकल कार्ड) और ₹72 / ₹66 (सिर्फ e-PAN) दिखाए हैं।",
        "आपके कहने के हिसाब से टाइटल, टैग, डिस्क्रिप्शन और थंबनेल में साल नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार भी कीवर्ड के सर्च नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। ये रिसर्च वेब सर्च में ऊपर आने वाली गाइड और "
                 "पिछले PAN वीडियो की YouTube रिसर्च के पैटर्न पर टिकी है – कौन सा कीवर्ड कितना बड़ा है, ये पक्का नहीं है।")

TITLE = "Bachche Ka PAN Card Kaise Banaye | Minor PAN Card Online Apply | Documents, Fees Aur Full Process"
ALT = ["Minor PAN Card Online Apply Kaise Kare | Bachche Ka PAN Card | Documents, Fees Aur Parent Ki Detail",
       "Kya Bachche Ka PAN Card Ban Sakta Hai? | Minor PAN Card Full Process | Protean NSDL Official Site",
       "Bachche Ka PAN Card Online | Representative Assessee Kya Hota Hai | Minor PAN Card Step By Step"]
DESC_TOP = ("Kya bachche ka bhi PAN card ban sakta hai? Haan – minor yani 18 saal se kam umar ke bachche ka PAN online apply ho jata hai. "
            "Is video mein Protean (NSDL) ki official website se poora process dikhaya hai: documents kaun se lagte hain, fees kitni hai, "
            "aur official Form 93 ke Part E mein parent (Representative Assessee) ki detail kahan bharni hai.\n\n"
            "PAN bachche ke naam par banta hai, par form parent ya guardian bharte hain. Minor ke card par photo aur "
            "signature print nahi hote – 18 saal ke baad update karwana padta hai.\n\n"
            "बच्चे का पैन कार्ड ऑनलाइन कैसे बनवाएं – डॉक्यूमेंट, फीस और पूरा प्रोसेस।")
LINKS = ["New PAN application (Form 93): https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
         "Documents to be submitted: https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html",
         "Form No. 93 (official PDF): https://tinpan.proteantech.in/downloads/pan/download/Form%2093.pdf",
         "Fees aur processing time: https://tinpan.proteantech.in/services/pan/pan-introduction.html",
         "Status check: https://tin.tin.proteantech.in/pantan/StatusTrack.html",
         "Protean helpline: 020-27218080 (7 am – 11 pm)"]
RELATED = ["PAN Card online apply video: [yahan apne PAN Card Apply video ka link dalein]",
           "PAN Card correction video: [yahan apne PAN Card Correction video ka link dalein]",
           "PAN Card status check video: [yahan apne PAN Card Status Check video ka link dalein]",
           "Reprint PAN Card video: [yahan apne Reprint PAN Card video ka link dalein]"]
CHAP = [
    ("0:00", "Intro"),
    ("0:18", "Minor ka PAN kaise banta hai"),
    ("0:50", "Documents kya kya lagenge"),
    ("1:28", "Form 93 kahan se download kare"),
    ("1:41", "Part E - parent ki detail"),
    ("2:06", "Online apply ka process"),
    ("2:48", "Fees kitni lagti hai"),
    ("3:15", "Kaam ki 4 tips"),
    ("3:35", "Recap"),
]
STEPS_HEAD = "Steps"; STEPS_NUM = True
STEPS = ["Documents taiyar karein: bachche ka Aadhaar, parent ka Aadhaar / voter ID, aur date of birth ka proof",
         "1 October 2023 ya uske baad janme bachche ke liye municipal birth certificate compulsory hai",
         "Protean ki online services par New PAN application kholein aur Application Type mein Form 93 chunein",
         "Naam aur date of birth bachche ki bharein – bilkul Aadhaar jaisa; email aur mobile parent ka dein",
         "Consent tick karein, captcha poora karein aur Submit karein – screen par token number aa jata hai",
         "Form mein Part E (Representative Assessee) bharein: parent ka naam, PAN ya Aadhaar, address, mobile aur email",
         "Parent ka identity proof aur address proof bhi attach karein; declaration par parent hi sign karte hain",
         "Fees bharein – physical card ke liye Rs 107 / Rs 101, sirf e-PAN ke liye Rs 72 / Rs 66",
         "Acknowledgement number save kar lein – isi se status track hota hai; card normally 2 hafte mein aata hai"]
FAQ = [("Bachche ka PAN card ban sakta hai?", "Haan. Income Tax Act 2025 ke section 303 ke hisaab se minor ko Representative Assessee "
        "represent kar sakta hai, yani PAN bachche ke naam par banta hai aur form parent ya guardian bharte hain."),
       ("Representative Assessee kya hota hai?", "Jo parent ya guardian bachche ki taraf se form bharte aur sign karte hain. Official Form 93 ke "
        "Part E mein unka naam, PAN (ya PAN na ho to Aadhaar), address, mobile number aur email ID dena compulsory hai."),
       ("Minor PAN ke liye kaun se documents lagte hain?", "Bachche ka Aadhaar, aur parent ya guardian ka koi bhi listed document – official list ke "
        "Note 1 aur Note 3 ke hisaab se wahi document identity proof aur address proof, dono maana jata hai. Date of birth ka proof alag se lagta hai."),
       ("Birth certificate compulsory hai kya?", "Jo bachche 1 October 2023 ko ya uske baad paida hue hain, unke liye municipal authority ka birth "
        "certificate date of birth proof ke taur par compulsory hai."),
       ("Minor ke PAN card par photo kyun nahi hoti?", "Minor ke card par photo aur signature print nahi hote – photo ki jagah \"Minor\" likha aata hai. "
        "Form ke saath photo lagti zaroor hai, par card par print nahi hoti."),
       ("18 saal ke baad kya karna padta hai?", "PAN number wahi rehta hai, lekin photo aur signature add karwane ke liye PAN update / correction "
        "karwana hota hai."),
       ("Minor PAN ki fees kitni hai?", "Protean ke page par physical card India ke address par Rs 107 (documents post wale mode mein) "
        "aur Rs 101 (paperless mode mein). Sirf e-PAN chahiye to Rs 72 ya Rs 66 – saari fees taxes ke saath."),
       ("Kya bachche ke do PAN ban sakte hain?", "Nahi. Ek se zyada PAN rakhna illegal hai – ye rule bachchon par bhi lagta hai.")]
NOTE = ("Note: Rules, fees aur process badal sakte hain – apply karte time official website par jo dikhe wahi final maanein. Video mein dikhaye gaye "
        "naam, date of birth, email aur mobile number example hain. Form submit nahi kiya gaya hai aur captcha solve nahi kiya gaya – Submit button "
        "sirf dikhaya gaya hai. Part E wali screen official Form 93 ki PDF ka asli page hai.")
TAGS = ("bachche ka pan card kaise banaye, minor pan card apply online, child pan card online apply, pan card for minor, "
        "minor pan card documents, representative assessee, minor pan card fees, pan card for child under 18, "
        "bacho ka pan card, minor pan card photo signature, nsdl minor pan card, protean pan card, form 93 pan card, "
        "new born baby pan card, बच्चे का पैन कार्ड, माइनर पैन कार्ड")
HASH = "#PANCard #MinorPANCard #BachcheKaPANCard #NSDL #Protean #पैनकार्ड #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "18 साल से कम उम्र", "बच्चे का PAN कार्ड", "घर बैठे ऑनलाइन अप्लाई",
          "सबसे बड़ी सर्च \"bachche ka pan card\" सीधी थंबनेल पर है, और उम्र वाली बात पहली नज़र में साफ़ हो जाती है।"),
         ("थंबनेल 2 (डॉक्यूमेंट वाला)", "डॉक्यूमेंट • फीस", "Minor PAN Card", "पेरेंट की डिटेल कहां भरें",
          "जो लोग डॉक्यूमेंट और फीस सर्च करते हैं उनके लिए, और Representative Assessee वाला सबसे बड़ा कन्फ्यूज़न भी छुआ गया है।"),
         ("थंबनेल 3 (सवाल वाला)", "जवाब – हां", "क्या बच्चे का PAN बनता है?", "फुल प्रोसेस स्टेप बाय स्टेप",
          "सवाल वाली थंबनेल पर क्लिक ज़्यादा आता है, क्योंकि ज़्यादातर पेरेंट्स यही सवाल सर्च करते हैं।")]
PIN = ("आपके बच्चे की उम्र कितनी है और PAN किस काम के लिए चाहिए? कमेंट में बताइए 👇 "
       "ऑफिशियल एप्लीकेशन लिंक: https://onlineservices.proteantech.in/paam/endUserRegisterContact.html")
UPLOAD = UPLOAD_BASE + ["End screen: PAN Card Apply वीडियो + PAN Card Correction वीडियो + Subscribe बटन",
                        "Card: Part E वाले हिस्से में PAN Card Apply वीडियो का कार्ड लगाएं",
                        "Playlist: PAN Card (सारे वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (11 दिसंबर 2026 को पढ़े गए): Protean का PAN General FAQ – \"Section 303 of IT Act, 2025 ... may be represented through a "
             "Representative Assessee\"; \"Documents to be submitted\" पेज के Note 1 और Note 3 (माइनर के केस में पेरेंट/गार्जियन का डॉक्यूमेंट identity और "
             "address proof माना जाता है) और row 23 (1.10.2023 के बाद जन्म पर म्युनिसिपल बर्थ सर्टिफिकेट कंपलसरी); ऑफिशियल Form No. 93 PDF – Part E "
             "(RA का नाम, PAN/आधार, एड्रेस, मोबाइल और ईमेल; \"This field is mandatory if an applicant is a minor\"), item 24 और note (h) (RA का identity "
             "और address proof कंपलसरी), note (c) (माइनर समेत हर एप्लीकेंट की दो फोटो), item 12 (दोनों पेरेंट के नाम) और Part G (declaration पर RA का साइन); "
             "PAN introduction पेज से फीस (₹107 / ₹101 फिजिकल कार्ड, ₹72 / ₹66 सिर्फ e-PAN, taxes समेत) और \"normally two weeks\" वाला डिस्पैच टाइम। "
             "कार्ड पर फोटो की जगह \"Minor\" प्रिंट होने और 18 साल पर अपडेट वाली बात Protean के अपने आर्टिकल से है।")
