"""Scripts for the two PAN-card-apply Shorts (9:16), cut from the full 'PAN Card Online Apply (Form 93)' video.
Every statement is one the full video already makes (facts read from Protean's own pages for that video);
nothing new is claimed here. Both end with the line the channel asked for.
   python make_script_sh.py [tts_text_out]   -> script_sh1.json, script_sh2.json (one segment 'A' each)
Rows: [segment, devanagari (TTS), hinglish, english, wav]."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
END = ("पूरा वीडियो देखने के लिए, नीचे लिंक पर क्लिक करें।", "Poora video dekhne ke liye, neeche link par click karein.", "To watch the full video, click the link below.")
S1 = [
 ("पैन कार्ड ऑनलाइन अप्लाई करना है? पूरा प्रोसेस, छह स्टेप में समझिए।", "PAN card online apply karna hai? Poora process, chhah step mein samajhiye.", "Want to apply for a PAN card online? Here is the whole process in six steps."),
 ("स्टेप एक। प्रोटियन की ऑफिशियल वेबसाइट खोलिए।", "Step ek. Protean ki official website kholiye.", "Step one. Open Protean's official website."),
 ("स्टेप दो। फॉर्म नंबर नाइंटी थ्री, इंडियन सिटिज़न वाला ऑप्शन चुनिए।", "Step do. Form Number 93, Indian Citizen wala option chuniye.", "Step two. Choose Form No. 93, the Indian Citizen option."),
 ("स्टेप तीन। नाम, डेट ऑफ बर्थ, ईमेल और मोबाइल नंबर भरकर, सबमिट कीजिए।", "Step teen. Naam, date of birth, email aur mobile number bharkar, submit kijiye.", "Step three. Fill in your name, date of birth, email and mobile number, and submit."),
 ("सबमिट करते ही, एक टोकन नंबर मिलता है। इसे नोट कर लीजिए।", "Submit karte hi, ek token number milta hai. Ise note kar lijiye.", "As soon as you submit, you get a token number. Note it down."),
 ("स्टेप चार। बाकी फॉर्म भरिए। यानी एड्रेस, ए ओ कोड, और डॉक्यूमेंट्स।", "Step chaar. Baaki form bhariye. Yaani address, AO code, aur documents.", "Step four. Fill in the rest of the form: address, AO code and documents."),
 ("फिर स्टेप पांच। फोटो, सिग्नेचर और डॉक्यूमेंट्स अपलोड कीजिए।", "Phir step paanch. Photo, signature aur documents upload kijiye.", "Then step five. Upload your photo, signature and documents."),
 ("स्टेप छह। फीस पे कीजिए, और आधार ओटीपी से ई साइन कीजिए।", "Step chhah. Fees pay kijiye, aur Aadhaar OTP se e-Sign kijiye.", "Step six. Pay the fee and e-Sign with the Aadhaar OTP."),
 ("इसके बाद, पंद्रह डिजिट का एक्नॉलेजमेंट नंबर मिलता है। स्टेटस इसी से चेक होता है।", "Iske baad, 15 digit ka acknowledgement number milta hai. Status isi se check hota hai.", "After that you get a 15-digit acknowledgement number. The status is checked with it."),
 END]
S2 = [
 ("पैन कार्ड अप्लाई करने से पहले, ये डॉक्यूमेंट्स रेडी रखिए।", "PAN card apply karne se pehle, ye documents ready rakhiye.", "Before you apply for a PAN card, keep these documents ready."),
 ("तीन टाइप के प्रूफ चाहिए। आइडेंटिटी, एड्रेस, और डेट ऑफ बर्थ।", "Teen type ke proof chahiye. Identity, address, aur date of birth.", "You need three kinds of proof: identity, address and date of birth."),
 ("आधार कार्ड, आइडेंटिटी और एड्रेस, दोनों के लिए चलता है।", "Aadhaar card, identity aur address, dono ke liye chalta hai.", "The Aadhaar card works for both identity and address."),
 ("पर डेट ऑफ बर्थ प्रूफ की लिस्ट में, आधार कार्ड नहीं है।", "Par date of birth proof ki list mein, Aadhaar card nahi hai.", "But the Aadhaar card is not in the list of date of birth proofs."),
 ("उसके लिए बर्थ सर्टिफिकेट, दसवीं की मार्कशीट, या पासपोर्ट जैसा डॉक्यूमेंट रखिए।", "Uske liye birth certificate, dasvi ki marksheet, ya passport jaisa document rakhiye.", "For that, keep a document such as a birth certificate, 10th marksheet or passport."),
 ("फोटो जेपीईजी फॉर्मेट में हो, और पचास केबी से कम हो।", "Photo JPEG format mein ho, aur 50 KB se kam ho.", "The photo should be in JPEG format and under 50 KB."),
 ("अब फीस। फिज़िकल पैन कार्ड की फीस, एक सौ सात रुपये तक लगती है।", "Ab fees. Physical PAN card ki fees, 107 rupaye tak lagti hai.", "Now the fee. For a physical PAN card, it is up to 107 rupees."),
 ("और बस ई पैन चाहिए, तो पेपरलेस मोड में फीस छियासठ रुपये है।", "Aur bas e-PAN chahiye, to paperless mode mein fees 66 rupaye hai.", "And if you only want the e-PAN, the fee in paperless mode is 66 rupees."),
 ("अप्लाई करते टाइम, साइट पर जो फीस दिखे, वही फाइनल मानिए।", "Apply karte time, site par jo fees dikhe, wahi final maniye.", "Treat the fee shown on the site when you apply as final."),
 END]
n = 0; tts = []
for name, S in (("sh1", S1), ("sh2", S2)):
    rows = []
    for d, h, e in S:
        n += 1; tts.append(d); rows.append(["A", d, h, e, f"voice_shf/line_{n:03d}.wav"])
    json.dump(rows, open(f"{HERE}/script_{name}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1: open(sys.argv[1], "w", encoding="utf-8").write("\n".join(tts) + "\n")
print(n, "lines")
