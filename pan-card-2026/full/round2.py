"""Round-2 script edits (fees 107/66 + 1,017, first/middle/last name, 'print', AO list wording, birth certificate first, PDF download)."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(f"{HERE}/script_v3.json"))
V = "voice_r2"
NEW = {  # old idx -> (dev, hinglish, english)
 17: ("तो डेट ऑफ बर्थ के लिए, बर्थ सर्टिफिकेट, पासपोर्ट, ड्राइविंग लाइसेंस, या वोटर आईडी जैसा कोई डॉक्यूमेंट रखिए।",
      "To date of birth ke liye, birth certificate, passport, driving licence, ya voter ID jaisa koi document rakhiye.",
      "So for date of birth, keep a document like a birth certificate, passport, driving licence or voter ID."),
 23: ("अगर फिज़िकल पैन कार्ड घर पर मंगवाना है, तो फीस एक सौ सात रुपये तक लगती है।",
      "Agar physical PAN card ghar par mangwana hai, to fees 107 rupaye tak lagti hai.",
      "If you want the physical PAN card delivered home, the fee is up to Rs. 107."),
 25: ("और अगर आपको बस ई पैन चाहिए, तो पेपरलेस मोड में फीस छियासठ रुपये है।",
      "Aur agar aapko bas e-PAN chahiye, to paperless mode mein fees 66 rupaye hai.",
      "And if you only need the e-PAN, the fee in paperless mode is Rs. 66."),
 28: ("अगर पैन कार्ड इंडिया के बाहर के एड्रेस पर मंगवाना है, तो फीस एक हज़ार सत्रह रुपये तक लगती है।",
      "Agar PAN card India ke bahar ke address par mangwana hai, to fees 1,017 rupaye tak lagti hai.",
      "If the PAN card is to be sent to an address outside India, the fee is up to Rs. 1,017."),
 34: ("अब अपना नाम भरिए, यहां फर्स्ट नेम, जैसे अमित, यहां मिडिल नेम, जैसे कुमार, और यहां लास्ट नेम यानी सरनेम, जैसे वर्मा।",
      "Ab apna naam bhariye, yahan first name, jaise Amit, yahan middle name, jaise Kumar, aur yahan last name yaani surname, jaise Verma.",
      "Now fill your name: first name here, like Amit; middle name here, like Kumar; and last name or surname here, like Verma."),
 37: ("और आधार वाला नाम आगे एक और बॉक्स में भरना होता है, वही नाम पैन कार्ड पर प्रिंट होता है।",
      "Aur Aadhaar wala naam aage ek aur box mein bharna hota hai, wahi naam PAN card par print hota hai.",
      "The name as per Aadhaar is entered again in another box later; that name is printed on the PAN card."),
 58: ("आधार वाला नाम एकदम वैसा ही लिखिए, जैसा आधार कार्ड पर लिखा है, स्पेलिंग में एक भी मिस्टेक नहीं होनी चाहिए।",
      "Aadhaar wala naam ekdum waisa hi likhiye, jaisa Aadhaar card par likha hai, spelling mein ek bhi mistake nahi honi chahiye.",
      "Write the name exactly as it is written on the Aadhaar card, with no spelling difference."),
 60: ("अब नीचे फादर का नाम भी ऐसे ही भरिए, यहां लास्ट नेम, यहां फर्स्ट नेम, और यहां मिडिल नेम।",
      "Ab neeche father ka naam bhi aise hi bhariye, yahan last name, yahan first name, aur yahan middle name.",
      "Now fill your father's name the same way: last name here, first name here, and middle name here."),
 62: ("मदर का नाम भरना ऑप्शनल है, पर अगर पैन कार्ड पर मदर का नाम प्रिंट करवाना है, तो उसे भरना पड़ेगा।",
      "Mother ka naam bharna optional hai, par agar PAN card par mother ka naam print karwana hai, to use bharna padega.",
      "Mother's name is optional, but fill it if you want her name printed on the PAN card."),
 63: ("और यहां चुनिए, कि पैन कार्ड पर फादर का नाम प्रिंट होकर आएगा, या मदर का, फिर नेक्स्ट पर क्लिक कीजिए।",
      "Aur yahan chuniye, ki PAN card par father ka naam print hokar aayega, ya mother ka, phir Next par click kijiye.",
      "Then choose whether the father's or the mother's name will be printed on the PAN card, and click Next."),
 77: ("हर ऑफिस के आगे लिखा होता है, कि वो किस सिटी या एरिया के लिए है।",
      "Har office ke aage likha hota hai, ki wo kis city ya area ke liye hai.",
      "Next to every office it says which city or area it covers."),
 78: ("तो इस लिस्ट में, अपनी सिटी या एरिया का नाम ढूंढिए, और साथ में लिखी डिटेल पढ़ लीजिए।",
      "To is list mein, apni city ya area ka naam dhoondhiye, aur saath mein likhi detail padh lijiye.",
      "So find the name of your city or area in this list, and read the detail written with it."),
 79: ("जैसे यहां, पटना डिस्ट्रिक्ट वाली लाइन, वार्ड चार एक की है।",
      "Jaise yahan, Patna district wali line, Ward 4(1) ki hai.",
      "For example, the Patna district line here belongs to Ward 4(1)."),
 81: ("फिर नेक्स्ट पर क्लिक कीजिए।", "Phir Next par click kijiye.", "Then click Next."),
 88: ("तो डेट ऑफ बर्थ प्रूफ में, बर्थ सर्टिफिकेट, दसवीं की मार्कशीट, या पासपोर्ट जैसा डॉक्यूमेंट चुनिए।",
      "To date of birth proof mein, birth certificate, dasvi ki marksheet, ya passport jaisa document chuniye.",
      "So for date of birth proof, choose a document like a birth certificate, class 10 marksheet or passport."),
}
INSERT_AFTER = {118: ("T8", "यहां से एक्नॉलेजमेंट की पीडीएफ डाउनलोड कीजिए, इसे सेव कर लीजिए, और प्रिंट भी निकाल लीजिए।",
      "Yahan se acknowledgement ki PDF download kijiye, ise save kar lijiye, aur print bhi nikaal lijiye.",
      "Download the acknowledgement PDF from here, save it, and take a printout too.")}
DROP = {24, 26, 27}
out, texts = [], []
for i, x in enumerate(S):
    if i in DROP: continue
    if i in NEW:
        texts.append(NEW[i][0]); x = [x[0], *NEW[i], f"{V}/line_{len(texts):03d}.wav"]
    out.append(x)
    if i in INSERT_AFTER:
        seg, *t = INSERT_AFTER[i]; texts.append(t[0]); out.append([seg, *t, f"{V}/line_{len(texts):03d}.wav"])
json.dump(out, open(f"{HERE}/script_v3.json", "w"), ensure_ascii=False, indent=1)
open(sys.argv[1], "w", encoding="utf-8").write("\n".join(texts) + "\n")
print(len(S), "->", len(out), "lines;", len(texts), "new")
