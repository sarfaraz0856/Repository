"""Script for the "minor (child) PAN card" video. Writes script_mn.json and the TTS text file
   (one Devanagari line each).
   python3 make_script_mn.py [tts_text_file]
Facts are from Protean's own pages and from the official form, read December 2026:
 - PAN / General FAQ: "Section 303 of IT Act, 2025 provides that a minor ... may be represented
   through a Representative Assessee", and the PAN application carries the minor's own details.
 - Form No. 93 (official PDF, tinpan.proteantech.in downloads): Part E - Representative Assessee,
   items 17-21 (RA name; RA's PAN; RA's Aadhaar if PAN is not available; RA address; RA mobile and
   e-mail, both mandatory); instruction for Part E: "This field is mandatory if an applicant is a
   minor, mentally ill or of unsound mind"; item 24 and note (h): identity and address proof of the
   Representative Assessee are mandatory; note (c): all applicants (including minor) affix two recent
   colour photographs; item 12: both parents' details except in single-parent cases; item 22: address
   for communication may be the Representative Assessee address; Part G: the declaration is signed by
   the applicant or by the Representative Assessee on behalf of the applicant.
 - Documents to be submitted (Form 93): Note 1 - for a minor, besides the minor's Aadhaar, any listed
   document of any parent or guardian is deemed proof of identity; Note 3 - the same is deemed proof
   of address; row 23 - for individuals born on or after 01.10.2023 a municipal birth certificate is
   mandatory as proof of date of birth.
 - PAN introduction page: fees inclusive of taxes - physical card to an Indian address Rs 107
   (physical mode) and Rs 101 (paperless modes); e-PAN only Rs 72 and Rs 66; "Normally two weeks are
   required to process the application & dispatch the PAN card"."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_mnf"
L = [
 ("MA", "क्या बच्चे का भी पैन कार्ड बन सकता है? जी हां, बिल्कुल बन सकता है, और वो भी ऑनलाइन, घर बैठे।",
  "Kya bachche ka bhi PAN card ban sakta hai? Ji haan, bilkul ban sakta hai, aur wo bhi online, ghar baithe.",
  "Can a child have a PAN card? Yes, absolutely, and you can apply online from home."),
 ("MA", "इस वीडियो में प्रोटियन की ऑफिशियल वेबसाइट से, माइनर यानी अठारह साल से कम उम्र के बच्चे का पैन अप्लाई करने का प्रोसेस दिखाऊंगा।",
  "Is video mein Protean ki official website se, minor yani 18 saal se kam umar ke bachche ka PAN apply karne ka process dikhaunga.",
  "In this video I'll show the process of applying for a PAN for a minor, that is a child under 18, on Protean's official website."),
 ("MA", "डॉक्यूमेंट कौन से लगते हैं, फीस कितनी है, और फॉर्म में पेरेंट की डिटेल कहां भरनी है, सब बताऊंगा, तो वीडियो एंड तक देखिए।",
  "Document kaun se lagte hain, fees kitni hai, aur form mein parent ki detail kahan bharni hai, sab bataunga, to video end tak dekhiye.",
  "Which documents you need, what the fee is, and where the parent's details go in the form: I'll cover it all, so watch till the end."),

 ("MN", "सबसे पहले एक बात क्लियर कर लीजिए।",
  "Sabse pehle ek baat clear kar lijiye.",
  "First, let's get one thing clear."),
 ("MN", "इनकम टैक्स एक्ट दो हज़ार पच्चीस के सेक्शन तीन सौ तीन के हिसाब से, माइनर अपनी तरफ से एक रिप्रेज़ेंटेटिव असेसी रख सकता है।",
  "Income Tax Act 2025 ke section 303 ke hisaab se, minor apni taraf se ek Representative Assessee rakh sakta hai.",
  "Under section 303 of the Income Tax Act, 2025, a minor may be represented through a Representative Assessee."),
 ("MN", "सीधी भाषा में, पैन बनेगा बच्चे के नाम पर, और फॉर्म भरेंगे उसके पेरेंट या गार्जियन।",
  "Seedhi bhasha mein, PAN banega bachche ke naam par, aur form bharenge uske parent ya guardian.",
  "In plain words, the PAN is in the child's name, and the parent or guardian fills the form."),
 ("MN", "उसी पेरेंट को फॉर्म में रिप्रेज़ेंटेटिव असेसी कहा जाता है, और उनकी डिटेल भी फॉर्म में देनी होती है।",
  "Usi parent ko form mein Representative Assessee kaha jata hai, aur unki detail bhi form mein deni hoti hai.",
  "That parent is the Representative Assessee in the form, and their details have to be given as well."),
 ("MN", "एप्लीकेशन में डिटेल बच्चे की ही जाती है, नाम, डेट ऑफ बर्थ और आधार, सब बच्चे का।",
  "Application mein detail bachche ki hi jaati hai, naam, date of birth aur Aadhaar, sab bachche ka.",
  "The application carries the child's own details: name, date of birth and Aadhaar, all the child's."),
 ("MN", "ये पैन आगे चल कर बच्चे के नाम की इन्वेस्टमेंट या बैंक से जुड़े कामों में मांगा जा सकता है।",
  "Ye PAN aage chal kar bachche ke naam ki investment ya bank se jude kaamon mein maanga ja sakta hai.",
  "This PAN can later be asked for in investments or bank-related work in the child's name."),
 ("MN", "और हां, बच्चे का भी एक ही पैन बनता है, एक से ज़्यादा पैन रखना इललीगल है।",
  "Aur haan, bachche ka bhi ek hi PAN banta hai, ek se zyada PAN rakhna illegal hai.",
  "And remember, a child also gets only one PAN; holding more than one PAN is illegal."),

 ("M1", "अब देखते हैं कि डॉक्यूमेंट कौन से लगेंगे।",
  "Ab dekhte hain ki document kaun se lagenge.",
  "Now let's see which documents are needed."),
 ("M1", "प्रोटियन की साइट पर डॉक्यूमेंट्स वाला पेज खुल गया है, यहां फॉर्म नाइंटी थ्री की पूरी लिस्ट दी हुई है।",
  "Protean ki site par documents wala page khul gaya hai, yahan Form 93 ki poori list di hui hai.",
  "The documents page on Protean's site is open; it carries the full list for Form 93."),
 ("M1", "लिस्ट में सबसे ऊपर आधार कार्ड है, जो आइडेंटिटी और एड्रेस, दोनों का प्रूफ चलता है।",
  "List mein sabse upar Aadhaar card hai, jo identity aur address, donon ka proof chalta hai.",
  "At the top of the list is the Aadhaar card, which works as both identity and address proof."),
 ("M1", "डेट ऑफ बर्थ के प्रूफ का एक रूल ध्यान से सुनिए।",
  "Date of birth ke proof ka ek rule dhyan se suniye.",
  "Listen carefully to one rule about proof of date of birth."),
 ("M1", "जो बच्चे एक अक्टूबर दो हज़ार तेईस को या उसके बाद पैदा हुए हैं, उनके लिए म्युनिसिपल वाला बर्थ सर्टिफिकेट कंपलसरी है।",
  "Jo bachche 1 October 2023 ko ya uske baad paida hue hain, unke liye municipal wala birth certificate compulsory hai.",
  "For children born on or after 1 October 2023, a birth certificate from the municipal authority is mandatory."),
 ("M1", "अब नीचे नोट वन पढ़िए, माइनर के केस में, बच्चे के आधार के साथ, किसी भी पेरेंट या गार्जियन का लिस्ट वाला डॉक्यूमेंट, आइडेंटिटी प्रूफ माना जाता है।",
  "Ab neeche Note 1 padhiye, minor ke case mein, bachche ke Aadhaar ke saath, kisi bhi parent ya guardian ka list wala document, identity proof mana jata hai.",
  "Now read Note 1: for a minor, besides the child's Aadhaar, any listed document of any parent or guardian is treated as proof of identity."),
 ("M1", "और नोट थ्री कहता है, वही डॉक्यूमेंट एड्रेस प्रूफ के लिए भी चल जाता है।",
  "Aur Note 3 kehta hai, wahi document address proof ke liye bhi chal jata hai.",
  "And Note 3 says the same document is accepted as proof of address too."),
 ("M1", "मतलब बच्चे का आधार, और पेरेंट का आधार या वोटर आईडी, इतने से काम हो जाता है।",
  "Matlab bachche ka Aadhaar, aur parent ka Aadhaar ya voter ID, itne se kaam ho jata hai.",
  "So the child's Aadhaar plus the parent's Aadhaar or voter ID is enough."),

 ("M3", "अब फॉर्म में पेरेंट की डिटेल कहां भरनी है, वो देख लेते हैं।",
  "Ab form mein parent ki detail kahan bharni hai, wo dekh lete hain.",
  "Now let's see where the parent's details go in the form."),
 ("M3", "प्रोटियन के डाउनलोड सेक्शन में, फॉर्म नाइंटी थ्री की ऑफिशियल पीडीएफ मिल जाती है।",
  "Protean ke download section mein, Form 93 ki official PDF mil jaati hai.",
  "Protean's downloads section has the official PDF of Form 93."),
 ("M3", "ऑनलाइन भी इसी फॉर्म की डिटेल भरनी होती है, तो एक बार इसका पार्ट ई देख लीजिए।",
  "Online bhi isi form ki detail bharni hoti hai, to ek baar iska Part E dekh lijiye.",
  "Online you fill in the same form's details, so take a look at its Part E."),

 ("MP", "ये रहा फॉर्म नाइंटी थ्री का पार्ट ई, जिसे रिप्रेज़ेंटेटिव असेसी कहते हैं।",
  "Ye raha Form 93 ka Part E, jise Representative Assessee kehte hain.",
  "Here is Part E of Form 93, the Representative Assessee part."),
 ("MP", "फॉर्म में क्लियर लिखा है, अगर एप्लीकेंट माइनर है, तो ये पार्ट भरना कंपलसरी है।",
  "Form mein clear likha hai, agar applicant minor hai, to ye part bharna compulsory hai.",
  "The form states clearly that this part is mandatory if the applicant is a minor."),
 ("MP", "यहां आता है पेरेंट का फर्स्ट नेम, मिडिल नेम और लास्ट नेम।",
  "Yahan aata hai parent ka first name, middle name aur last name.",
  "Here go the parent's first name, middle name and last name."),
 ("MP", "फिर पेरेंट का पैन नंबर, और अगर पैन नहीं है, तो आधार नंबर देना होता है।",
  "Phir parent ka PAN number, aur agar PAN nahi hai, to Aadhaar number dena hota hai.",
  "Then the parent's PAN number, and if there is no PAN, the Aadhaar number."),
 ("MP", "उसके बाद पेरेंट का एड्रेस, मोबाइल नंबर और ईमेल आईडी, ये तीनों कंपलसरी हैं।",
  "Uske baad parent ka address, mobile number aur email ID, ye teenon compulsory hain.",
  "After that the parent's address, mobile number and e-mail ID, all three mandatory."),
 ("MP", "और नीचे डिक्लेरेशन पर साइन भी पेरेंट ही करते हैं, बच्चे की तरफ से।",
  "Aur neeche declaration par sign bhi parent hi karte hain, bachche ki taraf se.",
  "And the declaration at the bottom is signed by the parent, on behalf of the child."),

 ("M4", "अब ऑनलाइन एप्लीकेशन वाला पेज खोलते हैं।",
  "Ab online application wala page kholte hain.",
  "Now let's open the online application page."),
 ("M4", "प्रोटियन की ऑनलाइन सर्विसेज़ पर, न्यू पैन एप्लीकेशन का पहला पेज ऐसा दिखता है।",
  "Protean ki online services par, new PAN application ka pehla page aisa dikhta hai.",
  "This is the first page of a new PAN application on Protean's online services."),
 ("M4", "एप्लीकेशन टाइप में फॉर्म नाइंटी थ्री चुनिए, ये इंडियन सिटिज़न के लिए है।",
  "Application type mein Form 93 chuniye, ye Indian citizen ke liye hai.",
  "In Application Type pick Form 93; it is for Indian citizens."),
 ("M4", "नाम वाले बॉक्स में बच्चे का नाम भरिए, पेरेंट का नहीं।",
  "Naam wale box mein bachche ka naam bhariye, parent ka nahi.",
  "In the name boxes enter the child's name, not the parent's."),
 ("M4", "नाम बिल्कुल वैसा ही लिखिए, जैसा बच्चे के आधार पर लिखा है।",
  "Naam bilkul waisa hi likhiye, jaisa bachche ke Aadhaar par likha hai.",
  "Write the name exactly as it appears on the child's Aadhaar."),
 ("M4", "डेट ऑफ बर्थ में भी बच्चे की ही डेट ऑफ बर्थ डालिए।",
  "Date of birth mein bhi bachche ki hi date of birth daaliye.",
  "In date of birth, enter the child's date of birth."),
 ("M4", "ईमेल और मोबाइल नंबर यहां पेरेंट का देना बेहतर है, क्योंकि टोकन नंबर और सारे अपडेट इसी पर आएंगे।",
  "Email aur mobile number yahan parent ka dena behtar hai, kyunki token number aur saare update isi par aayenge.",
  "It's better to give the parent's e-mail and mobile here, because the token number and all updates come to them."),
 ("M4", "नीचे कंसेंट वाला बॉक्स टिक कीजिए।",
  "Neeche consent wala box tick kijiye.",
  "Tick the consent box below."),
 ("M4", "फिर कैप्चा वाला स्टेप पूरा कीजिए।",
  "Phir captcha wala step poora kijiye.",
  "Then complete the captcha step."),
 ("M4", "और सबमिट करते ही स्क्रीन पर टोकन नंबर आ जाता है, जिससे फॉर्म बाद में भी पूरा कर सकते हैं।",
  "Aur submit karte hi screen par token number aa jata hai, jisse form baad mein bhi poora kar sakte hain.",
  "As soon as you submit, a token number appears on screen, with which you can finish the form later."),
 ("M4", "यहां हम फॉर्म सबमिट नहीं कर रहे, बस आपको दिखा रहे हैं कि बटन कहां है।",
  "Yahan hum form submit nahi kar rahe, bas aapko dikha rahe hain ki button kahan hai.",
  "We are not submitting the form here; we are only showing you where the button is."),

 ("M2", "अब फीस की बात कर लेते हैं।",
  "Ab fees ki baat kar lete hain.",
  "Now let's talk about the fee."),
 ("M2", "प्रोटियन के इंट्रोडक्शन पेज पर पूरी फीस लिस्ट दी हुई है, और ये सारी फीस टैक्स के साथ है।",
  "Protean ke introduction page par poori fees list di hui hai, aur ye saari fees tax ke saath hai.",
  "The introduction page on Protean carries the full fee list, and all these fees include taxes."),
 ("M2", "फिजिकल पैन कार्ड इंडिया के एड्रेस पर चाहिए, और डॉक्यूमेंट पोस्ट से भेज रहे हैं, तो फीस एक सौ सात रुपये है।",
  "Physical PAN card India ke address par chahiye, aur document post se bhej rahe hain, to fees ek sau saat rupaye hai.",
  "If you want the physical PAN card at an Indian address and are posting the documents, the fee is one hundred and seven rupees."),
 ("M2", "और पेपरलेस मोड में, जहां डॉक्यूमेंट ऑनलाइन ही चले जाते हैं, वही फीस एक सौ एक रुपये है।",
  "Aur paperless mode mein, jahan document online hi chale jate hain, wahi fees ek sau ek rupaye hai.",
  "And in paperless mode, where the documents go online, the same fee is one hundred and one rupees."),
 ("M2", "कार्ड नहीं चाहिए, बस ई पैन चाहिए, तो फीस और कम, बहत्तर या छियासठ रुपये है।",
  "Card nahi chahiye, bas e-PAN chahiye, to fees aur kam, bahattar ya chhiyasath rupaye hai.",
  "If you don't want the card and only want the e-PAN, the fee is lower: seventy-two or sixty-six rupees."),
 ("M2", "और कार्ड आने में नॉर्मली दो हफ्ते लगते हैं।",
  "Aur card aane mein normally do hafte lagte hain.",
  "And the card normally takes two weeks to arrive."),

 ("MT", "अब कुछ काम की बातें।",
  "Ab kuchh kaam ki baatein.",
  "Now a few useful points."),
 ("MT", "माइनर के पैन कार्ड पर फोटो और सिग्नेचर प्रिंट नहीं होते, फोटो की जगह माइनर लिखा आता है।",
  "Minor ke PAN card par photo aur signature print nahi hote, photo ki jagah Minor likha aata hai.",
  "A minor's PAN card carries no photograph and no signature; the word Minor is printed where the photo goes."),
 ("MT", "और जब बच्चा अठारह साल का हो जाए, तो फोटो और सिग्नेचर जुड़वाने के लिए अपडेट करवाना होता है।",
  "Aur jab bachcha 18 saal ka ho jaye, to photo aur signature judwane ke liye update karwana hota hai.",
  "And when the child turns 18, the PAN has to be updated to add the photograph and signature."),
 ("MT", "पेरेंट का आइडेंटिटी प्रूफ और एड्रेस प्रूफ भी साथ में देना कंपलसरी है।",
  "Parent ka identity proof aur address proof bhi saath mein dena compulsory hai.",
  "The parent's identity proof and address proof must also be given."),
 ("MT", "और फॉर्म में माता और पिता, दोनों के नाम भरने होते हैं, सिंगल पेरेंट वाले केस को छोड़कर।",
  "Aur form mein mata aur pita, donon ke naam bharne hote hain, single parent wale case ko chhodkar.",
  "And both the mother's and the father's names have to be filled in the form, except in single-parent cases."),

 ("MI", "तो दोस्तों, ऐसे आप अपने बच्चे का पैन कार्ड घर बैठे अप्लाई कर सकते हैं।",
  "To doston, aise aap apne bachche ka PAN card ghar baithe apply kar sakte hain.",
  "So friends, this is how you can apply for your child's PAN card from home."),
 ("MI", "करेक्शन, स्टेटस चेक, ई पैन डाउनलोड और रीप्रिंट के वीडियो भी चैनल पर हैं, लिंक डिस्क्रिप्शन में मिल जाएगा।",
  "Correction, status check, e-PAN download aur reprint ke video bhi channel par hain, link description mein mil jayega.",
  "The correction, status check, e-PAN download and reprint videos are on the channel too; the links are in the description."),
]
out = [[s, d, h, e, f"{V}/line_{i+1:03d}.wav"] for i, (s, d, h, e) in enumerate(L)]
# the outro line is the same sentence as in the e-PAN download video: its cleaned take is reused
out.append(["MI", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
            "Video achha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
            "If you liked the video, please like and share, and subscribe to Service Queries. Thank you!", "voice_dlf/line_045.wav"])
json.dump(out, open(f"{HERE}/script_mn.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(x[1] for x in out[:-1]) + "\n")
print(len(out), "lines")
