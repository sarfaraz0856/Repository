"""Kit config: the "PAN-Aadhaar Link + Link Aadhaar Status" video.
Research: how the topic is searched (web search, December 2026) + the earlier PAN kits' YouTube
research; keyword numbers were not available (see RESEARCH_NOTE).
Facts: the Income Tax Department's own e-Filing portal - the Link Aadhaar help page, the official
"Link Aadhaar - User Manual" (sections 1 Overview, 2 Prerequisites, 3 fee payment, 4 link request
with its three scenarios, 5 View Link Aadhaar Status pre-login, 6 post-login) and the Link Aadhaar
FAQ (six questions), all read on 12 December 2026."""
from common import AI, UPLOAD_BASE
NAME = "PAN AADHAAR LINK + LINK STATUS CHECK"; NAME_EN = "PAN Aadhaar Link and Status"; LENGTH = "8:40"
THUMB_FILE = "pan-aadhaar-link-thumbnail-{i}.jpg"
SUB = "रिसर्च: वेब सर्च + Income Tax e-Filing पोर्टल, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऊपर आने वाली गाइड (वेब सर्च)"

KW = ["pan aadhaar link kaise kare", "pan card aadhaar se link kaise kare", "link aadhaar with pan online",
      "pan aadhaar link status check", "pan aadhaar link fee 1000", "pan inoperative kaise theek kare",
      "aadhaar pan link last date", "pan aadhaar link kis par compulsory nahi",
      "pan aadhaar link name mismatch", "link aadhaar income tax portal",
      "pan aadhaar link challan minor head 500", "pan aadhaar delink jurisdictional ao",
      "pan aadhaar link payment details not found", "link aadhaar status pending uidai"]
TOP = ["Link Aadhaar - Income Tax Department e-Filing portal (official help page + user manual)",
       "How to link PAN with Aadhaar online - ClearTax / Tax2win",
       "PAN-Aadhaar linking fee of Rs 1,000 and the inoperative PAN rules - Economic Times / Mint",
       "Aadhaar-PAN linkage exemptions (Assam, J&K, Meghalaya, NRIs, 80+) - BankBazaar",
       "Name mismatch between PAN and Aadhaar: what to correct where - Protean / UTIITSL / UIDAI pages"]
FIND = ["सबसे बड़ी सर्च \"pan aadhaar link kaise kare\" और \"link status check\" के आस पास है – इसलिए वीडियो में दोनों चीज़ें हैं, "
        "लिंक करने का पूरा रास्ता और स्टेटस चेक का रास्ता, और टाइटल में भी दोनों हैं।",
        "दूसरा सबसे बड़ा सवाल फीस का है। ऑफिशियल FAQ में एक हज़ार रुपए की prescribed fee लिखी है, और मैनुअल में challan का "
        "minor head 500 / major head 0021 भी लिखा है – ये डिटेल ज़्यादातर गाइड में नहीं होती, इसलिए एक पूरा कार्ड इसी पर है।",
        "तीसरी बड़ी सर्च \"PAN inoperative\" है। FAQ के चार कंसीक्वेंसेस (रिफंड नहीं, इंटरेस्ट नहीं, TDS section 206AA, "
        "TCS section 206CC) जैसे लिखे हैं वैसे ही दिखाए हैं।",
        "बहुत लोग ये नहीं जानते कि कुछ लोगों पर लिंकिंग कंपलसरी ही नहीं है – असम, जम्मू एंड कश्मीर, मेघालय, नॉन रेज़िडेंट, "
        "अस्सी साल से ऊपर, और नॉन सिटिज़न। ये लिस्ट FAQ 2 से वैसी ही रखी है, नोट के साथ कि ये नोटिफिकेशन से चेंज हो सकती है।",
        "प्रैक्टिकल प्रॉब्लम वाले तीन सिनेरियो (payment details not found, PAN पहले से किसी आधार से लिंक, और verified popup) "
        "मैनुअल में अलग से दिए हैं – इनको पूरा दिखाया है, क्योंकि लोग यहीं अटकते हैं।",
        "नाम या डेट ऑफ बर्थ के मिसमैच का जवाब FAQ 5 में है, बायोमेट्रिक ऑथेंटिकेशन वाले रास्ते तक – वो भी वीडियो में है।",
        "आपके कहने के हिसाब से वीडियो के अंदर का सारा टेक्स्ट इंग्लिश में है, और टाइटल/टैग/थंबनेल में साल नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार भी कीवर्ड के सर्च नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। ये रिसर्च वेब सर्च में ऊपर आने वाली गाइड और "
                 "पिछले PAN वीडियो की YouTube रिसर्च के पैटर्न पर टिकी है – कौन सा कीवर्ड कितना बड़ा है, ये पक्का नहीं है।")

TITLE = "PAN Aadhaar Link Kaise Kare | Link Aadhaar Status Check | Income Tax Portal Process"
ALT = ["PAN Card Ko Aadhaar Se Link Kaise Kare | Fees, Challan Aur Status Check – Full Process",
       "Link Aadhaar With PAN Online | PAN Inoperative Kaise Theek Kare | Official Portal",
       "PAN Aadhaar Link Status Check | Kisko Compulsory Nahi Hai | Step By Step Hindi"]
DESC_TOP = ("PAN ko Aadhaar se link kaise karein – Income Tax Department ke apne e-Filing portal se, har step screen recording ke saath. "
            "Fees kitni hai, challan mein kya chunna hai, link request kaise submit hoti hai, aur link status kaise check karte hain – "
            "login karke aur bina login bhi.\n\n"
            "Official user manual ke mutabik linking ke do main step hain: pehle Aadhaar-PAN link fee ka payment, phir portal par "
            "Link Aadhaar request. Uske baad status check.\n\n"
            "Kuch logon par ye linking compulsory nahi hai, aur link na hone par PAN inoperative ho jata hai – dono baatein official "
            "FAQ se video mein hain.\n\n"
            "पैन को आधार से लिंक करने का पूरा प्रोसेस और स्टेटस चेक – स्टेप बाय स्टेप।")
LINKS = ["Income Tax e-Filing portal: https://www.incometax.gov.in/iec/foportal/",
         "Link Aadhaar help page: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/link-aadhaar",
         "Link Aadhaar User Manual (official): https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/link-aadhaar-um",
         "Know Your AO (delinking ke liye): https://eportal.incometax.gov.in/iec/foservices/#/pre-login/knowYourAO",
         "UIDAI (Aadhaar update): https://uidai.gov.in/en/my-aadhaar/update-aadhaar.html",
         "Income Tax helpline: 1800 103 0025 / 1800 419 0025 (8 am – 8 pm, Mon–Fri)"]
RELATED = ["PAN Card online apply video: [yahan iska link dalein]",
           "Instant e-PAN (free) video: [yahan iska link dalein]",
           "PAN Card correction video: [yahan iska link dalein]",
           "PAN Card status check video: [yahan iska link dalein]"]
CHAP = [("0:00", "PAN Aadhaar link – intro")]
STEPS_HEAD = "Steps"; STEPS_NUM = True
STEPS = ["Income Tax e-Filing portal kholein – Quick Links mein 'Link Aadhaar/View Status' hai",
         "Fees ke liye: Quick Links - 'Link Aadhaar' - 'Continue'",
         "PAN aur Aadhaar number daalkar 'Validate'",
         "'Continue to Pay Through e-Pay Tax' par click karein",
         "Applicable Income Tax Act, 2025 chunkar Continue",
         "PAN, confirm PAN aur koi valid mobile number daalein – OTP wahin aayega",
         "OTP verification ke baad e-Pay Tax page par Continue",
         "'Income Tax' tile mein 'Proceed' dabayein",
         "Tax Year chunein, Type of Payment 'Other Receipts (500)', Sub type 'Fee for delay in Linking Pan with Aadhaar', Continue",
         "Amount pehle se bhara milta hai – Continue, challan ban jata hai, phir payment mode chunkar bank par pay karein",
         "Payment ke baad: Quick Links - 'Link Aadhaar' - Continue - PAN aur Aadhaar - 'Validate'",
         "Payment details verify hone par Continue, mangi gayi detail bharkar 'Link Aadhaar'",
         "Mobile par aaya 6 digit OTP daalkar 'Validate' – request submit ho jati hai",
         "Status ke liye: Quick Links - 'Link Aadhaar/View Status' - 'View Status' tile mein Continue",
         "PAN aur Aadhaar daalkar 'View Link Aadhaar Status' – screen par message aa jata hai"]
FAQ = [("PAN Aadhaar link karne ki fees kitni hai?", "Official FAQ mein delayed linkage ke liye ₹1,000 ki prescribed fee likhi hai. "
        "Challan mein ye minor head 500, major head 0021 ke neeche jata hai."),
       ("Login karna compulsory hai?", "Nahi. FAQ ke mutabik registered aur unregistered, dono user bina login bhi link kar sakte hain – "
        "home page ke Quick Links se."),
       ("Kinke liye ye linking compulsory nahi hai?", "FAQ 2 ke mutabik – Assam, Jammu and Kashmir aur Meghalaya mein rehne wale, "
        "Income Tax Act ke hisaab se non-resident, previous year mein kabhi bhi 80 saal ya usse zyada umar wale, aur jo India ke "
        "citizen nahi hain. Ye exemption aage ke notification se change ho sakte hain."),
       ("Link na karein to kya hota hai?", "PAN inoperative ho jata hai – tax refund nahi milta, us period ka interest bhi nahi, "
        "TDS section 206AA ke hisaab se zyada rate par katta hai aur TCS section 206CC ke hisaab se zyada rate par collect hota hai."),
       ("Inoperative PAN dobara operative kaise hota hai?", "FAQ 6 ke mutabik ₹1,000 ki fee dekar Aadhaar number intimate karne par."),
       ("Fees dene ke turant baad request daal sakte hain?", "Manual kehta hai – agar portal par 'Payments details not found' aaye "
        "aur fees aap de chuke hain, to 4-5 working days wait karke request submit karein."),
       ("Naam ya date of birth match nahi karti to?", "PAN ya Aadhaar, kisi ek mein correction karwayein taaki dono match ho jayein. "
        "PAN ka naam Protean ya UTIITSL se, Aadhaar ka naam UIDAI se."),
       ("Phir bhi linking fail ho to?", "FAQ 5 biometric based authentication ki salaah deta hai – Protean / UTIITSL ke dedicated "
        "centre par. Saath mein PAN, Aadhaar aur ₹1,000 fees ka challan copy le jana hai, aur centre ka biometric charge alag lagta hai."),
       ("Mera PAN kisi dusre Aadhaar se link hai to?", "Jurisdictional Assessing Officer se contact karke delinking ki request deni "
        "padti hai – unki detail 'Know Your AO' service se ya login karke My Profile se milti hai."),
       ("Naya PAN bana rahe hain to bhi link karna padega?", "Nahi. Manual ke mutabik naye PAN application mein Aadhaar-PAN linking "
        "application stage par apne aap ho jati hai.")]
NOTE = ("Note: Rules, dates aur fees badal sakte hain – link karte time official portal par jo dikhe wahi final maanein. Video mein koi "
        "form submit nahi kiya gaya, koi OTP verify nahi kiya gaya aur koi payment nahi kiya gaya – saare step official pages aur "
        "official user manual ke screenshot par dikhaye gaye hain.")
TAGS = ("pan aadhaar link kaise kare, pan card aadhaar se link, link aadhaar with pan, pan aadhaar link status check, "
        "pan aadhaar link fee, pan inoperative, aadhaar pan link online, link aadhaar income tax portal, "
        "pan aadhaar link challan, pan aadhaar name mismatch, pan aadhaar delink, pan aadhaar link exemption, "
        "pan aadhaar status check kaise kare, पैन आधार लिंक, आधार पैन लिंक स्टेटस")
HASH = "#PANAadhaarLink #LinkAadhaar #PANCard #Aadhaar #IncomeTax #पैनकार्ड #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "फीस ₹1,000", "PAN–AADHAAR LINK", "फुल प्रोसेस + स्टेटस चेक",
          "सबसे बड़ी सर्च सीधी थंबनेल पर है, और फीस वाला नंबर ऑफिशियल FAQ से है – लोग यही सबसे पहले पूछते हैं।"),
         ("थंबनेल 2 (डर वाला)", "लिंक नहीं किया?", "PAN INOPERATIVE", "रिफंड नहीं • TDS ज़्यादा",
          "इनऑपरेटिव PAN के कंसीक्वेंसेस सबसे ज़्यादा सर्च होने वाली चीज़ों में हैं – दोनों सीधे थंबनेल पर हैं।"),
         ("थंबनेल 3 (स्टेटस वाला)", "2 मिनट में", "LINK STATUS CHECK", "बिना लॉगिन, PAN + आधार से",
          "जो लोग सिर्फ स्टेटस देखना चाहते हैं उनके लिए – \"बिना लॉगिन\" वाली बात ऑफिशियल FAQ से है।")]
PIN = ("आपका PAN आधार से लिंक है या नहीं? एक बार स्टेटस चेक करके कमेंट में बताइए 👇 "
       "ऑफिशियल पेज: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/link-aadhaar")
UPLOAD = UPLOAD_BASE + ["End screen: Instant e-PAN वीडियो + PAN Card Apply वीडियो + Subscribe बटन",
                        "Card: फीस वाले हिस्से में PAN Correction वीडियो का कार्ड लगाएं",
                        "Playlist: PAN Card (सारे वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें",
                        "चैप्टर डिस्क्रिप्शन में हैं – अपलोड के बाद एक बार चेक कर लें कि YouTube ने पकड़ लिए हैं",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (12 दिसंबर 2026 को पढ़े गए): Income Tax Department के e-Filing पोर्टल का Link Aadhaar हेल्प पेज, ऑफिशियल "
             "\"Link Aadhaar - User Manual\" और Link Aadhaar FAQ (छह सवाल)। मैनुअल के सेक्शन 1 (Overview) से – Income Tax Act 1961 के "
             "section 139AA या Income Tax Act 2025 के section 262 के मुताबिक PAN को Aadhaar से लिंक करना कंपलसरी है; नए PAN अप्लिकेशन में "
             "लिंकिंग application stage पर अपने आप हो जाती है; जिन्हें PAN 01-07-2017 या उससे पहले allot हुआ था उन्हें खुद लिंक करना है; "
             "सर्विस individual taxpayers (registered और unregistered दोनों) के लिए है; लिंक न करने पर PAN inoperative हो जाता है पर "
             "exempted category वाले इससे प्रभावित नहीं होते; और लिंकिंग के दो मेन स्टेप हैं – e-filing पोर्टल पर Aadhaar PAN link fee का "
             "पेमेंट (single challan में major head 0021 के अंदर minor head 500), और फिर पोर्टल पर Aadhaar को PAN से लिंक करना, जिसके बाद "
             "link Aadhaar status functionality से स्टेटस देखा जा सकता है। सेक्शन 2 (Prerequisites) से – valid PAN, Aadhaar number, "
             "valid mobile number। सेक्शन 3 के Step 1 से Step 10 – Quick Links का 'Link Aadhaar' (या लॉगिन करके Profile सेक्शन से), "
             "Continue, PAN + Aadhaar डालकर Validate, 'Continue to Pay Through e-Pay Tax', Applicable Income Tax Act 2025, PAN + confirm "
             "PAN + कोई valid mobile (OTP के लिए), OTP वेरिफिकेशन के बाद e-Pay Tax पेज पर Continue, 'Income Tax' टाइल में Proceed, "
             "relevant Tax Year + Type of Payment 'Other Receipts (500)' + Sub type 'Fee for delay in Linking Pan with Aadhaar', और "
             "Others के सामने pre-filled amount – इसके बाद चालान बनता है और payment mode चुनकर बैंक की वेबसाइट पर पेमेंट होता है। "
             "सेक्शन 4 से लिंक रिक्वेस्ट – post login (Dashboard > Profile > 'Link Aadhaar to PAN', या personal details सेक्शन से, फिर "
             "Aadhaar number डालकर Validate) और pre-login (Quick Links > Link Aadhaar > Continue > PAN + Aadhaar > Validate > payment "
             "details verify > Continue > mandatory details > 'Link Aadhaar' > छह डिजिट OTP > Validate > request submitted)। तीनों "
             "सिनेरियो भी वहीं से – (1) 'Payments details not found' वाला पॉप अप और 'Continue To Pay Through e-Pay Tax', इस नोट के साथ कि "
             "फीस पहले दे दी है तो 4-5 working days रुककर रिक्वेस्ट डालें, (2) PAN पहले से उसी या किसी दूसरे Aadhaar से लिंक हो तो "
             "Jurisdictional Assessing Officer से delinking की रिक्वेस्ट (Know Your AO / My Profile से डिटेल), (3) 'Your payment details "
             "are verified' वाला पॉप अप। सेक्शन 5 और 6 से स्टेटस – बिना लॉगिन Quick Links का 'Link Aadhaar/View Status', 'View Status' "
             "टाइल में Continue, PAN + Aadhaar डालकर 'View Link Aadhaar Status' (मैनुअल में in progress और successful दोनों के स्क्रीनशॉट हैं), "
             "और लॉगिन करके Dashboard का 'Link Aadhaar' या My Profile > 'Link Aadhaar Status'; validation फेल हो तो स्टेटस पेज पर "
             "'Link Aadhaar' दबाकर स्टेप दोहराने हैं, और रिक्वेस्ट UIDAI के पास pending हो तो स्टेटस बाद में देखना है। FAQ से – "
             "section 139AA(2A), एक जुलाई 2017 तक PAN पाने वालों को आधार intimate करना है, पहले 30 जून 2023 की डेडलाइन थी जो ₹1,000 फीस के "
             "साथ 31 मई 2024 तक बढ़ी, Notification No. 26/2025 (3 अप्रैल 2025) से Aadhaar Enrolment ID पर PAN पाने वालों को 31 दिसंबर 2025 तक "
             "असली Aadhaar से लिंक करना था वरना 1 जनवरी 2026 से PAN inoperative, एग्ज़ेम्प्टेड कैटेगरी (Notification No 37/2017, 11 मई 2017) "
             "पर ये असर नहीं पड़ता पर वो खुद से लिंक करें तो फीस लगती है, inoperative PAN के चार कंसीक्वेंसेस (रिफंड नहीं, उस period का "
             "इंटरेस्ट नहीं, TDS section 206AA, TCS section 206CC – Circular No. 03 of 2023, 28 मार्च 2023), और नाम/फोन/DOB मिसमैच पर "
             "PAN का नाम Protean या UTIITSL से और Aadhaar का नाम UIDAI से ठीक कराना, फिर भी फेल हो तो Protean/UTIITSL के dedicated centre "
             "पर biometric authentication (PAN, Aadhaar, ₹1,000 का challan copy और सेंटर का अलग चार्ज)। लिंकिंग में कितने दिन लगते हैं, "
             "फीस रिफंड होती है या नहीं, और inoperative PAN से भरी गई ITR का क्या होता है – ये बातें ऑफिशियल पेजों पर कहीं नहीं लिखी थीं, "
             "इसलिए वीडियो में भी नहीं हैं।")
