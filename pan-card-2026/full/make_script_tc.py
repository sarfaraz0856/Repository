"""Script for the "CSC ID kaise milti hai - TEC certificate process + current notice" video.
   Writes script_tc.json and, if a path is given, the TTS text file (one Devanagari line per row).
   python3 make_script_tc.py [tts_text_file]

Every fact below is taken from the official TEC site of CSC Academy (cscentrepreneur.in), read on
22 December 2026. Nothing else is stated in the video.

What could and could not be recorded
 - cscentrepreneur.in opened from this build server, so its pages are REAL screen recordings
   (login page, the notice that opens on Register, the user login page, the forgot-password page).
   Nothing is typed into a form, no captcha is solved, nothing is submitted.
 - The official User Manual and FAQ are PDF files on the same site; their pages are shown as they are.
 - csc.gov.in / register.csc.gov.in / cscregister.csccloud.in did not answer this server (connection
   reset / 502 / 503), so the CSC registration portal itself is NOT shown and its inner steps are NOT
   described. The video says so in plain words.

Sources (all on cscentrepreneur.in)
 - /login : "Login to Portal" / "Telecentre Entrepreneur Course (TEC)  If you are a VLE/CSC: Please login
   with Digital Seva Portal  [Login with CSC Connect]" / "Certificate Course in Entrepreneurship (CCE)
   For Public Users  [Login] [Register]".
 - /register (pop-up image): "Important Notice | Registration Temporarily Suspended. New TEC registration
   has been temporarily suspended. Please wait for the next official announcement regarding the
   resumption of registration."   Page strip: "Important Update: TEC Enrolment is temporarily suspended
   until further notification due to ongoing technical updates and system enhancements. Fresh enrolments
   will resume once the updation process is completed".   Page strip "Important": "Kindly enter the
   details carefully as per your photo ID proof, there is no option of correction once you submit the
   details."
 - home page text: "Telecentre Entrepreneur Course (TEC/CCE) is an Entrepreneurship course offered by CSC
   Academy in collaboration with Indian School of Business, Hyderabad." ... "Through this course a
   citizens can also open his/her CSC centre (Digital Centre)."
 - FAQs_CCE_.pdf : Q6 "Rs 1300/- + GST (non refundable)"; Q7 "The duration of the training program is 40
   hours."; Q8 "Total no. 10 Modules"; Q9 "it is mandatory to clear all the 10 Assessments to get
   certified"; Q10 "After passing all the assessments, the candidate must take the final exam. Then, they
   can download the certificate from the portal."; Q11 "The Candidates will get 5 attempts to appear for
   the final online examination."; Q12 "Those candidates who clear the final online exam successfully,
   will be eligible to do New CSC registration on https://cscregister.csccloud.in/."; Q13 "Minimum
   qualification: 10th pass from any stream or board. Applicants must typically be at least 18 years
   old."; Q14 e-mail tec.support@cscacademy.org, helpdesk@csc.gov.in, "Timings: 9:30 AM to 6:00 PM
   (Monday to Saturday)", "011 4975 4923 / 011 4975 4924".
 - "CCE Important update v2.pdf": forgot password -> "enter the registered mobile number, The Username &
   Password will be sent on registered mobile number. If citizen's still not received ... wait for 24 to
   48 hours."; "CCE username/certificate number are same, citizen can apply for new CSC registration with
   this number."; "After successfully completion of the first assessment, the next assessment will
   automatically gets unlock."; final exam "50 questions", "Multiple Choice", "Pass percentage: 50%",
   "10:00 am to 05:00 pm (Monday to Saturday)", "Web cam integrated or external".
 - CCE_User_Manual.pdf (10 pages): Step 1 "Log In at http://cscentrepreneur.in"; Step 2 "Click on Login Tab
   in public User section" / "Please click here for new registration"; Step 3 "Fill the details and upload
   the picture followed by click on SUBMIT tab."; Step 4 "Please complete your payment"; Step 5 "Login with
   Usernme and Password" / "Username or password received in your registered email"; Step 6-8 PDF, videos,
   assessments; Step 9 "Download your certificate"; Step 10 "CCE Certificate".
   (Its dashboard screenshot names https://register.csc.gov.in/ for the new CSC registration, the FAQ names
   https://cscregister.csccloud.in/ - so the video does not speak either address; it says to use the
   address written in the TEC FAQ / on the TEC dashboard.)
   (Its payment screenshot shows an older amount; the video states the FAQ's fee and tells the viewer to
   check the amount on the payment page.)
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_tcf"

L = [
 # ---- YA: intro card
 ("YA", "क्या आपको सी एस सी आई डी लेनी है? यानी अपना कॉमन सर्विस सेंटर शुरू करना है?",
  "Kya aapko CSC ID leni hai? Yaani apna Common Service Centre shuru karna hai?",
  "Want a CSC ID? That is, want to open your own Common Service Centre?"),
 ("YA", "इसके लिए पहले टी ई सी सर्टिफिकेट चाहिए, और अभी उस पर एक ऑफिशियल नोटिस लगा है।",
  "Iske liye pehle TEC certificate chahiye, aur abhi us par ek official notice laga hai.",
  "For that you first need a TEC certificate, and right now there is an official notice on it."),
 ("YA", "इस वीडियो में, टी ई सी की ऑफिशियल साइट पर, पूरा प्रोसेस स्टेप बाय स्टेप देखेंगे।",
  "Is video mein, TEC ki official site par, poora process step by step dekhenge.",
  "In this video we go through the whole process step by step on the official TEC site."),
 ("YA", "फीस, कोर्स और फाइनल एग्जाम, फिर सी एस सी रजिस्ट्रेशन, सब बताऊंगा।",
  "Fees, course aur final exam, phir CSC registration, sab bataunga.",
  "I will cover the fee, the course, the exam and the CSC registration that comes after it."),

 # ---- Y1: REAL site - Login to Portal page
 ("Y1", "ब्राउज़र में टी ई सी की ऑफिशियल साइट ओपन कीजिए, सी एस सी एंटरप्रेन्योर डॉट इन।",
  "Browser mein TEC ki official site open kijiye, cscentrepreneur.in.",
  "Open the official TEC site in your browser: cscentrepreneur.in."),
 ("Y1", "यहाँ लॉगिन टू पोर्टल में, दो हिस्से दिखते हैं।",
  "Yahan Login to Portal mein, do hisse dikhte hain.",
  "Here, under Login to Portal, you see two sections."),
 ("Y1", "जो लोग पहले से वी एल ई हैं, उनके लिए लॉगिन विद सी एस सी कनेक्ट है।",
  "Jo log pehle se VLE hain, unke liye Login with CSC Connect hai.",
  "For those who are already VLEs, there is Login with CSC Connect."),
 ("Y1", "नए लोगों के लिए, पब्लिक यूज़र्स वाले हिस्से में, लॉगिन और रजिस्टर के बटन हैं।",
  "Naye logon ke liye, Public Users wale hisse mein, Login aur Register ke button hain.",
  "For new people, the Public Users section has the Login and Register buttons."),
 ("Y1", "नया रजिस्ट्रेशन, इसी रजिस्टर बटन से शुरू होता है।",
  "Naya registration, isi Register button se shuru hota hai.",
  "A new registration starts from this Register button."),

 # ---- (Y1 continues, one unbroken recording) Register opens the notice
 ("Y1", "रजिस्टर पर क्लिक करते ही, अभी ये नोटिस खुलता है।",
  "Register par click karte hi, abhi ye notice khulta hai.",
  "As soon as you click Register, this notice opens right now."),
 ("Y1", "इसमें लिखा है, नया टी ई सी रजिस्ट्रेशन, अभी टेम्परेरी बंद है।",
  "Ismein likha hai, naya TEC registration, abhi temporary band hai.",
  "It says new TEC registration is temporarily suspended."),
 ("Y1", "रजिस्ट्रेशन दोबारा कब शुरू होगा, इसके लिए अगली ऑफिशियल अनाउंसमेंट का वेट करना है।",
  "Registration dobara kab shuru hoga, iske liye agli official announcement ka wait karna hai.",
  "For when registration resumes, we have to wait for the next official announcement."),
 ("Y1", "नोटिस बंद करने पर, पेज पर भी यही अपडेट लिखा है।",
  "Notice band karne par, page par bhi yahi update likha hai.",
  "After closing the notice, the same update is written on the page too."),
 ("Y1", "यानी अभी नया रजिस्ट्रेशन नहीं हो रहा। लेकिन प्रोसेस समझ लीजिए, ताकि खुलते ही अप्लाई कर सकें।",
  "Yaani abhi naya registration nahin ho raha. Lekin process samajh lijiye, taaki khulte hi apply kar sakein.",
  "So new registration is not happening right now. But learn the process, so you can apply as soon as it opens."),

 # ---- YB: card - what TEC is, fee, eligibility
 ("YB", "पहले समझिए, टी ई सी क्या है।",
  "Pehle samajhiye, TEC kya hai.",
  "First, understand what TEC is."),
 ("YB", "ये सी एस सी एकेडमी का एंटरप्रेन्योरशिप कोर्स है। इसे सी सी ई भी कहते हैं।",
  "Ye CSC Academy ka entrepreneurship course hai. Ise CCE bhi kehte hain.",
  "It is CSC Academy's entrepreneurship course. It is also called CCE."),
 ("YB", "ऑफिशियल एफ ए क्यू के हिसाब से, फीस तेरह सौ रुपये प्लस जी एस टी है, और ये नॉन रिफंडेबल है।",
  "Official FAQ ke hisaab se, fees terah sau rupaye plus GST hai, aur ye non refundable hai.",
  "As per the official FAQ, the fee is 1,300 rupees plus GST, and it is non-refundable."),
 ("YB", "कोर्स चालीस घंटे का है, और इसमें दस मॉड्यूल हैं।",
  "Course chalis ghante ka hai, aur ismein das module hain.",
  "The course is 40 hours long and has 10 modules."),
 ("YB", "सी एस सी आई डी के लिए, दसवीं पास होना चाहिए, और एज कम से कम अठारह साल।",
  "CSC ID ke liye, dasvin pass hona chahiye, aur age kam se kam atharah saal.",
  "For a CSC ID you should be at least 10th pass and 18 years of age."),

 # ---- YC: official User Manual pages - registration steps (when it opens)
 ("YC", "अब ऑफिशियल यूज़र मैनुअल से देखिए, रजिस्ट्रेशन खुलने पर स्टेप क्या होंगे।",
  "Ab official user manual se dekhiye, registration khulne par step kya honge.",
  "Now, from the official user manual, see what the steps will be once registration opens."),
 ("YC", "सबसे पहले साइट के लॉगिन टैब में, पब्लिक यूज़र वाले हिस्से से रजिस्टर पर क्लिक करना है।",
  "Sabse pehle site ke Login tab mein, Public User wale hisse se Register par click karna hai.",
  "On the site's Login tab, click Register in the Public User section."),
 ("YC", "फिर फॉर्म में अपनी डिटेल भरिए, फोटो अपलोड कीजिए, और सबमिट कीजिए।",
  "Phir form mein apni detail bhariye, photo upload kijiye, aur submit kijiye.",
  "Then fill in your details in the form, upload your photo and submit."),
 ("YC", "डिटेल बिल्कुल अपने फोटो आई डी के हिसाब से भरिए। सबमिट के बाद, करेक्शन का ऑप्शन नहीं है।",
  "Detail bilkul apne photo ID ke hisaab se bhariye. Submit ke baad, correction ka option nahin hai.",
  "Fill in the details exactly as per your photo ID. After you submit, there is no option to correct them."),
 ("YC", "इसके बाद ऑनलाइन पेमेंट कम्प्लीट कीजिए। अमाउंट, पेमेंट पेज पर चेक कर लीजिए।",
  "Iske baad online payment complete kijiye. Amount, payment page par check kar lijiye.",
  "After that, complete the online payment. Check the amount on the payment page."),
 ("YC", "पेमेंट के बाद, यूज़रनेम और पासवर्ड, आपके रजिस्टर्ड ईमेल पर आते हैं।",
  "Payment ke baad, username aur password, aapke registered email par aate hain.",
  "After the payment, the username and password come to your registered email."),

 # ---- Y2: REAL site - user login page, then Forget Password page
 ("Y2", "अब लॉगिन पेज देखिए। यहाँ यूज़रनेम, पासवर्ड, और कैप्चा भरना होता है।",
  "Ab login page dekhiye. Yahan username, password, aur captcha bharna hota hai.",
  "Now look at the login page. Here you enter the username, password and captcha."),
 ("Y2", "यूज़रनेम या पासवर्ड नहीं मिला? तो फॉरगेट पासवर्ड पर क्लिक कीजिए।",
  "Username ya password nahin mila? To Forget Password par click kijiye.",
  "Did not get the username or password? Then click Forget Password."),
 ("Y2", "यहाँ रजिस्टर्ड मोबाइल नंबर डालना होता है, और डिटेल उसी नंबर पर भेजी जाती है।",
  "Yahan registered mobile number daalna hota hai, aur detail usi number par bheji jaati hai.",
  "Here you enter the registered mobile number, and the details are sent to that number."),
 ("Y2", "अगर फिर भी डिटेल नहीं मिले, तो चौबीस से अड़तालीस घंटे वेट करने को कहा गया है।",
  "Agar phir bhi detail nahin mile, to chaubis se adtalis ghante wait karne ko kaha gaya hai.",
  "If you still do not get them, you are told to wait for 24 to 48 hours."),

 # ---- YD: official User Manual pages - modules, assessments, exam, certificate
 ("YD", "लॉगिन के बाद, लर्निंग में सारे मॉड्यूल दिखते हैं।",
  "Login ke baad, Learning mein saare module dikhte hain.",
  "After login, all the modules appear under Learning."),
 ("YD", "हर मॉड्यूल का पी डी एफ और वीडियो देखिए, फिर उसका असेसमेंट दीजिए।",
  "Har module ka PDF aur video dekhiye, phir uska assessment dijiye.",
  "Go through each module's PDF and videos, then take its assessment."),
 ("YD", "पहला असेसमेंट क्लियर होते ही, अगला अपने आप अनलॉक हो जाता है।",
  "Pehla assessment clear hote hi, agla apne aap unlock ho jaata hai.",
  "As soon as you clear the first assessment, the next one unlocks by itself."),
 ("YD", "सर्टिफिकेट के लिए, दसों असेसमेंट क्लियर करना कंपलसरी है।",
  "Certificate ke liye, dason assessment clear karna compulsory hai.",
  "To get certified, clearing all ten assessments is compulsory."),
 ("YD", "इसके बाद फाइनल ऑनलाइन एग्जाम होता है। इसमें पचास क्वेश्चन आते हैं, और पास होने के लिए फिफ्टी परसेंट चाहिए।",
  "Iske baad final online exam hota hai. Ismein pachas question aate hain, aur pass hone ke liye fifty percent chahiye.",
  "After that comes the final online exam. It has 50 questions, and you need 50 percent to pass."),
 ("YD", "ये एग्जाम वेबकैम के साथ होता है, सोमवार से शनिवार, सुबह दस से शाम पाँच बजे तक।",
  "Ye exam webcam ke saath hota hai, somvaar se shanivaar, subah das se shaam paanch baje tak.",
  "This exam is taken with a webcam, Monday to Saturday, from 10 in the morning to 5 in the evening."),
 ("YD", "फाइनल एग्जाम के लिए, पाँच अटेम्प्ट मिलते हैं।",
  "Final exam ke liye, paanch attempt milte hain.",
  "You get five attempts for the final exam."),
 ("YD", "एग्जाम पास होने पर, सर्टिफिकेट पोर्टल से डाउनलोड हो जाता है।",
  "Exam pass hone par, certificate portal se download ho jaata hai.",
  "Once you pass the exam, the certificate can be downloaded from the portal."),

 # ---- YE: official FAQ page - after the certificate: CSC registration
 ("YE", "अब सबसे काम की बात। सर्टिफिकेट के बाद, सी एस सी आई डी कैसे मिलेगी?",
  "Ab sabse kaam ki baat. Certificate ke baad, CSC ID kaise milegi?",
  "Now the most useful part. After the certificate, how do you get the CSC ID?"),
 ("YE", "एफ ए क्यू में लिखा है, जो फाइनल एग्जाम क्लियर करते हैं, वो न्यू सी एस सी रजिस्ट्रेशन कर सकते हैं।",
  "FAQ mein likha hai, jo final exam clear karte hain, wo New CSC registration kar sakte hain.",
  "The FAQ says that those who clear the final exam can do the New CSC registration."),
 ("YE", "टी ई सी का यूज़रनेम ही, आपका सर्टिफिकेट नंबर है। इसी नंबर से, सी एस सी रजिस्ट्रेशन में अप्लाई होता है।",
  "TEC ka username hi, aapka certificate number hai. Isi number se, CSC registration mein apply hota hai.",
  "Your TEC username is your certificate number. You apply for CSC registration with this number."),
 ("YE", "रजिस्ट्रेशन पोर्टल का एड्रेस, टी ई सी के एफ ए क्यू और डैशबोर्ड पर लिखा होता है। वही एड्रेस यूज़ कीजिए।",
  "Registration portal ka address, TEC ke FAQ aur dashboard par likha hota hai. Wahi address use kijiye.",
  "The address of the registration portal is written in the TEC FAQ and on the dashboard. Use that address."),
 ("YE", "सी एस सी रजिस्ट्रेशन पोर्टल, इस वीडियो में रिकॉर्ड नहीं हो पाया। इसलिए उसके अंदर के स्टेप, यहाँ नहीं दिखा रहा।",
  "CSC registration portal, is video mein record nahin ho paaya. Isliye uske andar ke step, yahan nahin dikha raha.",
  "The CSC registration portal could not be recorded for this video. So I am not showing its inner steps here."),

 # ---- YF: common queries card
 ("YF", "अब वो सवाल, जो लोग सबसे ज़्यादा पूछते हैं।",
  "Ab wo sawaal, jo log sabse zyada poochhte hain.",
  "Now the questions people ask the most."),
 ("YF", "अभी रजिस्ट्रेशन हो रहा है? नहीं, साइट के नोटिस के हिसाब से, अभी बंद है।",
  "Abhi registration ho raha hai? Nahin, site ke notice ke hisaab se, abhi band hai.",
  "Is registration open right now? No, as per the notice on the site, it is suspended for now."),
 ("YF", "टी ई सी कोर्स की फीस कितनी है? तेरह सौ रुपये प्लस जी एस टी, नॉन रिफंडेबल।",
  "TEC course ki fees kitni hai? Terah sau rupaye plus GST, non refundable.",
  "What is the TEC course fee? 1,300 rupees plus GST, non-refundable."),
 ("YF", "कौन अप्लाई कर सकता है? दसवीं पास, और एज कम से कम अठारह साल।",
  "Kaun apply kar sakta hai? Dasvin pass, aur age kam se kam atharah saal.",
  "Who can apply? 10th pass, and at least 18 years of age."),
 ("YF", "ये कोर्स कितना लंबा होता है? चालीस घंटे का कोर्स है, दस मॉड्यूल के साथ।",
  "Ye course kitna lamba hota hai? Chalis ghante ka course hai, das module ke saath.",
  "How long is the course? 40 hours, with 10 modules."),
 ("YF", "फाइनल एग्जाम में कितने अटेम्प्ट मिलते हैं? पूरे पाँच अटेम्प्ट मिलते हैं।",
  "Final exam mein kitne attempt milte hain? Poore paanch attempt milte hain.",
  "How many attempts do you get in the final exam? Five attempts."),
 ("YF", "हेल्प चाहिए, तो? टी ई सी सपोर्ट को ईमेल कीजिए। ईमेल और फोन नंबर, साइट पर सबसे ऊपर लिखे हैं।",
  "Help chahiye, to? TEC support ko email kijiye. Email aur phone number, site par sabse upar likhe hain.",
  "Need help? E-mail TEC support. The e-mail and phone number are written at the top of the site."),

 # ---- YG: recap card
 ("YG", "तो शॉर्ट में, पूरा प्रोसेस एक बार फिर।",
  "To short mein, poora process ek baar phir.",
  "So, in short, the whole process once again."),
 ("YG", "पहले टी ई सी में रजिस्टर कीजिए, फीस पे कीजिए, और कोर्स पूरा कीजिए।",
  "Pehle TEC mein register kijiye, fees pay kijiye, aur course poora kijiye.",
  "First register for TEC, pay the fee and complete the course."),
 ("YG", "दसों असेसमेंट और फाइनल एग्जाम क्लियर करके, सर्टिफिकेट डाउनलोड कीजिए।",
  "Dason assessment aur final exam clear karke, certificate download kijiye.",
  "Clear all ten assessments and the final exam, then download the certificate."),
 ("YG", "फिर उसी सर्टिफिकेट नंबर से, सी एस सी रजिस्ट्रेशन में अप्लाई कीजिए।",
  "Phir usi certificate number se, CSC registration mein apply kijiye.",
  "Then apply for CSC registration with that certificate number."),
 ("YG", "और याद रखिए, अभी नया टी ई सी रजिस्ट्रेशन बंद है। ऑफिशियल साइट पर नोटिस चेक करते रहिए।",
  "Aur yaad rakhiye, abhi naya TEC registration band hai. Official site par notice check karte rahiye.",
  "And remember, new TEC registration is suspended right now. Keep checking the notice on the official site."),
 ("YG", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
  "Video achchha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
  "If you liked the video, like and share it, and subscribe to the Service Queries channel. Thank you!"),
]

out = [[seg, d, h, e, f"{V}/line_{k:03d}.wav"] for k, (seg, d, h, e) in enumerate(L, 1)]
json.dump(out, open(f"{HERE}/script_tc.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(r[1] for r in out) + "\n")
segs = []
for s, *_ in out:
    if not segs or segs[-1][0] != s:
        segs.append([s, 0])
    segs[-1][1] += 1
print(len(out), "lines |", " ".join(f"{s}{n}" for s, n in segs))
