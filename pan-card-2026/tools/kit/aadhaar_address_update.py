"""Kit config: the "Aadhaar address update online (Aadhaar App)" video.
Research: how the topic is searched (the earlier kits' YouTube research pattern; keyword numbers were not
available - see RESEARCH_NOTE).
Facts: UIDAI's own pages - the home page (uidai.gov.in/en/), the Aadhaar App FAQ, the Aadhaar Online Services
FAQ and the Enrolment & Update page - read on 22 December 2026. UIDAI's site did not open in the browser of
the build server, so the video has NO recording of the real site or app: the steps are shown on drawn demo
screens that carry a 'DEMO' tag."""
from common import AI, UPLOAD_BASE
NAME = "AADHAAR ADDRESS UPDATE ONLINE (AADHAAR APP)"; NAME_EN = "Aadhaar Address Update Online"; LENGTH = "4:03"
THUMB_FILE = "aadhaar-address-update-thumbnail-{i}.jpg"
SUB = "रिसर्च: सर्च पैटर्न + UIDAI के ऑफिशियल पेज, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऑफिशियल पेज"

KW = ["aadhar card address change online", "aadhaar address update online", "aadhar card me address kaise change kare",
      "aadhaar address change kaise kare mobile se", "aadhaar app address update", "new aadhaar app address change",
      "aadhar card address update fees", "aadhaar address update status check", "aadhaar address update kitne din me hota hai",
      "aadhar address change without proof", "head of family aadhaar address update", "aadhaar address update srn status",
      "myaadhaar address update"]
TOP = ["UIDAI home page - 'Address Update' tile: 'Use your documents or family member's Aadhaar', '₹75 fee' (official)",
       "UIDAI - Aadhaar App FAQ: address update steps, Head of Family steps, processing time (official)",
       "UIDAI - Aadhaar Online Services FAQ and Enrolment & Update page (official)"]
FIND = ["इस टॉपिक की सर्च \"aadhar card address change online\" और \"aadhaar address update\" के आस पास रहती है – "
        "इसलिए टाइटल में यही शब्द सबसे आगे हैं।",
        "UIDAI के होम पेज पर अब 'Address Update' का टाइल है – 'Use your documents or family member's Aadhaar', '₹75 fee'। "
        "और Aadhaar App के FAQ में पूरा प्रोसेस लिखा है। वीडियो इसी पर बना है।",
        "\"बिना प्रूफ के\" वाली सर्च का जवाब भी UIDAI के FAQ में है – फैमिली मेंबर के आधार वाला ऑप्शन (Head of Family)। "
        "ये वीडियो और Common Queries दोनों में है।",
        "फीस ₹75 और टाइम 'up to 30 days' – दोनों UIDAI के अपने पेज से हैं। वीडियो में इतना ही बोला है।",
        "UIDAI की साइट इस सर्वर के ब्राउज़र में नहीं खुली (साइट ने ब्लॉक कर दिया), इसलिए इस वीडियो में असली साइट या ऐप की "
        "रिकॉर्डिंग नहीं है। स्टेप 'DEMO' टैग वाली बनाई हुई स्क्रीन पर दिखाए हैं, और उन पर बस वही शब्द हैं जो UIDAI के FAQ में हैं। "
        "असली ऐप की स्क्रीन अलग दिख सकती है – ये बात वीडियो की शुरुआत में बोली भी गई है।",
        "कौन कौन से डॉक्यूमेंट चलते हैं, एड्रेस कितनी बार चेंज हो सकता है, और माय आधार पोर्टल की फीस – ये बातें जो पेज पढ़े गए "
        "उनसे पक्की नहीं हुईं, इसलिए वीडियो में नहीं हैं।",
        "आपके कहने के हिसाब से वीडियो के अंदर का सारा टेक्स्ट इंग्लिश में है, और टाइटल/टैग/थंबनेल में साल नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार कीवर्ड के सर्च नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। कौन सा कीवर्ड कितना बड़ा है, ये पक्का नहीं है – "
                 "ये लिस्ट इस टॉपिक को लोग आम तौर पर जैसे सर्च करते हैं उस पैटर्न पर बनी है।")

TITLE = "Aadhar Card Address Change Online Kaise Kare | Aadhaar App Se Address Update | Fee, Time, Status"
ALT = ["Aadhaar Address Update Online | Aadhaar App Se Address Kaise Change Kare | Step By Step Hindi",
       "Aadhar Card Me Address Kaise Change Kare Mobile Se | Aadhaar App | Fee 75 Rupaye",
       "Aadhaar Address Change Bina Document Ke? | Family Member Ke Aadhaar Se (Head of Family)",
       "Aadhaar App Address Update | Document Upload, Face Authentication, SRN | Full Process Hindi"]
DESC_TOP = ("Aadhaar card mein address online kaise change karein – UIDAI ke Aadhaar App se, step by step. "
            "Do option hain: apne document se, ya family member ke Aadhaar se (Head of Family).\n\n"
            "Video mein: kya ready rakhna hai, app mein Services > Address Update, document upload, naya address, preview, "
            "Face Authentication, Rs. 75 ki fees, acknowledgement slip aur SRN, family member wala option, kitna time lagta hai, "
            "status kaise check karein, aur app se kya update nahi hota.\n\n"
            "Is video mein real app ya site ki recording nahi hai. Step 'DEMO' tag wali screen par dikhaye gaye hain, jo samjhane "
            "ke liye banayi gayi hain – unka text UIDAI ke Aadhaar App FAQ se hai. Real app ki screen alag dikh sakti hai.\n\n"
            "आधार कार्ड में एड्रेस चेंज करने का पूरा प्रोसेस – स्टेप बाय स्टेप।")
LINKS = ["UIDAI (official site): https://uidai.gov.in/",
         "Aadhaar App FAQ: https://uidai.gov.in/en/aadhaar-app-faq",
         "myAadhaar portal: https://myaadhaar.uidai.gov.in/",
         "UIDAI toll-free number: 1947 | Email: help@uidai.gov.in"]
RELATED = ["PAN Card address change video: [yahan iska link dalein]",
           "PAN Aadhaar link video: [yahan iska link dalein]"]
CHAP = [("0:00", "Aadhaar mein address change karna hai?"),
        ("0:19", "Shuru karne se pehle char cheezein"),
        ("0:47", "Login, Services aur Address Update"),
        ("1:06", "Document upload, naya address, preview"),
        ("1:27", "Face Authentication, Rs 75 fee aur slip (SRN)"),
        ("1:45", "Family member ke Aadhaar se (Head of Family)"),
        ("2:14", "Request ke baad: time aur status"),
        ("2:38", "myAadhaar portal, aur app se kya update hota hai"),
        ("3:01", "Common queries"),
        ("3:33", "Short mein poora process")]
STEPS_HEAD = "Steps (Aadhaar App)"; STEPS_NUM = True
STEPS = ["Aadhaar App open karein aur 6-digit PIN se login karein",
         "Services mein jaayein",
         "Address Update select karein",
         "Apna address document upload karein (JPG / PNG / PDF)",
         "Naya address bharein – jaisa document mein likha hai",
         "Preview check karein (English aur local language)",
         "Face Authentication complete karein",
         "Rs. 75 ki fees pay karein",
         "Acknowledgement slip download karein – usmein SRN number hota hai"]

FAQ = [
       ('Aadhaar App se address update ki fees kitni hai?',
        "UIDAI ke Aadhaar App FAQ aur home page ke hisaab se Rs. 75. Payment ke time jo amount dikhe wahi final maanein."),
       ('Kitna time lagta hai?',
        "UIDAI ke FAQ mein likha hai: 'The processing time for mobile number and/or address updates is up to 30 days.'"),
       ('Apne naam ka address document nahi hai to?',
        "Family member ke Aadhaar wala option (Head of Family) hai: family member ka Aadhaar number, relation, Face Authentication aur Rs. 75. Phir family member apne Aadhaar App mein Services > Family Member Request mein SRN daalkar Approve karta hai."),
       ('Request track kaise karein?',
        "Acknowledgement slip ke SRN number se. UIDAI ki site par 'Check Update Status' ka option hai."),
       ('App se naam ya date of birth bhi change hoti hai?',
        "Nahi. FAQ ke hisaab se abhi app se bas mobile number aur address update hota hai. Photo, fingerprint aur iris ke liye Aadhaar Seva Kendra jaana hota hai."),
       ('Request daalne se address pakka update ho jaata hai?',
        "UIDAI ne likha hai: 'Submission of information does not guarantee an update of Aadhaar data.'"),
       ]

NOTE = ("Note: Ye channel UIDAI se juda nahi hai. App ka design, fees aur rules badal sakte hain – official app aur site par jo "
        "dikhe wahi final maanein. Is video mein real app ya site ki recording nahi hai: 'DEMO' tag wali screen samjhane ke liye "
        "banayi gayi hain, aur un par dikhe naam, number aur address asli nahi hain. Koi real request submit nahi ki gayi. "
        "Apna OTP ya PIN kisi ko na batayein.")
TAGS = ("aadhar card address change online, aadhaar address update online, aadhar card me address kaise change kare, "
        "aadhaar address change kaise kare, aadhaar app address update, new aadhaar app, aadhar card address update fees, "
        "aadhaar address update status, aadhar address change without proof, head of family aadhaar address update, "
        "aadhaar update online, myaadhaar address update, आधार कार्ड में एड्रेस कैसे चेंज करें, आधार एड्रेस अपडेट")
HASH = "#Aadhaar #AadhaarUpdate #AadhaarAddressChange #AadhaarApp #UIDAI #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "ऑनलाइन", "AADHAAR ADDRESS UPDATE", "आधार ऐप से • स्टेप बाय स्टेप",
          "सबसे सीधी सर्च थंबनेल पर है – \"Aadhaar Address Update\" पढ़ते ही टॉपिक समझ आ जाता है। ₹75 UIDAI के पेज से है।"),
         ("थंबनेल 2 (हिंदी वाला)", "नया एड्रेस?", "आधार में एड्रेस चेंज", "फीस ₹75 • टाइम 30 दिन तक",
          "फीस और टाइम दोनों UIDAI के अपने पेज पर लिखे हैं – लोग यही दो बातें सबसे पहले पूछते हैं।"),
         ("थंबनेल 3 (सवाल वाला)", "डॉक्यूमेंट नहीं?", "AADHAAR ADDRESS UPDATE", "फैमिली मेंबर के आधार से",
          "\"बिना प्रूफ के\" वाली सर्च का जवाब – UIDAI का 'family member's Aadhaar' (Head of Family) ऑप्शन, जो वीडियो में है।")]
PIN = ("आपने एड्रेस किस ऑप्शन से अपडेट किया – अपने डॉक्यूमेंट से या फैमिली मेंबर के आधार से? कमेंट में बताइए 👇 "
       "ऑफिशियल साइट: https://uidai.gov.in/")
UPLOAD = UPLOAD_BASE + ["End screen: अपना कोई दूसरा वीडियो + Subscribe बटन",
                        "Playlist: Aadhaar (आधार वाले वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें (या वो लाइनें हटा दें)",
                        "चैप्टर डिस्क्रिप्शन में हैं – अपलोड के बाद एक बार चेक कर लें कि YouTube ने पकड़ लिए हैं",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (22 दिसंबर 2026 को पढ़े गए): UIDAI के अपने पेज। (1) होम पेज uidai.gov.in/en/ (नीचे 'Last reviewed "
             "and updated on: December 14, 2026') – टाइल 'Address Update': 'Use your documents or family member's Aadhaar', "
             "'₹75 fee'; टाइल 'Check Update Status': 'Track all your Aadhaar related updates'; toll-free 1947; ऐप की सर्विस में "
             "Mobile Number Update, Address Update। (2) Aadhaar App FAQ (Last Updated 18 Sep 2026) – 'You can download the "
             "Aadhaar app on your Android/iOS device from the Play Store/App Store.'; 'Open the Aadhaar App, login with your "
             "6-digit PIN, go to Services → Address Update → upload your document (JPG/PNG/PDF), fill in the new address, verify "
             "the preview in English and local language, then complete Face Authentication and pay ₹75.'; अलग मोबाइल नंबर हो तो "
             "OTP से वेरिफिकेशन; Head of Family: '… enter the family member's Aadhaar number, select your relation, complete Face "
             "Authentication and pay ₹75.' और 'Services → Family Member Request → enter SRN → Approve'; 'currently you can update "
             "only your mobile number and address directly through the app'; Name, Gender, Email, DoB 'not available through the "
             "Aadhaar app'; biometrics (Photo, Fingerprints, Iris) बस Aadhaar Seva Kendra / enrolment and update centre पर; 'The "
             "processing time for mobile number and/or address updates is up to 30 days.'; 'Once the update is successfully "
             "completed, the revised data is reflected in the Aadhaar app.'; 'Download the acknowledgement slip with your SRN "
             "number to track your request.' (3) Aadhaar Online Services FAQ (Last Updated 16 Oct 2026) – address update "
             "myaadhaar.uidai.gov.in पर भी; 'mobile number should be registered to Aadhaar for using online services.'; 'Image "
             "uploaded should be clear and colored scan of original document.'; 'Document is in the name of the Aadhaar holder "
             "for whom update request is submitted.'; 'Address details entered should match the address mentioned in the "
             "document.' (4) Enrolment & Update पेज (Last Updated 16 Sep 2026) – 'Submission of information does not guarantee "
             "an update of Aadhaar data.' "
             "वीडियो में असली साइट या ऐप की कोई रिकॉर्डिंग नहीं है: UIDAI की साइट इस सर्वर के ब्राउज़र में नहीं खुली ('Web Page "
             "Blocked'), और उसे घुमाकर खोलने की कोशिश नहीं की गई। ये पेज वेब सर्च और पेज रीडर से पढ़े गए। फोन वाली स्क्रीन कोडिंग "
             "से बनी डेमो स्क्रीन हैं (हर फ्रेम पर ऊपर 'DEMO' टैग, UIDAI का लोगो नहीं, छुपाए हुए / बिना असली नंबर) – कौन सा ऑप्शन "
             "स्क्रीन पर कहां है, ये हमारा अपना लेआउट है; असली ऐप अलग दिख सकता है। कोई रिक्वेस्ट सबमिट नहीं हुई, कोई OTP, फेस "
             "ऑथेंटिकेशन या पेमेंट नहीं हुआ। "
             "जो बातें वीडियो में नहीं हैं क्योंकि पढ़े गए पेजों से पक्की नहीं हुईं: माय आधार पोर्टल की फीस (एक पुराने FAQ में Rs. 50, "
             "होम पेज के टाइल पर ₹75), कौन से डॉक्यूमेंट चलते हैं, एड्रेस कितनी बार चेंज हो सकता है, कैंसल और रिफंड। "
             "आवाज़: इस बार असली वॉइस सैंपल फाइल सर्वर पर नहीं थी, इसलिए सैंपल आपकी ही पहले बनी क्लोन आवाज़ वाली लाइनों "
             "(repo की chatterbox-voice-lines.zip की line_001 + line_004) से बनाया गया, और वही Chatterbox किट उन्हीं सेटिंग पर चलाई गई – "
             "आवाज़ पहले वाले वीडियो से थोड़ी अलग लग सकती है।")
