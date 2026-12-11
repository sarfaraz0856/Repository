"""Kit config: Reprint PAN Card video. Research: how the topic is searched (web search, December 2026) + the earlier
PAN kits' YouTube research; keyword numbers were not available for this topic (see RESEARCH_NOTE).
Facts: Protean's reprint page and the official "Guidelines for reprint of PAN card through separate online link"."""
from common import AI, UPLOAD_BASE
NAME = "REPRINT PAN CARD"; NAME_EN = "Reprint PAN Card Online"; LENGTH = "3 मिनट 19 सेकंड"
THUMB_FILE = "pan-card-reprint-thumbnail-{i}.jpg"
SUB = "रिसर्च: वेब सर्च + Protean की ऑफिशियल साइट, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऊपर आने वाली गाइड (वेब सर्च)"

KW = ["pan card kho gaya to kya kare", "duplicate pan card online apply", "pan card reprint online",
      "reprint pan card nsdl", "pan card dobara kaise mangwaye", "lost pan card apply online",
      "duplicate pan card kaise banaye", "pan card reprint fees 50", "pan card phat gaya to kya kare",
      "pan card reprint without any change", "e-pan download free 30 days", "pan card reprint status check"]
TOP = ["How to apply for PAN card reprint with QR code: Step-by-step guide – Business Standard",
       "Duplicate PAN Card – How to Apply Online / Offline – BankBazaar",
       "Duplicate PAN Card: lost PAN card par kya karein – ClearTax",
       "How to reprint PAN card / how to order duplicate PAN card – Paytm FAQ",
       "Guidelines for reprint of PAN card through separate online link – Protean"]
FIND = ["लोग इस टॉपिक को दो तरह से सर्च करते हैं – \"pan card kho gaya\" / \"duplicate pan card\" और \"pan card reprint\"। "
        "टाइटल में दोनों शब्द रखे हैं, क्योंकि ज़्यादातर लोग \"रीप्रिंट\" शब्द नहीं, \"खो गया\" या \"डुप्लीकेट\" लिखकर सर्च करते हैं।",
        "ऊपर आने वाली लगभग हर गाइड शुरू में ही फीस (₹50) बताती है – इसलिए फीस टाइटल, थंबनेल और डिस्क्रिप्शन, तीनों में है।",
        "दूसरी सबसे बड़ी उलझन ये है कि रीप्रिंट किन लोगों के लिए है। ये ऑप्शन सिर्फ उन्हीं का चलता है जिनका पिछला PAN "
        "एप्लिकेशन Protean से हुआ हो, या जिन्हें Income Tax की साइट से Instant e-PAN मिला हो – ये बात वीडियो और FAQ दोनों में है।",
        "बहुत लोग कार्ड खो जाने पर नया PAN अप्लाई कर देते हैं, जो गलत है (एक से ज़्यादा PAN रखना मना है)। वीडियो की शुरुआत में ही ये साफ़ कहा गया है।",
        "अगर PAN पिछले 30 दिन में बना या अपडेट हुआ है तो e-PAN फ्री में मिल जाता है – ये छोटा सा पॉइंट ज़्यादातर वीडियो में नहीं होता।",
        "आपके कहने के हिसाब से टाइटल, टैग, डिस्क्रिप्शन और थंबनेल में साल नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार भी कीवर्ड की सर्च के नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। इसलिए ये रिसर्च वेब सर्च में ऊपर आने वाली "
                 "गाइड और पिछले PAN वीडियो की YouTube रिसर्च के पैटर्न पर टिकी है – कौन सा कीवर्ड कितना बड़ा है, ये इसमें पक्का नहीं है।")

TITLE = "PAN Card Kho Gaya? Duplicate PAN Card Online Kaise Mangwaye | Reprint PAN Card Sirf Rs 50 Mein"
ALT = ["Reprint PAN Card Online Kaise Kare | PAN Card Dobara Kaise Mangwaye | Fees Sirf Rs 50 (NSDL)",
       "PAN Card Kho Gaya Ya Phat Gaya? | Duplicate PAN Card Online Apply | Step by Step (Protean NSDL)",
       "Duplicate PAN Card Online Apply Kaise Kare | PAN Card Reprint Rs 50 | Ghar Baithe Naya Card"]
DESC_TOP = ("PAN card kho gaya, phat gaya ya ghis gaya hai? Naya PAN apply mat kijiye – usi PAN ka card dobara mangwa sakte hain. "
            "Is video mein Protean (NSDL) ki official website se Reprint PAN Card ka poora process step by step dikhaya hai – "
            "form kaise bharna hai, fees kitni hai aur ye option kin logon ke liye hai.\n\n"
            "Reprint mein detail change nahi hoti – wahi PAN, wahi naam, bas naya card. Fees India mein Rs 50 aur India se bahar Rs 959 hai.\n\n"
            "पैन कार्ड खो जाए तो दोबारा कैसे मंगवाएं – घर बैठे ऑनलाइन।")
LINKS = ["Reprint PAN card (official form): https://onlineservices.proteantech.in/paam/ReprintEPan.html",
         "PAN services page: https://tinpan.proteantech.in/services/pan/pan-index.html",
         "e-PAN download (30 din ke andar free): https://onlineservices.proteantech.in/paam/requestAndDownloadEPAN.html",
         "Status check: https://tin.tin.proteantech.in/pantan/StatusTrack.html",
         "Protean helpline: 020-27218080 (7 am – 11 pm)"]
RELATED = ["PAN Card correction video: [yahan apne PAN Card Correction video ka link dalein]",
           "PAN Card status check video: [yahan apne PAN Card Status Check video ka link dalein]",
           "e-PAN Card download video: [yahan apne e-PAN Download video ka link dalein]"]
CHAP = [("0:00", "Intro"), ("0:17", "Reprint ka matlab kya hai"), ("0:29", "Fees – Rs 50 aur Rs 959"),
        ("0:41", "Ye option kinke liye hai"), ("0:58", "Protean website par Reprint wala section"),
        ("1:12", "Reprint ka form bharna"), ("1:46", "Consent, captcha aur Submit"), ("2:01", "OTP kahan aayega"),
        ("2:25", "Payment aur Acknowledgement Number"), ("2:42", "Kaam ki baatein")]
STEPS_HEAD = "Steps"; STEPS_NUM = True
STEPS = ["Protean ki PAN services page kholein aur Reprint of PAN Card wale section tak scroll karein",
         "Us section mein \"here\" wale link par click karein – reprint ka form khulta hai",
         "PAN number, Aadhaar number aur date of birth (month + year) bharein; GSTN optional hai",
         "Consent wala box padh kar tick karein, captcha poora karein aur Submit par click karein",
         "OTP mobile, email ya dono par mangwayein – OTP wahin aata hai jo ITD ke record mein hai",
         "OTP bhar kar validate karein aur Rs 50 ki fees debit card, credit card ya net banking se bharein",
         "Acknowledgement number save kar lein – isi se card ka status track hota hai",
         "Card ITD ke record wale address par aata hai aur e-PAN record wali email ID par"]
FAQ = [("Reprint PAN card ki fees kitni hai?", "India mein card mangwane ki fees Rs 50 hai aur India se bahar Rs 959 (dono taxes ke saath). "
        "Payment debit card, credit card ya net banking se hota hai."),
       ("Reprint mein naam ya address change ho sakta hai?", "Nahi. Reprint mein wahi purana card dobara chhapta hai. Naam, date of birth ya address "
        "theek karwana ho to Change / Correction wala form bharna padta hai – uska alag video channel par hai."),
       ("Ye option kin logon ke liye hai?", "Un PAN holders ke liye jinka latest PAN application Protean se process hua ho, ya jinhein Income Tax ke "
        "e-filing portal se Instant e-PAN mila ho. UTI se bana PAN ho to Change Request wala form bharna hoga."),
       ("Card kis address par aayega?", "Income Tax Department ke record mein abhi jo communication address hai, wahin par. Address purana ho to pehle "
        "correction form se address update karwa lein."),
       ("OTP nahi aa raha, kya karein?", "OTP usi mobile number ya email ID par jata hai jo ITD ke PAN record mein darj hai. Agar dono hi record mein "
        "nahi hain to ye facility kaam nahi karegi – Change Request form bharna hoga."),
       ("Kya e-PAN free mein mil sakta hai?", "Haan – agar PAN pichhle 30 din mein allot hua hai ya uska change ITD ne confirm kiya hai, to e-PAN "
        "download free hai (link description mein hai)."),
       ("PAN card kho gaya hai – naya PAN apply kar lun?", "Nahi. Ek se zyada PAN rakhna allowed nahi hai. Usi PAN ka card dobara mangwayein."),
       ("Status kaise check karein?", "Acknowledgement number se Protean ki status page par – uska bhi video channel par hai.")]
NOTE = ("Note: Rules, fees aur process badal sakte hain – apply karte time official website par jo dikhe wahi final maanein. Video ke naam, "
        "PAN number aur acknowledgement number example hain. Form submit nahi kiya gaya hai aur captcha solve nahi kiya gaya. Submit ke baad wali "
        "screens (OTP, payment, acknowledgement) official guidelines ke hisaab se recreate karke dikhayi gayi hain – real site par layout alag ho "
        "sakta hai. OTP kisi ke saath share na karein.")
TAGS = ("pan card kho gaya to kya kare, duplicate pan card online apply, pan card reprint online, reprint pan card nsdl, "
        "pan card dobara kaise mangwaye, lost pan card apply online, duplicate pan card kaise banaye, pan card reprint fees, "
        "pan card phat gaya, pan card reprint 50 rupees, nsdl pan card reprint, protean pan card reprint, e-pan download free, "
        "pan card reprint process, पैन कार्ड खो गया, डुप्लीकेट पैन कार्ड")
HASH = "#PANCard #DuplicatePANCard #ReprintPANCard #NSDL #Protean #पैनकार्ड #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "सिर्फ ₹50", "PAN कार्ड खो गया?", "घर बैठे दोबारा मंगवाएं",
          "सबसे बड़ी सर्च \"pan card kho gaya\" सीधी थंबनेल पर है और ₹50 लिखा होने से क्लिक बढ़ता है।"),
         ("थंबनेल 2 (डुप्लीकेट वाला)", "ऑनलाइन • स्टेप बाय स्टेप", "डुप्लीकेट PAN कार्ड", "वही PAN • नया कार्ड",
          "जो लोग \"duplicate pan card\" सर्च करते हैं, उनके लिए – साथ में ये भी साफ़ है कि PAN नंबर वही रहता है।"),
         ("थंबनेल 3 (फीस वाला)", "फीस ₹50", "PAN कार्ड Reprint", "नया PAN अप्लाई मत कीजिए",
          "फीस सर्च करने वालों के लिए, और गलती (नया PAN अप्लाई करना) रोकने वाला मैसेज भी साथ है।")]
PIN = ("आपका PAN कार्ड खो गया है या खराब हो गया है? कमेंट में बताइए 👇 "
       "रीप्रिंट का ऑफिशियल लिंक: https://onlineservices.proteantech.in/paam/ReprintEPan.html")
UPLOAD = UPLOAD_BASE + ["End screen: PAN Card Correction वीडियो + PAN Card Status Check वीडियो + Subscribe बटन",
                        "Card: टिप्स वाले हिस्से में PAN Card Correction वीडियो का कार्ड लगाएं",
                        "Playlist: PAN Card (पांचों वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स: Protean का रीप्रिंट पेज (onlineservices.proteantech.in/paam/ReprintEPan.html), PAN services पेज और ऑफिशियल PDF "
             "\"Guidelines for reprint of PAN card through separate online link\" – 11 दिसंबर 2026 को पढ़े गए। फीस ₹50 (India) और ₹959 (India से बाहर) "
             "उसी पेज पर लिखी है, और कार्ड ITD के रिकॉर्ड वाले एड्रेस पर जाता है। OTP, पेमेंट और एक्नॉलेजमेंट वाली स्क्रीन असली सबमिशन के बिना नहीं खुलतीं, "
             "इसलिए वो ऑफिशियल गाइडलाइन के हिसाब से रीक्रिएट की गई हैं; असली साइट पर उनका लेआउट चेक नहीं हो पाया।")
