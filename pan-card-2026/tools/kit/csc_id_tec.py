"""Kit config: the "CSC ID - TEC certificate process + the current official notice" video.
Research: how the topic is searched (the earlier kits' YouTube research pattern; keyword numbers were not
available - see RESEARCH_NOTE).
Facts: the official TEC site of CSC Academy (cscentrepreneur.in) - its login, register, user-login and
forgot-password pages and its own PDF files (FAQs, User Manual, 'CCE Important Points') - read on 22 December 2026.
The pages of that site in the video are REAL screen recordings. The CSC registration portal did not answer the
build server, so it is not shown and its inner steps are not described."""
from common import AI, UPLOAD_BASE
NAME = "CSC ID KAISE MILTI HAI (TEC CERTIFICATE PROCESS)"; NAME_EN = "CSC ID - TEC Certificate Process"; LENGTH = "4:38"
THUMB_FILE = "csc-id-tec-certificate-thumbnail-{i}.jpg"
SUB = "रिसर्च: सर्च पैटर्न + TEC की ऑफिशियल साइट, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऑफिशियल पेज"

KW = ["csc id kaise banaye", "csc registration kaise kare", "csc id registration", "tec certificate kaise banaye",
      "tec registration", "tec certificate registration", "tec certificate fees", "tec exam", "csc tec certificate",
      "csc center kaise khole", "csc id apply online", "tec registration band", "cscentrepreneur.in registration"]
TOP = ["cscentrepreneur.in/register - notice: 'Registration Temporarily Suspended' (official)",
       "cscentrepreneur.in - FAQs (PDF): fee, duration, modules, attempts, CSC ID eligibility (official)",
       "cscentrepreneur.in - User Manual (PDF) and 'CCE Important Points' (PDF) (official)"]
FIND = ["इस टॉपिक की सर्च \"csc id kaise banaye\" और \"tec certificate\" के आस पास रहती है – इसलिए टाइटल में यही शब्द सबसे आगे हैं।",
        "सबसे बड़ी बात: TEC की ऑफिशियल साइट पर Register खोलते ही नोटिस आता है – 'Registration Temporarily Suspended. New TEC "
        "registration has been temporarily suspended.' इसलिए वीडियो झूठा वादा नहीं करता कि आज ही अप्लाई हो जाएगा – नोटिस असली "
        "रिकॉर्डिंग में दिखाया है, और प्रोसेस समझाया है ताकि रजिस्ट्रेशन खुलते ही काम आए।",
        "फीस (Rs 1300 + GST, non refundable), 40 घंटे, 10 मॉड्यूल, फाइनल एग्जाम के 5 अटेम्प्ट, और CSC ID के लिए 10वीं पास + 18 साल – "
        "ये सब साइट के अपने FAQ (PDF) में लिखा है। वीडियो में वही PDF दिखाकर बताया है।",
        "फाइनल एग्जाम: 50 क्वेश्चन, 50% पास, वेबकैम, सोमवार से शनिवार 10 से 5 – ये 'CCE Important Points' PDF से है।",
        "CSC रजिस्ट्रेशन पोर्टल (register.csc.gov.in / cscregister.csccloud.in) और csc.gov.in इस सर्वर से नहीं खुले। इसलिए उस पोर्टल की "
        "रिकॉर्डिंग नहीं है, और उसके अंदर के स्टेप, डॉक्यूमेंट या फीस के बारे में वीडियो में कुछ नहीं बोला – ये बात वीडियो में बोली और "
        "लिखी गई है।",
        "पोर्टल का एड्रेस दो ऑफिशियल जगह अलग लिखा है (FAQ में cscregister.csccloud.in, मैनुअल के डैशबोर्ड स्क्रीनशॉट में "
        "register.csc.gov.in), इसलिए वीडियो में एड्रेस बोला नहीं – कहा है कि TEC के FAQ / डैशबोर्ड पर जो लिखा हो वही यूज़ करें।",
        "कमाई, कमीशन, या \"फ्री\" जैसी कोई बात वीडियो में नहीं है – ऑफिशियल पेज पर इसका कोई आधार नहीं मिला।",
        "आपके कहने के हिसाब से: असली स्क्रीन रिकॉर्डिंग, कहीं DEMO या SAMPLE नहीं लिखा, वीडियो के अंदर का सारा टेक्स्ट इंग्लिश में, "
        "और टाइटल/टैग/थंबनेल में साल नहीं डाला।"]
RESEARCH_NOTE = ("इस बार कीवर्ड के सर्च नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। कौन सा कीवर्ड कितना बड़ा है, ये पक्का नहीं है – "
                 "ये लिस्ट इस टॉपिक को लोग आम तौर पर जैसे सर्च करते हैं उस पैटर्न पर बनी है।")

TITLE = "CSC ID Kaise Banaye | TEC Certificate Process, Fee, Exam | TEC Registration Band? Official Notice"
ALT = ["CSC ID Registration Process | TEC Certificate Kaise Banaye | Fee, Course, Final Exam | Hindi",
       "TEC Registration Temporarily Suspended | CSC ID Ke Liye Ab Kya Karein | Official Notice",
       "TEC Certificate Kaise Banaye | Fee 1300 + GST, 10 Modules, Final Exam | CSC ID Process",
       "CSC Center Ke Liye CSC ID Kaise Milti Hai | TEC Course Step By Step | Official Site"]
DESC_TOP = ("CSC ID (Common Service Centre) kaise milti hai – poora process, TEC ki official site cscentrepreneur.in par. "
            "Pehle TEC certificate chahiye: course, assessment aur final exam. Uske baad CSC registration.\n\n"
            "Important update: abhi TEC ki official site par notice laga hai – 'Registration Temporarily Suspended'. Yaani naya TEC "
            "registration abhi band hai. Video mein ye notice site par dikhaya gaya hai, aur process samjhaya gaya hai taaki "
            "registration khulte hi aap apply kar sakein.\n\n"
            "Video mein: Login to Portal page, official notice, TEC kya hai, fee (Rs 1300 + GST, non-refundable), 40 ghante ka "
            "course, 10 module, registration ke step, login aur Forget Password, assessment, final exam (50 question, 50% pass, "
            "5 attempt), certificate, aur uske baad CSC registration.\n\n"
            "Is video mein cscentrepreneur.in ki real screen recording hai, aur site ke official PDF (FAQ, User Manual) ke page "
            "dikhaye gaye hain. CSC registration portal is video mein record nahi ho paya, isliye uske andar ke step nahi "
            "dikhaye gaye.\n\n"
            "CSC ID कैसे मिलती है – TEC सर्टिफिकेट का पूरा प्रोसेस, स्टेप बाय स्टेप।")
LINKS = ["TEC official site: https://cscentrepreneur.in/",
         "Login to Portal: https://cscentrepreneur.in/login",
         "TEC support: tec.support@cscacademy.org | 011 4975 4923 / 011 4975 4924 (9:30 AM - 6:00 PM, Monday to Saturday)"]
RELATED = ["Aadhaar address update video: [yahan iska link dalein]",
           "PAN Aadhaar link video: [yahan iska link dalein]"]
CHAP = [("0:00", "CSC ID leni hai? Pehle TEC certificate"),
        ("0:21", "TEC site: Login, Register aur official notice"),
        ("1:10", "TEC / CCE kya hai: fee, 40 hours, 10 modules"),
        ("1:34", "Registration ke steps (official user manual)"),
        ("2:05", "Login page aur Forget Password"),
        ("2:26", "Course, assessment aur final exam"),
        ("3:03", "Certificate ke baad: CSC registration"),
        ("3:34", "Common queries"),
        ("4:09", "Short mein poora process")]
STEPS_HEAD = "Process (jab TEC registration khule)"; STEPS_NUM = True
STEPS = ["cscentrepreneur.in par Login tab mein, Public Users wale hisse se Register par click karein",
         "Form mein detail bharein (photo ID ke hisaab se), photo upload karein, Submit karein – baad mein correction nahi hota",
         "Online payment complete karein (FAQ ke hisaab se fee Rs 1300 + GST, non-refundable)",
         "Username aur password registered email par aate hain – unse login karein",
         "Har module ka PDF aur video dekhein, phir uska assessment dein – dason assessment clear karna compulsory hai",
         "Final online exam dein (50 question, 50% pass, 5 attempt, webcam ke saath)",
         "Certificate portal se download karein – TEC username hi certificate number hai",
         "Isi certificate number se New CSC registration mein apply karein (portal ka address TEC ke FAQ / dashboard par likha hota hai)"]

FAQ = [
       ('Abhi TEC registration ho raha hai?',
        "Nahi. Site ke notice ke hisaab se: 'New TEC registration has been temporarily suspended. Please wait for the next official announcement regarding the resumption of registration.' Kab khulega, ye site par nahi likha."),
       ('TEC ki fee kitni hai?',
        "Official FAQ ke hisaab se: Rs 1300/- + GST (non refundable). Payment ke time jo amount dikhe wahi final maanein."),
       ('CSC ID ke liye kaun apply kar sakta hai?',
        "FAQ ke hisaab se: 'Minimum qualification: 10th pass from any stream or board. Applicants must typically be at least 18 years old.'"),
       ('Course kitna lamba hai?',
        "40 ghante ka, 10 module ke saath. Certificate ke liye dason assessment clear karna compulsory hai."),
       ('Final exam kaisa hota hai?',
        "50 multiple choice question, pass percentage 50%, Monday se Saturday 10:00 am se 05:00 pm, webcam ke saath. 5 attempt milte hain."),
       ('Username ya password nahi mila to?',
        "Login page par Forget Password par click karke registered mobile number daalein. Phir bhi na mile to 24 se 48 ghante wait karne ko kaha gaya hai."),
       ]

NOTE = ("Note: Ye channel CSC ya CSC Academy se juda nahi hai. Site ka design, fee aur rules badal sakte hain – official site par jo "
        "dikhe wahi final maanein. Is video mein koi form bhara ya submit nahi kiya gaya, koi captcha, OTP ya payment nahi hua. "
        "CSC registration portal is video mein record nahi ho paya, isliye uske andar ke step nahi dikhaye gaye. "
        "Apna password ya OTP kisi ko na batayein.")
TAGS = ("csc id kaise banaye, csc registration kaise kare, csc id registration, tec certificate kaise banaye, tec registration, "
        "tec certificate registration, tec certificate fees, tec exam, csc tec certificate, csc center kaise khole, "
        "csc id apply online, tec registration band, cscentrepreneur, common service centre, CSC आईडी कैसे बनाएं, TEC सर्टिफिकेट")
HASH = "#CSC #CSCID #TECCertificate #CSCRegistration #CommonServiceCentre #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "पूरा प्रोसेस", "CSC ID कैसे मिलेगी?", "TEC सर्टिफिकेट • फीस • एग्जाम",
          "सबसे सीधी सर्च थंबनेल पर है – \"CSC ID\" पढ़ते ही टॉपिक समझ आ जाता है।"),
         ("थंबनेल 2 (नोटिस वाला)", "ऑफिशियल नोटिस", "TEC रजिस्ट्रेशन टेम्परेरी बंद", "CSC ID का पूरा प्रोसेस",
          "ये वही बात है जो साइट के नोटिस में लिखी है ('Registration Temporarily Suspended') – नई खबर है, इसलिए क्लिक ला सकती है।"),
         ("थंबनेल 3 (फीस वाला)", "CSC ID चाहिए?", "TEC CERTIFICATE", "फीस ₹1300 + GST • 10 मॉड्यूल",
          "फीस और मॉड्यूल दोनों ऑफिशियल FAQ में लिखे हैं – लोग फीस सबसे पहले पूछते हैं।")]
PIN = ("TEC रजिस्ट्रेशन अभी टेम्परेरी बंद है (साइट का नोटिस)। खुलते ही अप्लाई करने के लिए प्रोसेस वीडियो में है। आपका कोई सवाल हो तो कमेंट में पूछिए 👇 "
       "ऑफिशियल साइट: https://cscentrepreneur.in/")
UPLOAD = UPLOAD_BASE + ["End screen: अपना कोई दूसरा वीडियो + Subscribe बटन",
                        "Playlist: CSC (CSC वाले वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें (या वो लाइनें हटा दें)",
                        "चैप्टर डिस्क्रिप्शन में हैं – अपलोड के बाद एक बार चेक कर लें कि YouTube ने पकड़ लिए हैं",
                        "अपलोड से पहले एक बार cscentrepreneur.in/register खोलकर देख लें कि नोटिस अभी भी लगा है – अगर रजिस्ट्रेशन खुल गया हो तो "
                        "टाइटल और थंबनेल 2 से 'band' वाली बात हटा दें",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (22 दिसंबर 2026 को पढ़े गए): CSC Academy की TEC साइट cscentrepreneur.in। "
             "(1) /login – 'Login to Portal'; 'Telecentre Entrepreneur Course (TEC) – If you are a VLE/CSC: Please login with Digital "
             "Seva Portal – Login with CSC Connect'; 'Certificate Course in Entrepreneurship (CCE) – For Public Users – Login / "
             "Register'। (2) /register – पॉप-अप नोटिस: 'Important Notice – Registration Temporarily Suspended. New TEC registration "
             "has been temporarily suspended. Please wait for the next official announcement regarding the resumption of "
             "registration.'; पेज की पट्टी: 'TEC Enrolment is temporarily suspended until further notification due to ongoing "
             "technical updates and system enhancements. Fresh enrolments will resume once the updation process is completed'; "
             "और 'Kindly enter the details carefully as per your photo ID proof, there is no option of correction once you submit "
             "the details.' (3) FAQs (PDF) – 'Rs 1300/- + GST (non refundable)'; 'The duration of the training program is 40 "
             "hours.'; 'Total no. 10 Modules'; 'it is mandatory to clear all the 10 Assessments'; 'After passing all the "
             "assessments, the candidate must take the final exam. Then, they can download the certificate from the portal.'; "
             "'The Candidates will get 5 attempts to appear for the final online examination.'; 'Those candidates who clear the "
             "final online exam successfully, will be eligible to do New CSC registration on https://cscregister.csccloud.in/.'; "
             "'Minimum qualification: 10th pass from any stream or board. Applicants must typically be at least 18 years old.' "
             "(4) 'CCE Important Points' (PDF) – forgot password पर registered mobile number, न मिले तो '24 to 48 hours'; 'CCE "
             "username/certificate number are same, citizen can apply for new CSC registration with this number.'; अगला असेसमेंट "
             "अपने आप अनलॉक; फाइनल एग्जाम: '50 questions', 'Multiple Choice', 'Pass percentage: 50%', '10:00 am to 05:00 pm "
             "(Monday to Saturday)', 'Web cam integrated or external'। (5) User Manual (PDF) – स्टेप 1 से 10 (रजिस्टर, डिटेल + फोटो + "
             "सबमिट, पेमेंट, यूज़रनेम/पासवर्ड ईमेल पर, PDF + वीडियो + असेसमेंट, सर्टिफिकेट डाउनलोड)। "
             "वीडियो में क्या असली रिकॉर्डिंग है: cscentrepreneur.in के login, register (नोटिस), userlogin और forgetpassword पेज – "
             "असली साइट से रिकॉर्ड किए गए। कोई फॉर्म नहीं भरा, कोई कैप्चा नहीं डाला, कुछ सबमिट नहीं हुआ; बस Register और Forget "
             "Password के लिंक खोले गए और नोटिस उसके अपने X से बंद किया गया। रिकॉर्डिंग पर ऊपर एड्रेस बार, कर्सर, लाल फ्रेम और ज़ूम "
             "एडिटिंग में जोड़े गए हैं। नोटिस के नीचे वाली चलती पट्टी (marquee) को पढ़ने लायक रखने के लिए उसकी स्पीड वीडियो के टाइम के साथ "
             "मिलाई गई है – टेक्स्ट वही है जो साइट पर है। "
             "क्या रिकॉर्डिंग नहीं है: User Manual, FAQ और 'CCE Important Points' के पेज – ये साइट की अपनी PDF फाइलों के पेज हैं, जैसे हैं "
             "वैसे दिखाए हैं (ऊपर बस मार्कर/फ्रेम और नीचे इंग्लिश कैप्शन)। मैनुअल के पेमेंट वाले स्क्रीनशॉट में पुराना अमाउंट था, इसलिए वो "
             "धुंधला किया है – फीस FAQ वाली बोली है। इंट्रो, Common Queries और आखिर का रीकैप सादे कार्ड हैं। "
             "क्या वीडियो में नहीं है: CSC रजिस्ट्रेशन पोर्टल और csc.gov.in – ये इस सर्वर से नहीं खुले (कनेक्शन बंद / 502 / 503), और इन्हें "
             "घुमाकर खोलने की कोशिश नहीं की गई। इसलिए पोर्टल के अंदर के स्टेप, डॉक्यूमेंट, फीस या स्टेटस चेक के बारे में कुछ नहीं बोला। "
             "TEC साइट का होम पेज भी लोडिंग पर अटका रहा, इसलिए सीधे /login पेज से शुरू किया है। रजिस्ट्रेशन कब खुलेगा – ये कहीं लिखा "
             "नहीं है। "
             "आवाज़: इस बार भी असली वॉइस सैंपल फाइल सर्वर पर नहीं थी, इसलिए सैंपल आपकी ही पहले बनी क्लोन आवाज़ वाली लाइनों "
             "(repo की chatterbox-voice-lines.zip की line_001 + line_004) से बनाया गया, और वही Chatterbox किट उन्हीं सेटिंग पर चलाई गई – "
             "आवाज़ पहले वाले वीडियो से थोड़ी अलग लग सकती है।")
