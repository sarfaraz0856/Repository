"""Kit config: the "PAN address change (Aadhaar e-KYC)" video.
Research: how the topic is searched (web search, December 2026) + the earlier PAN kits' YouTube
research; keyword numbers were not available (see RESEARCH_NOTE).
Facts: Protean's own PAN pages - the PAN services home page, the Address Update Facility page
(its seven instructions and its form), the PAN FAQ on updating only the communication address and
the guidelines page of the change request, all read on 13 December 2026."""
from common import AI, UPLOAD_BASE
NAME = "PAN CARD ADDRESS CHANGE (AADHAAR e-KYC)"; NAME_EN = "PAN Address Change"; LENGTH = "5:07"
THUMB_FILE = "pan-address-change-thumbnail-{i}.jpg"
SUB = "रिसर्च: वेब सर्च + Protean के ऑफिशियल PAN पेज, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऊपर आने वाली गाइड (वेब सर्च)"

KW = ["pan card me address kaise change kare", "pan card address change online", "pan address update aadhaar ekyc",
      "pan card address change free", "pan card address update protean", "pan card address change nsdl",
      "pan card address change without documents", "address update facility pan",
      "pan card me mobile number email update", "pan communication address change",
      "pan card address change fee", "pan card correction address proof"]
TOP = ["Address Update Facility through Aadhaar based e-KYC - Protean (official page)",
       "How to Change PAN Card Address - BankBazaar",
       "Update address in PAN card - ClearTax",
       "Changing PAN address using Aadhaar e-KYC - Paytm blog / FAQ pages",
       "How to change the address on your PAN card - Bajaj Finserv / Housing.com / Zee Business"]
FIND = ["सबसे बड़ी सर्च \"pan card me address kaise change kare\" और \"pan card address change online\" के आस पास है – "
        "इसलिए टाइटल में यही शब्द सबसे आगे हैं।",
        "ऊपर आने वाली लगभग हर गाइड दो रास्ते बताती है – आधार e-KYC वाला फ्री रास्ता और Changes or Correction वाला फॉर्म। "
        "वीडियो में दोनों हैं, और एक कार्ड पर दोनों का फर्क साथ में दिखाया है।",
        "\"फ्री\" और \"बिना डॉक्यूमेंट\" वाली बात सबसे ज़्यादा खींचती है। फ्री वाली बात Protean के पेज के पहले इंस्ट्रक्शन में लिखी है, "
        "इसलिए थंबनेल और टाइटल में वही है।",
        "ज़्यादातर गाइड ये नहीं बतातीं कि इस फैसिलिटी में एड्रेस टाइप करने की कोई जगह ही नहीं है – एड्रेस आधार वाला ही जाता है। "
        "वीडियो में फॉर्म स्क्रीन पर दिखाकर ये बात सीधे बताई है।",
        "कई गाइड फीस और दिनों के नंबर देती हैं जो अलग अलग साइट पर अलग हैं। वीडियो में बस वही बोला है जो Protean के पेज पर "
        "लिखा है – फैसिलिटी फ्री है, और करेक्शन वाले फॉर्म की फीस लगती है (रकम नहीं बोली, वो पेज पर देख लें)।",
        "आपके कहने के हिसाब से वीडियो के अंदर का सारा टेक्स्ट इंग्लिश में है, और टाइटल/टैग/थंबनेल में साल नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार भी कीवर्ड के सर्च नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। ये रिसर्च वेब सर्च में ऊपर आने वाली गाइड और "
                 "पिछले PAN वीडियो की YouTube रिसर्च के पैटर्न पर टिकी है – कौन सा कीवर्ड कितना बड़ा है, ये पक्का नहीं है।")

TITLE = "PAN Card Me Address Kaise Change Kare | Aadhaar e-KYC Se Free Online | Official Process"
ALT = ["PAN Card Address Change Online Free | Aadhaar Se Address Update | Protean Portal",
       "PAN Card Ka Address Kaise Badle | Aadhaar e-KYC Se Online | Step By Step Hindi",
       "PAN Address Update Facility | Mobile Number, Email Aur Address Update | Full Process Hindi"]
DESC_TOP = ("PAN card ka address kaise change karein – Protean ke official PAN portal ki 'Address Update Facility' se, har step "
            "screen recording ke saath. Ye facility free hai aur address Aadhaar ke hisaab se update hota hai.\n\n"
            "Video mein: option kahan milta hai, page ke saaton instructions, form mein kya bharna hai, Submit ke baad kya hota hai, "
            "aur agar Aadhaar wala address nahi chahiye to 'Changes or Correction' form ka raasta.\n\n"
            "पैन कार्ड में एड्रेस चेंज करने का पूरा प्रोसेस – आधार e-KYC से, स्टेप बाय स्टेप।")
LINKS = ["Protean PAN services (official): https://tinpan.proteantech.in/",
         "Address Update Facility: https://onlineservices.proteantech.in/paam/endUserAddressUpdate.html",
         "PAN FAQ (communication address): https://tinpan.proteantech.in/faqs/pan/faq-pan-reqfornewpan.html",
         "Changes or Correction guidelines: https://tinpan.proteantech.in/services/pan/correction.html",
         "Protean customer care: 020-27218080 (7 am – 11 pm, any day)"]
RELATED = ["PAN Aadhaar link video: [yahan iska link dalein]",
           "PAN Card correction video: [yahan iska link dalein]",
           "Reprint PAN Card video: [yahan iska link dalein]"]
CHAP = [("0:00", "PAN mein purana address?"),
        ("0:17", "Portal par address update ka option kahan hai"),
        ("0:38", "Address Update Facility – saaton instructions"),
        ("1:27", "Shuru karne se pehle teen cheezein check karein"),
        ("1:45", "Form: PAN, Aadhaar, Date of Birth"),
        ("2:13", "Consent, language aur Play audio"),
        ("2:41", "Submit ke baad kya hota hai"),
        ("3:02", "Aadhaar wala address nahi chahiye to? (FAQ)"),
        ("3:41", "Dono raaste – ek saath"),
        ("4:02", "Re-print PAN Card aur Link PAN to Aadhar"),
        ("4:15", "Common queries"),
        ("4:50", "Last baatein")]
STEPS_HEAD = "Steps"; STEPS_NUM = True
STEPS = ["tinpan.proteantech.in kholein, notice par 'Continue' dabayein",
         "'PAN Services links' mein 'Address/Mobile number/Email ID update in PAN' par click karein",
         "Page ke saaton instructions padh lein – facility free hai, PAN Aadhaar se linked hona chahiye",
         "PAN number daalein",
         "Aadhaar number daalein",
         "Date of Birth ka month chunein aur year daalein",
         "Consent padhein (ya 'Select Language' + 'Play audio' se sunein) aur box tick karein",
         "Captcha validate karke 'Submit' – Aadhaar se linked mobile / email par OTP aata hai",
         "e-KYC ke baad Aadhaar wala address PAN database mein update hota hai, aur intimation aata hai"]

FAQ = [
       ('Address Update Facility ki fees kitni hai?',
        "Protean ke page ka pehla instruction hai – 'This facility is free of cost'."),
       ('Kya main apna naya address khud type kar sakta hoon?',
        'Nahi. Form mein address ka koi box nahi hai – address Aadhaar ke hisaab se hi PAN database mein update hota hai.'),
       ('Ye facility kaun use kar sakta hai?',
        'Page ke mutabik wo user jinka PAN Aadhaar se linked hai aur jo Aadhaar ke hisaab se address update karna chahte hain. Aadhaar mein mobile number / email registered hona chahiye.'),
       ('OTP kahan aata hai?',
        'Aadhaar se linked mobile number / email ID par – usi se Aadhaar based e-KYC generate hota hai.'),
       ('Aadhaar mein kaun sa mobile registered hai, kaise pata chalega?',
        'Page par iske liye UIDAI ki site (uidai.gov.in) ka link diya hai.'),
       ('Kya isse naya PAN card ghar aayega?',
        "Page par bas PAN database mein address update ki baat likhi hai. Card chahiye to home page par 'Re-print PAN Card' ka alag option hai."),
       ('Aadhaar wala address nahi, koi aur address chahiye to?',
        "FAQ ke mutabik 'Request for New PAN Card or/and Changes or Correction in PAN Data' form bharna hota hai – communication address ka box tick, Residence ya Office, aur address ka proof compulsory. Is form ki fees lagti hai."),
       ('Mobile number aur email bhi update hote hain?',
        'Haan – page ke mutabik user ka confirm kiya hua mobile number aur e-mail ID Income Tax Department ke PAN database mein update hota hai.'),
       ]

NOTE = ("Note: Rules aur fees badal sakte hain – apply karte time official page par jo dikhe wahi final maanein. Video mein koi form "
        "submit, OTP verify ya payment nahi kiya gaya; screen par dikhaye gaye PAN aur Aadhaar number sample hain.")
TAGS = ("pan card me address kaise change kare, pan card address change online, pan address update aadhaar ekyc, "
        "pan card address change free, pan card address update, address update facility pan, pan card address change protean, "
        "pan card address change nsdl, pan card mobile number update, pan card email update, pan communication address change, "
        "pan card correction online, पैन कार्ड एड्रेस चेंज, पैन कार्ड में पता कैसे बदलें")
HASH = "#PANCard #PANAddressChange #AadhaarEKYC #Protean #PANUpdate #पैनकार्ड #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "बिल्कुल फ्री", "PAN ADDRESS CHANGE", "आधार से • ऑनलाइन",
          "सबसे बड़ी सर्च सीधी थंबनेल पर है, और \"फ्री\" वाली बात Protean के पेज के पहले इंस्ट्रक्शन से है।"),
         ("थंबनेल 2 (सवाल वाला)", "पुराना एड्रेस?", "PAN में नया एड्रेस", "आधार e-KYC से अपडेट",
          "जिनका घर या शहर बदल गया है उनकी सीधी प्रॉब्लम – सवाल पढ़ते ही अपना लगता है।"),
         ("थंबनेल 3 (आसान वाला)", "बस 3 डिटेल", "PAN ADDRESS UPDATE", "PAN • आधार • जन्म माह-साल",
          "फॉर्म में बस तीन ही चीज़ें भरनी हैं – ये स्क्रीन पर दिखाए गए ऑफिशियल फॉर्म से है।")]
PIN = ("आपके PAN में एड्रेस पुराना है या नया? कमेंट में बताइए 👇 "
       "ऑफिशियल पेज: https://onlineservices.proteantech.in/paam/endUserAddressUpdate.html")
UPLOAD = UPLOAD_BASE + ["End screen: PAN Aadhaar Link वीडियो + PAN Correction वीडियो + Subscribe बटन",
                        "Card: \"तीन चीज़ें चेक कीजिए\" वाले हिस्से में PAN Aadhaar Link वीडियो का कार्ड लगाएं",
                        "Playlist: PAN Card (सारे वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें",
                        "चैप्टर डिस्क्रिप्शन में हैं – अपलोड के बाद एक बार चेक कर लें कि YouTube ने पकड़ लिए हैं",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (13 दिसंबर 2026 को पढ़े गए): Protean के अपने PAN पेज। (1) PAN services होम पेज (tinpan.proteantech.in) – "
             "पहले एक नोटिस पॉप अप आता है जिस पर 'Continue' बटन है; 'PAN Services links' में तीसरा ऑप्शन 'Address/Mobile number/"
             "Email ID update in PAN' है, वहीं 'Re-print PAN Card' भी है, और 'Other Services links' में 'Link PAN to Aadhar'। "
             "(2) Address Update Facility पेज – इसके सात इंस्ट्रक्शन जैसे लिखे हैं वैसे ही बोले गए हैं: फैसिलिटी free of cost है; इसे वो "
             "यूज़र यूज़ कर सकते हैं जिनका PAN Aadhaar से linked है और जो Aadhaar के हिसाब से PAN database में address update करना चाहते "
             "हैं; Aadhaar mandatory है और mobile number / email ID Aadhaar में registered होना चाहिए (चेक करने के लिए uidai.gov.in का "
             "लिंक दिया है); OTP Aadhaar से linked mobile number / email ID पर जाता है जिससे Aadhaar based e-KYC generate होता है; e-KYC "
             "के बाद Aadhaar वाला address PAN Database में update होता है; update के बाद intimation यूज़र के बताए mobile number और e-mail "
             "ID पर भेजा जाता है; और यूज़र का confirm किया हुआ mobile number और e-mail ID Income Tax Department के PAN database में "
             "update होता है। फॉर्म में तीन ही इनपुट हैं – PAN, Aadhaar, Date of Birth (Month of Birth, Year of Birth) – address का कोई "
             "बॉक्स नहीं है। नीचे consent है (Aadhaar details का यूज़; authentication OTP या Biometric से; Photo और Demographic details), "
             "एक tick box, 'Select Language' (English, Hindi, Gujarati, Marathi, Tamil, Telugu, Bengali) और 'Play audio' जो consent पढ़कर "
             "सुनाता है, 'Validate reCAPTCHA', और 'Submit' / 'Reset' बटन। पेज के नीचे customer care 020-27218080, any day 7 am to 11 pm। "
             "(3) PAN FAQ – \"What is the procedure to be followed when the applicant wants to update only the communication "
             "address?\": 'Request for New PAN Card or/and Changes or Correction in PAN Data' फॉर्म भरना है, address for communication के "
             "बाएं वाला बॉक्स tick करना है (online application में ये पहले से ticked रहता है), Residence या Office बताना है, और "
             "communication address का proof देना mandatory है। (4) Changes or Correction की गाइडलाइन्स वाले पेज पर इस रिक्वेस्ट की फीस "
             "टेबल है – इसलिए वीडियो में बस इतना कहा है कि इस फॉर्म की फीस लगती है। रिकॉर्डिंग में कुछ भी सबमिट नहीं हुआ: captcha सॉल्व "
             "नहीं किया, OTP नहीं मंगाया, Submit बटन बस हाइलाइट किया है; स्क्रीन पर टाइप किए गए PAN और Aadhaar नंबर सैंपल हैं। अपडेट में "
             "कितने दिन लगते हैं, नया कार्ड अपने आप आता है या नहीं, और UTIITSL वाले PAN पर ये कैसे होता है – ये बातें इन पेजों पर नहीं "
             "लिखी थीं, इसलिए वीडियो में भी नहीं हैं।")
