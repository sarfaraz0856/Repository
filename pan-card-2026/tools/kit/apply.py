"""Kit config: PAN Card Online Apply (Form 93) video. Research: vidIQ keyword data (YouTube India) + YouTube title search, December 2026."""
from common import AI, UPLOAD_BASE, UPLOAD_END, NOTE_SRC
NAME = "PAN CARD ONLINE APPLY"; NAME_EN = "PAN Card Online Apply"; LENGTH = "9 मिनट 32 सेकंड"
THUMB_FILE = "pan-card-online-apply-thumbnail-{i}.jpg"

KW = [("pan card apply", 551643, 60, ""), ("pan card online apply", 405821, 56, ""), ("pan card apply online", 405821, 60, ""),
      ("how to apply pan card", 207008, 60, ""), ("how to apply pan card online", 130918, 61, ""), ("new pan card", 79658, 64, ""),
      ("pan card photo", 58171, 43, ""), ("new pan card apply", 55858, 70, "+90%"), ("pan card kaise banaye", 54960, 63, "−40%"),
      ("how to apply for pan card online in india", 44706, 70, "+144%"), ("pan card apply online new", 39350, 72, "+98%"),
      ("how to apply new pan card", 31990, 57, "+87%"), ("online pan card apply kaise kare", 27674, 55, ""),
      ("pan card online kaise apply kare", 27674, 54, "+60%"), ("pan card apply kaise kare", 26373, 55, "+112%"),
      ("nsdl pan card online", 18622, 61, "−50%")]
TOP = ["New Pan Card Apply Online: Complete Mobile Guide Step-by-Step",
       "Naya PAN Card Kaise Banaye Online",
       "PAN Card Apply Online | Pan Card Kaise Banaye Online | NSDL New Process",
       "How to Apply for a PAN Card Online",
       "Protean (Formerly NSDL) PAN Card Apply with OTP & Biometric | Complete Guide"]
FIND = ["ये बहुत बड़ा टॉपिक है – \"pan card online apply\" की लगभग 4 लाख सर्च हर महीने होती हैं, और apply वाले बड़े कीवर्ड में इसका कॉम्पिटिशन सबसे कम है (56/100)। इसलिए टाइटल इसी से शुरू होता है।",
        "लोग \"new\" लगाकर सर्च कर रहे हैं: \"new pan card apply\" (+90%), \"pan card apply online new\" (+98%), \"how to apply new pan card\" (+87%)। इसलिए टाइटल में \"New PAN Card Apply Online\" रखा है।",
        "\"kaise kare\" वाले रोमन हिंग्लिश कीवर्ड तेज़ी से बढ़ रहे हैं – \"pan card apply kaise kare\" +112%, \"pan card online kaise apply kare\" +60% – और इनका कॉम्पिटिशन भी कम है (54–55)।",
        "\"pan card kaise banaye\" (−40%) और \"nsdl pan card online\" (−50%) की सर्च गिर रही है, इसलिए ये टाइटल में नहीं, बस टैग में हैं।",
        "\"pan card photo\" – 58 हज़ार सर्च, कॉम्पिटिशन 43/100 (इस लिस्ट में सबसे कम)। हमारे वीडियो में फोटो और सिग्नेचर के साइज़ वाला पूरा चैप्टर है (6:39), इसलिए इसे चैप्टर, FAQ और टैग में डाला है।",
        "Form 93 नया है, इसलिए \"Form 93\" टाइटल के आखिर में और थंबनेल पर है – जो लोग नया फॉर्म ढूंढ रहे हैं उन्हें यही वीडियो मिलेगा।",
        "वीडियो 9.5 मिनट का है और 18 चैप्टर हैं। चैप्टर के नाम रोमन में कीवर्ड के साथ लिखे हैं (documents, fees, AO Code, photo size) ताकि वीडियो इन छोटे सवालों की सर्च में भी दिखे।",
        "ऊपर आने वाले लगभग सभी वीडियो टाइटल में साल लिखते हैं; आपके कहने के हिसाब से साल कहीं नहीं डाला है।"]
RESEARCH_NOTE = NOTE_SRC + " टाइटल की लिस्ट YouTube सर्च से ली है (साल हटाकर लिखी है); इन वीडियो के व्यू के नंबर नहीं मिल पाए।"

TITLE = "PAN Card Online Apply Kaise Kare | New PAN Card Apply Online | How to Apply PAN Card (Form 93)"
ALT = ["PAN Card Apply Online | Naya PAN Card Kaise Banaye | Form 93 Step by Step (NSDL Protean)",
       "How to Apply PAN Card Online | PAN Card Apply Kaise Kare | Documents, Fees, AO Code, e-Sign",
       "New PAN Card Apply Online | पैन कार्ड ऑनलाइन अप्लाई कैसे करें | Form 93 | NSDL Protean"]
DESC_TOP = ("PAN Card online apply kaise kare? Is video mein Protean (NSDL) ki official website se new PAN card apply online karna "
            "step by step dikhaya hai, naye Form 93 ke saath – documents, fees, form bharna, AO Code, photo aur signature upload, "
            "payment, e-Sign aur status check.\n\n"
            "पैन कार्ड ऑनलाइन अप्लाई कैसे करें – नया पैन कार्ड घर बैठे बनाने का पूरा प्रोसेस, नए Form 93 के साथ।")
LINKS = ["PAN Apply Online (official): https://tinpan.proteantech.in/services/pan/pan-index.html",
         "Online form: https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
         "Documents ki list (Form 93): https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html",
         "Status track: https://tin.tin.proteantech.in/pantan/StatusTrack.html"]
RELATED = ["PAN Card status check video: [yahan apne Status Check video ka link dalein]",
           "e-PAN Card download video: [yahan apne e-PAN Download video ka link dalein]"]
CHAP = [("0:00", "Intro"), ("0:22", "Official site kaise kholen (NSDL = Protean)"), ("0:37", "Official Protean website – naya Form 93"),
        ("1:04", "Kaun se documents lagenge (Aadhaar DOB proof nahi hai)"), ("1:44", "PAN card ki fees"),
        ("2:05", "Online form – naam, date of birth, email, mobile"), ("3:16", "Token number"),
        ("3:30", "Submission mode – e-KYC, e-Sign, scan upload, physical"),
        ("4:04", "Personal details – Aadhaar wala naam, father / mother ka naam"), ("4:38", "Income source, address, PIN code"),
        ("5:05", "AO Code kaise bharen (Patna ka example)"), ("5:51", "Documents page – teeno dropdown ke options"),
        ("6:39", "Photo, signature aur PDF ka size"), ("7:16", "Photo, signature aur documents upload"),
        ("7:33", "Preview aur payment"), ("8:08", "Aadhaar OTP, e-Sign aur acknowledgement"),
        ("8:57", "PAN application ka status track"), ("9:18", "Recap")]
STEPS_HEAD = "Dhyan rakhein"; STEPS_NUM = False
STEPS = ["Form No. 93 – Indian citizen, pehli baar PAN",
         "Identity aur address proof: Aadhaar chalta hai",
         "Date of birth proof: Aadhaar nahi chalta – birth certificate / passport / driving licence / voter ID / 10th ki marksheet",
         "Fees (tax ke saath): physical PAN card ₹107 tak | bas e-PAN ₹66 | India ke bahar ke address par ₹1,017 tak",
         "Email aur mobile apna hi dalein – token number aur updates inhi par aate hain",
         "AO Code – list mein apni city / area wali line chunein",
         "Photo 3.5 x 2.5 cm, JPEG, 50 KB se kam | documents ki PDF – har page 300 KB se kam",
         "Token number aur 15 digit ka acknowledgement number save kar lein",
         "Status: apply karne ke 3 din baad track karein"]
FAQ = [("Form 93 kya hai?", "Naye PAN ke liye naya form hai. Indian citizen ke liye Form No. 93 – ye tabhi bhariye jab pehle kabhi PAN ke liye apply na kiya ho."),
       ("PAN card ki fees kitni hai?", "Physical PAN card ghar par mangwane par ₹107 tak, bas e-PAN ke liye ₹66 (tax ke saath). Apply karte time site par jo fees dikhe, wahi final maniye."),
       ("PAN card ke liye kaun se documents chahiye?", "Identity, address aur date of birth ka proof. Aadhaar identity aur address ke liye chalta hai, date of birth ke liye nahi."),
       ("PAN card ke liye photo ka size kya hona chahiye?", "3.5 cm x 2.5 cm, JPEG, 50 KB se kam. Documents ki PDF ka har page 300 KB se kam."),
       ("AO Code kya hota hai?", "AO matlab Assessing Officer – aapke area ka Income Tax office. Apna state aur city chuniye, list mein se apne area wali line select kijiye, code apne aap bhar jata hai."),
       ("PAN card kitne din mein aata hai?", "Sab sahi hone par normally lagbhag 2 hafte mein dispatch ho jata hai.")]
NOTE = ("Note: Fees aur rules badal sakte hain – apply karne se pehle official website par check kar lein. Video mein dikhaye gaye naam aur details "
        "example ke liye hain; email aur mobile number blur kiye gaye hain. Form submit nahi kiya gaya hai. Token number ke baad wali screens "
        "recreate karke dikhayi gayi hain – real site par aise hi pages milte hain, par layout thoda alag ho sakta hai; real payment ya OTP nahi kiya gaya hai.")
TAGS = ("pan card online apply, pan card apply online, pan card apply, how to apply pan card, how to apply pan card online, "
        "new pan card apply, new pan card apply online, pan card apply kaise kare, pan card online apply kaise kare, "
        "how to apply new pan card, pan card kaise banaye, naya pan card kaise banaye, nsdl pan card online apply, "
        "protean pan card apply, pan card form 93, pan card documents, pan card fees, ao code pan card, pan card photo size, "
        "पैन कार्ड ऑनलाइन अप्लाई")
HASH = "#PANCardApply #PANCard #Form93 #NSDL #Protean #पैनकार्ड #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "घर बैठे • नया Form 93", "PAN कार्ड ऑनलाइन अप्लाई", "Protean (NSDL) ऑफिशियल साइट",
          "सबसे बड़ा कीवर्ड \"pan card online apply\" सीधा थंबनेल पर है, और \"नया Form 93\" बताता है कि वीडियो नए प्रोसेस का है।"),
         ("थंबनेल 2 (चौंकाने वाला)", "ध्यान दें", "आधार कार्ड DOB प्रूफ नहीं!", "कौन से डॉक्यूमेंट लगेंगे?",
          "ये बात बहुत लोगों को नहीं पता, इसलिए देखने वाला रुकता है। सजेस्टेड वीडियो में अच्छा चल सकता है।"),
         ("थंबनेल 3 (नया PAN वाला)", "स्टेप बाय स्टेप", "नया PAN कार्ड ऐसे बनाएं", "फीस ₹107 तक • नया Form 93",
          "\"new pan card\" और \"pan card kaise banaye\" वाली सर्च के लिए; फीस लिखी होने से क्लिक करने की वजह मिलती है।")]
PIN = ("PAN कार्ड अप्लाई करते टाइम किस स्टेप पर अटक रहे हैं – डॉक्यूमेंट, AO Code या पेमेंट? कमेंट में बताइए 👇 "
       "ऑफिशियल लिंक: https://tinpan.proteantech.in/services/pan/pan-index.html")
UPLOAD = UPLOAD_BASE + ["End screen: PAN Card Status Check वीडियो + e-PAN Download वीडियो + Subscribe बटन",
                        "Card: 8:54 के आसपास e-PAN Download वीडियो का कार्ड, और 8:57 के बाद Status Check वीडियो का कार्ड लगाएं",
                        "चैप्टर: डिस्क्रिप्शन में 0:00 से लिखे हैं, YouTube अपने आप चैप्टर बना देगा"] + UPLOAD_END
FACT_NOTE = ("फैक्ट्स का सोर्स: Protean की अपनी वेबसाइट (Form 93, डॉक्यूमेंट की लिस्ट, फीस ₹107 / ₹66 / ₹1,017, 3 दिन बाद स्टेटस, नॉर्मली 2 हफ्ते)। "
             "फोटो और PDF का साइज़ वही है जो वीडियो में बताया है; अपलोड वाले पेज पर लिखी लिमिट एक बार चेक कर लें।")
