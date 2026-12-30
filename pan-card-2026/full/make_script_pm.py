"""Script for the "Mobile se PAN card apply kaise karein" video (phone-size recording of the official site).
   Writes script_pm.json and, if a path is given, the TTS text file (one Devanagari line per row).
   python3 make_script_pm.py [tts_text_file]

Every fact below was read on the official Protean (tinpan.proteantech.in / onlineservices.proteantech.in)
pages on 30 December 2026. Nothing else is stated in the video.

What is recorded and what is not
 - Z1, Z2, Z3, Z4 are REAL recordings of the official pages in a phone-size browser window (mobile view of
   the site: 412 px wide, mobile user agent). The details typed on the first page are fictional, e-mail and
   mobile number are blurred, the captcha is not solved and the form is NOT submitted.
 - The screens after the token number cannot be opened without a real submission, so they are NOT shown and
   NOT imitated: those steps are told on plain cards, in the words of the official guidelines.

Sources
 - /services/pan/pan-index.html : "With effect from April 01, 2026, PAN applications are required to be furnished
   in the new forms prescribed by ITD. Indian citizens/Indian Entities will have to submit their 'Application for
   allotment of new PAN' in revised Form No. 93 / Form No. 94 only." / "This form should be used when the applicant
   has never applied for a PAN or does not have PAN allotted to him." / links "Read Guidelines", "Read Instructions",
   "Documents to be Submitted", "Do's and Don'ts", "Apply".
 - /services/pan/documents-form_93-form_94.html (FORM 93 - FOR INDIVIDUAL): AADHAAR Card - identity Yes, address Yes,
   DOB No; Indian Passport / Driving licence / Elector's photo identity card - Yes, Yes, Yes; Matriculation
   certificate or mark sheet - DOB Yes; Electricity bill, Bank account statement (not more than three months old) -
   address Yes.
 - /services/pan/pan-introduction.html (fee table): online paperless modes - physical PAN card in India Rs 101,
   only e-PAN Rs 66 (inclusive of taxes); "eSign charges Rs. 5.90 (including applicable taxes) is applicable if eKYC
   and/or e-Sign Service is selected"; "The e-PAN card in PDF format will be dispatched at e-mail ID"; "Normally two
   weeks are required to process the application & dispatch the PAN card, provided application is in order in all
   respects."; status track "using 15 digit unique Acknowledgment Number after three days of application";
   "TIN Call Centre on 020 - 2721 8080".
 - /services/pan/form-form_93-form_94.html (guidelines): token number is generated, displayed and sent on e-mail;
   "Applicant can select any one of the four options"; confirmation screen ("The applicant may either edit or confirm");
   paperless modes: "payment can be made only through Credit Card/Debit Card or Net banking" and "there is no need to
   send physical documents"; physical mode: acknowledgment and proofs "should reach Protean within 15 days";
   "It is mandatory to quote Aadhaar, for making an application for allotment of Permanent Account Number (Form 93 /
   Form 94)"; acknowledgment screen + e-mail with the acknowledgement receipt.
 - /services/pan/instructions-form_93-form_94.html: "Form to be filled in English only." / "Fields marked by asterisk
   (*) are mandatory." / "having or using more than one PAN is illegal" / "AO code (Area Code, AO Type, Range Code and
   AO Number) of the Jurisdictional Assessing Officer must be filled up by the applicant ... can search for the same by
   selecting the appropriate option using the details provided in the form" / "Name should not be prefixed with any
   title such as Shri, Smt, Kumari, Dr., Major etc." / "Aadhaar name will be printed on the PAN card." / item list
   (Gender, Aadhaar Number, Residence Address, Source of Income, Father's Name, Mother's Name, Parent Name to be
   printed on the PAN card, AO Details ...).
 - /services/pan/pan-aocode.html: "Search Your AO Code" - "It is mandatory for the applicants to mention the AO code
   in the PAN application." The lists are Excel files (by region).
 - onlineservices.proteantech.in/paam/endUserRegisterContact.html: "Online PAN application", "New Application",
   "Resume Application (With Token Number)", "Select PAN Application Type" -> "New PAN - Form No. 93 (Indian Citizen)",
   First / Middle / Last Name, Date of Birth, Email ID, Mobile Number, consent box, "Validate reCAPTCHA", "Submit";
   red note "If Name as per Aadhaar contains initials, please enter full expanded name ... Name as per Aadhaar will be
   printed on your PAN card."
 - Protean's own article "Applying for PAN via Scanned Documents? Here is Your Document Checklist!"
   (www.proteantech.in/articles/pan-card-documents-scanning-uploading-method/): photograph JPEG, 200 DPI, maximum
   50 KB; signature JPEG, 200 DPI, maximum 50 KB; supporting documents PDF, maximum 300 KB per page; signature on
   "a plain white piece of paper and a black ink pen"; "You will receive an OTP on your Aadhaar-linked mobile number
   to digitally sign the application." The real upload screen could not be seen, so the video also says to follow
   the limit shown on the upload page. (The article gives photo dimensions that differ from an older note, so no
   dimensions in cm are stated in the video.)
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_pmf"

L = [
 # ---- ZA : intro card
 ("ZA", "क्या आप अपने मोबाइल से, नया पैन कार्ड अप्लाई करना चाहते हैं?",
  "Kya aap apne mobile se, naya PAN card apply karna chahte hain?",
  "Do you want to apply for a new PAN card from your mobile?"),
 ("ZA", "इस वीडियो में, मोबाइल के ब्राउज़र से, प्रोटियन की ऑफिशियल साइट पर पूरा प्रोसेस देखेंगे।",
  "Is video mein, mobile ke browser se, Protean ki official site par poora process dekhenge.",
  "In this video we will see the full process on Protean's official site, in a mobile browser."),
 ("ZA", "डॉक्यूमेंट मोबाइल में कैसे रेडी करें, फीस कितनी है, और फॉर्म कैसे भरें, सब बताऊंगा।",
  "Document mobile mein kaise ready karein, fees kitni hai, aur form kaise bharein, sab bataunga.",
  "I will tell you how to get the documents ready on the phone, the fee, and how to fill the form."),
 ("ZA", "वीडियो एंड तक देखिए, ताकि फॉर्म भरते टाइम कोई मिस्टेक ना हो।",
  "Video end tak dekhiye, taaki form bharte time koi mistake na ho.",
  "Watch till the end so that you make no mistake while filling the form."),

 # ---- Z1 : real - PAN page of the official site (phone view)
 ("Z1", "सबसे पहले मोबाइल के ब्राउज़र में, प्रोटियन की ये ऑफिशियल साइट ओपन कीजिए।",
  "Sabse pehle mobile ke browser mein, Protean ki ye official site open kijiye.",
  "First, open this official Protean site in your mobile browser."),
 ("Z1", "साइट का एड्रेस ऊपर दिख रहा है, और डिस्क्रिप्शन में भी लिखा है।",
  "Site ka address upar dikh raha hai, aur description mein bhi likha hai.",
  "The site address is shown at the top, and it is also in the description."),
 ("Z1", "यहां लिखा है, कि एक अप्रैल दो हज़ार छब्बीस से, नए पैन के लिए नए फॉर्म स्टार्ट हो गए हैं।",
  "Yahan likha hai, ki 1 April 2026 se, naye PAN ke liye naye form start ho gaye hain.",
  "It says here that from 1 April 2026, new forms have started for a new PAN."),
 ("Z1", "इंडियन सिटिज़न को अब, फॉर्म नंबर नाइंटी थ्री भरना होता है।",
  "Indian citizen ko ab, Form Number 93 bharna hota hai.",
  "An Indian citizen now has to fill Form No. 93."),
 ("Z1", "अब थोड़ा नीचे स्क्रॉल कीजिए, यहां फॉर्म नाइंटी थ्री वाला हिस्सा है।",
  "Ab thoda neeche scroll kijiye, yahan Form 93 wala hissa hai.",
  "Scroll down a little; here is the Form 93 section."),
 ("Z1", "ये फॉर्म तभी भरिए, जब आपके पास पहले से कोई पैन ना हो।",
  "Ye form tabhi bhariye, jab aapke paas pehle se koi PAN na ho.",
  "Fill this form only if you do not already have a PAN."),
 ("Z1", "एक आदमी के पास एक ही पैन हो सकता है, दो पैन रखना इल्लीगल है।",
  "Ek aadmi ke paas ek hi PAN ho sakta hai, do PAN rakhna illegal hai.",
  "One person can have only one PAN; having two PANs is illegal."),
 ("Z1", "इसके नीचे गाइडलाइन, डॉक्यूमेंट की लिस्ट, और अप्लाई के लिंक दिए हैं।",
  "Iske neeche guideline, document ki list, aur apply ke link diye hain.",
  "Below it are the links for the guidelines, the document list and Apply."),

 # ---- Z2 : real - "Documents to be Submitted" page (phone view)
 ("Z2", "अप्लाई करने से पहले एक बार, डॉक्यूमेंट्स टू बी सबमिटेड वाले लिंक पर टैप कीजिए।",
  "Apply karne se pehle ek baar, Documents to be Submitted wale link par tap kijiye.",
  "Before applying, once tap the 'Documents to be Submitted' link."),
 ("Z2", "यहां तीन टाइप के प्रूफ बताए हैं, आइडेंटिटी, एड्रेस, और डेट ऑफ बर्थ।",
  "Yahan teen type ke proof bataye hain, identity, address, aur date of birth.",
  "Three types of proof are listed here: identity, address and date of birth."),
 ("Z2", "आधार कार्ड, आइडेंटिटी और एड्रेस, दोनों के प्रूफ में चलता है।",
  "Aadhaar card, identity aur address, dono ke proof mein chalta hai.",
  "The Aadhaar card is accepted as proof of both identity and address."),
 ("Z2", "पर डेट ऑफ बर्थ वाले कॉलम में, आधार के आगे नो लिखा है।",
  "Par date of birth wale column mein, Aadhaar ke aage No likha hai.",
  "But in the date of birth column, 'No' is written against Aadhaar."),
 ("Z2", "तो डेट ऑफ बर्थ के लिए, पासपोर्ट, ड्राइविंग लाइसेंस, या वोटर आईडी जैसा डॉक्यूमेंट रखिए।",
  "To date of birth ke liye, passport, driving licence, ya voter ID jaisa document rakhiye.",
  "So for date of birth, keep a document like a passport, driving licence or voter ID."),
 ("Z2", "दसवीं की मार्कशीट भी, डेट ऑफ बर्थ प्रूफ में चलती है।",
  "Dasvin ki marksheet bhi, date of birth proof mein chalti hai.",
  "The class 10 mark sheet is also accepted as date of birth proof."),
 ("Z2", "बिजली का बिल या बैंक स्टेटमेंट, एड्रेस प्रूफ में चलते हैं, पर तीन महीने से पुराने ना हों।",
  "Bijli ka bill ya bank statement, address proof mein chalte hain, par teen mahine se purane na hon.",
  "An electricity bill or bank statement works as address proof, but it must not be older than three months."),

 # ---- ZB : card - get the files ready on the phone
 ("ZB", "अब फॉर्म भरने से पहले, ये सब मोबाइल में ही रेडी कर लीजिए।",
  "Ab form bharne se pehle, ye sab mobile mein hi ready kar lijiye.",
  "Now, before filling the form, get all of this ready on the phone itself."),
 ("ZB", "स्कैन अपलोड वाले मोड में, फोटो, सिग्नेचर, और डॉक्यूमेंट की कॉपी अपलोड होती है।",
  "Scan upload wale mode mein, photo, signature, aur document ki copy upload hoti hai.",
  "In the scan-and-upload mode, the photo, signature and copies of the documents are uploaded."),
 ("ZB", "फोटो के लिए, मोबाइल से एक क्लियर फोटो खींचिए, जिसमें चेहरा पूरा दिखे।",
  "Photo ke liye, mobile se ek clear photo kheenchiye, jismein chehra poora dikhe.",
  "For the photo, take a clear picture with the phone in which the full face is visible."),
 ("ZB", "सिग्नेचर के लिए, प्लेन वाइट पेपर पर ब्लैक पेन से साइन कीजिए, और उसकी फोटो ले लीजिए।",
  "Signature ke liye, plain white paper par black pen se sign kijiye, aur uski photo le lijiye.",
  "For the signature, sign on plain white paper with a black pen and take a photo of it."),
 ("ZB", "प्रोटियन के आर्टिकल के हिसाब से, फोटो और सिग्नेचर जेपीईजी में हों, और पचास के बी से कम हों।",
  "Protean ke article ke hisaab se, photo aur signature JPEG mein hon, aur 50 KB se kam hon.",
  "As per Protean's article, the photo and signature should be JPEG files under 50 KB."),
 ("ZB", "डॉक्यूमेंट की कॉपी पी डी एफ में हो, और हर पेज तीन सौ के बी से कम हो।",
  "Document ki copy PDF mein ho, aur har page 300 KB se kam ho.",
  "The document copy should be a PDF, with every page under 300 KB."),
 ("ZB", "इसके लिए, किसी भी फोटो रिसाइज़ ऐप से, फाइल को क्रॉप करके छोटा कर लीजिए।",
  "Iske liye, kisi bhi photo resize app se, file ko crop karke chhota kar lijiye.",
  "For this, crop the file and make it smaller with any photo resize app."),
 ("ZB", "और अपलोड वाले पेज पर जो लिमिट दिखे, उसी लिमिट को फाइनल मानिए।",
  "Aur upload wale page par jo limit dikhe, usi limit ko final maniye.",
  "And treat the limit shown on the upload page as final."),

 # ---- ZC : card - fee
 ("ZC", "अब फीस देख लेते हैं, ये प्रोटियन की फीस टेबल से ली है।",
  "Ab fees dekh lete hain, ye Protean ki fee table se li hai.",
  "Now the fee; this is taken from Protean's fee table."),
 ("ZC", "ऑनलाइन वाले पेपरलेस मोड में, फिज़िकल पैन कार्ड की फीस एक सौ एक रुपये है।",
  "Online wale paperless mode mein, physical PAN card ki fees 101 rupaye hai.",
  "In the online paperless mode, the fee for a physical PAN card is Rs. 101."),
 ("ZC", "और अगर बस ई पैन चाहिए, तो फीस छियासठ रुपये है।",
  "Aur agar bas e-PAN chahiye, to fees 66 rupaye hai.",
  "And if you only want the e-PAN, the fee is Rs. 66."),
 ("ZC", "ई के वाई सी या ई साइन चुनने पर, पांच रुपये नब्बे पैसे का ई साइन चार्ज भी लगता है।",
  "e-KYC ya e-Sign chunne par, 5 rupaye 90 paise ka e-Sign charge bhi lagta hai.",
  "If you choose e-KYC or e-Sign, an e-Sign charge of Rs. 5.90 also applies."),
 ("ZC", "ये सारी फीस टैक्स मिलाकर है, और पेमेंट पेज पर जो अमाउंट दिखे, वही फाइनल है।",
  "Ye saari fees tax milakar hai, aur payment page par jo amount dikhe, wahi final hai.",
  "These fees include tax, and the amount shown on the payment page is final."),

 # ---- Z3 : real - Online PAN application page (phone view); nothing is submitted
 ("Z3", "अप्लाई वाले लिंक पर टैप करते ही, ये ऑनलाइन पैन एप्लीकेशन वाला पेज आता है।",
  "Apply wale link par tap karte hi, ye Online PAN application wala page aata hai.",
  "As soon as you tap the Apply link, this Online PAN application page appears."),
 ("Z3", "यहां ऊपर, न्यू एप्लीकेशन वाला टैब सेलेक्ट रहता है।",
  "Yahan upar, New Application wala tab select rehta hai.",
  "Here at the top, the New Application tab is selected."),
 ("Z3", "अब एप्लीकेशन टाइप वाले ड्रॉपडाउन पर टैप कीजिए।",
  "Ab Application Type wale dropdown par tap kijiye.",
  "Now tap the Application Type dropdown."),
 ("Z3", "और न्यू पैन, फॉर्म नंबर नाइंटी थ्री, इंडियन सिटिज़न वाला ऑप्शन सेलेक्ट कीजिए।",
  "Aur New PAN, Form Number 93, Indian Citizen wala option select kijiye.",
  "And select the option New PAN - Form No. 93 (Indian Citizen)."),
 ("Z3", "अब नीचे अपना नाम भरिए, फर्स्ट नेम, मिडिल नेम, और लास्ट नेम यानी सरनेम।",
  "Ab neeche apna naam bhariye, first name, middle name, aur last name yaani surname.",
  "Now fill in your name below: first name, middle name, and last name or surname."),
 ("Z3", "ऊपर लाल रंग में लिखा है, आधार में इनिशियल्स हों, तो यहां पूरा नाम लिखना है।",
  "Upar laal rang mein likha hai, Aadhaar mein initials hon, to yahan poora naam likhna hai.",
  "The red note above says: if your Aadhaar name has initials, write the full name here."),
 ("Z3", "और आधार वाला नाम ही, पैन कार्ड पर प्रिंट होता है।",
  "Aur Aadhaar wala naam hi, PAN card par print hota hai.",
  "And the name as per Aadhaar is what gets printed on the PAN card."),
 ("Z3", "नाम के आगे श्री, डॉक्टर, या कुमारी जैसा टाइटल नहीं लगाना है।",
  "Naam ke aage Shri, Doctor, ya Kumari jaisa title nahi lagana hai.",
  "Do not add a title like Shri, Dr. or Kumari before the name."),
 ("Z3", "अब डेट ऑफ बर्थ, ईमेल आईडी, और मोबाइल नंबर भरिए।",
  "Ab date of birth, email ID, aur mobile number bhariye.",
  "Now fill in the date of birth, email ID and mobile number."),
 ("Z3", "ईमेल अपना ही डालिए, क्योंकि टोकन नंबर इसी ईमेल पर आता है।",
  "Email apna hi daliye, kyunki token number isi email par aata hai.",
  "Enter your own email, because the token number is sent to this email."),
 ("Z3", "अब नीचे कंसेंट वाले बॉक्स पर टिक कीजिए।",
  "Ab neeche consent wale box par tick kijiye.",
  "Now tick the consent box below."),
 ("Z3", "फिर कैप्चा पूरा कीजिए, और सबमिट बटन पर टैप कीजिए।",
  "Phir captcha poora kijiye, aur Submit button par tap kijiye.",
  "Then complete the captcha and tap the Submit button."),
 ("Z3", "मैं यहां सबमिट नहीं कर रहा, क्योंकि इससे असली एप्लीकेशन बन जाती है।",
  "Main yahan submit nahi kar raha, kyunki isse asli application ban jaati hai.",
  "I am not submitting here, because that would create a real application."),

 # ---- ZD : card - token number and the mode of submission
 ("ZD", "सबमिट करते ही एक टोकन नंबर बनता है, जो स्क्रीन पर दिखता है, और ईमेल पर भी आता है।",
  "Submit karte hi ek token number banta hai, jo screen par dikhta hai, aur email par bhi aata hai.",
  "On submitting, a token number is generated; it is shown on the screen and also sent by email."),
 ("ZD", "इस टोकन नंबर से, बचा हुआ फॉर्म बाद में भी पूरा कर सकते हैं।",
  "Is token number se, bacha hua form baad mein bhi poora kar sakte hain.",
  "With this token number, you can complete the rest of the form later too."),
 ("ZD", "आगे डॉक्यूमेंट सबमिट करने का मोड सेलेक्ट करना होता है।",
  "Aage document submit karne ka mode select karna hota hai.",
  "Next, you have to select the mode of submitting the documents."),
 ("ZD", "ई के वाई सी और ई साइन वाले मोड पेपरलेस हैं, इनमें कोई पेपर भेजना नहीं पड़ता।",
  "e-KYC aur e-Sign wale mode paperless hain, inmein koi paper bhejna nahi padta.",
  "The e-KYC and e-Sign modes are paperless; no papers have to be sent."),
 ("ZD", "फिज़िकल मोड में, साइन किया हुआ एक्नॉलेजमेंट और प्रूफ, पंद्रह दिन के अंदर पुणे भेजने होते हैं।",
  "Physical mode mein, sign kiya hua acknowledgement aur proof, 15 din ke andar Pune bhejne hote hain.",
  "In the physical mode, the signed acknowledgement and proofs have to reach Pune within 15 days."),
 ("ZD", "और फॉर्म नाइंटी थ्री में, आधार नंबर देना कंपलसरी है।",
  "Aur Form 93 mein, Aadhaar number dena compulsory hai.",
  "And in Form 93, giving the Aadhaar number is compulsory."),

 # ---- ZE : card - the rest of the form
 ("ZE", "इसके बाद फॉर्म में, जेंडर, आधार नंबर, और एड्रेस भरना होता है।",
  "Iske baad form mein, gender, Aadhaar number, aur address bharna hota hai.",
  "After this, the form asks for gender, Aadhaar number and address."),
 ("ZE", "फिर सोर्स ऑफ इनकम, फादर का नाम, और मदर का नाम आता है।",
  "Phir source of income, father ka naam, aur mother ka naam aata hai.",
  "Then come source of income, father's name and mother's name."),
 ("ZE", "यहीं ये भी सेलेक्ट होता है, कि पैन कार्ड पर किस पैरेंट का नाम प्रिंट होगा।",
  "Yahin ye bhi select hota hai, ki PAN card par kis parent ka naam print hoga.",
  "Here you also select which parent's name will be printed on the PAN card."),
 ("ZE", "पूरा फॉर्म बस इंग्लिश में भरना है, और स्टार वाले बॉक्स भरना कंपलसरी है।",
  "Poora form bas English mein bharna hai, aur star wale box bharna compulsory hai.",
  "The whole form is to be filled in English only, and the starred fields are compulsory."),

 # ---- Z4 : real - "Search Your AO Code" page (phone view)
 ("Z4", "फॉर्म में ए ओ कोड भरना भी कंपलसरी है, इसके लिए प्रोटियन का ये पेज है।",
  "Form mein AO code bharna bhi compulsory hai, iske liye Protean ka ye page hai.",
  "Filling the AO code in the form is also compulsory; Protean has this page for it."),
 ("Z4", "ए ओ कोड के चार पार्ट होते हैं, एरिया कोड, ए ओ टाइप, रेंज कोड, और ए ओ नंबर।",
  "AO code ke chaar part hote hain, area code, AO type, range code, aur AO number.",
  "The AO code has four parts: area code, AO type, range code and AO number."),
 ("Z4", "यहां पर ए ओ कोड की सारी लिस्ट, रीजन के हिसाब से एक्सेल फाइल में दी हैं।",
  "Yahan par AO code ki saari list, region ke hisaab se Excel file mein di hain.",
  "The AO code lists are given here as Excel files, region-wise."),
 ("Z4", "अपने रीजन वाली फाइल से, अपनी सिटी का कोड देख लीजिए।",
  "Apne region wali file se, apni city ka code dekh lijiye.",
  "Look up your city's code in the file for your region."),
 ("Z4", "फॉर्म के अंदर भी, ए ओ कोड सर्च करने का ऑप्शन मिलता है।",
  "Form ke andar bhi, AO code search karne ka option milta hai.",
  "Inside the form too, there is an option to search the AO code."),

 # ---- ZF : card - confirmation, payment, e-Sign, acknowledgement
 ("ZF", "फॉर्म पूरा होने पर, एक कन्फर्मेशन स्क्रीन आती है, वहां सारी डिटेल फिर से चेक कीजिए।",
  "Form poora hone par, ek confirmation screen aati hai, wahan saari detail phir se check kijiye.",
  "When the form is complete, a confirmation screen appears; check all the details again there."),
 ("ZF", "पेपरलेस मोड में पेमेंट, डेबिट कार्ड, क्रेडिट कार्ड, या नेट बैंकिंग से होता है।",
  "Paperless mode mein payment, debit card, credit card, ya net banking se hota hai.",
  "In the paperless mode, payment is made by debit card, credit card or net banking."),
 ("ZF", "ई साइन वाले मोड में, आधार से लिंक मोबाइल पर ओ टी पी आता है।",
  "e-Sign wale mode mein, Aadhaar se link mobile par OTP aata hai.",
  "In the e-Sign mode, an OTP comes to the mobile number linked with Aadhaar."),
 ("ZF", "ये ओ टी पी किसी के साथ शेयर मत कीजिए।",
  "Ye OTP kisi ke saath share mat kijiye.",
  "Do not share this OTP with anyone."),
 ("ZF", "पेमेंट सक्सेस होने पर, एक्नॉलेजमेंट स्क्रीन पर दिखता है, और आपके ईमेल पर भी आता है।",
  "Payment success hone par, acknowledgement screen par dikhta hai, aur aapke email par bhi aata hai.",
  "After a successful payment, the acknowledgement appears on the screen and also comes by email."),
 ("ZF", "इसमें पंद्रह डिजिट का एक्नॉलेजमेंट नंबर होता है, इसे कहीं सेव करके रखिए।",
  "Ismein 15 digit ka acknowledgement number hota hai, ise kahin save karke rakhiye.",
  "It has a 15-digit acknowledgement number; keep it saved."),

 # ---- ZG : card - status and time
 ("ZG", "अप्लाई करने के तीन दिन बाद, इसी एक्नॉलेजमेंट नंबर से स्टेटस ट्रैक कर सकते हैं।",
  "Apply karne ke teen din baad, isi acknowledgement number se status track kar sakte hain.",
  "Three days after applying, you can track the status with this acknowledgement number."),
 ("ZG", "स्टेटस के लिए, प्रोटियन के कॉल सेंटर पर भी कॉल कर सकते हैं, ये नंबर स्क्रीन पर दिख रहा है।",
  "Status ke liye, Protean ke call centre par bhi call kar sakte hain, ye number screen par dikh raha hai.",
  "For the status you can also call Protean's call centre; the number is on the screen."),
 ("ZG", "अगर सब कुछ सही हो, तो पैन कार्ड नॉर्मली, दो वीक में डिस्पैच हो जाता है।",
  "Agar sab kuchh sahi ho, to PAN card normally, do week mein dispatch ho jaata hai.",
  "If everything is in order, the PAN card is normally dispatched in two weeks."),
 ("ZG", "और ई पैन, आपकी ईमेल आईडी पर पी डी एफ में आता है।",
  "Aur e-PAN, aapki email ID par PDF mein aata hai.",
  "And the e-PAN comes to your email ID as a PDF."),

 # ---- ZH : card - COMMON QUERIES
 ("ZH", "अब वो सवाल, जो लोग सबसे ज़्यादा पूछते हैं।",
  "Ab wo sawaal, jo log sabse zyada poochhte hain.",
  "Now the questions people ask the most."),
 ("ZH", "क्या ये साइट मोबाइल में चलती है? हां, जैसा आपने देखा, मोबाइल के ब्राउज़र में ओपन होती है।",
  "Kya ye site mobile mein chalti hai? Haan, jaisa aapne dekha, mobile ke browser mein open hoti hai.",
  "Does this site work on mobile? Yes, as you saw, it opens in a mobile browser."),
 ("ZH", "फीस कितनी है? पेपरलेस मोड में फिज़िकल कार्ड एक सौ एक रुपये, और बस ई पैन छियासठ रुपये।",
  "Fees kitni hai? Paperless mode mein physical card 101 rupaye, aur bas e-PAN 66 rupaye.",
  "What is the fee? In the paperless mode, Rs. 101 for the physical card and Rs. 66 for only the e-PAN."),
 ("ZH", "क्या आधार से डेट ऑफ बर्थ प्रूफ हो जाता है? नहीं, लिस्ट में आधार के आगे नो लिखा है।",
  "Kya Aadhaar se date of birth proof ho jaata hai? Nahi, list mein Aadhaar ke aage No likha hai.",
  "Does Aadhaar work as date of birth proof? No, the list says 'No' against Aadhaar."),
 ("ZH", "पैन कार्ड कितने दिन में आता है? नॉर्मली दो वीक में डिस्पैच होता है।",
  "PAN card kitne din mein aata hai? Normally do week mein dispatch hota hai.",
  "In how many days does the PAN card come? It is normally dispatched in two weeks."),
 ("ZH", "फॉर्म बीच में छूट जाए, तो? टोकन नंबर से, रिज़्यूम एप्लीकेशन में पूरा कर लीजिए।",
  "Form beech mein chhoot jaye, to? Token number se, Resume Application mein poora kar lijiye.",
  "What if the form is left midway? Complete it in Resume Application with the token number."),

 # ---- ZI : recap + outro
 ("ZI", "तो शॉर्ट में, पहले डॉक्यूमेंट और फोटो, मोबाइल में रेडी कीजिए।",
  "To short mein, pehle document aur photo, mobile mein ready kijiye.",
  "So in short, first get the documents and photo ready on the phone."),
 ("ZI", "फिर प्रोटियन की ऑफिशियल साइट पर, फॉर्म नाइंटी थ्री सेलेक्ट करके डिटेल भरिए।",
  "Phir Protean ki official site par, Form 93 select karke detail bhariye.",
  "Then, on Protean's official site, select Form 93 and fill in the details."),
 ("ZI", "टोकन नंबर और एक्नॉलेजमेंट नंबर, दोनों सेव करके रखिए।",
  "Token number aur acknowledgement number, dono save karke rakhiye.",
  "Keep both the token number and the acknowledgement number saved."),
 ("ZI", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
  "Video achchha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
  "If you liked the video, like and share it, and subscribe to the Service Queries channel. Thank you!"),
]

out = [[seg, d, h, e, f"{V}/line_{k:03d}.wav"] for k, (seg, d, h, e) in enumerate(L, 1)]
json.dump(out, open(f"{HERE}/script_pm.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(r[1] for r in out) + "\n")
segs = []
for s, *_ in out:
    if not segs or segs[-1][0] != s:
        segs.append([s, 0])
    segs[-1][1] += 1
print(len(out), "lines |", " ".join(f"{s}{n}" for s, n in segs))
