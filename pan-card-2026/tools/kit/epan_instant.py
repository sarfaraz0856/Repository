"""Kit config: the "Instant e-PAN - free PAN card through Aadhaar" video.
Research: how the topic is searched (web search, December 2026) + the earlier PAN kits' YouTube
research; keyword numbers were not available (see RESEARCH_NOTE).
Facts: the Income Tax Department's own e-Filing portal - the Instant e-PAN help page, the official
"Instant E-PAN User Manual" (sections 1 Overview, 2 Pre-requisites, 3.1 Generate New e-PAN,
3.2 Check status / Download e-PAN, 3.3 post-login View / Download e-PAN) and the Instant e-PAN FAQ,
all read on 11 December 2026."""
from common import AI, UPLOAD_BASE
NAME = "INSTANT e-PAN – FREE PAN CARD (AADHAAR SE)"; NAME_EN = "Instant e-PAN Free PAN Card"; LENGTH = "8:34"
THUMB_FILE = "instant-e-pan-thumbnail-{i}.jpg"
SUB = "रिसर्च: वेब सर्च + Income Tax e-Filing पोर्टल, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऊपर आने वाली गाइड (वेब सर्च)"

KW = ["instant e pan card kaise banaye", "free pan card aadhaar se", "instant pan card apply online",
      "e pan card download income tax", "instant e pan kitne time me banta hai", "pan card without fees",
      "aadhaar se pan card kaise banaye", "digilocker pan card apply", "instant e pan status check",
      "pan card 10 minute me", "income tax portal pan apply", "e pan vs physical pan card",
      "digilocker security pin kya hai", "vid number kaise banaye"]
TOP = ["Instant e-PAN – Income Tax Department e-Filing portal (official help page + user manual)",
       "How to apply for Instant e-PAN through Aadhaar – ClearTax / Tax2win",
       "Instant PAN Card through Aadhaar: eligibility, steps, charges – BankBazaar",
       "e-PAN card: what it is and whether it is valid – PolicyBazaar / Economic Times",
       "DigiLocker: VID aur security PIN kaise kaam karte hain – DigiLocker help pages"]
FIND = ["सबसे बड़ी सर्च \"free pan card\" और \"instant pan card\" के आस पास है – टाइटल और थंबनेल दोनों में \"FREE\" रखा है, "
        "क्योंकि ऑफिशियल FAQ साफ कहता है कि ये सर्विस फ्री है।",
        "दूसरा सबसे बड़ा सवाल ये है कि क्या इसके लिए डॉक्यूमेंट लगते हैं। जवाब DigiLocker है – इसलिए पूरा एक हिस्सा DigiLocker, "
        "VID और सिक्योरिटी पिन पर है, जहां ज़्यादातर लोग अटकते हैं।",
        "बहुत लोग ये सोचकर आते हैं कि कोई भी फ्री में PAN बनवा सकता है। ऑफिशियल pre-requisites में चार शर्तें हैं – पहले से PAN न हो, "
        "आधार से मोबाइल लिंक हो, माइनर न हों, और Representative Assessee वाला केस न हो। ये हिस्सा शुरू में ही रखा है।",
        "OTP के रूल (पंद्रह मिनट, तीन चांस, Resend) और Aadhaar-DigiLocker मिसमैच वाली एरर – ये दोनों चीज़ें ज़्यादातर गाइड में नहीं होतीं, "
        "पर यूज़र मैनुअल में लिखी हैं, इसलिए वीडियो में हैं।",
        "स्टेटस चेक और डाउनलोड का रास्ता लोग अलग से सर्च करते हैं – उसे आखिरी हिस्से में पूरा दिखाया गया है, लॉगिन वाला रास्ता भी।",
        "आपके कहने के हिसाब से वीडियो के अंदर का सारा टेक्स्ट इंग्लिश में है, और टाइटल/टैग/थंबनेल में साल नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार भी कीवर्ड के सर्च नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। ये रिसर्च वेब सर्च में ऊपर आने वाली गाइड और "
                 "पिछले PAN वीडियो की YouTube रिसर्च के पैटर्न पर टिकी है – कौन सा कीवर्ड कितना बड़ा है, ये पक्का नहीं है।")

TITLE = "Instant e-PAN Kaise Banaye | FREE PAN Card Aadhaar Se | Income Tax Portal Full Process"
ALT = ["Free PAN Card Aadhaar Se Kaise Banaye | Instant e-PAN Full Process Step By Step",
       "Instant e-PAN Apply Online | DigiLocker, VID Aur Security PIN – Poora Process",
       "Bina Fees PAN Card | Instant e-PAN Kaise Banaye Aur Download Karein | Official Portal"]
DESC_TOP = ("Instant e-PAN kaise banaye – Income Tax Department ke apne e-Filing portal se, bilkul free. Is video mein har step "
            "screen recording ke saath hai: kaun apply kar sakta hai, DigiLocker mein kaun se date of birth proof chahiye, "
            "VID aur security PIN kya hote hain, OTP ke rules, aur submit ke baad e-PAN status check aur download.\n\n"
            "Official FAQ ke mutabik ye service free of cost hai. PAN Aadhaar ke e-KYC se banta hai, isliye koi document upload nahi karna padta.\n\n"
            "आधार से फ्री PAN कार्ड – पूरा स्टेप बाय स्टेप प्रोसेस।")
LINKS = ["Income Tax e-Filing portal: https://www.incometax.gov.in/iec/foportal/",
         "Instant e-PAN help page: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/instant-e-pan",
         "Instant e-PAN User Manual (official): https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/instant-e-pan/instant-UM",
         "UIDAI (Aadhaar / VID): https://uidai.gov.in",
         "Income Tax helpline: 1800 103 0025 / 1800 419 0025 (8 am – 8 pm, Mon–Fri)"]
RELATED = ["PAN Card online apply video: [yahan iska link dalein]",
           "e-PAN download video: [yahan iska link dalein]",
           "PAN Card status check video: [yahan iska link dalein]",
           "Bachche ka PAN Card video: [yahan iska link dalein]"]
CHAP = [("0:00", "Instant e-PAN – intro"),
        ("0:17", "Official portal kholein"),
        ("0:38", "Instant e-PAN kya hai"),
        ("1:10", "Help page par kya hai"),
        ("1:25", "Kaun apply kar sakta hai"),
        ("1:54", "Kya kya taiyar rakhein"),
        ("2:17", "Official user manual"),
        ("2:45", "DigiLocker ke DOB proof"),
        ("3:16", "Step 1 se 4 – shuruaat"),
        ("3:53", "VID aur security PIN"),
        ("4:27", "Step 5 se 8 – DigiLocker"),
        ("5:12", "OTP ke rules"),
        ("5:32", "Step 9 se 11 – submit"),
        ("6:08", "Submit ke baad kya milta hai"),
        ("6:31", "Status check aur download"),
        ("7:05", "Login karke download"),
        ("7:29", "Common queries"),
        ("8:09", "Recap")]
STEPS_HEAD = "Steps"; STEPS_NUM = True
STEPS = ["Income Tax e-Filing portal kholein aur Quick Links mein 'Instant e-PAN' par click karein",
         "'Get New e-PAN' button dabayein",
         "Chaar eligibility checkbox aur ek DigiLocker/Aadhaar e-KYC consent checkbox tick karein, phir Continue",
         "Disclaimer padhkar Continue – site aapko DigiLocker par bhej deti hai",
         "DigiLocker par Aadhaar ya VID number aur captcha daalkar Next",
         "Aadhaar se linked mobile par aaya OTP daalkar Continue",
         "6 digit ka DigiLocker security PIN daalkar Continue",
         "Date of birth proof document chunkar 'Allow' par click karein",
         "Aadhaar validation page par 'Generate OTP' dabayein",
         "OTP daalkar Continue – OTP 15 minute valid, 3 attempts",
         "Aadhaar details page par father's name bharein, 'I Accept that' tick karein aur Submit",
         "Acknowledgement number note karein – SMS bhi Aadhaar wale mobile par aata hai",
         "Baad mein Quick Links - Instant e-PAN - 'Check Status / Download e-PAN' se e-PAN download karein"]
FAQ = [("Instant e-PAN ki fees kitni hai?", "Kuch bhi nahi. Income Tax portal ka official FAQ kehta hai ki ye service free of cost hai."),
       ("Kaun Instant e-PAN bana sakta hai?", "Wahi individual jiske paas pehle se PAN na ho, Aadhaar aur usse linked mobile ho, DigiLocker "
        "access ho, request ki date par minor na ho, aur Representative Assessee wala case na ho."),
       ("Kya documents upload karne padte hain?", "Nahi. Date of birth ka proof DigiLocker se liya jata hai – birth certificate, "
        "matriculation certificate ya marksheet, driving license, ya CGHS card."),
       ("DigiLocker account nahi hai to?", "Usi process ke andar Aadhaar se linked mobile se DigiLocker account banaya ja sakta hai."),
       ("VID kya hota hai?", "UIDAI ka ek temporary 16 digit number jo Aadhaar number ki jagah use hota hai. Ek din valid rehta hai aur "
        "free mein dobara banaya ja sakta hai."),
       ("DigiLocker security PIN kya hai?", "DigiLocker par register karte time set kiya gaya 6 digit code. Yaad na ho to 'Forgot security PIN?' "
        "se OTP ke through naya set kar sakte hain."),
       ("Mobile Aadhaar se linked nahi hai to?", "Pehle Aadhaar Enrolment / Update Centre par mobile link karwana padta hai – OTP wahin aata hai."),
       ("Aadhaar aur DigiLocker ki detail match nahi karti to?", "Error aata hai – pehle wo detail theek karwani padti hai."),
       ("Pehle se PAN hai to kya hoga?", "Service kaam nahi karegi, aur ek se zyada PAN rakhna allowed bhi nahi hai."),
       ("e-PAN download kaise karein?", "Quick Links - Instant e-PAN - 'Check Status / Download e-PAN' par Aadhaar number aur OTP daalkar. "
        "Login karne ke baad Dashboard - Services - View / Download e-PAN se bhi ho jata hai.")]
NOTE = ("Note: Rules aur process badal sakte hain – apply karte time official portal par jo dikhe wahi final maanein. Video mein koi "
        "application submit nahi ki gayi aur koi OTP verify nahi kiya gaya – saare step official pages aur official user manual ke "
        "screenshot par dikhaye gaye hain.")
TAGS = ("instant e pan card kaise banaye, free pan card aadhaar se, instant pan card apply online, e pan card download, "
        "instant e pan, aadhaar se pan card, pan card without fees, digilocker pan card, instant e pan status check, "
        "income tax portal pan apply, free pan card kaise banaye, e pan card kaise banaye, vid number, "
        "digilocker security pin, इंस्टेंट ई पैन, फ्री पैन कार्ड")
HASH = "#InstantePAN #PANCard #FreePANCard #Aadhaar #DigiLocker #IncomeTax #पैनकार्ड #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "आधार से", "FREE PAN कार्ड", "कोई फीस नहीं • कोई फॉर्म नहीं",
          "सबसे बड़ी सर्च \"free pan card\" सीधी थंबनेल पर है, और \"कोई फीस नहीं\" ऑफिशियल FAQ वाली बात है।"),
         ("थंबनेल 2 (प्रोसेस वाला)", "DigiLocker • OTP", "Instant e-PAN", "फुल प्रोसेस स्टेप बाय स्टेप",
          "जो लोग DigiLocker और OTP वाले हिस्से में अटकते हैं उनके लिए – दोनों शब्द थंबनेल पर हैं।"),
         ("थंबनेल 3 (सवाल वाला)", "जवाब – हां", "PAN कार्ड फ्री में बनता है?", "A to Z प्रोसेस एक वीडियो में",
          "सवाल वाली थंबनेल पर क्लिक ज़्यादा आता है, क्योंकि लोग यकीन नहीं करते कि PAN फ्री में बन जाता है।")]
PIN = ("आपका मोबाइल आधार से लिंक है? और DigiLocker में कौन सा डॉक्यूमेंट पड़ा है? कमेंट में बताइए 👇 "
       "ऑफिशियल पेज: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/instant-e-pan")
UPLOAD = UPLOAD_BASE + ["End screen: PAN Card Apply वीडियो + e-PAN Download वीडियो + Subscribe बटन",
                        "Card: DigiLocker वाले हिस्से में e-PAN Download वीडियो का कार्ड लगाएं",
                        "Playlist: PAN Card (सारे वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें",
                        "चैप्टर डिस्क्रिप्शन में हैं – अपलोड के बाद एक बार चेक कर लें कि YouTube ने पकड़ लिए हैं",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (11 दिसंबर 2026 को पढ़े गए): Income Tax Department के e-Filing पोर्टल का Instant e-PAN हेल्प पेज, ऑफिशियल "
             "\"Instant E-PAN User Manual\" और Instant e-PAN FAQ। मैनुअल के सेक्शन 1 (Overview) से – सर्विस उन individual taxpayers के लिए है "
             "जिन्हें PAN allot नहीं हुआ है पर Aadhaar और DigiLocker access है, और date of birth के प्रूफ के लिए DigiLocker से ये डॉक्यूमेंट लिए जाते हैं: "
             "birth certificate (municipal authority / Registrar of Births and Deaths / Indian Consulate), matriculation certificate, driving license, "
             "recognised board की matriculation marksheet, CGHS card। सेक्शन 2 (Pre-requisites) से चार शर्तें – PAN allot न हुआ हो, valid Aadhaar + "
             "आधार से लिंक मोबाइल, request की date पर minor न हों, और Income Tax Act 1961 के section 160 या Income Tax Act 2025 के section 303 वाला "
             "Representative Assessee केस न हो। सेक्शन 3.1 (Generate New e-PAN) के Step 1 से Step 11 – quick links का 'Instant e-PAN', 'Get New e-PAN', "
             "पांच checkbox (Continue तभी enable होता है), disclaimer, DigiLocker पर Aadhaar/VID + captcha, OTP, छह डिजिट security PIN "
             "(\"Forgot security PIN?\" से रीसेट), DOB डॉक्यूमेंट चुनकर Allow, Aadhaar validation पेज पर Generate OTP (Aadhaar-DigiLocker मिसमैच और "
             "PAN पहले से allot होने वाली दोनों एरर), OTP पंद्रह मिनट वैलिड + तीन attempts + on-screen expiry timer + Resend OTP, और Aadhaar Details "
             "पेज पर father's name + 'I Accept that' + Submit, जिसके बाद success message, Acknowledgement Number और आधार वाले मोबाइल पर SMS। e-mail ID "
             "लिंक/validate करना यहां optional है पर e-Filing registration पर compulsory हो जाता है। सेक्शन 3.2 से status check और download का रास्ता "
             "('Check Status / Download e-PAN' टाइल, बारह डिजिट Aadhaar, 'Validate Aadhaar OTP and Continue', फिर View e-PAN / Download e-PAN / "
             "Create e-Filing Account) और सेक्शन 3.3 से लॉगिन वाला रास्ता (Dashboard > Services > View / Download e-PAN)। FAQ से – सर्विस free of cost है, "
             "DigiLocker account इसी process में बन जाता है, मोबाइल पहले Aadhaar Enrolment/Update Centre पर लिंक करवाना पड़ता है, और DigiLocker down हो तो "
             "process बीच में refresh किए बिना थोड़ी देर बाद दोबारा try करना है। e-PAN कितने दिन में मिलता है, फिजिकल कार्ड आता है या नहीं और PDF का पासवर्ड "
             "क्या होता है – ये तीनों बातें ऑफिशियल पेजों पर कहीं नहीं लिखी थीं, इसलिए वीडियो में भी नहीं हैं।")
