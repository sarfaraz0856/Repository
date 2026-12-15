"""Script for the "SBI Net Banking registration" video.
   Writes script_nb.json and a TTS text file that holds ONLY the new lines.
   python3 make_script_nb.py [tts_text_file_for_new_lines [tts_text_file_for_after_login_lines]]

Every fact below is taken from State Bank of India's own pages and from the text those pages
load (read 13 December 2026). Nothing else is stated in the video.

 - Online banking portal home page (onlinesbi.sbi.bank.in)
   Notices: "SBI never asks for confidential information such as PIN and OTP from customers.
   Any such call can be made only by a fraudster. Please do not share personal info." and "SBI
   never asks for your Card/PIN/OTP/CVV details on phone, message or email. Please do not click
   on links received on your email or mobile asking your Bank/Card details."
   Tile 'YONO SBI NET-BANKING - PERSONAL BANKING': LOGIN, 'New User Registration / Activation',
   'How Do I', 'Customer Care - Personal', 'Lock & Unlock User'.

 - New user registration (yonoretail.sbi.bank.in/registration/new-user-registration)
   Three options: 'Debit Card - Register account by using one of your debit cards', 'YONO
   Mobile App - Register account using your Yono Mobile App', 'Branch Activation - Register
   account by visiting the Branch'.
   Each opens 'Account Identification': Account Number ("Found on the first page of your
   passbook or monthly statement."), Mobile Number, Enter Captcha (audio captcha + refresh
   buttons), and a Proceed button that stays disabled until the fields are filled. The 'up
   next' label reads 'Debit Card Authentication' (Debit Card), 'Scan QR Code' (YONO Mobile
   App), 'Set Username & Password' (Branch Activation).

 - Text the registration pages load for the later steps
   "Keep your SBI Account No and Debit Card details ready" / "If your mobile number is
   different from SBI records, please visit Home Branch to update the mobile number." / "We
   have sent an OTP to your mobile number registered with your bank account. Please enter the
   OTP and Proceed." / "Please verify your account through your debit card details." / "Scan
   the QR code using the scanner to authenticate the account" / "Your account will be activated
   once your provide the reference number in the branch." / "The reference number will also be
   sent to you on your registered mobile number" / "You have successfully registered a username
   and password for YONO Web" / "The username linked to your account has also been shared with
   you over SMS and E-mail".
   Transaction rights: 'View Account Rights - You can view your account and card details,
   payment history, interest certificates, etc.', 'Self Account Transactions & View Account
   Rights - You will be able to transfer funds between your SBI accounts, open FDs, and view
   account details.', 'All Transactions & View Account Rights - You will be able to transfer
   funds to any bank account, open FDs and view account details.'
   Username: "Use a mix of letters and numbers", "Username should not match with account
   name", "Minimum length of 8 characters and maximum of 20 character".
   Password: "Use at least 1 capital letter", "Use at least 1 small letter", "Use at least 1
   special character", "Use at least 1 number", "Minimum length of 8 characters".

 - Login page (yonoretail.sbi.bank.in/registration/welcome)
   'Are you a new user?' - Register Now, Activate Username. Login box: Username (Forgot
   Username?), Password (Forgot Password?), Enter Captcha, Login, 'Lock/Unlock User'.
   Security Best Practices: "Confidentiality - SBI never asks for confidential information such
   as Password, PIN, OTP or any other sensitive user information from customers"; "Mandatory
   login password change after 180 days for added security."; "For better control & security of
   your account, you can Lock or Unlock your YONO Web access through link 'Lock & Unlock User'
   on this Page."  Do's & Don'ts: "Always change your passwords periodically", "Never reveal
   your passwords or card details to anyone".  Important notice: "Call us toll free on 1800
   1234 and 1800 2100 and get a wide range of services through SBI Contact Centre."

Nothing is ever submitted in the recording: the captcha is not entered, no OTP is requested,
Proceed / Login are never pressed. The account and mobile numbers typed on screen are samples
and stay blurred.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_nbf"

L = [
 # ---------------------------------------------------------------- WA  intro (card)
 ("WA", "एस बी आई की नेट बैंकिंग चालू करनी है?",
  "SBI ki net banking chaalu karni hai?",
  "Want to start SBI net banking?", None),
 ("WA", "तो आज देखते हैं, कि इसका ऑनलाइन रजिस्ट्रेशन कैसे होता है।",
  "To aaj dekhte hain, ki iska online registration kaise hota hai.",
  "So today let us see how its online registration works.", None),
 ("WA", "एस बी आई के ऑफिशियल पोर्टल पर, रजिस्ट्रेशन के तीन ऑप्शन हैं।",
  "SBI ke official portal par, registration ke teen option hain.",
  "SBI's official portal gives three options for registration.", None),
 ("WA", "डेबिट कार्ड से, योनो मोबाइल ऐप से, और ब्रांच एक्टिवेशन से।",
  "Debit card se, YONO mobile app se, aur branch activation se.",
  "By debit card, by the YONO mobile app, and by branch activation.", None),
 ("WA", "तीनों ऑप्शन, यूज़रनेम पासवर्ड के रूल्स, और सेफ्टी की बातें, सब इस वीडियो में हैं।",
  "Teenon option, username password ke rules, aur safety ki baatein, sab is video mein hain.",
  "All three options, the username and password rules, and the safety points are in this video.", None),
 ("WA", "एक बात पहले ही बता दूं। ये बस डेमो है, इसमें कोई फॉर्म सबमिट नहीं किया गया है।",
  "Ek baat pehle hi bata doon. Ye bas demo hai, ismein koi form submit nahin kiya gaya hai.",
  "One thing first. This is only a demo, no form has been submitted in it.", None),
 # ---------------------------------------------------------------- W1  portal home page
 ("W1", "सबसे पहले, एस बी आई का ऑनलाइन बैंकिंग पोर्टल खोलिए।",
  "Sabse pehle, SBI ka online banking portal kholiye.",
  "First, open SBI's online banking portal.", None),
 ("W1", "एड्रेस है, ऑनलाइन एस बी आई, डॉट एस बी आई, डॉट बैंक, डॉट इन।",
  "Address hai, onlinesbi dot sbi dot bank dot in.",
  "The address is onlinesbi.sbi.bank.in", None),
 ("W1", "ये एड्रेस ब्राउज़र में खुद टाइप कीजिए। किसी मैसेज या ईमेल के लिंक से मत खोलिए।",
  "Ye address browser mein khud type kijiye. Kisi message ya email ke link se mat kholiye.",
  "Type this address in the browser yourself. Do not open it from a link in a message or an email.", None),
 ("W1", "पेज पर सबसे ऊपर बैंक का नोटिस है। एस बी आई कभी भी, पिन या ओ टी पी नहीं मांगता।",
  "Page par sabse upar bank ka notice hai. SBI kabhi bhi, PIN ya OTP nahin maangta.",
  "The bank's notice is right at the top. SBI never asks for your PIN or OTP.", None),
 ("W1", "ऐसा कॉल, कोई फ्रॉड करने वाला ही कर सकता है।",
  "Aisa call, koi fraud karne wala hi kar sakta hai.",
  "Only a fraudster would make such a call.", None),
 ("W1", "अब लेफ्ट साइड में, पर्सनल बैंकिंग वाला बॉक्स देखिए।",
  "Ab left side mein, Personal Banking wala box dekhiye.",
  "Now look at the Personal Banking box on the left.", None),
 ("W1", "इसमें लॉगिन बटन है। और उसके नीचे है, न्यू यूज़र रजिस्ट्रेशन, एक्टिवेशन।",
  "Ismein Login button hai. Aur uske neeche hai, New User Registration, Activation.",
  "It has the Login button. Below it is 'New User Registration / Activation'.", None),
 ("W1", "नए यूज़र को इसी पर क्लिक करना है।",
  "Naye user ko isi par click karna hai.",
  "A new user clicks this one.", None),
 # ---------------------------------------------------------------- W2  the three options
 ("W2", "अब योनो एस बी आई नेट बैंकिंग का रजिस्ट्रेशन पेज खुल गया।",
  "Ab YONO SBI Net Banking ka registration page khul gaya.",
  "The YONO SBI Net-Banking registration page is open now.", None),
 ("W2", "राइट साइड में, रजिस्ट्रेशन के तीन ऑप्शन दिख रहे हैं।",
  "Right side mein, registration ke teen option dikh rahe hain.",
  "On the right you can see the three registration options.", None),
 ("W2", "पहला ऑप्शन है, डेबिट कार्ड। यानी अपने किसी एक डेबिट कार्ड से अकाउंट रजिस्टर करना।",
  "Pehla option hai, Debit Card. Yaani apne kisi ek debit card se account register karna.",
  "First, Debit Card: register the account using one of your debit cards.", None),
 ("W2", "दूसरा ऑप्शन है, योनो मोबाइल ऐप। यानी अपने योनो ऐप से अकाउंट रजिस्टर करना।",
  "Doosra option hai, YONO Mobile App. Yaani apne YONO app se account register karna.",
  "Second, YONO Mobile App: register the account using your YONO app.", None),
 ("W2", "और तीसरा ऑप्शन है, ब्रांच एक्टिवेशन। यानी ब्रांच विज़िट करके रजिस्टर करना।",
  "Aur teesra option hai, Branch Activation. Yaani branch visit karke register karna.",
  "And third, Branch Activation: register by visiting the branch.", None),
 ("W2", "पहले डेबिट कार्ड वाला ऑप्शन खोलकर देखते हैं।",
  "Pehle Debit Card wala option kholkar dekhte hain.",
  "Let us open the Debit Card option first.", None),
 # ---------------------------------------------------------------- WB  keep ready (card)
 ("WB", "फॉर्म भरने से पहले, ये तीन चीज़ें पास रख लीजिए।",
  "Form bharne se pehle, ye teen cheezein paas rakh lijiye.",
  "Before filling the form, keep these three things with you.", None),
 ("WB", "एक, एस बी आई का अकाउंट नंबर। ये पासबुक के पहले पेज पर मिलता है।",
  "Ek, SBI ka account number. Ye passbook ke pehle page par milta hai.",
  "One, your SBI account number. It is on the first page of the passbook.", None),
 ("WB", "दो, वो मोबाइल नंबर, जो बैंक में रजिस्टर्ड है। ओ टी पी उसी पर आता है।",
  "Do, wo mobile number, jo bank mein registered hai. OTP usi par aata hai.",
  "Two, the mobile number registered with the bank. The OTP comes on it.", None),
 ("WB", "तीन, आपका डेबिट कार्ड, यानी ए टी एम कार्ड।",
  "Teen, aapka debit card, yaani ATM card.",
  "Three, your debit card, that is the ATM card.", None),
 ("WB", "अगर मोबाइल नंबर, बैंक के रिकॉर्ड से अलग है, तो पहले होम ब्रांच में नंबर अपडेट कराइए।",
  "Agar mobile number, bank ke record se alag hai, to pehle home branch mein number update karaiye.",
  "If your mobile number differs from the bank's records, get it updated at the home branch first.", None),
 # ---------------------------------------------------------------- W3  Account Identification
 ("W3", "डेबिट कार्ड पर क्लिक करते ही, अकाउंट आइडेंटिफिकेशन का पेज खुलता है।",
  "Debit Card par click karte hi, Account Identification ka page khulta hai.",
  "Clicking Debit Card opens the Account Identification page.", None),
 ("W3", "पहले बॉक्स में, अपना अकाउंट नंबर टाइप कीजिए।",
  "Pehle box mein, apna account number type kijiye.",
  "Type your account number in the first box.", None),
 ("W3", "नीचे नोट में लिखा भी है, कि ये नंबर कहां मिलेगा। पासबुक या मंथली स्टेटमेंट के पहले पेज पर।",
  "Neeche note mein likha bhi hai, ki ye number kahan milega. Passbook ya monthly statement ke pehle page par.",
  "The note below says where to find it: on the first page of your passbook or monthly statement.", None),
 ("W3", "दूसरे बॉक्स में मोबाइल नंबर डालिए। वही नंबर, जो बैंक में रजिस्टर्ड है।",
  "Doosre box mein mobile number daaliye. Wahi number, jo bank mein registered hai.",
  "Enter the mobile number in the second box, the one registered with the bank.", None),
 ("W3", "स्क्रीन पर जो नंबर हैं, वो बस सैंपल हैं। इसलिए इन्हें ब्लर किया गया है।",
  "Screen par jo number hain, wo bas sample hain. Isliye inhein blur kiya gaya hai.",
  "The numbers on screen are only samples, so they are blurred.", None),
 ("W3", "अब थोड़ा नीचे आइए। यहां कैप्चा भरना है।",
  "Ab thoda neeche aaiye. Yahan captcha bharna hai.",
  "Now come down a little. The captcha goes here.", None),
 ("W3", "कैप्चा पढ़ने में न आए, तो रिफ्रेश बटन से नया कैप्चा लीजिए।",
  "Captcha padhne mein na aaye, to refresh button se naya captcha lijiye.",
  "If you cannot read the captcha, get a new one with the refresh button.", None),
 ("W3", "और ऑडियो बटन से, कैप्चा सुन भी सकते हैं।",
  "Aur audio button se, captcha sun bhi sakte hain.",
  "And the audio button reads the captcha aloud.", None),
 ("W3", "सब कुछ भरने के बाद ही, नीचे का प्रोसीड बटन एक्टिव होता है।",
  "Sab kuchh bharne ke baad hi, neeche ka Proceed button active hota hai.",
  "The Proceed button below becomes active only after everything is filled.", None),
 ("W3", "इसके पास लिखा है, अप नेक्स्ट, डेबिट कार्ड ऑथेंटिकेशन। यानी अगला स्टेप यही है।",
  "Iske paas likha hai, up next, Debit Card Authentication. Yaani agla step yahi hai.",
  "Next to it you can read 'up next: Debit Card Authentication'. That is the next step.", None),
 ("W3", "रियल साइट पर हम प्रोसीड नहीं दबा रहे। आगे के स्टेप, डेमो स्क्रीन पर देखिए।",
  "Real site par hum Proceed nahin daba rahe. Aage ke step, demo screen par dekhiye.",
  "We are not pressing Proceed on the real site. Watch the next steps on a demo screen.", None),
 # ---------------------------------------------------------------- WC  what happens next (coded demo screens, labelled)
 ("WC", "ये डेमो स्क्रीन है, रियल साइट नहीं। इसका टेक्स्ट, साइट के अपने टेक्स्ट से लिया गया है।",
  "Ye demo screen hai, real site nahin. Iska text, site ke apne text se liya gaya hai.",
  "This is a demo screen, not the real site. Its text is taken from the site's own text.", None),
 ("WC", "बैंक में रजिस्टर्ड मोबाइल नंबर पर, ओ टी पी आता है। उसे डालकर प्रोसीड करना है।",
  "Bank mein registered mobile number par, OTP aata hai. Use daalkar Proceed karna hai.",
  "An OTP comes on the mobile number registered with the bank. Enter it and proceed.", None),
 ("WC", "फिर डेबिट कार्ड ऑथेंटिकेशन। यानी डेबिट कार्ड की डिटेल्स से, अकाउंट वेरिफाई करना।",
  "Phir Debit Card Authentication. Yaani debit card ki details se, account verify karna.",
  "Then Debit Card Authentication: verifying the account through your debit card details.", None),
 ("WC", "इसी में अपना यूज़रनेम और पासवर्ड भी सेट करना होता है।",
  "Isi mein apna username aur password bhi set karna hota hai.",
  "During registration you also set your own username and password.", None),
 ("WC", "रजिस्ट्रेशन पूरा होने पर, स्क्रीन पर सक्सेस का मैसेज आता है।",
  "Registration poora hone par, screen par success ka message aata hai.",
  "When registration is complete, a success message appears on screen.", None),
 ("WC", "और आपका यूज़रनेम, एस एम एस और ईमेल पर भी भेजा जाता है।",
  "Aur aapka username, SMS aur email par bhi bheja jaata hai.",
  "And your username is also sent to you by SMS and email.", None),
 # ---------------------------------------------------------------- WD  transaction rights (card)
 ("WD", "इसमें ट्रांज़ैक्शन राइट्स के तीन ऑप्शन भी होते हैं।",
  "Ismein transaction rights ke teen option bhi hote hain.",
  "Registration also has three options for transaction rights.", None),
 ("WD", "पहला, व्यू अकाउंट राइट्स। इसमें अकाउंट और कार्ड की डिटेल्स, और पेमेंट हिस्ट्री देख सकते हैं।",
  "Pehla, View Account Rights. Ismein account aur card ki details, aur payment history dekh sakte hain.",
  "First, View Account Rights: you can view account and card details and payment history.", None),
 ("WD", "दूसरा, सेल्फ अकाउंट ट्रांज़ैक्शन्स। इसमें अपने एस बी आई अकाउंट्स के बीच, पैसे ट्रांसफर कर सकते हैं।",
  "Doosra, Self Account Transactions. Ismein apne SBI accounts ke beech, paise transfer kar sakte hain.",
  "Second, Self Account Transactions: you can transfer funds between your own SBI accounts.", None),
 ("WD", "तीसरा, ऑल ट्रांज़ैक्शन्स। इसमें किसी भी बैंक अकाउंट में, पैसे ट्रांसफर कर सकते हैं।",
  "Teesra, All Transactions. Ismein kisi bhi bank account mein, paise transfer kar sakte hain.",
  "Third, All Transactions: you can transfer funds to any bank account.", None),
 # ---------------------------------------------------------------- WE  username / password rules (card)
 ("WE", "अब यूज़रनेम और पासवर्ड के रूल्स, जो साइट पर दिए हैं।",
  "Ab username aur password ke rules, jo site par diye hain.",
  "Now the username and password rules given on the site.", None),
 ("WE", "यूज़रनेम में कम से कम आठ कैरेक्टर हों, और ज़्यादा से ज़्यादा बीस कैरेक्टर।",
  "Username mein kam se kam aath character hon, aur zyada se zyada bees character.",
  "The username must be at least 8 and at most 20 characters long.", None),
 ("WE", "उसमें लेटर्स और नंबर्स, दोनों का मिक्स हो।",
  "Usmein letters aur numbers, dono ka mix ho.",
  "It should be a mix of letters and numbers.", None),
 ("WE", "और यूज़रनेम, आपके अकाउंट नेम से मैच नहीं होना चाहिए।",
  "Aur username, aapke account name se match nahin hona chahiye.",
  "And the username should not match your account name.", None),
 ("WE", "पासवर्ड कम से कम आठ कैरेक्टर का हो।",
  "Password kam se kam aath character ka ho.",
  "The password must be at least 8 characters long.", None),
 ("WE", "उसमें एक कैपिटल लेटर, एक स्मॉल लेटर, एक नंबर, और एक स्पेशल कैरेक्टर, कम से कम होना चाहिए।",
  "Usmein ek capital letter, ek small letter, ek number, aur ek special character, kam se kam hona chahiye.",
  "It needs at least one capital letter, one small letter, one number and one special character.", None),
 ("WE", "ये पासवर्ड किसी को मत बताइए। बैंक भी इसे कभी नहीं मांगता।",
  "Ye password kisi ko mat bataiye. Bank bhi ise kabhi nahin maangta.",
  "Do not tell this password to anyone. The bank never asks for it either.", None),
 # ---------------------------------------------------------------- W4  YONO Mobile App option
 ("W4", "अब बाकी दो ऑप्शन भी देख लेते हैं।",
  "Ab baaki do option bhi dekh lete hain.",
  "Now let us look at the other two options as well.", None),
 ("W4", "योनो मोबाइल ऐप वाला ऑप्शन खोलें, तो वही अकाउंट आइडेंटिफिकेशन पेज आता है।",
  "YONO Mobile App wala option kholein, to wahi Account Identification page aata hai.",
  "Open the YONO Mobile App option and the same Account Identification page appears.", None),
 ("W4", "पर यहां अप नेक्स्ट में, स्कैन क्यू आर कोड लिखा है।",
  "Par yahan up next mein, Scan QR Code likha hai.",
  "But here 'up next' reads 'Scan QR Code'.", None),
 ("W4", "यानी अगले स्टेप में, क्यू आर कोड को स्कैनर से स्कैन करके, अकाउंट ऑथेंटिकेट करना होता है।",
  "Yaani agle step mein, QR code ko scanner se scan karke, account authenticate karna hota hai.",
  "So in the next step you scan the QR code with the scanner to authenticate the account.", None),
 # ---------------------------------------------------------------- W5  Branch Activation option
 ("W5", "अब तीसरा ऑप्शन, ब्रांच एक्टिवेशन।",
  "Ab teesra option, Branch Activation.",
  "Now the third option, Branch Activation.", None),
 ("W5", "यहां अप नेक्स्ट में लिखा है, सेट यूज़रनेम एंड पासवर्ड।",
  "Yahan up next mein likha hai, Set Username and Password.",
  "Here 'up next' reads 'Set Username & Password'.", None),
 ("W5", "इस ऑप्शन में एक रेफरेंस नंबर मिलता है, जो ब्रांच में देना होता है।",
  "Is option mein ek reference number milta hai, jo branch mein dena hota hai.",
  "In this option you get a reference number, which you give at the branch.", None),
 ("W5", "ब्रांच में रेफरेंस नंबर देने के बाद, अकाउंट एक्टिवेट होता है।",
  "Branch mein reference number dene ke baad, account activate hota hai.",
  "The account is activated after you give the reference number at the branch.", None),
 # ---------------------------------------------------------------- W6  login page + security
 ("W6", "रजिस्ट्रेशन के बाद, लॉगिन इस पेज से होता है।",
  "Registration ke baad, login is page se hota hai.",
  "After registration, you log in from this page.", None),
 ("W6", "यहां यूज़रनेम, पासवर्ड और कैप्चा डालकर, लॉगिन करना है।",
  "Yahan username, password aur captcha daalkar, login karna hai.",
  "Enter the username, password and captcha here, and log in.", None),
 ("W6", "यूज़रनेम या पासवर्ड भूल जाएं, तो उसके लिए ये दो लिंक हैं।",
  "Username ya password bhool jaayein, to uske liye ye do link hain.",
  "If you forget the username or the password, these two links are for that.", None),
 ("W6", "लेफ्ट साइड में, नए यूज़र के लिए दो बटन हैं। एक है रजिस्टर नाओ, और दूसरा है एक्टिवेट यूज़रनेम।",
  "Left side mein, naye user ke liye do button hain. Ek hai Register Now, aur doosra hai Activate Username.",
  "On the left there are two buttons for new users: Register Now and Activate Username.", None),
 ("W6", "लॉगिन बटन के नीचे है, लॉक, अनलॉक यूज़र।",
  "Login button ke neeche hai, Lock, Unlock User.",
  "Below the Login button is 'Lock/Unlock User'.", None),
 ("W6", "इससे अपना नेट बैंकिंग एक्सेस, आप खुद लॉक या अनलॉक कर सकते हैं।",
  "Isse apna net banking access, aap khud lock ya unlock kar sakte hain.",
  "With it you can lock or unlock your net banking access yourself.", None),
 ("W6", "अब पेज को नीचे स्क्रॉल कीजिए। यहां बैंक ने सिक्योरिटी की बातें लिखी हैं।",
  "Ab page ko neeche scroll kijiye. Yahan bank ne security ki baatein likhi hain.",
  "Now scroll down the page. The bank has written its security points here.", None),
 ("W6", "इस कार्ड में लिखा है, एस बी आई कभी भी, पासवर्ड, पिन या ओ टी पी नहीं मांगता।",
  "Is card mein likha hai, SBI kabhi bhi, password, PIN ya OTP nahin maangta.",
  "This card says: SBI never asks for your password, PIN or OTP.", None),
 ("W6", "और नीचे हैं, डूज़ एंड डोंट्स।",
  "Aur neeche hain, Do's and Don'ts.",
  "And below are the Do's & Don'ts.", None),
 ("W6", "पासवर्ड समय समय पर चेंज करते रहिए।",
  "Password samay samay par change karte rahiye.",
  "Change your passwords periodically.", None),
 ("W6", "और पासवर्ड या कार्ड की डिटेल्स, कभी किसी को मत बताइए।",
  "Aur password ya card ki details, kabhi kisi ko mat bataiye.",
  "And never reveal your passwords or card details to anyone.", None),
 # ---------------------------------------------------------------- WH-WL  after login (coded demo screens, labelled);
 #   voice files are numbered separately (voice_ncf) so the lines above and below keep their numbers
 ("WH", "रजिस्ट्रेशन के बाद, नेट बैंकिंग में क्या क्या है? ये भी डेमो स्क्रीन पर देखिए।",
  "Registration ke baad, net banking mein kya kya hai? Ye bhi demo screen par dekhiye.",
  "After registration, what is inside net banking? Watch this on demo screens too.", "voice_ncf/line_001.wav"),
 ("WH", "लॉगिन पेज पर यूज़रनेम, पासवर्ड और कैप्चा डालिए, और लॉगिन दबाइए।",
  "Login page par username, password aur captcha daaliye, aur Login dabaiye.",
  "On the login page enter your username, password and captcha, and press Login.", "voice_ncf/line_002.wav"),
 ("WH", "अंदर अकाउंट समरी, पेमेंट्स एंड ट्रांसफर्स, और प्रोफाइल जैसे ऑप्शन हैं।",
  "Andar Account Summary, Payments & Transfers, aur Profile jaise option hain.",
  "Inside there are options such as Account Summary, Payments & Transfers and Profile.", "voice_ncf/line_003.wav"),
 ("WH", "अकाउंट की सेफ्टी के लिए यहां, सिक्योरिटी क्वेश्चन्स सेट करने होते हैं।",
  "Account ki safety ke liye yahan, Security Questions set karne hote hain.",
  "For the safety of your account, you set up security questions here.", "voice_ncf/line_004.wav"),
 ("WH", "इनमें से कम से कम तीन क्वेश्चन के आंसर देने होते हैं।",
  "Inmein se kam se kam teen question ke answer dene hote hain.",
  "You have to answer at least three of the questions.", "voice_ncf/line_005.wav"),
 ("WH", "आंसर ऐसे रखिए, जो बस आपको पता हों।",
  "Answer aise rakhiye, jo bas aapko pata hon.",
  "Choose answers that only you know.", "voice_ncf/line_006.wav"),
 ("WI", "अब पैसे भेजने की बात। सेंड मनी में, ऐड न्यू पेयी का ऑप्शन है।",
  "Ab paise bhejne ki baat. Send Money mein, Add New Payee ka option hai.",
  "Now, sending money. Under Send Money there is an Add New Payee option.", "voice_ncf/line_007.wav"),
 ("WI", "पेयी, यानी जिसे पैसे भेजने हैं। उसका अकाउंट नंबर डालिए, और बैंक चुनिए।",
  "Payee, yaani jise paise bhejne hain. Uska account number daaliye, aur bank chuniye.",
  "The payee is the person you are sending money to. Enter the payee's account number and choose the bank.", "voice_ncf/line_008.wav"),
 ("WI", "फिर वेरिफाई ऑप्शन से, अकाउंट होल्डर का नाम चेक कीजिए।",
  "Phir Verify option se, account holder ka naam check kijiye.",
  "Then use the Verify option to check the account holder's name.", "voice_ncf/line_009.wav"),
 ("WI", "क्योंकि फंड ट्रांसफर, बस अकाउंट नंबर के हिसाब से होता है।",
  "Kyunki fund transfer, bas account number ke hisaab se hota hai.",
  "Because the fund transfer is based only on the account number.", "voice_ncf/line_010.wav"),
 ("WI", "पेयी का निकनेम, और पर ट्रांज़ैक्शन लिमिट भी सेट कर सकते हैं।",
  "Payee ka nickname, aur per transaction limit bhi set kar sakte hain.",
  "You can also set a nickname and a per-transaction limit for the payee.", "voice_ncf/line_011.wav"),
 ("WI", "साइट के टेक्स्ट में लिखा है, नए पेयी पर कूलिंग पीरियड लगता है।",
  "Site ke text mein likha hai, naye payee par cooling period lagta hai.",
  "The site's text says a cooling period applies to a new payee.", "voice_ncf/line_012.wav"),
 ("WI", "और चार दिन तक, ट्रांसफर लिमिट मैक्सिमम पांच लाख रहती है।",
  "Aur chaar din tak, transfer limit maximum paanch lakh rehti hai.",
  "And for four days the transfer limit is a maximum of five lakh rupees.", "voice_ncf/line_013.wav"),
 ("WI", "रात आठ बजे के बाद ऐड किया पेयी, अगले दिन सुबह छह बजे के बाद एक्टिवेट होता है।",
  "Raat aath baje ke baad add kiya payee, agle din subah chhah baje ke baad activate hota hai.",
  "A payee added after 8 p.m. is activated the next day after 6 a.m.", "voice_ncf/line_014.wav"),
 ("WI", "तब तक, क्विक ट्रांसफर से पचास हज़ार तक भेज सकते हैं।",
  "Tab tak, Quick Transfer se pachaas hazaar tak bhej sakte hain.",
  "Until then you can send up to 50,000 rupees by Quick Transfer.", "voice_ncf/line_015.wav"),
 ("WJ", "अब ट्रांसफर। सेंड मनी में पेयी चुनिए, और अमाउंट डालिए।",
  "Ab transfer. Send Money mein payee chuniye, aur amount daaliye.",
  "Now the transfer. Under Send Money, select the payee and enter the amount.", "voice_ncf/line_016.wav"),
 ("WJ", "रिमार्क्स और पर्पस भी लिख सकते हैं।",
  "Remarks aur purpose bhi likh sakte hain.",
  "You can also add remarks and a purpose.", "voice_ncf/line_017.wav"),
 ("WJ", "फिर रिव्यू स्क्रीन पर, सारी डिटेल्स एक बार चेक कीजिए।",
  "Phir review screen par, saari details ek baar check kijiye.",
  "Then check all the details once on the review screen.", "voice_ncf/line_018.wav"),
 ("WJ", "पेमेंट अभी करना है, तो पे नाओ। बाद की डेट के लिए, शेड्यूल का ऑप्शन है।",
  "Payment abhi karna hai, to Pay Now. Baad ki date ke liye, Schedule ka option hai.",
  "To pay right away, use Pay Now. For a later date there is a Schedule option.", "voice_ncf/line_019.wav"),
 ("WJ", "ट्रांज़ैक्शन का स्टेटस, ट्रांज़ैक्शन हिस्ट्री में दिखता है।",
  "Transaction ka status, Transaction History mein dikhta hai.",
  "The status of the transaction shows in Transaction History.", "voice_ncf/line_020.wav"),
 ("WJ", "दूसरों को पैसे भेजने के लिए, ऑल ट्रांज़ैक्शन्स वाले राइट्स चाहिए।",
  "Doosron ko paise bhejne ke liye, All Transactions wale rights chahiye.",
  "To send money to other people you need the All Transactions rights.", "voice_ncf/line_021.wav"),
 ("WJ", "राइट्स चेंज करने हों, तो प्रोफाइल में, मैनेज ट्रांज़ैक्शन राइट्स का ऑप्शन है।",
  "Rights change karne hon, to Profile mein, Manage Transaction Rights ka option hai.",
  "To change the rights, Profile has a Manage Transaction Rights option.", "voice_ncf/line_022.wav"),
 ("WJ", "और लिमिट के लिए, प्रोफाइल, सेटिंग्स, फिर मैनेज लिमिट्स।",
  "Aur limit ke liye, Profile, Settings, phir Manage Limits.",
  "And for limits: Profile, Settings, then Manage Limits.", "voice_ncf/line_023.wav"),
 ("WK", "अब अकाउंट स्टेटमेंट। इसके लिए, ईमेल या डाउनलोड स्टेटमेंट का ऑप्शन है।",
  "Ab account statement. Iske liye, Email/Download Statement ka option hai.",
  "Now the account statement. For this there is an Email/Download Statement option.", "voice_ncf/line_024.wav"),
 ("WK", "डेट रेंज चुनिए। करंट मंथ, लास्ट थ्री मंथ्स, या कस्टम डेट रेंज।",
  "Date range chuniye. Current Month, Last 3 Months, ya Custom Date Range.",
  "Select the date range: Current Month, Last 3 Months or a Custom Date Range.", "voice_ncf/line_025.wav"),
 ("WK", "फिर फॉर्मेट चुनिए, पी डी एफ या एक्सेल।",
  "Phir format chuniye, PDF ya Excel.",
  "Then select the format, PDF or Excel.", "voice_ncf/line_026.wav"),
 ("WK", "स्टेटमेंट डाउनलोड भी हो सकता है, और रजिस्टर्ड ईमेल पर भी जा सकता है।",
  "Statement download bhi ho sakta hai, aur registered email par bhi ja sakta hai.",
  "The statement can be downloaded, or sent to your registered email ID.", "voice_ncf/line_027.wav"),
 ("WK", "स्टेटमेंट की फाइल, पासवर्ड प्रोटेक्टेड होती है।",
  "Statement ki file, password protected hoti hai.",
  "The statement file is password protected.", "voice_ncf/line_028.wav"),
 ("WK", "एक अकाउंट के लिए एक दिन में, मैक्सिमम पांच स्टेटमेंट निकाल सकते हैं।",
  "Ek account ke liye ek din mein, maximum paanch statement nikaal sakte hain.",
  "You can take a maximum of five statements per account in a day.", "voice_ncf/line_029.wav"),
 ("WL", "एक और काम की चीज़ है, ई सिक्योर लॉक।",
  "Ek aur kaam ki cheez hai, e-Secure Lock.",
  "One more useful thing is the e-Secure Lock.", "voice_ncf/line_030.wav"),
 ("WL", "इससे कोई अकाउंट लॉक करने पर, उस अकाउंट से फंड ट्रांसफर नहीं होता।",
  "Isse koi account lock karne par, us account se fund transfer nahin hota.",
  "When you lock an account with it, fund transfer cannot be done from that account.", "voice_ncf/line_031.wav"),
 ("WL", "ये प्रोफाइल में, अपडेट माय सिक्योरिटी के अंदर है।",
  "Ye Profile mein, Update My Security ke andar hai.",
  "It is under Profile, in Update My Security.", "voice_ncf/line_032.wav"),
 ("WL", "काम पूरा होने पर, लॉगआउट कर दीजिए।",
  "Kaam poora hone par, Logout kar dijiye.",
  "When you are done, log out.", "voice_ncf/line_033.wav"),
 ("WL", "ये सारी स्क्रीन डेमो हैं। रियल पोर्टल पर, ऑप्शन थोड़ी अलग जगह हो सकते हैं।",
  "Ye saari screen demo hain. Real portal par, option thodi alag jagah ho sakte hain.",
  "All these screens are demos. On the real portal the options may sit in slightly different places.", "voice_ncf/line_034.wav"),
 # ---------------------------------------------------------------- WF  common queries (card)
 ("WF", "अब वो सवाल, जो लोग सबसे ज़्यादा पूछते हैं।",
  "Ab wo sawaal, jo log sabse zyada poochhte hain.",
  "Now the questions people ask the most.", None),
 ("WF", "डेबिट कार्ड नहीं है, तो क्या करें? तब ब्रांच एक्टिवेशन वाला ऑप्शन है।",
  "Debit card nahin hai, to kya karein? Tab Branch Activation wala option hai.",
  "No debit card? Then there is the Branch Activation option.", None),
 ("WF", "अकाउंट नंबर कहां मिलेगा? पासबुक या स्टेटमेंट के पहले पेज पर।",
  "Account number kahan milega? Passbook ya statement ke pehle page par.",
  "Where is the account number? On the first page of the passbook or monthly statement.", None),
 ("WF", "मोबाइल नंबर बदल गया है, तो? पहले होम ब्रांच में नंबर अपडेट कराना होगा।",
  "Mobile number badal gaya hai, to? Pehle home branch mein number update karana hoga.",
  "Mobile number changed? It has to be updated at the home branch first.", None),
 ("WF", "पासवर्ड भूल गए, तो? लॉगिन पेज पर, फॉरगॉट पासवर्ड का लिंक है।",
  "Password bhool gaye, to? Login page par, Forgot Password ka link hai.",
  "Forgot the password? The login page has a 'Forgot Password?' link.", None),
 ("WF", "पासवर्ड कब चेंज करना पड़ता है? साइट पर लिखा है, एक सौ अस्सी दिन बाद, लॉगिन पासवर्ड चेंज करना कंपलसरी है।",
  "Password kab change karna padta hai? Site par likha hai, ek sau assi din baad, login password change karna compulsory hai.",
  "When must the password be changed? The site says a login password change is mandatory after 180 days.", None),
 ("WF", "हेल्प चाहिए, तो? एस बी आई के टोल फ्री नंबर हैं, वन एट डबल ज़ीरो, वन टू थ्री फोर। और वन एट डबल ज़ीरो, टू वन डबल ज़ीरो।",
  "Help chahiye, to? SBI ke toll free number hain, 1800 1234. Aur 1800 2100.",
  "Need help? SBI's toll free numbers are 1800 1234 and 1800 2100.", None),
 # ---------------------------------------------------------------- WG  in short (card)
 ("WG", "तो ये था, एस बी आई नेट बैंकिंग रजिस्ट्रेशन का पूरा प्रोसेस।",
  "To ye tha, SBI net banking registration ka poora process.",
  "So that was the whole SBI net banking registration process.", None),
 ("WG", "ऑफिशियल पोर्टल खोलिए, न्यू यूज़र रजिस्ट्रेशन पर जाइए, और अपना ऑप्शन चुनिए।",
  "Official portal kholiye, New User Registration par jaiye, aur apna option chuniye.",
  "Open the official portal, go to New User Registration, and choose your option.", None),
 ("WG", "अकाउंट नंबर, मोबाइल नंबर और कैप्चा भरिए। फिर ओ टी पी और वेरिफिकेशन।",
  "Account number, mobile number aur captcha bhariye. Phir OTP aur verification.",
  "Fill in the account number, mobile number and captcha. Then the OTP and verification.", None),
 ("WG", "और याद रखिए, ओ टी पी, पिन और पासवर्ड, किसी के साथ शेयर नहीं करने हैं।",
  "Aur yaad rakhiye, OTP, PIN aur password, kisi ke saath share nahin karne hain.",
  "And remember, never share your OTP, PIN or password with anyone.", None),
 ("WG", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
  "Video achchha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
  "If you liked the video, like and share it, and subscribe to the Service Queries channel. Thank you!", "voice_dlf/line_045.wav"),
]

out, new, new2, k = [], {}, {}, 0
for seg, d, h, e, wav in L:
    if wav is None:
        k += 1
        wav = f"{V}/line_{k:03d}.wav"
    if wav.startswith(V + "/"):
        new[int(wav[-7:-4])] = d
    if wav.startswith("voice_ncf/"):
        new2[int(wav[-7:-4])] = d
    out.append([seg, d, h, e, wav])
json.dump(out, open(f"{HERE}/script_nb.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(new[i] for i in sorted(new)) + "\n")
if len(sys.argv) > 2:   # second file: the after-login lines (voice_nc*)
    open(sys.argv[2], "w", encoding="utf-8").write("\n".join(new2[i] for i in sorted(new2)) + "\n")
segs = []
for s, *_ in out:
    if not segs or segs[-1][0] != s:
        segs.append([s, 0])
    segs[-1][1] += 1
print(len(out), "lines,", len(new), "new |", " ".join(f"{s}{n}" for s, n in segs))
