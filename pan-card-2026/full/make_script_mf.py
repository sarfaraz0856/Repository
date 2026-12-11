"""Script for the long "minor (child) PAN card - full step by step" video.
   Writes script_mf.json and a TTS text file that holds ONLY the new lines
   (the lines whose wording is unchanged reuse the takes made for the short video).
   python3 make_script_mf.py [tts_text_file_for_new_lines]

Facts are from Protean's own pages and the official form, read December 2026:
 - Guidelines for Form 93 / 94 (services/pan/form-form_93-form_94.html): steps for online
   application (register -> token number -> save and edit -> confirmation screen); the four
   options for submitting the application (e-KYC & e-Sign, e-Sign scanned based, DSC scanned
   based, physical mode); fees inclusive of taxes (107 / 101 physical card to an Indian address,
   72 / 66 e-PAN only); acknowledgement is saved, printed and signed, photographs affixed;
   mode of submission - physical mode documents go to "INCOME TAX PAN SERVICES UNIT (Managed by
   Protean eGov Technologies Limited), 4th Floor, Sapphire Chambers, Baner Road, Baner,
   Pune - 411045", envelope superscribed "APPLICATION FOR PAN -- N-15 digit Acknowledgement
   Number", and they must reach Protean within 15 days of the online application; for the
   paperless modes no physical documents are sent.
 - Instructions for filling Form 93 (services/pan/instructions-form_93-form_94.html): form in
   English only, * fields mandatory; name must not be prefixed with a title; the Aadhaar name is
   printed on the PAN card; Aadhaar is mandatory for everyone who has one; residence address is
   mandatory; office address optional, but if it is the communication address its proof is
   mandatory; residential status mandatory; passport mandatory only for non-residents; TIN
   optional; mobile number and e-mail id mandatory; at least one source of income must be
   selected; both parents' details are mandatory except single-parent cases; item 15 - one
   parent's name is printed on the card; AO code must be filled by the applicant; Part E is
   mandatory if the applicant is a minor; RA's PAN, or Aadhaar if no PAN; RA's mobile and e-mail
   mandatory; item 22 - applicant selects the address for dispatch of the card.
 - Form No. 93 PDF: Part A personal information, Part B source of income (including "No Income"),
   Part C details of parents, Part D AO code, Part E representative assessee, Part F communication
   address, Part G declaration signed by the applicant or by the RA, items 23 and 24 the documents
   enclosed.
 - AO Codes page (services/pan/pan-aocode.html): AO code is mandatory in the application, the
   applicant selects the AO code under whose jurisdiction they fall, and region-wise AO code lists
   are published there.
 - Documents to be submitted (Form 93): Note 1 and Note 3 (for a minor, any listed document of any
   parent/guardian is deemed proof of identity and of address), row 23 (birth certificate from the
   municipal authority is mandatory for individuals born on or after 01.10.2023).
 - PAN General FAQ: section 303 of the Income-tax Act, 2025 - a minor may be represented through a
   Representative Assessee.
 - Status: Track your PAN/TAN application status (tin.tin.proteantech.in/pantan/StatusTrack.html).
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_mff"      # new takes for this video
O = "voice_mnf"      # takes already made for the short minor video (same sentences)

# (segment, devanagari, hinglish, english, reused_wav or None)
L = [
 # ---------------------------------------------------------------- intro card
 ("NA", "क्या बच्चे का भी पैन कार्ड बन सकता है? जी हां, बिल्कुल बन सकता है, और वो भी ऑनलाइन, घर बैठे।",
  "Kya bachche ka bhi PAN card ban sakta hai? Ji haan, bilkul ban sakta hai, aur wo bhi online, ghar baithe.",
  "Can a child have a PAN card? Yes, absolutely, and you can apply online from home.", f"{O}/line_001.wav"),
 ("NA", "इस वीडियो में प्रोटियन की ऑफिशियल वेबसाइट से, माइनर यानी अठारह साल से कम उम्र के बच्चे का पैन अप्लाई करने का प्रोसेस दिखाऊंगा।",
  "Is video mein Protean ki official website se, minor yani 18 saal se kam umar ke bachche ka PAN apply karne ka process dikhaunga.",
  "In this video I'll show the process of applying for a PAN for a minor, that is a child under 18, on Protean's official website.", f"{O}/line_002.wav"),
 ("NA", "ये पूरा स्टेप बाय स्टेप वीडियो है, फॉर्म का एक एक पार्ट, डॉक्यूमेंट, ए ओ कोड, फीस और स्टेटस, सब कवर करेंगे।",
  "Ye poora step by step video hai, form ka ek ek part, document, AO code, fees aur status, sab cover karenge.",
  "This is a complete step-by-step video: every part of the form, documents, AO code, fees and status, all covered.", None),

 # ---------------------------------------------------------------- site navigation
 ("N1", "सबसे पहले प्रोटियन की ऑफिशियल साइट खोलिए, लिंक मैं डिस्क्रिप्शन में दे दूंगा।",
  "Sabse pehle Protean ki official site kholiye, link main description mein de dunga.",
  "First open Protean's official site; I'll put the link in the description.", None),
 ("N1", "ऊपर सर्विसेज़ मेन्यू पर जाइए, और उसमें पैन पर क्लिक कीजिए।",
  "Upar Services menu par jaiye, aur usmein PAN par click kijiye.",
  "Go to the Services menu at the top and click on PAN.", None),
 ("N1", "पैन सेक्शन में बाईं तरफ अप्लाई ऑनलाइन का ऑप्शन मिलता है।",
  "PAN section mein baayin taraf Apply Online ka option milta hai.",
  "In the PAN section you get the Apply Online option on the left.", None),
 ("N1", "यहीं से न्यू पैन, यानी फॉर्म नाइंटी थ्री वाला पूरा प्रोसेस शुरू होता है।",
  "Yahin se new PAN, yani Form 93 wala poora process shuru hota hai.",
  "This is where the new PAN process, that is Form 93, starts.", None),

 # ---------------------------------------------------------------- who can apply
 ("NB", "सबसे पहले एक बात क्लियर कर लीजिए।",
  "Sabse pehle ek baat clear kar lijiye.",
  "First, let's get one thing clear.", f"{O}/line_004.wav"),
 ("NB", "इनकम टैक्स एक्ट दो हज़ार पच्चीस के सेक्शन तीन सौ तीन के हिसाब से, माइनर अपनी तरफ से एक रिप्रेज़ेंटेटिव असेसी रख सकता है।",
  "Income Tax Act 2025 ke section 303 ke hisaab se, minor apni taraf se ek Representative Assessee rakh sakta hai.",
  "Under section 303 of the Income Tax Act, 2025, a minor may be represented through a Representative Assessee.", f"{O}/line_005.wav"),
 ("NB", "सीधी भाषा में, पैन बनेगा बच्चे के नाम पर, और फॉर्म भरेंगे उसके पेरेंट या गार्जियन।",
  "Seedhi bhasha mein, PAN banega bachche ke naam par, aur form bharenge uske parent ya guardian.",
  "In plain words, the PAN is in the child's name, and the parent or guardian fills the form.", f"{O}/line_006.wav"),
 ("NB", "उसी पेरेंट को फॉर्म में रिप्रेज़ेंटेटिव असेसी कहा जाता है, और उनकी डिटेल भी फॉर्म में देनी होती है।",
  "Usi parent ko form mein Representative Assessee kaha jata hai, aur unki detail bhi form mein deni hoti hai.",
  "That parent is the Representative Assessee in the form, and their details have to be given as well.", f"{O}/line_007.wav"),
 ("NB", "एप्लीकेशन में डिटेल बच्चे की ही जाती है, नाम, डेट ऑफ बर्थ और आधार, सब बच्चे का।",
  "Application mein detail bachche ki hi jaati hai, naam, date of birth aur Aadhaar, sab bachche ka.",
  "The application carries the child's own details: name, date of birth and Aadhaar, all the child's.", f"{O}/line_008.wav"),
 ("NB", "ये पैन आगे चल कर बच्चे के नाम की इन्वेस्टमेंट या बैंक से जुड़े कामों में मांगा जा सकता है।",
  "Ye PAN aage chal kar bachche ke naam ki investment ya bank se jude kaamon mein maanga ja sakta hai.",
  "This PAN can later be asked for in investments or bank-related work in the child's name.", f"{O}/line_009.wav"),
 ("NB", "और हां, बच्चे का भी एक ही पैन बनता है, एक से ज़्यादा पैन रखना इललीगल है।",
  "Aur haan, bachche ka bhi ek hi PAN banta hai, ek se zyada PAN rakhna illegal hai.",
  "And remember, a child also gets only one PAN; holding more than one PAN is illegal.", f"{O}/line_010.wav"),

 # ---------------------------------------------------------------- documents page
 ("N2", "अब देखते हैं कि डॉक्यूमेंट कौन से लगेंगे।",
  "Ab dekhte hain ki document kaun se lagenge.",
  "Now let's see which documents are needed.", f"{O}/line_011.wav"),
 ("N2", "प्रोटियन की साइट पर डॉक्यूमेंट्स वाला पेज खुल गया है, यहां फॉर्म नाइंटी थ्री की पूरी लिस्ट दी हुई है।",
  "Protean ki site par documents wala page khul gaya hai, yahan Form 93 ki poori list di hui hai.",
  "The documents page on Protean's site is open; it carries the full list for Form 93.", f"{O}/line_012.wav"),
 ("N2", "लिस्ट में सबसे ऊपर आधार कार्ड है, जो आइडेंटिटी और एड्रेस, दोनों का प्रूफ चलता है।",
  "List mein sabse upar Aadhaar card hai, jo identity aur address, donon ka proof chalta hai.",
  "At the top of the list is the Aadhaar card, which works as both identity and address proof.", f"{O}/line_013.wav"),
 ("N2", "डेट ऑफ बर्थ के प्रूफ का एक रूल ध्यान से सुनिए।",
  "Date of birth ke proof ka ek rule dhyan se suniye.",
  "Listen carefully to one rule about proof of date of birth.", f"{O}/line_014.wav"),
 ("N2", "जो बच्चे एक अक्टूबर दो हज़ार तेईस को या उसके बाद पैदा हुए हैं, उनके लिए म्युनिसिपल वाला बर्थ सर्टिफिकेट कंपलसरी है।",
  "Jo bachche 1 October 2023 ko ya uske baad paida hue hain, unke liye municipal wala birth certificate compulsory hai.",
  "For children born on or after 1 October 2023, a birth certificate from the municipal authority is mandatory.", f"{O}/line_015.wav"),
 ("N2", "अब नीचे नोट वन पढ़िए, माइनर के केस में, बच्चे के आधार के साथ, किसी भी पेरेंट या गार्जियन का लिस्ट वाला डॉक्यूमेंट, आइडेंटिटी प्रूफ माना जाता है।",
  "Ab neeche Note 1 padhiye, minor ke case mein, bachche ke Aadhaar ke saath, kisi bhi parent ya guardian ka list wala document, identity proof mana jata hai.",
  "Now read Note 1: for a minor, besides the child's Aadhaar, any listed document of any parent or guardian is treated as proof of identity.", f"{O}/line_016.wav"),
 ("N2", "और नोट थ्री कहता है, वही डॉक्यूमेंट एड्रेस प्रूफ के लिए भी चल जाता है।",
  "Aur Note 3 kehta hai, wahi document address proof ke liye bhi chal jata hai.",
  "And Note 3 says the same document is accepted as proof of address too.", f"{O}/line_017.wav"),
 ("N2", "मतलब बच्चे का आधार, और पेरेंट का आधार या वोटर आईडी, इतने से काम हो जाता है।",
  "Matlab bachche ka Aadhaar, aur parent ka Aadhaar ya voter ID, itne se kaam ho jata hai.",
  "So the child's Aadhaar plus the parent's Aadhaar or voter ID is enough.", f"{O}/line_018.wav"),

 # ---------------------------------------------------------------- documents checklist card
 ("NC", "तो माइनर पैन के लिए डॉक्यूमेंट की लिस्ट छोटी सी है।",
  "To minor PAN ke liye document ki list chhoti si hai.",
  "So the document list for a minor's PAN is a short one.", None),
 ("NC", "बच्चे का आधार, पेरेंट का आइडेंटिटी और एड्रेस प्रूफ, और डेट ऑफ बर्थ का प्रूफ।",
  "Bachche ka Aadhaar, parent ka identity aur address proof, aur date of birth ka proof.",
  "The child's Aadhaar, the parent's identity and address proof, and proof of date of birth.", None),
 ("NC", "और अगर डॉक्यूमेंट पोस्ट से भेज रहे हैं, तो एकनॉलेजमेंट पर दो कलर फोटो भी चिपकानी होती हैं।",
  "Aur agar document post se bhej rahe hain, to acknowledgement par do colour photo bhi chipkani hoti hain.",
  "And if you are posting the documents, two colour photographs have to be affixed on the acknowledgement.", None),

 # ---------------------------------------------------------------- downloads -> form 93 pdf
 ("N3", "अब फॉर्म में पेरेंट की डिटेल कहां भरनी है, वो देख लेते हैं।",
  "Ab form mein parent ki detail kahan bharni hai, wo dekh lete hain.",
  "Now let's see where the parent's details go in the form.", f"{O}/line_019.wav"),
 ("N3", "प्रोटियन के डाउनलोड सेक्शन में, फॉर्म नाइंटी थ्री की ऑफिशियल पीडीएफ मिल जाती है।",
  "Protean ke download section mein, Form 93 ki official PDF mil jaati hai.",
  "Protean's downloads section has the official PDF of Form 93.", f"{O}/line_020.wav"),
 ("N3", "ऑनलाइन भी इसी फॉर्म की डिटेल भरनी होती है, तो एक बार इसका पार्ट ई देख लीजिए।",
  "Online bhi isi form ki detail bharni hoti hai, to ek baar iska Part E dekh lijiye.",
  "Online you fill in the same form's details, so take a look at its Part E.", f"{O}/line_021.wav"),

 # ---------------------------------------------------------------- Part A: name, dob, aadhaar
 ("ND", "अब फॉर्म नाइंटी थ्री को पार्ट बाय पार्ट देख लेते हैं, ताकि कोई स्टेप छूटे नहीं।",
  "Ab Form 93 ko part by part dekh lete hain, taki koi step chhute nahi.",
  "Now let's go through Form 93 part by part, so that no step is missed.", None),
 ("ND", "पार्ट ए में सबसे पहले नाम आता है, फर्स्ट नेम, मिडिल नेम और लास्ट नेम।",
  "Part A mein sabse pehle naam aata hai, first name, middle name aur last name.",
  "Part A starts with the name: first name, middle name and last name.", None),
 ("ND", "उसके नीचे अलग से नेम ऐज़ पर आधार का बॉक्स है, यानी आधार पर जो नाम लिखा है वो।",
  "Uske neeche alag se Name as per Aadhaar ka box hai, yani Aadhaar par jo naam likha hai wo.",
  "Below it there is a separate box for the name as per Aadhaar, the name printed on the Aadhaar.", None),
 ("ND", "ऑफिशियल इंस्ट्रक्शन कहता है, आधार वाला नाम ही पैन कार्ड पर प्रिंट होता है।",
  "Official instruction kehta hai, Aadhaar wala naam hi PAN card par print hota hai.",
  "The official instruction says the Aadhaar name is the one printed on the PAN card.", None),
 ("ND", "नाम के आगे मिस्टर, कुमारी या डॉक्टर जैसा कोई टाइटल मत लिखिए, और शॉर्ट फॉर्म भी मत यूज़ कीजिए।",
  "Naam ke aage Mister, Kumari ya Doctor jaisa koi title mat likhiye, aur short form bhi mat use kijiye.",
  "Don't prefix the name with a title like Mr, Kumari or Dr, and don't use abbreviations either.", None),
 ("ND", "फिर जेंडर, डेट ऑफ बर्थ और आधार नंबर आता है, और ये तीनों बच्चे के ही भरने हैं।",
  "Phir gender, date of birth aur Aadhaar number aata hai, aur ye teenon bachche ke hi bharne hain.",
  "Then come gender, date of birth and Aadhaar number, and all three are the child's.", None),

 # ---------------------------------------------------------------- Part A: addresses
 ("NE", "आगे रेज़िडेंस एड्रेस आता है, और ये कंपलसरी फील्ड है।",
  "Aage residence address aata hai, aur ye compulsory field hai.",
  "Next comes the residence address, and it is a mandatory field.", None),
 ("NE", "माइनर के केस में यहां वही एड्रेस लिखिए, जहां बच्चा पेरेंट के साथ रहता है।",
  "Minor ke case mein yahan wahi address likhiye, jahan bachcha parent ke saath rehta hai.",
  "For a minor, write the address where the child lives with the parent.", None),
 ("NE", "ऑफिस एड्रेस ऑप्शनल है, बच्चे के केस में इसे खाली छोड़ सकते हैं।",
  "Office address optional hai, bachche ke case mein ise khaali chhod sakte hain.",
  "The office address is optional; for a child you can leave it blank.", None),
 ("NE", "हां, अगर ऑफिस एड्रेस को कम्युनिकेशन एड्रेस बनाया, तो उसका प्रूफ देना कंपलसरी हो जाता है।",
  "Haan, agar office address ko communication address banaya, to uska proof dena compulsory ho jata hai.",
  "Yes, if the office address is chosen as the communication address, its proof becomes mandatory.", None),

 # ---------------------------------------------------------------- Part A: status, contact
 ("NF", "इसके बाद रेज़िडेंशियल स्टेटस चुनना है, नॉर्मल केस में रेज़िडेंट।",
  "Iske baad residential status chunna hai, normal case mein Resident.",
  "After that you select the residential status; in a normal case, Resident.", None),
 ("NF", "पासपोर्ट नंबर सिर्फ नॉन रेज़िडेंट वालों के लिए कंपलसरी है।",
  "Passport number sirf non resident walon ke liye compulsory hai.",
  "The passport number is mandatory only for non-residents.", None),
 ("NF", "टी आई एन वाला बॉक्स ऑप्शनल है, इंडिया में रहने वालों को खाली छोड़ना है।",
  "TIN wala box optional hai, India mein rehne walon ko khaali chhodna hai.",
  "The TIN box is optional; people living in India leave it blank.", None),
 ("NF", "और कॉन्टैक्ट डिटेल में मोबाइल नंबर और ईमेल आईडी, दोनों कंपलसरी हैं।",
  "Aur contact detail mein mobile number aur email ID, donon compulsory hain.",
  "And in contact details, both the mobile number and the e-mail id are mandatory.", None),

 # ---------------------------------------------------------------- Part B + C
 ("NG", "पार्ट बी में सोर्स ऑफ इनकम आता है, और कम से कम एक ऑप्शन चुनना कंपलसरी है।",
  "Part B mein source of income aata hai, aur kam se kam ek option chunna compulsory hai.",
  "Part B is the source of income, and at least one option must be selected.", None),
 ("NG", "बच्चे की अपनी कोई इनकम नहीं है, तो नो इनकम वाला ऑप्शन चुन सकते हैं।",
  "Bachche ki apni koi income nahi hai, to No Income wala option chun sakte hain.",
  "If the child has no income of their own, you can select the No Income option.", None),
 ("NG", "पार्ट सी में पेरेंट्स की डिटेल आती है।",
  "Part C mein parents ki detail aati hai.",
  "Part C carries the details of the parents.", None),
 ("NG", "पहले पूछा जाता है कि सिंगल पेरेंट हैं या नहीं, और फिर फादर का नाम भरना होता है।",
  "Pehle poocha jata hai ki single parent hain ya nahi, aur phir father ka naam bharna hota hai.",
  "First it asks whether it is a single-parent case, and then the father's name is filled in.", None),
 ("NG", "इंस्ट्रक्शन क्लियर कहता है, सिंगल पेरेंट वाले केस को छोड़कर, दोनों पेरेंट का नाम देना कंपलसरी है।",
  "Instruction clear kehta hai, single parent wale case ko chhodkar, donon parent ka naam dena compulsory hai.",
  "The instruction says clearly that except in single-parent cases, both parents' names are mandatory.", None),

 # ---------------------------------------------------------------- mother, parent printed, Part D
 ("NH", "अगले पेज पर मदर का नाम और एक काम का ऑप्शन आता है।",
  "Agle page par mother ka naam aur ek kaam ka option aata hai.",
  "On the next page come the mother's name and one useful option.", None),
 ("NH", "आइटम फिफ्टीन में चुनना है कि कार्ड पर फादर का नाम प्रिंट हो या मदर का।",
  "Item 15 mein chunna hai ki card par father ka naam print ho ya mother ka.",
  "In item 15 you choose whether the father's or the mother's name is printed on the card.", None),
 ("NH", "फिर पार्ट डी में ए ओ कोड आता है, यानी एरिया कोड, ए ओ टाइप, रेंज कोड और ए ओ नंबर।",
  "Phir Part D mein AO code aata hai, yani Area Code, AO Type, Range Code aur AO Number.",
  "Then Part D has the AO code: area code, AO type, range code and AO number.", None),
 ("NH", "ये कोड आपके एरिया के असेसिंग ऑफिसर का होता है, और इसे भरना कंपलसरी है।",
  "Ye code aapke area ke Assessing Officer ka hota hai, aur ise bharna compulsory hai.",
  "This code belongs to the assessing officer for your area, and filling it is mandatory.", None),

 # ---------------------------------------------------------------- AO code page (real)
 ("N4", "ए ओ कोड ढूंढने के लिए, पैन सेक्शन में ए ओ कोड्स वाले पेज पर जाइए।",
  "AO code dhoondhne ke liye, PAN section mein AO Codes wale page par jaiye.",
  "To find the AO code, go to the AO Codes page in the PAN section.", None),
 ("N4", "पेज पर ऊपर ही लिखा है, एप्लीकेशन में ए ओ कोड देना कंपलसरी है।",
  "Page par upar hi likha hai, application mein AO code dena compulsory hai.",
  "Right at the top the page says it is mandatory to mention the AO code in the application.", None),
 ("N4", "और साइट ये भी कहती है, ए ओ कोड चुनते वक्त ध्यान रखिए, क्योंकि कोड आपके एरिया के हिसाब से होता है।",
  "Aur site ye bhi kehti hai, AO code chunte waqt dhyan rakhiye, kyunki code aapke area ke hisaab se hota hai.",
  "The site also advises care while selecting the AO code, because it depends on your jurisdiction.", None),
 ("N4", "नीचे रीजन के हिसाब से लिस्ट दी हुई है, जैसे मुंबई रीजन, पुणे रीजन और बाकी रीजन।",
  "Neeche region ke hisaab se list di hui hai, jaise Mumbai region, Pune region aur baaki region.",
  "Below, the lists are given region-wise: Mumbai region, Pune region and the other regions.", None),
 ("N4", "अपनी लिस्ट खोल कर चारों कोड नोट कर लीजिए, और ऑनलाइन फॉर्म में भी ए ओ कोड सर्च करने का ऑप्शन मिल जाता है।",
  "Apni list khol kar chaaron code note kar lijiye, aur online form mein bhi AO code search karne ka option mil jata hai.",
  "Open your list and note all four codes; the online form also gives you an AO code search option.", None),

 # ---------------------------------------------------------------- Part E
 ("NI", "ये रहा फॉर्म नाइंटी थ्री का पार्ट ई, जिसे रिप्रेज़ेंटेटिव असेसी कहते हैं।",
  "Ye raha Form 93 ka Part E, jise Representative Assessee kehte hain.",
  "Here is Part E of Form 93, the Representative Assessee part.", f"{O}/line_022.wav"),
 ("NI", "फॉर्म में क्लियर लिखा है, अगर एप्लीकेंट माइनर है, तो ये पार्ट भरना कंपलसरी है।",
  "Form mein clear likha hai, agar applicant minor hai, to ye part bharna compulsory hai.",
  "The form states clearly that this part is mandatory if the applicant is a minor.", f"{O}/line_023.wav"),
 ("NI", "यहां आता है पेरेंट का फर्स्ट नेम, मिडिल नेम और लास्ट नेम।",
  "Yahan aata hai parent ka first name, middle name aur last name.",
  "Here go the parent's first name, middle name and last name.", f"{O}/line_024.wav"),
 ("NI", "फिर पेरेंट का पैन नंबर, और अगर पैन नहीं है, तो आधार नंबर देना होता है।",
  "Phir parent ka PAN number, aur agar PAN nahi hai, to Aadhaar number dena hota hai.",
  "Then the parent's PAN number, and if there is no PAN, the Aadhaar number.", f"{O}/line_025.wav"),
 ("NI", "उसके बाद पेरेंट का एड्रेस, मोबाइल नंबर और ईमेल आईडी, ये तीनों कंपलसरी हैं।",
  "Uske baad parent ka address, mobile number aur email ID, ye teenon compulsory hain.",
  "After that the parent's address, mobile number and e-mail ID, all three mandatory.", f"{O}/line_026.wav"),
 ("NI", "और नीचे डिक्लेरेशन पर साइन भी पेरेंट ही करते हैं, बच्चे की तरफ से।",
  "Aur neeche declaration par sign bhi parent hi karte hain, bachche ki taraf se.",
  "And the declaration at the bottom is signed by the parent, on behalf of the child.", f"{O}/line_027.wav"),

 # ---------------------------------------------------------------- Part F + G
 ("NJ", "पार्ट एफ में कम्युनिकेशन एड्रेस चुनना होता है, यानी कार्ड कहां भेजा जाए।",
  "Part F mein communication address chunna hota hai, yani card kahan bheja jaye.",
  "In Part F you choose the communication address, that is, where the card is to be sent.", None),
 ("NJ", "माइनर के केस में यहां रिप्रेज़ेंटेटिव असेसी का एड्रेस भी चुन सकते हैं।",
  "Minor ke case mein yahan Representative Assessee ka address bhi chun sakte hain.",
  "For a minor you can also choose the Representative Assessee's address here.", None),
 ("NJ", "पार्ट जी डिक्लेरेशन है, और इसे एप्लीकेंट की तरफ से रिप्रेज़ेंटेटिव असेसी साइन करते हैं।",
  "Part G declaration hai, aur ise applicant ki taraf se Representative Assessee sign karte hain.",
  "Part G is the declaration, signed by the Representative Assessee on behalf of the applicant.", None),
 ("NJ", "आइटम ट्वेंटी थ्री में टिक करना है कि बच्चे का कौन कौन सा प्रूफ लगाया है, आइडेंटिटी, एड्रेस और डेट ऑफ बर्थ।",
  "Item 23 mein tick karna hai ki bachche ka kaun kaun sa proof lagaya hai, identity, address aur date of birth.",
  "In item 23 you tick which proofs of the child are enclosed: identity, address and date of birth.", None),
 ("NJ", "और आइटम ट्वेंटी फोर में रिप्रेज़ेंटेटिव असेसी के आइडेंटिटी और एड्रेस प्रूफ का टिक लगता है।",
  "Aur item 24 mein Representative Assessee ke identity aur address proof ka tick lagta hai.",
  "And item 24 is for the Representative Assessee's identity and address proof.", None),

 # ---------------------------------------------------------------- online application page (real)
 ("N5", "अब ऑनलाइन एप्लीकेशन वाला पेज खोलते हैं।",
  "Ab online application wala page kholte hain.",
  "Now let's open the online application page.", f"{O}/line_028.wav"),
 ("N5", "प्रोटियन की ऑनलाइन सर्विसेज़ पर, न्यू पैन एप्लीकेशन का पहला पेज ऐसा दिखता है।",
  "Protean ki online services par, new PAN application ka pehla page aisa dikhta hai.",
  "This is the first page of a new PAN application on Protean's online services.", f"{O}/line_029.wav"),
 ("N5", "एप्लीकेशन टाइप में फॉर्म नाइंटी थ्री चुनिए, ये इंडियन सिटिज़न के लिए है।",
  "Application type mein Form 93 chuniye, ye Indian citizen ke liye hai.",
  "In Application Type pick Form 93; it is for Indian citizens.", f"{O}/line_030.wav"),
 ("N5", "कैटेगरी में इंडिविजुअल चुनना है, क्योंकि पैन बच्चे के नाम पर बन रहा है।",
  "Category mein Individual chunna hai, kyunki PAN bachche ke naam par ban raha hai.",
  "In Category pick Individual, because the PAN is in the child's name.", None),
 ("N5", "नाम वाले बॉक्स में बच्चे का नाम भरिए, पेरेंट का नहीं।",
  "Naam wale box mein bachche ka naam bhariye, parent ka nahi.",
  "In the name boxes enter the child's name, not the parent's.", f"{O}/line_031.wav"),
 ("N5", "नाम बिल्कुल वैसा ही लिखिए, जैसा बच्चे के आधार पर लिखा है।",
  "Naam bilkul waisa hi likhiye, jaisa bachche ke Aadhaar par likha hai.",
  "Write the name exactly as it appears on the child's Aadhaar.", f"{O}/line_032.wav"),
 ("N5", "डेट ऑफ बर्थ में भी बच्चे की ही डेट ऑफ बर्थ डालिए।",
  "Date of birth mein bhi bachche ki hi date of birth daaliye.",
  "In date of birth, enter the child's date of birth.", f"{O}/line_033.wav"),
 ("N5", "ईमेल और मोबाइल नंबर यहां पेरेंट का देना बेहतर है, क्योंकि टोकन नंबर और सारे अपडेट इसी पर आएंगे।",
  "Email aur mobile number yahan parent ka dena behtar hai, kyunki token number aur saare update isi par aayenge.",
  "It's better to give the parent's e-mail and mobile here, because the token number and all updates come to them.", f"{O}/line_034.wav"),
 ("N5", "नीचे कंसेंट वाला बॉक्स टिक कीजिए।",
  "Neeche consent wala box tick kijiye.",
  "Tick the consent box below.", f"{O}/line_035.wav"),
 ("N5", "फिर कैप्चा वाला स्टेप पूरा कीजिए।",
  "Phir captcha wala step poora kijiye.",
  "Then complete the captcha step.", f"{O}/line_036.wav"),
 ("N5", "सबमिट से पहले सारी डिटेल एक बार दोबारा चेक कर लीजिए, क्योंकि आगे यही डेटा फॉर्म में जाता है।",
  "Submit se pehle saari detail ek baar dobara check kar lijiye, kyunki aage yahi data form mein jata hai.",
  "Before submitting, check every detail once more, because this data carries into the form.", None),
 ("N5", "और सबमिट करते ही स्क्रीन पर टोकन नंबर आ जाता है, जिससे फॉर्म बाद में भी पूरा कर सकते हैं।",
  "Aur submit karte hi screen par token number aa jata hai, jisse form baad mein bhi poora kar sakte hain.",
  "As soon as you submit, a token number appears on screen, with which you can finish the form later.", f"{O}/line_037.wav"),
 ("N5", "यहां हम फॉर्म सबमिट नहीं कर रहे, बस आपको दिखा रहे हैं कि बटन कहां है।",
  "Yahan hum form submit nahi kar rahe, bas aapko dikha rahe hain ki button kahan hai.",
  "We are not submitting the form here; we are only showing you where the button is.", f"{O}/line_038.wav"),

 # ---------------------------------------------------------------- after submit card
 ("NK", "सबमिट करने के बाद क्या होता है, ये भी समझ लीजिए।",
  "Submit karne ke baad kya hota hai, ye bhi samajh lijiye.",
  "Let's also understand what happens after you submit.", None),
 ("NK", "स्क्रीन पर एक टोकन नंबर आता है, और वही टोकन नंबर ईमेल पर भी चला जाता है।",
  "Screen par ek token number aata hai, aur wahi token number email par bhi chala jata hai.",
  "A token number appears on screen, and the same token number is also sent to your e-mail.", None),
 ("NK", "टोकन नंबर से फॉर्म सेव करके, बाद में भी एडिट कर सकते हैं, एक ही बार में भरना कंपलसरी नहीं है।",
  "Token number se form save karke, baad mein bhi edit kar sakte hain, ek hi baar mein bharna compulsory nahi hai.",
  "With the token number you can save the form and edit it later; you don't have to finish it in one go.", None),
 ("NK", "इसके बाद पूरा फॉर्म भरना है, वही पार्ट जो अभी हमने एक एक करके देखे।",
  "Iske baad poora form bharna hai, wahi part jo abhi humne ek ek karke dekhe.",
  "After that you fill the whole form, the same parts we just went through one by one.", None),
 ("NK", "फॉर्म में चार ऑप्शन मिलते हैं, कि डॉक्यूमेंट कैसे भेजने हैं।",
  "Form mein chaar option milte hain, ki document kaise bhejne hain.",
  "The form gives you four options for how to submit the documents.", None),
 ("NK", "ई के वाई सी और ई साइन, स्कैन इमेज ई साइन के साथ, स्कैन इमेज डी एस सी के साथ, या फिर डॉक्यूमेंट पोस्ट से भेजना।",
  "e-KYC aur e-Sign, scan image e-Sign ke saath, scan image DSC ke saath, ya phir document post se bhejna.",
  "e-KYC and e-Sign, scanned images with e-Sign, scanned images with DSC, or posting the documents.", None),

 # ---------------------------------------------------------------- fees (real)
 ("N6", "अब फीस की बात कर लेते हैं।",
  "Ab fees ki baat kar lete hain.",
  "Now let's talk about the fee.", f"{O}/line_039.wav"),
 ("N6", "प्रोटियन के इंट्रोडक्शन पेज पर पूरी फीस लिस्ट दी हुई है, और ये सारी फीस टैक्स के साथ है।",
  "Protean ke introduction page par poori fees list di hui hai, aur ye saari fees tax ke saath hai.",
  "The introduction page on Protean carries the full fee list, and all these fees include taxes.", f"{O}/line_040.wav"),
 ("N6", "फिजिकल पैन कार्ड इंडिया के एड्रेस पर चाहिए, और डॉक्यूमेंट पोस्ट से भेज रहे हैं, तो फीस एक सौ सात रुपये है।",
  "Physical PAN card India ke address par chahiye, aur document post se bhej rahe hain, to fees ek sau saat rupaye hai.",
  "If you want the physical PAN card at an Indian address and are posting the documents, the fee is one hundred and seven rupees.", f"{O}/line_041.wav"),
 ("N6", "और पेपरलेस मोड में, जहां डॉक्यूमेंट ऑनलाइन ही चले जाते हैं, वही फीस एक सौ एक रुपये है।",
  "Aur paperless mode mein, jahan document online hi chale jate hain, wahi fees ek sau ek rupaye hai.",
  "And in paperless mode, where the documents go online, the same fee is one hundred and one rupees.", f"{O}/line_042.wav"),
 ("N6", "कार्ड नहीं चाहिए, बस ई पैन चाहिए, तो फीस और कम, बहत्तर या छियासठ रुपये है।",
  "Card nahi chahiye, bas e-PAN chahiye, to fees aur kam, bahattar ya chhiyasath rupaye hai.",
  "If you don't want the card and only want the e-PAN, the fee is lower: seventy-two or sixty-six rupees.", f"{O}/line_043.wav"),
 ("N6", "और कार्ड आने में नॉर्मली दो हफ्ते लगते हैं।",
  "Aur card aane mein normally do hafte lagte hain.",
  "And the card normally takes two weeks to arrive.", f"{O}/line_044.wav"),

 # ---------------------------------------------------------------- acknowledgement / posting
 ("NL", "पेमेंट होते ही एकनॉलेजमेंट स्क्रीन आती है, जिसे सेव और प्रिंट कर लेना है।",
  "Payment hote hi acknowledgement screen aati hai, jise save aur print kar lena hai.",
  "As soon as the payment goes through, an acknowledgement screen appears; save and print it.", None),
 ("NL", "यही एकनॉलेजमेंट पीडीएफ में ईमेल पर भी आ जाता है।",
  "Yahi acknowledgement PDF mein email par bhi aa jata hai.",
  "The same acknowledgement also reaches your e-mail as a PDF.", None),
 ("NL", "पेपरलेस मोड चुना है, तो पोस्ट से कुछ भी भेजना नहीं पड़ता।",
  "Paperless mode chuna hai, to post se kuchh bhi bhejna nahi padta.",
  "If you chose a paperless mode, nothing has to be posted at all.", None),
 ("NL", "और फिजिकल मोड में, साइन किया हुआ एकनॉलेजमेंट, फोटो और प्रूफ प्रोटियन के पुणे वाले ऑफिस भेजने होते हैं।",
  "Aur physical mode mein, sign kiya hua acknowledgement, photo aur proof Protean ke Pune wale office bhejne hote hain.",
  "In physical mode, the signed acknowledgement, photographs and proofs go to Protean's Pune office.", None),
 ("NL", "लिफाफे के ऊपर एप्लीकेशन फॉर पैन और एकनॉलेजमेंट नंबर लिखना होता है।",
  "Lifafe ke upar Application for PAN aur acknowledgement number likhna hota hai.",
  "The envelope has to be superscribed with Application for PAN and the acknowledgement number.", None),
 ("NL", "और ये सब ऑनलाइन एप्लीकेशन के पंद्रह दिन के अंदर प्रोटियन तक पहुंच जाना चाहिए।",
  "Aur ye sab online application ke pandrah din ke andar Protean tak pahunch jana chahiye.",
  "And all of it must reach Protean within fifteen days of the online application.", None),

 # ---------------------------------------------------------------- status (real)
 ("N7", "एप्लीकेशन के बाद स्टेटस भी इसी साइट से चेक कर सकते हैं।",
  "Application ke baad status bhi isi site se check kar sakte hain.",
  "After applying, you can check the status on the same site.", None),
 ("N7", "ट्रैक योर पैन एप्लीकेशन स्टेटस वाला पेज कुछ ऐसा दिखता है।",
  "Track your PAN application status wala page kuchh aisa dikhta hai.",
  "The track your PAN application status page looks like this.", None),
 ("N7", "एप्लीकेशन टाइप में पैन न्यू ऑर चेंज रिक्वेस्ट चुनिए, और एकनॉलेजमेंट नंबर डालिए।",
  "Application type mein PAN New or Change Request chuniye, aur acknowledgement number daaliye.",
  "In Application Type choose PAN New or Change Request, and enter the acknowledgement number.", None),
 ("N7", "नीचे कैप्चा भर कर सबमिट करते ही, एप्लीकेशन का स्टेटस स्क्रीन पर आ जाता है।",
  "Neeche captcha bhar kar submit karte hi, application ka status screen par aa jata hai.",
  "Fill the captcha below and submit, and the application status appears on screen.", None),

 # ---------------------------------------------------------------- common queries
 ("NM", "अब कुछ सवाल, जो इस टॉपिक पर सबसे ज़्यादा पूछे जाते हैं।",
  "Ab kuchh sawal, jo is topic par sabse zyada pooche jate hain.",
  "Now a few questions that come up the most on this topic.", None),
 ("NM", "माइनर के पैन कार्ड पर फोटो और सिग्नेचर प्रिंट नहीं होते, फोटो की जगह माइनर लिखा आता है।",
  "Minor ke PAN card par photo aur signature print nahi hote, photo ki jagah Minor likha aata hai.",
  "A minor's PAN card carries no photograph and no signature; the word Minor is printed where the photo goes.", f"{O}/line_046.wav"),
 ("NM", "और जब बच्चा अठारह साल का हो जाए, तो फोटो और सिग्नेचर जुड़वाने के लिए अपडेट करवाना होता है।",
  "Aur jab bachcha 18 saal ka ho jaye, to photo aur signature judwane ke liye update karwana hota hai.",
  "And when the child turns 18, the PAN has to be updated to add the photograph and signature.", f"{O}/line_047.wav"),
 ("NM", "पेरेंट का आइडेंटिटी प्रूफ और एड्रेस प्रूफ भी साथ में देना कंपलसरी है।",
  "Parent ka identity proof aur address proof bhi saath mein dena compulsory hai.",
  "The parent's identity proof and address proof must also be given.", f"{O}/line_048.wav"),
 ("NM", "और फॉर्म में माता और पिता, दोनों के नाम भरने होते हैं, सिंगल पेरेंट वाले केस को छोड़कर।",
  "Aur form mein mata aur pita, donon ke naam bharne hote hain, single parent wale case ko chhodkar.",
  "And both the mother's and the father's names have to be filled in the form, except in single-parent cases.", f"{O}/line_049.wav"),
 ("NM", "बच्चे की अपनी इनकम नहीं है, तब भी पैन बन जाता है, फॉर्म में नो इनकम का ऑप्शन दिया हुआ है।",
  "Bachche ki apni income nahi hai, tab bhi PAN ban jata hai, form mein No Income ka option diya hua hai.",
  "A child with no income of their own still gets a PAN; the form has a No Income option.", None),
 ("NM", "और आधार, जिसके पास है, उसके लिए कोट करना कंपलसरी है, इसलिए बच्चे का आधार पहले बनवा लीजिए।",
  "Aur Aadhaar, jiske paas hai, uske liye quote karna compulsory hai, isliye bachche ka Aadhaar pehle banwa lijiye.",
  "And anyone who has an Aadhaar must quote it, so get the child's Aadhaar made first.", None),

 # ---------------------------------------------------------------- recap + outro
 ("NN", "तो दोस्तों, ऐसे आप अपने बच्चे का पैन कार्ड घर बैठे अप्लाई कर सकते हैं।",
  "To doston, aise aap apne bachche ka PAN card ghar baithe apply kar sakte hain.",
  "So friends, this is how you can apply for your child's PAN card from home.", f"{O}/line_050.wav"),
 ("NN", "करेक्शन, स्टेटस चेक, ई पैन डाउनलोड और रीप्रिंट के वीडियो भी चैनल पर हैं, लिंक डिस्क्रिप्शन में मिल जाएगा।",
  "Correction, status check, e-PAN download aur reprint ke video bhi channel par hain, link description mein mil jayega.",
  "The correction, status check, e-PAN download and reprint videos are on the channel too; the links are in the description.", f"{O}/line_051.wav"),
 ("NN", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
  "Video achha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
  "If you liked the video, please like and share, and subscribe to Service Queries. Thank you!", "voice_dlf/line_045.wav"),
]

out, new, k = [], [], 0
for seg, d, h, e, wav in L:
    if wav is None:
        k += 1
        wav = f"{V}/line_{k:03d}.wav"
        new.append(d)
    out.append([seg, d, h, e, wav])
json.dump(out, open(f"{HERE}/script_mf.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(new) + "\n")
segs = []
for s, *_ in out:
    if not segs or segs[-1][0] != s:
        segs.append([s, 0])
    segs[-1][1] += 1
print(len(out), "lines,", len(new), "new |", " ".join(f"{s}{n}" for s, n in segs))
