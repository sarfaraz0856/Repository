"""Kit config: the "SBI Net Banking registration (new user)" video.
Research: how the topic is searched (the earlier kits' YouTube research pattern; keyword numbers were not
available - see RESEARCH_NOTE).
Facts: SBI's own pages - the OnlineSBI portal home page (onlinesbi.sbi.bank.in), the 'New User Registration'
page and its 'Account Identification' form (yonoretail.sbi.bank.in), the texts of the later steps as the site
itself carries them, and the YONO SBI Net-Banking login page with its 'Security Best Practices',
"Do's & Don'ts" and 'Important Notices' - all read on 13 December 2026."""
from common import AI, UPLOAD_BASE
NAME = "SBI NET BANKING REGISTRATION (NEW USER)"; NAME_EN = "SBI Net Banking Registration"; LENGTH = "7:30"
THUMB_FILE = "sbi-net-banking-thumbnail-{i}.jpg"
SUB = "रिसर्च: सर्च पैटर्न + SBI के ऑफिशियल नेट बैंकिंग पेज, दिसंबर 2026"
FIND_HEAD = "रिसर्च में क्या मिला (दिसंबर 2026)"
TOP_HEAD = "इस टॉपिक पर ऊपर आने वाले पेज"

KW = ["sbi net banking registration", "sbi net banking kaise chalu kare", "sbi internet banking registration online",
      "sbi net banking new user registration", "onlinesbi new user registration", "sbi net banking activate kaise kare",
      "sbi net banking username password kaise banaye", "sbi net banking without atm card",
      "yono sbi net banking registration", "sbi net banking forgot password",
      "sbi net banking login", "sbi net banking add beneficiary", "sbi net banking se paise kaise bheje",
      "sbi net banking statement download"]
TOP = ["OnlineSBI portal - 'New User Registration / Activation' (official)",
       "YONO SBI Net-Banking - New User Registration page (official)",
       "YONO SBI Net-Banking login page - Security Best Practices, Do's & Don'ts (official)"]
FIND = ["इस टॉपिक की सर्च \"sbi net banking registration\" और \"sbi net banking kaise chalu kare\" के आस पास रहती है – "
        "इसलिए टाइटल में यही शब्द सबसे आगे हैं।",
        "SBI का नेट बैंकिंग पोर्टल अब नए \"YONO SBI Net-Banking\" डिज़ाइन में है – पुराने वीडियो में जो फॉर्म दिखता है वो अब ऐसा नहीं दिखता। "
        "वीडियो में अभी वाला असली पेज रिकॉर्ड किया है, और रजिस्ट्रेशन के तीनों ऑप्शन (Debit Card, YONO Mobile App, Branch Activation) दिखाए हैं।",
        "\"बिना ATM कार्ड के\" वाली सर्च का जवाब भी साइट पर है – 'Branch Activation' ऑप्शन। वीडियो और Common Queries दोनों में है।",
        "सिक्योरिटी वाली बातें (PIN/OTP कोई नहीं मांगता, पासवर्ड चेंज करते रहें) बैंक के अपने पेज से पढ़कर दिखाई हैं – इस टॉपिक पर "
        "फ्रॉड बहुत होते हैं, इसलिए ये हिस्सा वीडियो में रखा है।",
        "वीडियो में बस वही बोला है जो SBI के पेज पर लिखा है। चार्ज, \"फ्री\", या \"ब्रांच जाना नहीं पड़ेगा\" जैसी कोई बात पेज पर नहीं लिखी थी, "
        "इसलिए वीडियो में भी नहीं है।",
        "लॉगिन के बाद का हिस्सा (Security Questions, Add Payee, Send Money, Statement, e-Secure Lock) डेमो स्क्रीन पर है, क्योंकि असली "
        "पोर्टल में लॉगिन बिना असली अकाउंट और OTP के नहीं होता। 'Profile password' नए पोर्टल के टेक्स्ट में नहीं मिला – वहां Security "
        "Questions हैं।",
        "आपके कहने के हिसाब से वीडियो के अंदर का सारा टेक्स्ट इंग्लिश में है, और टाइटल/टैग/थंबनेल में साल नहीं डाला है।"]
RESEARCH_NOTE = ("इस बार कीवर्ड के सर्च नंबर नहीं मिल पाए (vidIQ के क्रेडिट खत्म हैं)। कौन सा कीवर्ड कितना बड़ा है, ये पक्का नहीं है – "
                 "ये लिस्ट इस टॉपिक को लोग आम तौर पर जैसे सर्च करते हैं उस पैटर्न पर बनी है।")

TITLE = "SBI Net Banking Registration Kaise Kare | Add Payee, Money Transfer, Statement Download | Full Guide"
ALT = ["SBI Net Banking Registration Kaise Kare | New User Registration Online | Official Process",
       "SBI Net Banking Kaise Chalu Kare | Debit Card, YONO App Ya Branch Se | Step By Step Hindi",
       "SBI Internet Banking New User Registration | Username Password Kaise Banaye | Hindi",
       "YONO SBI Net-Banking Registration | Naya Portal, Teeno Option | Full Process Hindi"]
DESC_TOP = ("SBI net banking ka registration kaise karein – SBI ke official portal (onlinesbi.sbi.bank.in) par, har step screen "
            "recording ke saath. Registration ke teen option hain: Debit Card, YONO Mobile App aur Branch Activation.\n\n"
            "Video mein: 'New User Registration / Activation' kahan milta hai, teeno option, Account Identification form mein kya "
            "bharna hai, Proceed ke baad ke step, username aur password ke rules, login page, aur bank ke apne security tips. "
            "Phir login ke baad: Security Questions, Add New Payee, Send Money, Statement download aur e-Secure Lock.\n\n"
            "Ye video bas demo hai – real site par koi form submit, OTP ya login nahi kiya gaya. Proceed ke baad ke step aur login ke "
            "baad ka hissa 'DEMO SCREEN' label wali demo screen par hai (real site ki recording nahi).\n\n"
            "एसबीआई नेट बैंकिंग रजिस्ट्रेशन का पूरा प्रोसेस – स्टेप बाय स्टेप।")
LINKS = ["OnlineSBI (official portal): https://onlinesbi.sbi.bank.in/",
         "New User Registration: https://yonoretail.sbi.bank.in/registration/new-user-registration",
         "YONO SBI Net-Banking login: https://yonoretail.sbi.bank.in/registration/welcome",
         "SBI Contact Centre (toll free): 1800 1234 / 1800 2100"]
RELATED = ["PAN Aadhaar link video: [yahan iska link dalein]",
           "PAN Card address change video: [yahan iska link dalein]"]
CHAP = [("0:00", "SBI Net Banking chalu karni hai?"),
        ("0:21", "Official portal aur bank ka notice"),
        ("0:52", "New User Registration – teen option"),
        ("1:14", "Form bharne se pehle teen cheezein"),
        ("1:33", "Debit Card option: Account Identification form"),
        ("2:17", "Proceed ke baad ke step (demo screen)"),
        ("2:41", "Transaction rights – teen option"),
        ("2:59", "Username aur password ke rules"),
        ("3:22", "YONO Mobile App option"),
        ("3:40", "Branch Activation option"),
        ("3:55", "Login page aur security ki baatein"),
        ("4:35", "Login ke baad: Security Questions (demo screen)"),
        ("4:57", "Add New Payee – naya payee kaise jodein"),
        ("5:29", "Send Money, transaction rights aur limit"),
        ("5:56", "Account statement download"),
        ("6:17", "e-Secure Lock aur Logout"),
        ("6:32", "Common queries"),
        ("7:06", "Short mein poora process")]
STEPS_HEAD = "Steps"; STEPS_NUM = True
STEPS = ["Browser mein khud type karein: onlinesbi.sbi.bank.in (message ke link se nahi)",
         "'Personal Banking' box mein 'New User Registration / Activation' par click karein",
         "Teen option mein se ek chunein: Debit Card, YONO Mobile App ya Branch Activation",
         "'Account Identification' mein Account Number daalein (passbook ya statement ke pehle page par)",
         "Bank mein registered Mobile Number daalein",
         "Captcha bharein aur 'Proceed' dabayein",
         "Registered mobile par aaya OTP daalein",
         "Debit card ki details se account verify karein (YONO: QR code scan; Branch: reference number branch mein dein)",
         "Transaction rights chunein, phir username aur password banayein",
         "Login page par username, password aur captcha se login karein",
         "Login ke baad Security Questions set karein (kam se kam 3 answer)",
         "Paise bhejna: Send Money > Add New Payee, phir payee aur amount chunkar 'Pay Now'",
         "Statement: 'Email/Download Statement' mein date range aur format chunein"]

FAQ = [
       ('Debit card / ATM card nahi hai to registration kaise hoga?',
        "Registration page par teesra option 'Branch Activation' hai – 'Register account by visiting the Branch'. Ismein username aur password set karne ke baad ek reference number milta hai, jo branch mein dena hota hai."),
       ('Mobile number badal gaya hai to?',
        "Site ke mutabik agar aapka mobile number SBI ke record se alag hai to mobile number update karane ke liye Home Branch jaana hota hai."),
       ('Kya profile password bhi banana hota hai?',
        "Naye portal ke text mein 'profile password' nahi mila – wahan 'Security Questions' hain (kam se kam 3 answer)."),
       ('Naya payee add karte hi paise bhej sakte hain?',
        "Portal ka text: 'Cooling period of 60 mins applicable. Transfer limit of maximum Rs. 5 lakhs applicable for 4 days.' "),
       ('Statement kahan se download hota hai?',
        "'Email/Download Statement' se – PDF ya Excel. Ek account ke liye ek din mein maximum 5 statement."),
       ('Koi phone karke OTP ya password maange to?',
        "Bank ke home page par likha hai – SBI kabhi PIN, OTP jaisi confidential information nahi maangta; aisa call fraudster ka hi ho sakta hai. Kisi ko na batayein."),
       ]

NOTE = ("Note: Portal ka design aur rules badal sakte hain – official page par jo dikhe wahi final maanein. Ye video bas demonstration "
        "hai: real site par koi form submit, OTP verify ya login nahi kiya gaya, aur kisi real account se koi transaction nahi hua. "
        "Proceed ke baad ke step aur login ke baad ka hissa 'DEMO SCREEN' label wali demo screen par hai, jo real site ki recording "
        "nahi hai. Screen par dikhe account aur mobile number sample hain. Apna password, PIN ya OTP kisi ko na batayein.")
TAGS = ("sbi net banking registration, sbi net banking kaise chalu kare, sbi internet banking registration online, "
        "sbi net banking new user registration, onlinesbi new user registration, "
        "sbi net banking username password, sbi net banking without atm card, sbi net banking login, "
        "sbi net banking add payee, sbi add beneficiary, "
        "sbi net banking fund transfer, sbi net banking statement download, एसबीआई नेट बैंकिंग रजिस्ट्रेशन, एसबीआई नेट बैंकिंग कैसे चालू करें")
HASH = "#SBI #NetBanking #SBINetBanking #OnlineSBI #YONOSBI #InternetBanking #ServiceQueries"
THUMB = [("थंबनेल 1 (मेन – पहले यही लगाएं)", "ऑनलाइन", "SBI NET BANKING", "नया रजिस्ट्रेशन • स्टेप बाय स्टेप",
          "सबसे सीधी सर्च थंबनेल पर है – \"SBI Net Banking\" पढ़ते ही टॉपिक समझ आ जाता है।"),
         ("थंबनेल 2 (ऑप्शन वाला)", "3 ऑप्शन", "SBI NET BANKING चालू करें", "डेबिट कार्ड • YONO ऐप • ब्रांच",
          "रजिस्ट्रेशन पेज पर तीन ही ऑप्शन हैं – ये स्क्रीन पर दिखाए गए ऑफिशियल पेज से है।"),
         ("थंबनेल 3 (सवाल वाला)", "ATM कार्ड नहीं?", "SBI NET BANKING", "Branch Activation वाला ऑप्शन",
          "\"बिना ATM कार्ड के\" वाली सर्च का जवाब – साइट का 'Branch Activation' ऑप्शन, जो वीडियो में दिखाया है।")]
PIN = ("आपने नेट बैंकिंग कौन से ऑप्शन से चालू की – डेबिट कार्ड, YONO ऐप या ब्रांच? कमेंट में बताइए 👇 "
       "ऑफिशियल पोर्टल: https://onlinesbi.sbi.bank.in/")
UPLOAD = UPLOAD_BASE + ["End screen: अपना कोई दूसरा वीडियो + Subscribe बटन",
                        "Playlist: Banking (बैंकिंग वाले वीडियो एक साथ)",
                        "डिस्क्रिप्शन में ब्रैकेट वाली लाइनों में अपने दूसरे वीडियो के लिंक डाल दें",
                        "चैप्टर डिस्क्रिप्शन में हैं – अपलोड के बाद एक बार चेक कर लें कि YouTube ने पकड़ लिए हैं",
                        "थंबनेल: पहले थंबनेल 1 लगाएं; YouTube Studio के \"Test & compare\" में तीनों डालकर टेस्ट भी कर सकते हैं"]
FACT_NOTE = ("फैक्ट्स का सोर्स (13 दिसंबर 2026 को पढ़े गए): SBI के अपने पेज। (1) OnlineSBI होम पेज (onlinesbi.sbi.bank.in) – ऊपर बैंक "
             "का नोटिस: 'SBI never asks for confidential information such as PIN and OTP from customers. Any such call can be made "
             "only by a fraudster. Please do not share personal info.'; 'Personal Banking' बॉक्स में LOGIN और 'New User Registration / "
             "Activation'। (2) New User Registration पेज (yonoretail.sbi.bank.in) – तीन ऑप्शन: Debit Card ('Register account by using "
             "one of your debit cards'), YONO Mobile App ('Register account using your Yono Mobile App'), Branch Activation ('Register "
             "account by visiting the Branch')। तीनों में 'Account Identification' फॉर्म खुलता है: Account Number ('Found on the first "
             "page of your passbook or monthly statement.'), Mobile Number (+91), Captcha (audio captcha और refresh बटन), और 'Proceed' "
             "बटन जो फॉर्म भरने तक बंद रहता है। 'up next' में अगला स्टेप लिखा आता है: Debit Card Authentication / Scan QR Code / Set "
             "Username & Password। (3) आगे के स्टेप के टेक्स्ट साइट के अपने हैं: OTP बैंक में registered mobile number पर जाता है; debit "
             "card की details से account verify; QR code scan; branch वाले ऑप्शन में reference number (जो registered mobile पर भी आता "
             "है) branch में देने पर account activate; transaction rights के तीन ऑप्शन (View Account Rights / Self Account "
             "Transactions & View Account Rights / All Transactions & View Account Rights); username के rules (letters + numbers, "
             "8–20 characters, account name जैसा नहीं); password के rules (कम से कम 8 characters; capital, small, number, special; "
             "पिछले पांच से अलग); और आखिर में 'You have successfully registered a username and password' – username SMS और e-mail पर भी "
             "भेजा जाता है। साथ में: 'If your mobile number is different from SBI records, please visit Home Branch to update the mobile "
             "number.' (4) Login पेज – Username, Password, Captcha, 'Forgot Username?', 'Forgot Password?', 'Register Now', 'Activate "
             "Username', 'Lock/Unlock User'; Security Best Practices ('Mandatory login password change after 180 days…'); Do's & "
             "Don'ts (passwords periodically change करें; passwords या card details किसी को न बताएं); Important Notices में 'Call us "
             "toll free on 1800 1234 and 1800 2100'। रिकॉर्डिंग में कुछ भी सबमिट नहीं हुआ: captcha नहीं भरा, 'Proceed' और 'Login' बटन "
             "बस हाइलाइट किए हैं, OTP नहीं मंगाया; स्क्रीन पर टाइप किए गए account और mobile नंबर सैंपल हैं और blur किए गए हैं। OTP के बाद "
             "वाले स्टेप की रियल स्क्रीन रिकॉर्ड नहीं की गई – वो हिस्सा कोडिंग से बनी डेमो स्क्रीन पर है (हर फ्रेम पर 'DEMO SCREEN' लेबल, बैंक का "
             "लोगो नहीं), जिसका टेक्स्ट साइट के अपने टेक्स्ट से लिया है; रियल स्क्रीन का लेआउट अलग हो सकता है। रजिस्ट्रेशन का कोई "
             "(5) लॉगिन के बाद वाला हिस्सा: असली पोर्टल में लॉगिन नहीं किया गया (उसके लिए असली अकाउंट, OTP और captcha चाहिए), इसलिए "
             "वो पूरा हिस्सा डेमो स्क्रीन पर है। उसका टेक्स्ट पोर्टल के अपने टेक्स्ट से है: 'Answer atleast 3 of the security questions "
             "to continue.'; Send Money > Add New Payee (Payee Account Number, Within SBI / OTHER BANKS, 'Verify', 'Fund transfer is "
             "based only on the account number. Please use Verify option to confirm beneficiary before proceeding.', Set Nickname, "
             "Payee Limit Per Transaction); 'Cooling period of 60 mins applicable. Transfer limit of maximum Rs. 5 lakhs applicable "
             "for 4 days.'; 'Payee added after 8 p.m. will be activated the next day post 6 a.m'; 'You can quick transfer up to "
             "₹50,000 till payee addition process completes'; 'Pay Now' / 'Schedule this payment'; Transaction History; 'Update "
             "transaction rights from Profile>Manage My Accounts>Manage Transaction Rights'; 'Profile>Settings>Manage Limits>Overall "
             "TPT Limit'; Email/Download Statement (Current Month / Last 3 months / Last 6 Months / Custom date range; PDF / Excel; "
             "'The file is password protected'; 'maximum of 5 statement emails/downloads per account in a day'); e-Secure Lock "
             "('Fund Transfer cannot be done using this account'). 'Profile password' जैसा कोई टेक्स्ट नए पोर्टल में नहीं मिला – "
             "उसकी जगह Security Questions हैं। कौन सा ऑप्शन स्क्रीन पर कहां है, ये डेमो में हमारा अपना लेआउट है। "
             "चार्ज, कौन सा अकाउंट eligible है, और activation में कितना टाइम लगता है – ये बातें इन पेजों पर नहीं लिखी थीं, इसलिए वीडियो में "
             "भी नहीं हैं।")
