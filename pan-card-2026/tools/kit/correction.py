"""Kit config: PAN Card Correction video. Research: how the topic is searched (web search, December 2026) + the two earlier
PAN kits' YouTube research; keyword numbers were not available for this topic (see RESEARCH_NOTE). Facts: Protean's own pages."""
from common import AI, UPLOAD_BASE
NAME = "PAN CARD CORRECTION"; NAME_EN = "PAN Card Correction Online"; LENGTH = "–"   # filled in once the video is assembled
THUMB_FILE = "pan-card-correction-thumbnail-{i}.jpg"
SUB = "रिसर्च: वेब सर्च + Protean की ऑफिशियल साइट, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऊपर आने वाली गाइड (वेब सर्च)"

KW = ["pan card correction online", "pan card correction kaise kare", "pan card me name change kaise kare",
      "pan card name correction online", "pan card me date of birth kaise change kare", "pan card dob correction online",
      "pan card update kaise kare", "how to change name in pan card online", "pan card correction form (PAN CR-01)",
      "pan card correction fees", "pan card correction documents", "pan card name change after marriage"]
TOP = ["PAN Card Correction/Update Online: How to Change Name, Address, DOB and Mobile Number in Pan Card? – ClearTax",
       "PAN Card Correction Form – Process, Fees, and Required Documents – BankBazaar",
       "How to correct your PAN card details online – Bajaj Finserv",
       "Step-by-Step: Correcting Name and DOB on Your PAN Card After Marriage – Paytm",
       "PAN card change or correction guide – Protean"]
FIND = ["लोग इस टॉपिक को \"pan card correction online\", \"pan card me name change kaise kare\" और \"date of birth change\" जैसे शब्दों से सर्च करते हैं – रोमन हिंग्लिश और इंग्लिश में। इसलिए टाइटल, टैग और डिस्क्रिप्शन रोमन में रखे हैं।",
        "सबसे ज़्यादा पूछे जाने वाले दो काम हैं – नाम (स्पेलिंग / शादी के बाद) और डेट ऑफ बर्थ। दोनों टाइटल और थंबनेल में हैं।",
        "ऊपर आने वाली लगभग हर गाइड तीन चीज़ें साथ में बताती है: प्रोसेस, फीस और डॉक्यूमेंट। वीडियो और डिस्क्रिप्शन में तीनों हैं।",
        "1 अप्रैल 2026 से करेक्शन का नया फॉर्म PAN CR-01 चल रहा है। कई पुरानी गाइड और वीडियो अभी पुराना फॉर्म दिखाते हैं – नया फॉर्म डिस्क्रिप्शन और टैग में लिखा है, ये आपके वीडियो का प्लस पॉइंट है।",
        "\"फीस\" और \"डॉक्यूमेंट\" अलग से भी सर्च होते हैं, इसलिए दोनों के जवाब डिस्क्रिप्शन के FAQ में सीधे लिखे हैं।",
        "आपके कहने के हिसाब से साल कहीं नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार कीवर्ड की सर्च के नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं) और वेब सर्च में YouTube वीडियो की लिस्ट नहीं आई। "
                 "इसलिए ये रिसर्च वेब सर्च में ऊपर आने वाली गाइड और पिछले PAN वीडियो की YouTube रिसर्च के पैटर्न पर टिकी है – "
                 "कौन सा कीवर्ड कितना बड़ा है, ये इसमें पक्का नहीं है।")

TITLE = "PAN Card Correction Online Kaise Kare | New Process | PAN Card Me Name, DOB Change Kaise Kare"
ALT = ["PAN Card Me Name Change Kaise Kare | PAN Card Correction Online New Form | Name, DOB (NSDL)",
       "PAN Card Correction Online | पैन कार्ड में नाम और जन्मतिथि कैसे ठीक करें | Step by Step",
       "How to Change Name and Date of Birth in PAN Card Online | PAN Card Correction Kaise Kare"]
DESC_TOP = ("PAN Card correction online kaise kare? Is video mein Protean (NSDL) ki official website se PAN card me name aur date of birth "
            "change / correction karna step by step dikhaya hai – kaun sa option chunna hai, form mein kis box par tick karna hai, "
            "kaun se documents lagenge aur fees kitni hai.\n\n"
            "Video latest update ke hisaab se hai: 1 April se correction ka naya form PAN CR-01 chal raha hai, jisme Aadhaar number compulsory hai "
            "aur PAN card par wahi naam print hota hai jo Aadhaar mein hai. Har step aur har option detail mein samjhaya hai.\n\n"
            "पैन कार्ड में नाम या डेट ऑफ बर्थ की मिस्टेक ऑनलाइन कैसे ठीक करें – घर बैठे, स्टेप बाय स्टेप।")
LINKS = ["PAN services page (Change/Correction in PAN Data → Apply): https://tinpan.proteantech.in/services/pan/pan-index.html",
         "Online PAN application page: https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
         "Guidelines aur fees: https://tinpan.proteantech.in/services/pan/correction.html",
         "Form bharne ke instructions (proof of change): https://tinpan.proteantech.in/services/pan/instructionscorr.html",
         "Documents ki list: https://tinpan.proteantech.in/services/pan/documents-req.html",
         "Status check: https://tin.tin.proteantech.in/pantan/StatusTrack.html",
         "Protean helpline: 020-27218080 (subah 7 baje se raat 11 baje tak)"]
RELATED = ["PAN Card status check video: [yahan apne PAN Card Status Check video ka link dalein]",
           "e-PAN Card download video: [yahan apne e-PAN Download video ka link dalein]",
           "Naya PAN Card apply karne ka video: [yahan apne PAN Card Online Apply video ka link dalein]"]
CHAP = [("0:00", "Intro")]   # filled in from the final timeline
STEPS_HEAD = "Steps"; STEPS_NUM = True
STEPS = ["Protean ki PAN services page par Change/Correction in PAN Data ke neeche Apply par click karein",
         "Application Type mein Changes or Correction in existing PAN Data chunein, Category mein INDIVIDUAL",
         "First name, middle name, last name (surname compulsory), date of birth, email, mobile aur PAN number bharein → captcha → Submit (token number milega)",
         "Documents kaise submit karne hain ye chunein – 4 option hain: e-KYC + e-Sign, scan + e-Sign, DSC, ya post se (15 din ke andar)",
         "Physical PAN card chahiye ya bas e-PAN, ye chunein",
         "Jis detail mein change karwana hai, bas usi ke left wale box par tick karein aur sahi detail bharein",
         "Aadhaar number, Aadhaar wala naam, gender, father ka naam aur poora address (landmark + PIN code) bharein",
         "Documents chunein aur upload karein → Submit par poori detail dikhegi, check karein → payment",
         "Aadhaar OTP se e-Sign → 15 digit ka Acknowledgement Number save kar lein (slip email par PDF mein bhi aati hai)"]
FAQ = [("Latest update kya hai?", "1 April se PAN ke application naye form mein bhare jaate hain. Correction ke liye individual ka form PAN CR-01 hai. "
        "Isme Aadhaar number compulsory hai aur PAN card par wahi naam print hota hai jo Aadhaar mein hai – isliye pehle Aadhaar mein naam aur date of birth check kar lein."),
       ("PAN card correction ki fees kitni hai?", "Paperless mode (e-Sign) mein physical PAN card ke liye Rs 101 aur bas e-PAN ke liye Rs 66. "
        "Documents post se bhejne wale mode mein Rs 107 / Rs 72. India ke bahar ke address par card ke liye Rs 1,011 / Rs 1,017. Fees tax ke saath hai. "
        "Paperless mode mein payment debit card, credit card ya net banking se hota hai."),
       ("Kaun se documents lagte hain?", "Identity, address aur date of birth ka proof, PAN card ki copy (ya Income Tax ka PAN allotment letter), aur jo change karwa rahe hain uska proof. "
        "Identity aur address ke proof mein naam wahi hona chahiye jo form mein bhara hai."),
       ("Naam ki spelling theek karwani ho to?", "Aisa identity proof dein jisme sahi naam likha ho."),
       ("Shaadi ke baad naam change karna ho to?", "Marriage certificate, marriage invitation card, gazette mein name change, gazetted officer ka certificate ya husband ke naam wala passport."),
       ("Kisi aur wajah se naam change hua ho to?", "Gazette mein chhapa name change ya gazetted officer ka certificate dena hota hai."),
       ("Father ke naam ki jagah husband ka naam de sakte hain?", "Nahi. Married ladies ko bhi form mein father ka hi naam bharna hota hai."),
       ("Address change nahi karwana, phir bhi address kyon bharna hai?", "Naya PAN card isi address par aata hai, aur aap address mein change karwayein ya nahi, Income Tax ke record mein yahi address update ho jata hai."),
       ("Date of birth change karwani ho to?", "Aisa document dein jisme sahi date likhi ho, jaise birth certificate ya 10th ki marksheet. Aadhaar date of birth ka proof nahi maana jata."),
       ("Kya correction ke baad PAN number change ho jata hai?", "Nahi. PAN number wahi rehta hai, bas naya card sahi detail ke saath aata hai."),
       ("Bas card dobara chahiye, koi change nahi?", "Reprint PAN Card wala option use karein – fees Rs 50 (India ke address par). Ye option unhi ke liye hai jinka pichhla PAN application Protean se ya Income Tax ke e-Filing portal se process hua tha."),
       ("Status kaise check karein?", "Apply karne ke 3 din baad 15 digit ke acknowledgement number se."),
       ("Kya correction ke liye naya PAN apply kar sakte hain?", "Nahi. Agar aapke paas pehle se PAN hai to naya PAN apply na karein – correction ke liye yahi Change/Correction wala form hai.")]
NOTE = ("Note: Rules, fees aur process badal sakte hain – apply karte time official website par jo dikhe wahi final maanein. Video mein dikhaye gaye "
        "naam, PAN number, token number aur acknowledgement number example ke liye hain, kisi real person ke nahi hain. Form submit nahi kiya gaya hai "
        "aur captcha poora nahi kiya gaya hai. Submit ke baad wali screens (token number, correction form, documents, payment, e-Sign, acknowledgement) "
        "official form PAN CR-01 ke hisaab se recreate karke dikhayi gayi hain – real site par layout aur shabd alag ho sakte hain. OTP kisi ke saath share na karein.")
TAGS = ("pan card correction online, pan card correction kaise kare, pan card me name change kaise kare, pan card name correction online, "
        "pan card me date of birth kaise change kare, pan card dob correction, pan card update kaise kare, how to change name in pan card, "
        "pan card correction form, pan cr-01, pan card correction new process, pan card correction new form, pan card correction fees, pan card correction documents, nsdl pan card correction, "
        "protean pan correction, pan card name change after marriage, पैन कार्ड करेक्शन, पैन कार्ड में नाम कैसे बदलें")
HASH = "#PANCardCorrection #PANCard #NSDL #Protean #पैनकार्ड #PANCardUpdate #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "नया अपडेट • ऑनलाइन", "PAN कार्ड करेक्शन", "नाम • Date of Birth चेंज करें",
          "मेन कीवर्ड \"pan card correction\" सीधा थंबनेल पर है और कार्ड पर नाम के ऊपर लाल निशान बता देता है कि वीडियो किस बारे में है।"),
         ("थंबनेल 2 (सवाल वाला)", "नाम में मिस्टेक?", "PAN कार्ड में नाम ठीक करें", "फीस ₹101 • बस e-PAN ₹66",
          "नाम की मिस्टेक सबसे कॉमन दिक्कत है; फीस लिखी होने से \"fees\" सर्च करने वाले भी रुकते हैं।"),
         ("थंबनेल 3 (DOB वाला)", "स्टेप बाय स्टेप", "PAN में DOB चेंज करें", "नया फॉर्म PAN CR-01",
          "डेट ऑफ बर्थ वाली सर्च के लिए – कार्ड पर DOB के ऊपर निशान है।")]
PIN = ("आपको PAN कार्ड में क्या चेंज करवाना है – नाम या डेट ऑफ बर्थ? कमेंट में बताइए 👇 "
       "करेक्शन का ऑफिशियल लिंक: https://tinpan.proteantech.in/services/pan/pan-index.html")
UPLOAD = UPLOAD_BASE + ["End screen: PAN Card Status Check वीडियो + e-PAN Download वीडियो + Subscribe बटन",
                        "Card: लास्ट के टिप्स वाले हिस्से में PAN Card Status Check वीडियो का कार्ड लगाएं",
                        "Playlist: PAN Card (चारों वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स: Protean की अपनी वेबसाइट (गाइडलाइन, फीस टेबल, इंस्ट्रक्शन, डॉक्यूमेंट लिस्ट) और ऑफिशियल फॉर्म PAN CR-01 – 10 दिसंबर 2026 को पढ़े गए। "
             "टोकन नंबर के बाद वाली स्क्रीन असली सबमिशन के बिना नहीं खुलतीं, इसलिए वो फॉर्म PAN CR-01 के हिसाब से रीक्रिएट की गई हैं; असली साइट पर उनका लेआउट चेक नहीं हो पाया।")
