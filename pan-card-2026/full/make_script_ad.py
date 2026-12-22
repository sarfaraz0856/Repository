"""Script for the "Aadhaar address update online (Aadhaar App)" video.
   Writes script_ad.json and, if a path is given, the TTS text file (one Devanagari line per row).
   python3 make_script_ad.py [tts_text_file]

Every fact below is taken from UIDAI's own pages, read 22 December 2026. Nothing else is stated in
the video.  UIDAI's site refused the browser of this build server ("Web Page Blocked"), so there is
NO recording of the real site or app in this video: all screens are drawn demo screens that carry a
"DEMO" tag, and their wording is limited to the words of the pages quoted here.

 - uidai.gov.in/en/  (footer: "Last reviewed and updated on: December 14, 2026")
   Tile "Address Update" / "Use your documents or family member's Aadhaar" / "₹75 fee".
   Tile "Check Update Status" / "Track all your Aadhaar related updates".
   Toll-free number 1947, e-mail help@uidai.gov.in.
   "Presently, the Aadhaar app offers various services like - Mobile Number Update, Address Update, ..."

 - uidai.gov.in/en/aadhaar-app-faq  (Published 03 Jun 2026, Last Updated 18 Sep 2026)
   "You can download the Aadhaar app on your Android/iOS device from the Play Store/App Store."
   Own documents: "Open the Aadhaar App, login with your 6-digit PIN, go to Services → Address Update →
   upload your document (JPG/PNG/PDF), fill in the new address, verify the preview in English and local
   language, then complete Face Authentication and pay ₹75."  With a different mobile number the same
   steps add "verify with OTP".
   Head of Family: "... go to Services → Address Update → enter the family member's Aadhaar number,
   select your relation, complete Face Authentication and pay ₹75."  "The request goes to your family
   member (HoF), who must approve it from their Aadhaar App via Services → Family Member Request →
   enter SRN → Approve."
   "Yes, currently you can update only your mobile number and address directly through the app."
   Name, Gender, Email and DoB: "Currently, these updates are not available through the Aadhaar app."
   "the biometric details (Photo, Fingerprints, and Iris) can only be updated by visiting an Aadhaar
   Seva Kendra or the Aadhaar enrolment and update centre."
   "The processing time for mobile number and/or address updates is up to 30 days."
   "Once the update is successfully completed, the revised data is reflected in the Aadhaar app."
   "Download the acknowledgement slip with your SRN number to track your request."

 - uidai.gov.in/en/aadhaar-online-services  (Last Updated 16 Oct 2026)
   "Using Online services for address update and document update available at
   https://myaadhaar.uidai.gov.in/";  "mobile number should be registered to Aadhaar for using online
   services.";  "Image uploaded should be clear and colored scan of original document.";  "Document is
   in the name of the Aadhaar holder for whom update request is submitted.";  "Address details entered
   should match the address mentioned in the document."

 - uidai.gov.in/en/enrolment-and-update  (Last Updated 16 Sep 2026)
   "Submission of information does not guarantee an update of Aadhaar data."

 NOT stated in the video because no page read here settles it: the fee on the myAadhaar portal
 (an older FAQ text says Rs. 50, the home page tile says Rs. 75), the list of accepted address
 documents, how many times the address can be changed, cancellation and refund.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_adf"

L = [
 # ---------------------------------------------------------------- XA  intro
 ("XA", "आधार कार्ड में एड्रेस चेंज करना है? ये काम अब मोबाइल से ऑनलाइन हो जाता है।",
  "Aadhaar card mein address change karna hai? Ye kaam ab mobile se online ho jaata hai.",
  "Want to change the address on your Aadhaar card? You can now do it online from your phone."),
 ("XA", "यू आई डी ए आई के आधार ऐप से, पूरा प्रोसेस स्टेप बाय स्टेप देखिए।",
  "UIDAI ke Aadhaar App se, poora process step by step dekhiye.",
  "Watch the whole process, step by step, in UIDAI's Aadhaar App."),
 ("XA", "साथ में फीस, टाइम, और स्टेटस चेक करना भी बताऊंगा।",
  "Saath mein fees, time, aur status check karna bhi bataunga.",
  "I will also cover the fee, the time it takes and how to check the status."),
 ("XA", "पहले एक बात बता दूं, ये स्क्रीन समझाने के लिए बनाई गई हैं।",
  "Pehle ek baat bata doon, ye screen samjhane ke liye banayi gayi hain.",
  "One thing first: these screens are drawn only to explain the steps."),
 ("XA", "असली ऐप में, ऑप्शन थोड़े अलग दिख सकते हैं।",
  "Asli app mein, option thode alag dikh sakte hain.",
  "In the real app, the options may look a little different."),
 # ---------------------------------------------------------------- XB  what you need
 ("XB", "शुरू करने से पहले, चार चीज़ें रेडी रखिए।",
  "Shuru karne se pehle, chaar cheezein ready rakhiye.",
  "Before you start, keep four things ready."),
 ("XB", "एक, फोन में आधार ऐप होना चाहिए। ये प्ले स्टोर और ऐप स्टोर दोनों पर मिलता है।",
  "Ek, phone mein Aadhaar App hona chahiye. Ye Play Store aur App Store dono par milta hai.",
  "One, the Aadhaar App on your phone. It is on both the Play Store and the App Store."),
 ("XB", "दो, वो मोबाइल नंबर, जो आधार में रजिस्टर्ड है।",
  "Do, wo mobile number, jo Aadhaar mein registered hai.",
  "Two, the mobile number registered with your Aadhaar."),
 ("XB", "तीन, नए एड्रेस का डॉक्यूमेंट। ये जे पी जी, पी एन जी या पी डी एफ में होना चाहिए।",
  "Teen, naye address ka document. Ye JPG, PNG ya PDF mein hona chahiye.",
  "Three, a document for the new address, as a JPG, PNG or PDF file."),
 ("XB", "डॉक्यूमेंट आपके अपने नाम का हो, और उसका स्कैन क्लियर और कलर्ड हो।",
  "Document aapke apne naam ka ho, aur uska scan clear aur coloured ho.",
  "The document should be in your own name, and the scan should be clear and in colour."),
 ("XB", "और चार, पचहत्तर रुपये की फीस, जो ऑनलाइन पे होती है।",
  "Aur chaar, pachhattar rupaye ki fees, jo online pay hoti hai.",
  "And four, the fee of 75 rupees, which is paid online."),
 # ---------------------------------------------------------------- XC  login, Services, Address Update
 ("XC", "अब आधार ऐप ओपन कीजिए, और छह डिजिट के पिन से लॉगिन कीजिए।",
  "Ab Aadhaar App open kijiye, aur chhah digit ke PIN se login kijiye.",
  "Now open the Aadhaar App and log in with your 6-digit PIN."),
 ("XC", "लॉगिन के बाद, सर्विसेज़ में जाइए।",
  "Login ke baad, Services mein jaiye.",
  "After logging in, go to Services."),
 ("XC", "यहां एड्रेस अपडेट का ऑप्शन सेलेक्ट कीजिए।",
  "Yahan Address Update ka option select kijiye.",
  "Select the Address Update option here."),
 ("XC", "एड्रेस अपडेट के दो ऑप्शन हैं। अपने डॉक्यूमेंट से, या फैमिली मेंबर के आधार से।",
  "Address update ke do option hain. Apne document se, ya family member ke Aadhaar se.",
  "There are two ways to update the address: with your own document, or with a family member's Aadhaar."),
 ("XC", "पहले अपने डॉक्यूमेंट वाला ऑप्शन देखते हैं।",
  "Pehle apne document wala option dekhte hain.",
  "Let us look at the own-document option first."),
 # ---------------------------------------------------------------- XD  upload, address, preview
 ("XD", "सबसे पहले, अपना एड्रेस वाला डॉक्यूमेंट अपलोड कीजिए।",
  "Sabse pehle, apna address wala document upload kijiye.",
  "First, upload your address document."),
 ("XD", "फिर नया एड्रेस भरिए। एड्रेस बिल्कुल वैसा ही लिखिए, जैसा डॉक्यूमेंट में है।",
  "Phir naya address bhariye. Address bilkul waisa hi likhiye, jaisa document mein hai.",
  "Then fill in the new address, exactly as it is written in the document."),
 ("XD", "फिर प्रिव्यू आता है, इंग्लिश और लोकल लैंग्वेज दोनों में।",
  "Phir preview aata hai, English aur local language dono mein.",
  "Next comes the preview, in English and in the local language."),
 ("XD", "प्रिव्यू ध्यान से पढ़िए। स्पेलिंग, हाउस नंबर और पिन कोड, सब चेक कीजिए।",
  "Preview dhyaan se padhiye. Spelling, house number aur PIN code, sab check kijiye.",
  "Read the preview carefully. Check the spelling, the house number and the PIN code."),
 ("XD", "कोई मिस्टेक दिखे, तो आगे बढ़ने से पहले ठीक कर लीजिए।",
  "Koi mistake dikhe, to aage badhne se pehle theek kar lijiye.",
  "If you spot a mistake, correct it before you go ahead."),
 # ---------------------------------------------------------------- XE  face authentication, fee, slip
 ("XE", "अब फेस ऑथेंटिकेशन होता है। यानी आपके चेहरे से वेरिफिकेशन।",
  "Ab Face Authentication hota hai. Yaani aapke chehre se verification.",
  "Now comes Face Authentication, a verification with your face."),
 ("XE", "इसके बाद, पचहत्तर रुपये की फीस पे कीजिए।",
  "Iske baad, pachhattar rupaye ki fees pay kijiye.",
  "After that, pay the fee of 75 rupees."),
 ("XE", "रिक्वेस्ट सबमिट होने पर, एक्नॉलेजमेंट स्लिप डाउनलोड कीजिए।",
  "Request submit hone par, acknowledgement slip download kijiye.",
  "Once the request is submitted, download the acknowledgement slip."),
 ("XE", "इस स्लिप में एस आर एन नंबर होता है। इसी से रिक्वेस्ट ट्रैक होती है।",
  "Is slip mein SRN number hota hai. Isi se request track hoti hai.",
  "The slip carries the SRN number, which is used to track the request."),
 ("XE", "ये नंबर संभाल कर रखिए, आगे काम आएगा।",
  "Ye number sambhal kar rakhiye, aage kaam aayega.",
  "Keep this number safe, you will need it later."),
 # ---------------------------------------------------------------- XF  family member's Aadhaar (Head of Family)
 ("XF", "अब दूसरा ऑप्शन देखिए। फैमिली मेंबर के आधार से एड्रेस अपडेट।",
  "Ab doosra option dekhiye. Family member ke Aadhaar se address update.",
  "Now the second option: address update with a family member's Aadhaar."),
 ("XF", "इसे हेड ऑफ फैमिली मेथड भी कहते हैं।",
  "Ise Head of Family method bhi kehte hain.",
  "It is also called the Head of Family method."),
 ("XF", "इसमें फैमिली मेंबर का आधार नंबर डालिए, और उनसे अपना रिलेशन सेलेक्ट कीजिए।",
  "Ismein family member ka Aadhaar number daaliye, aur unse apna relation select kijiye.",
  "Enter the family member's Aadhaar number and select your relation with them."),
 ("XF", "फिर फेस ऑथेंटिकेशन कीजिए, और पचहत्तर रुपये पे कीजिए।",
  "Phir Face Authentication kijiye, aur pachhattar rupaye pay kijiye.",
  "Then complete Face Authentication and pay 75 rupees."),
 ("XF", "अब ये रिक्वेस्ट, उस फैमिली मेंबर के पास जाती है।",
  "Ab ye request, us family member ke paas jaati hai.",
  "The request now goes to that family member."),
 ("XF", "उन्हें अपने आधार ऐप में, सर्विसेज़ में, फैमिली मेंबर रिक्वेस्ट में जाना है।",
  "Unhein apne Aadhaar App mein, Services mein, Family Member Request mein jaana hai.",
  "In their own Aadhaar App they go to Services, then Family Member Request."),
 ("XF", "वहां एस आर एन डालकर, अप्रूव करना है। तभी रिक्वेस्ट आगे बढ़ती है।",
  "Wahan SRN daalkar, approve karna hai. Tabhi request aage badhti hai.",
  "There they enter the SRN and approve. Only then does the request move ahead."),
 # ---------------------------------------------------------------- XG  after the request
 ("XG", "अब बात करते हैं, रिक्वेस्ट के बाद क्या होता है।",
  "Ab baat karte hain, request ke baad kya hota hai.",
  "Now, what happens after the request."),
 ("XG", "यू आई डी ए आई की साइट पर लिखा है, एड्रेस अपडेट में तीस दिन तक लग सकते हैं।",
  "UIDAI ki site par likha hai, address update mein tees din tak lag sakte hain.",
  "UIDAI's site says an address update can take up to 30 days."),
 ("XG", "स्टेटस देखना हो, तो साइट पर चेक अपडेट स्टेटस का ऑप्शन है।",
  "Status dekhna ho, to site par Check Update Status ka option hai.",
  "To see the status, the site has a Check Update Status option."),
 ("XG", "वहां अपना एस आर एन नंबर काम आता है।",
  "Wahan apna SRN number kaam aata hai.",
  "That is where your SRN number is used."),
 ("XG", "अपडेट होने के बाद, नया एड्रेस आधार ऐप में दिखने लगता है।",
  "Update hone ke baad, naya address Aadhaar App mein dikhne lagta hai.",
  "Once the address is updated, the new address shows in the Aadhaar App."),
 ("XG", "यू आई डी ए आई ने ये भी लिखा है, रिक्वेस्ट डालने से अपडेट की गारंटी नहीं होती।",
  "UIDAI ne ye bhi likha hai, request daalne se update ki guarantee nahin hoti.",
  "UIDAI also states that submitting a request does not guarantee the update."),
 # ---------------------------------------------------------------- XH  portal, and what the app cannot update
 ("XH", "यही एड्रेस अपडेट, माय आधार पोर्टल पर भी होता है।",
  "Yahi address update, myAadhaar portal par bhi hota hai.",
  "The same address update is also available on the myAadhaar portal."),
 ("XH", "पोर्टल के लिए भी, मोबाइल नंबर आधार में रजिस्टर्ड होना चाहिए।",
  "Portal ke liye bhi, mobile number Aadhaar mein registered hona chahiye.",
  "For the portal too, your mobile number must be registered with Aadhaar."),
 ("XH", "ऐप से बस दो चीज़ें अपडेट होती हैं। मोबाइल नंबर, और एड्रेस।",
  "App se bas do cheezein update hoti hain. Mobile number, aur address.",
  "The app updates only two things: the mobile number and the address."),
 ("XH", "नाम, जेंडर, ईमेल और डेट ऑफ बर्थ, ऐप से अपडेट नहीं होते।",
  "Naam, gender, email aur date of birth, app se update nahin hote.",
  "Name, gender, email and date of birth cannot be updated in the app."),
 ("XH", "फोटो, फिंगरप्रिंट और आइरिस के लिए, आधार सेवा केंद्र जाना होता है।",
  "Photo, fingerprint aur iris ke liye, Aadhaar Seva Kendra jaana hota hai.",
  "For photo, fingerprints and iris you have to visit an Aadhaar Seva Kendra."),
 # ---------------------------------------------------------------- XI  common queries
 ("XI", "अब वो सवाल, जो लोग सबसे ज़्यादा पूछते हैं।",
  "Ab wo sawaal, jo log sabse zyada poochhte hain.",
  "Now the questions people ask the most."),
 ("XI", "फीस कितनी है? ऐप से एड्रेस अपडेट की फीस पचहत्तर रुपये है।",
  "Fees kitni hai? App se address update ki fees pachhattar rupaye hai.",
  "What is the fee? An address update through the Aadhaar App costs 75 rupees."),
 ("XI", "कितना टाइम लगता है? साइट पर लिखा है, तीस दिन तक।",
  "Kitna time lagta hai? Site par likha hai, tees din tak.",
  "How long does it take? The site says up to 30 days."),
 ("XI", "अपने नाम का डॉक्यूमेंट नहीं है, तो? फैमिली मेंबर के आधार वाला ऑप्शन यूज़ कीजिए।",
  "Apne naam ka document nahin hai, to? Family member ke Aadhaar wala option use kijiye.",
  "No document in your own name? Use the family member's Aadhaar option."),
 ("XI", "ऐप में लॉगिन वाला नंबर अलग है, तो? तब ओ टी पी से वेरिफिकेशन भी होता है।",
  "App mein login wala number alag hai, to? Tab OTP se verification bhi hota hai.",
  "Using a different mobile number in the app? Then there is an OTP verification as well."),
 ("XI", "रिक्वेस्ट ट्रैक कैसे करें? एक्नॉलेजमेंट स्लिप के एस आर एन नंबर से।",
  "Request track kaise karein? Acknowledgement slip ke SRN number se.",
  "How do you track the request? With the SRN number on the acknowledgement slip."),
 ("XI", "हेल्प चाहिए, तो? यू आई डी ए आई के टोल फ्री नंबर, वन नाइन फोर सेवन पर कॉल कीजिए।",
  "Help chahiye, to? UIDAI ke toll free number, one nine four seven par call kijiye.",
  "Need help? Call UIDAI's toll-free number, 1947."),
 # ---------------------------------------------------------------- XJ  recap
 ("XJ", "तो शॉर्ट में, पूरा प्रोसेस एक बार फिर।",
  "To short mein, poora process ek baar phir.",
  "So, in short, the whole process once more."),
 ("XJ", "आधार ऐप में पिन से लॉगिन कीजिए, सर्विसेज़ में एड्रेस अपडेट सेलेक्ट कीजिए।",
  "Aadhaar App mein PIN se login kijiye, Services mein Address Update select kijiye.",
  "Log in to the Aadhaar App with your PIN and select Address Update under Services."),
 ("XJ", "डॉक्यूमेंट अपलोड कीजिए, नया एड्रेस भरिए, और प्रिव्यू चेक कीजिए।",
  "Document upload kijiye, naya address bhariye, aur preview check kijiye.",
  "Upload the document, fill in the new address and check the preview."),
 ("XJ", "फेस ऑथेंटिकेशन कीजिए, पचहत्तर रुपये पे कीजिए, और स्लिप डाउनलोड कर लीजिए।",
  "Face Authentication kijiye, pachhattar rupaye pay kijiye, aur slip download kar lijiye.",
  "Complete Face Authentication, pay 75 rupees and download the slip."),
 ("XJ", "और याद रखिए, ओ टी पी और पिन, किसी के साथ शेयर नहीं करने हैं।",
  "Aur yaad rakhiye, OTP aur PIN, kisi ke saath share nahin karne hain.",
  "And remember, never share your OTP or PIN with anyone."),
 ("XJ", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
  "Video achchha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
  "If you liked the video, like and share it, and subscribe to the Service Queries channel. Thank you!"),
]

out = [[seg, d, h, e, f"{V}/line_{k:03d}.wav"] for k, (seg, d, h, e) in enumerate(L, 1)]
json.dump(out, open(f"{HERE}/script_ad.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(r[1] for r in out) + "\n")
segs = []
for s, *_ in out:
    if not segs or segs[-1][0] != s:
        segs.append([s, 0])
    segs[-1][1] += 1
print(len(out), "lines |", " ".join(f"{s}{n}" for s, n in segs))
