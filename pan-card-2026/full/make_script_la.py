"""Script for the long "PAN-Aadhaar Link + Link Status" video.
   Writes script_la.json and a TTS text file that holds ONLY the new lines.
   python3 make_script_la.py [tts_text_file_for_new_lines]

Every fact below is taken from the Income Tax Department's own e-Filing portal, read
12 December 2026. Nothing else is stated in the video.

 - Link Aadhaar - User Manual
   (incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/link-aadhaar-um)
   1. Overview - "As per the provisions of section 139AA of Income Tax Act,1961 or section 262
      of Income Tax Act,2025 it is mandatory to link PAN with Aadhaar." For new applicants of
      PAN card the Aadhaar PAN linking is done automatically during the application stage. For
      existing PAN holders who were allotted PAN on or before 01-07-2017 it is mandatory to
      link PAN with Aadhaar. The Link Aadhaar service is available to individual taxpayers
      (both registered and unregistered) on the e-Filing portal. If you do not link your PAN
      with Aadhaar, your PAN will become inoperative; people who fall under the exempted
      category will not be subject to the effects of PAN becoming inoperative. Two main steps:
      (1) payment of Aadhaar PAN link fee on the e-filing portal (under minor head 500 within
      the major head 0021 in a single challan), (2) link Aadhaar with PAN on the e-filing
      portal. Post linking, the status can be checked with the link Aadhaar status
      functionality.
   2. Prerequisites - valid PAN, Aadhaar number, valid mobile number.
   3. Payment of the fee - Step 1 e-Filing home page, 'Link Aadhaar' in Quick Links (or, after
      login, 'Link Aadhaar' in the Profile section); Step 2 Continue in the 'Link Aadhar'
      section; Step 3 enter PAN and Aadhaar number and Validate; Step 4 'Continue to Pay
      Through e-Pay Tax'; Step 5 select Applicable Income Tax Act, 2025 and Continue; Step 6
      enter PAN, confirm PAN and any valid mobile number to receive OTP; Step 7 post OTP
      verification you are redirected to the e-Pay Tax page, Continue; Step 8 Proceed in the
      'Income Tax' tile; Step 9 select the relevant Tax Year, Type of Payment as Other Receipts
      (500), Sub type of Payment (Fee for delay in Linking Pan with Aadhaar) and Continue;
      Step 10 the applicable amount is pre-filled against Others, Continue. The challan is then
      generated; on the next screen the mode of payment is selected and the bank website opens.
   4. Submitting the link request after the fee is paid - can be done post-login or pre-login.
      Post login: Dashboard, Profile section, 'Link Aadhaar to PAN', click 'Link Aadhaar' (or
      'Link Aadhaar' in the personal details section); then enter the Aadhaar number and
      Validate. Pre-login: Step 1 'Link Aadhaar' under Quick Links; Step 2 Continue in the
      Link Aadhaar section; Step 3 enter PAN and Aadhaar and Validate - if the fee has been
      paid the payment details are verified, click Continue; Step 4 enter the mandatory details
      and click 'Link Aadhaar'; Step 5 enter the 6-digit OTP received on the mobile number
      given in the previous step and Validate; Step 6 the request for link of Aadhaar has been
      submitted successfully and the status can be checked.
      Scenario 1 - if the payment details are not verified, a pop-up 'Payments details not
      found' is shown and 'Continue To Pay Through e-Pay Tax' has to be used, because paying
      the fee is a pre-requisite for submitting the request. Note: if the fee has already been
      paid, wait for 4-5 working days and then submit the request. Note: please ensure you link
      your correct Aadhaar with your PAN.
      Scenario 2 - PAN already linked with the Aadhaar or with some other Aadhaar: the
      Jurisdictional Assessing Officer has to be contacted with a request for delinking. The
      JAO's contact details are at the Know Your AO service (pre-login) or My Profile,
      jurisdiction details (post login).
      Scenario 3 - if the challan is paid and the details are verified, the pop-up reads 'Your
      payment details are verified'; Continue, enter the required details, click 'Link Aadhaar'
      and the request is submitted.
   5. View Link Aadhaar Status (pre-login) - Step 1 on the home page, under 'Quick Links',
      click 'Link Aadhaar/View Status'; Step 2 Continue in the 'View Status' tile; Step 3 enter
      PAN and Aadhaar number and click 'View Link Aadhaar Status'. On successful validation a
      message is displayed; the manual shows the message for a link in progress and for a
      successful link.
   6. View Link Aadhaar Status (post-login) - Step 1 after login, on the Dashboard, click
      'Link Aadhaar'; Step 2 or go to 'My Profile', 'Link Aadhaar Status' (if the Aadhaar is
      already linked the Aadhaar number is displayed). Notes: if the validation fails, click
      'Link Aadhaar' on the Status page and repeat the steps; if the request is pending with
      UIDAI for validation the status has to be checked later; the Jurisdictional AO has to be
      contacted for delinking if the Aadhaar is linked with some other PAN or the PAN is linked
      with some other Aadhaar.

 - Link Aadhaar - FAQ (same Help Centre page, FAQ tab), six questions:
   1. Who needs to link Aadhaar and PAN? - As per Section 139AA(2A) of the Income-tax Act,
      1961, every individual who was allotted a PAN as on 1st July 2017 and is eligible to
      obtain Aadhaar is required to intimate their Aadhaar number in the prescribed manner.
      Initially PAN was liable to become inoperative if not linked by 30th June 2023; the
      deadline was later extended to 31st May 2024, subject to payment of a prescribed fee of
      Rs 1,000 for delayed linkage. Subsequent relief (Notification No. 26/2025 dated 3rd April
      2025): a special extension for individuals who were allotted PAN on the basis of an
      Aadhaar Enrolment ID - such individuals have to complete the linkage using their actual
      Aadhaar number on or before 31st December 2025, failing which the PAN shall become
      inoperative with effect from 1st January 2026. Individuals covered under the notified
      exempted categories are not impacted. The provision of obtaining PAN with an Aadhaar
      enrolment ID was discontinued from 1 October 2024 as announced in the Union Budget 2025,
      and the CBDT is requiring all such PAN holders to update their records.
   2. For whom is Aadhaar-PAN linkage not compulsory? - any individual residing in the States
      of Assam, Jammu and Kashmir and Meghalaya; a non-resident as per the Income-tax Act,
      1961; of the age of eighty years or more at any time during the previous year; or not a
      citizen of India. The exemptions are subject to modification by later notifications
      (Department of Revenue Notification No 37/2017 dated 11th May 2017). A user in any of
      these categories who voluntarily wants to link has to pay the specified fee.
   3. How to link Aadhaar and PAN? - both registered and unregistered users can link on the
      e-filing portal, even without logging in, using the quick link 'Link Aadhaar' on the
      home page.
   4. What will happen if I don't link Aadhaar and PAN? - the PAN becomes inoperative and the
      consequences are: no refund of any amount of tax shall be made; no interest shall be
      payable on such refund for that period; tax deductible at source shall be deducted at the
      higher rate under section 206AA; tax collectible at source shall be collected at the
      higher rate under section 206CC. (Circular No. 03 of 2023 dated 28th March 2023 and
      Notification No. 26/2025 dated 3rd April 2025.)
   5. Mismatch in name / phone number / date of birth - correct the details in either the PAN
      or the Aadhaar database so that both match. Name in PAN: Protean or UTIITSL; name in
      Aadhaar: UIDAI (a mail can also be sent to the UIDAI helpdesk asking for data extraction
      for the Aadhaar number). If the linking request still fails, biometric based
      authentication at the dedicated centres of the PAN service providers (Protean and
      UTIITSL) is advised - carry the PAN, the Aadhaar, the fee paid challan copy of Rs 1,000
      and pay the requisite biometric authentication charge at the centre.
   6. What should I do if my PAN becomes inoperative? - these consequences take effect from 1st
      July 2023 and continue till the PAN becomes operative; a fee of one thousand rupees will
      continue to apply to make the PAN operative by intimating the Aadhaar number.

Not stated anywhere official, so NOT in the video: how many days the linking takes, whether the
fee is refunded, what happens to an ITR filed with an inoperative PAN, any helpline number.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_laf"

# [segment, devanagari (TTS), hinglish, english (card text / SRT), wav or None]
L = [
 # ---------------------------------------------------------------- LA  opening card
 ("LA", "क्या आपका पैन कार्ड आधार से लिंक है? अगर नहीं, तो पैन इनऑपरेटिव हो जाता है।",
  "Kya aapka PAN card Aadhaar se link hai? Agar nahin, to PAN inoperative ho jata hai.",
  "Is your PAN linked with Aadhaar? If it is not, the PAN becomes inoperative.", None),
 ("LA", "इस वीडियो में हम इनकम टैक्स के ई फाइलिंग पोर्टल पर पूरा प्रोसेस देखेंगे।",
  "Is video mein hum Income Tax ke e-Filing portal par poora process dekhenge.",
  "In this video we go through the whole process on the Income Tax e-Filing portal.", None),
 ("LA", "लिंक कैसे करें, फीस कितनी है, कौन एग्ज़ेम्प्ट है, और स्टेटस कैसे चेक करें।",
  "Link kaise karein, fees kitni hai, kaun exempt hai, aur status kaise check karein.",
  "How to link, what the fee is, who is exempt, and how to check the status.", None),
 ("LA", "सारी बात डिपार्टमेंट के अपने यूज़र मैनुअल और एफ ए क्यू से ही बताई गई है।",
  "Saari baat department ke apne user manual aur FAQ se hi batayi gayi hai.",
  "Everything here comes from the department's own user manual and FAQ.", None),
 # ---------------------------------------------------------------- L1  home page
 ("L1", "सबसे पहले ब्राउज़र में इनकम टैक्स का ई फाइलिंग पोर्टल खोलिए।",
  "Sabse pehle browser mein Income Tax ka e-Filing portal kholiye.",
  "First, open the Income Tax e-Filing portal in your browser.", None),
 ("L1", "होम पेज पर नीचे की तरफ क्विक लिंक्स का बॉक्स मिलेगा।",
  "Home page par neeche ki taraf Quick Links ka box milega.",
  "On the home page, lower down, you will find the Quick Links box.", None),
 ("L1", "इसी में लिंक आधार स्लैश व्यू स्टेटस का लिंक है। यहीं से दोनों काम होते हैं।",
  "Isi mein Link Aadhaar slash View Status ka link hai. Yahin se dono kaam hote hain.",
  "Inside it is the 'Link Aadhaar/View Status' link. Both jobs start from here.", None),
 ("L1", "खास बात ये है कि लॉगिन किए बिना भी ये सर्विस यूज़ कर सकते हैं।",
  "Khaas baat ye hai ki login kiye bina bhi ye service use kar sakte hain.",
  "The good part is that you can use this service without logging in.", None),
 # ---------------------------------------------------------------- LB  why it is compulsory
 ("LB", "अब समझिए कि ये लिंकिंग कंपलसरी क्यों है।",
  "Ab samajhiye ki ye linking compulsory kyon hai.",
  "Now let us see why this linking is compulsory.", None),
 ("LB", "मैनुअल कहता है, इनकम टैक्स एक्ट उन्नीस सौ इकसठ के सेक्शन एक सौ उनतालीस डबल ए के मुताबिक,",
  "Manual kehta hai, Income Tax Act 1961 ke section 139AA ke mutabik,",
  "The manual says that under section 139AA of the Income Tax Act, 1961,", None),
 ("LB", "या इनकम टैक्स एक्ट दो हज़ार पच्चीस के सेक्शन दो सौ बासठ के मुताबिक, पैन को आधार से लिंक करना कंपलसरी है।",
  "ya Income Tax Act 2025 ke section 262 ke mutabik, PAN ko Aadhaar se link karna compulsory hai.",
  "or section 262 of the Income Tax Act, 2025, linking PAN with Aadhaar is mandatory.", None),
 ("LB", "नए पैन अप्लिकेशन में ये लिंकिंग अप्लाई करते वक्त अपने आप हो जाती है।",
  "Naye PAN application mein ye linking apply karte waqt apne aap ho jaati hai.",
  "For new PAN applications the linking is done automatically at the application stage.", None),
 ("LB", "लेकिन जिन लोगों को पैन एक जुलाई दो हज़ार सत्रह या उससे पहले मिला था, उन्हें खुद लिंक करना कंपलसरी है।",
  "Lekin jin logon ko PAN 1 July 2017 ya usse pehle mila tha, unhein khud link karna compulsory hai.",
  "But holders who were allotted PAN on or before 01-07-2017 must link it themselves.", None),
 ("LB", "ये सर्विस इंडिविजुअल टैक्सपेयर के लिए है, रजिस्टर्ड और अनरजिस्टर्ड, दोनों के लिए।",
  "Ye service individual taxpayer ke liye hai, registered aur unregistered, dono ke liye.",
  "The service is for individual taxpayers, both registered and unregistered.", None),
 # ---------------------------------------------------------------- L2  help centre page
 ("L2", "अब डिपार्टमेंट का हेल्प पेज खोलते हैं, जहां इसी सर्विस की पूरी डिटेल है।",
  "Ab department ka help page kholte hain, jahan isi service ki poori detail hai.",
  "Now we open the department's help page for this service.", None),
 ("L2", "पेज का नाम है लिंक आधार, और नीचे टैगलाइन है, सिंप्लिफाई योर टैक्स जर्नी।",
  "Page ka naam hai Link Aadhaar, aur neeche tagline hai, Simplify Your Tax Journey.",
  "The page is titled 'Link Aadhaar', with the tagline 'Simplify Your Tax Journey'.", None),
 ("L2", "यहां तीन टैब हैं। वीडियोज़, एफ ए क्यू, और यूज़र मैनुअल।",
  "Yahan teen tab hain. Videos, FAQ, aur User Manual.",
  "There are three tabs here: Videos, FAQ and User Manual.", None),
 ("L2", "वीडियोज़ में डिपार्टमेंट के अपने वीडियो हैं, एफ ए क्यू में सवाल जवाब हैं,",
  "Videos mein department ke apne video hain, FAQ mein sawaal jawaab hain,",
  "Videos has the department's own videos, FAQ has the questions and answers,", None),
 ("L2", "और यूज़र मैनुअल में हर स्टेप का स्क्रीनशॉट के साथ पूरा गाइड है।",
  "aur User Manual mein har step ka screenshot ke saath poora guide hai.",
  "and User Manual has the full step-by-step guide with screenshots.", None),
 # ---------------------------------------------------------------- L3  FAQ tab
 ("L3", "पहले एफ ए क्यू टैब देखते हैं। इसमें छह सवाल हैं।",
  "Pehle FAQ tab dekhte hain. Isme chhe sawaal hain.",
  "Let us open the FAQ tab first. It has six questions.", None),
 ("L3", "पहला सवाल, लिंक किसे करना है। जवाब में सेक्शन एक सौ उनतालीस डबल ए टू ए का हवाला है।",
  "Pehla sawaal, link kise karna hai. Jawaab mein section 139AA(2A) ka hawala hai.",
  "Question one: who needs to link. The answer cites section 139AA(2A).", None),
 ("L3", "जिस भी इंडिविजुअल को एक जुलाई दो हज़ार सत्रह तक पैन मिला था और जो आधार ले सकता है,",
  "Jis bhi individual ko 1 July 2017 tak PAN mila tha aur jo Aadhaar le sakta hai,",
  "Every individual who was allotted a PAN as on 1st July 2017 and is eligible for Aadhaar", None),
 ("L3", "उसे अपना आधार नंबर डिपार्टमेंट को इंटिमेट करना है।",
  "use apna Aadhaar number department ko intimate karna hai.",
  "has to intimate their Aadhaar number in the prescribed manner.", None),
 ("L3", "इसी जवाब में डेट्स भी लिखी हैं। पहले तीस जून दो हज़ार तेईस की डेडलाइन थी,",
  "Isi jawaab mein dates bhi likhi hain. Pehle 30 June 2023 ki deadline thi,",
  "The same answer gives the dates: the first deadline was 30th June 2023,", None),
 ("L3", "जो बाद में इकतीस मई दो हज़ार चौबीस तक बढ़ा दी गई, एक हज़ार रुपए फीस के साथ।",
  "jo baad mein 31 May 2024 tak badha di gayi, ek hazaar rupee fees ke saath.",
  "later extended to 31st May 2024, subject to a prescribed fee of Rs 1,000.", None),
 ("L3", "दूसरा सवाल बताता है कि किन लोगों के लिए ये लिंकिंग कंपलसरी नहीं है। ये हम कार्ड पर देखेंगे।",
  "Doosra sawaal batata hai ki kin logon ke liye ye linking compulsory nahin hai. Ye hum card par dekhenge.",
  "Question two lists who is not required to link. We will see that on a card.", None),
 ("L3", "तीसरा सवाल, लिंक कैसे करें। जवाब, रजिस्टर्ड और अनरजिस्टर्ड यूज़र, दोनों लॉगिन के बिना कर सकते हैं।",
  "Teesra sawaal, link kaise karein. Jawaab, registered aur unregistered user, dono login ke bina kar sakte hain.",
  "Question three: how to link. Both registered and unregistered users can, even without logging in.", None),
 ("L3", "चौथा सवाल, लिंक न करें तो क्या होगा। पैन इनऑपरेटिव हो जाएगा।",
  "Chautha sawaal, link na karein to kya hoga. PAN inoperative ho jayega.",
  "Question four: what if you do not link. The PAN becomes inoperative.", None),
 # ---------------------------------------------------------------- LC  exempted categories
 ("LC", "अब वो लिस्ट, जिनके लिए आधार पैन लिंकिंग कंपलसरी नहीं है।",
  "Ab wo list, jinke liye Aadhaar PAN linking compulsory nahin hai.",
  "Now the list of people for whom Aadhaar-PAN linkage is not compulsory.", None),
 ("LC", "पहला, जो असम, जम्मू एंड कश्मीर और मेघालय में रहते हैं।",
  "Pehla, jo Assam, Jammu and Kashmir aur Meghalaya mein rehte hain.",
  "First, anyone residing in the States of Assam, Jammu and Kashmir, and Meghalaya.", None),
 ("LC", "दूसरा, जो इनकम टैक्स एक्ट के हिसाब से नॉन रेज़िडेंट हैं।",
  "Doosra, jo Income Tax Act ke hisaab se non-resident hain.",
  "Second, a non-resident as per the Income-tax Act, 1961.", None),
 ("LC", "तीसरा, जिनकी उमर पिछले साल में कभी भी अस्सी साल या उससे ज़्यादा रही हो।",
  "Teesra, jinki umar pichhle saal mein kabhi bhi assi saal ya usse zyada rahi ho.",
  "Third, anyone of the age of eighty years or more at any time during the previous year.", None),
 ("LC", "और चौथा, जो इंडिया के सिटिज़न नहीं हैं।",
  "Aur chautha, jo India ke citizen nahin hain.",
  "And fourth, anyone who is not a citizen of India.", None),
 ("LC", "एक बात नोट कीजिए। ये एग्ज़ेम्पशन आगे के नोटिफिकेशन से चेंज भी हो सकते हैं।",
  "Ek baat note kijiye. Ye exemption aage ke notification se change bhi ho sakte hain.",
  "Note that these exemptions are subject to modification by later notifications.", None),
 ("LC", "और अगर इनमें से कोई खुद से लिंक करना चाहे, तो उसे भी बताई गई फीस देनी पड़ेगी।",
  "Aur agar inmein se koi khud se link karna chahe, to use bhi batayi gayi fees deni padegi.",
  "And if someone in these categories links voluntarily, the specified fee still applies.", None),
 # ---------------------------------------------------------------- LD  inoperative PAN
 ("LD", "अब सबसे काम की बात। पैन इनऑपरेटिव होने पर क्या होता है।",
  "Ab sabse kaam ki baat. PAN inoperative hone par kya hota hai.",
  "Now the important part: what happens when a PAN becomes inoperative.", None),
 ("LD", "एफ ए क्यू में चार कंसीक्वेंसेस लिखे हैं।",
  "FAQ mein chaar consequences likhe hain.",
  "The FAQ lists four consequences.", None),
 ("LD", "एक, टैक्स का कोई भी रिफंड आपको नहीं दिया जाएगा।",
  "Ek, tax ka koi bhi refund aapko nahin diya jayega.",
  "One: no refund of any amount of tax shall be made to you.", None),
 ("LD", "दो, उस पीरियड का इंटरेस्ट भी उस रिफंड पर नहीं मिलेगा।",
  "Do, us period ka interest bhi us refund par nahin milega.",
  "Two: no interest shall be payable on such refund for that period.", None),
 ("LD", "तीन, टी डी एस ज़्यादा रेट पर कटेगा, सेक्शन दो सौ छह डबल ए के हिसाब से।",
  "Teen, TDS zyada rate par katega, section 206AA ke hisaab se.",
  "Three: tax deductible at source is deducted at the higher rate under section 206AA.", None),
 ("LD", "और चार, टी सी एस भी ज़्यादा रेट पर कलेक्ट होगा, सेक्शन दो सौ छह सी सी के हिसाब से।",
  "Aur chaar, TCS bhi zyada rate par collect hoga, section 206CC ke hisaab se.",
  "And four: tax collectible at source is collected at the higher rate under section 206CC.", None),
 ("LD", "एफ ए क्यू ये भी कहता है कि एक हज़ार रुपए फीस देकर आधार इंटिमेट करने पर पैन फिर ऑपरेटिव हो जाता है।",
  "FAQ ye bhi kehta hai ki ek hazaar rupee fees dekar Aadhaar intimate karne par PAN phir operative ho jata hai.",
  "The FAQ also says a fee of Rs 1,000 applies to make the PAN operative by intimating Aadhaar.", None),
 # ---------------------------------------------------------------- L4  user manual overview
 ("L4", "अब यूज़र मैनुअल खोलते हैं। यहीं पूरा प्रोसेस स्टेप बाय स्टेप लिखा है।",
  "Ab user manual kholte hain. Yahin poora process step by step likha hai.",
  "Now we open the user manual, where the whole process is written step by step.", None),
 ("L4", "सेक्शन एक, ओवरव्यू। यहां लिंकिंग का रूल और इनऑपरेटिव पैन की बात लिखी है।",
  "Section ek, Overview. Yahan linking ka rule aur inoperative PAN ki baat likhi hai.",
  "Section 1, Overview, has the rule and the point about an inoperative PAN.", None),
 ("L4", "मैनुअल क्लियर लिखता है कि लिंकिंग के दो मेन स्टेप हैं।",
  "Manual saaf likhta hai ki linking ke do main step hain.",
  "The manual states clearly that there are two main steps for linking.", None),
 ("L4", "पहला, ई फाइलिंग पोर्टल पर आधार पैन लिंक फीस का पेमेंट।",
  "Pehla, e-Filing portal par Aadhaar PAN link fee ka payment.",
  "First, payment of the Aadhaar PAN link fee on the e-filing portal.", None),
 ("L4", "और दूसरा, उसी पोर्टल पर आधार को पैन से लिंक करना। उसके बाद स्टेटस चेक।",
  "Aur doosra, usi portal par Aadhaar ko PAN se link karna. Uske baad status check.",
  "And second, linking Aadhaar with PAN on the same portal. After that, the status check.", None),
 ("L4", "सेक्शन दो में प्री रिक्विज़िट्स हैं। वैलिड पैन, आधार नंबर, और एक वैलिड मोबाइल नंबर।",
  "Section do mein prerequisites hain. Valid PAN, Aadhaar number, aur ek valid mobile number.",
  "Section 2 lists the prerequisites: a valid PAN, the Aadhaar number, and a valid mobile number.", None),
 # ---------------------------------------------------------------- LE  the two steps card
 ("LE", "एक बार दोहरा लीजिए, क्या क्या चाहिए और करना क्या है।",
  "Ek baar dohra lijiye, kya kya chahiye aur karna kya hai.",
  "Let us repeat what you need and what you have to do.", None),
 ("LE", "चाहिए तीन चीज़ें। पैन, आधार नंबर, और चलता हुआ मोबाइल नंबर, क्योंकि ओ टी पी उसी पर आएगा।",
  "Chahiye teen cheezein. PAN, Aadhaar number, aur chalta hua mobile number, kyonki OTP usi par aayega.",
  "Three things: the PAN, the Aadhaar number, and a working mobile number for the OTP.", None),
 ("LE", "स्टेप एक, फीस का पेमेंट चालान से।",
  "Step ek, fees ka payment challan se.",
  "Step 1: pay the fee through a challan.", None),
 ("LE", "मैनुअल में लिखा है, माइनर हेड पांच सौ, मेजर हेड शून्य शून्य दो एक, एक ही सिंगल चालान में।",
  "Manual mein likha hai, minor head 500, major head 0021, ek hi single challan mein.",
  "The manual says: under minor head 500 within the major head 0021, in a single challan.", None),
 ("LE", "स्टेप दो, पेमेंट के बाद पोर्टल पर लिंक आधार की रिक्वेस्ट सबमिट करना।",
  "Step do, payment ke baad portal par Link Aadhaar ki request submit karna.",
  "Step 2: after the payment, submit the Link Aadhaar request on the portal.", None),
 # ---------------------------------------------------------------- L5  fee payment steps
 ("L5", "अब मैनुअल का सेक्शन तीन, फीस का पेमेंट कैसे करें। हर स्टेप का स्क्रीनशॉट भी साथ है।",
  "Ab manual ka section teen, fees ka payment kaise karein. Har step ka screenshot bhi saath hai.",
  "Now section 3 of the manual: how to pay the fee. Each step has its own screenshot.", None),
 ("L5", "स्टेप वन, ई फाइलिंग पोर्टल का होम पेज खोलकर क्विक लिंक्स में लिंक आधार पर क्लिक कीजिए।",
  "Step 1, e-Filing portal ka home page kholkar Quick Links mein Link Aadhaar par click kijiye.",
  "Step 1: on the e-Filing home page, click 'Link Aadhaar' in Quick Links.", None),
 ("L5", "लॉगिन करके भी जा सकते हैं, प्रोफाइल सेक्शन में भी लिंक आधार मिलता है।",
  "Login karke bhi ja sakte hain, Profile section mein bhi Link Aadhaar milta hai.",
  "You can also log in and use 'Link Aadhaar' in the Profile section.", None),
 ("L5", "स्टेप टू, लिंक आधार सेक्शन में कंटिन्यू पर क्लिक।",
  "Step 2, Link Aadhaar section mein Continue par click.",
  "Step 2: click 'Continue' in the 'Link Aadhar' section.", None),
 ("L5", "स्टेप थ्री, अपना पैन और आधार नंबर डालकर वैलिडेट पर क्लिक कीजिए।",
  "Step 3, apna PAN aur Aadhaar number daalkar Validate par click kijiye.",
  "Step 3: enter your PAN and Aadhaar number and click 'Validate'.", None),
 ("L5", "स्टेप फोर, कंटिन्यू टू पे थ्रू ई पे टैक्स पर क्लिक कीजिए।",
  "Step 4, Continue to Pay Through e-Pay Tax par click kijiye.",
  "Step 4: click 'Continue to Pay Through e-Pay Tax'.", None),
 ("L5", "स्टेप फाइव, एप्लीकेबल इनकम टैक्स एक्ट दो हज़ार पच्चीस सेलेक्ट कर के कंटिन्यू।",
  "Step 5, Applicable Income Tax Act 2025 select kar ke Continue.",
  "Step 5: select Applicable Income Tax Act, 2025 and click 'Continue'.", None),
 ("L5", "स्टेप सिक्स, पैन डालिए, कंफर्म पैन डालिए, और कोई भी वैलिड मोबाइल नंबर, जिस पर ओ टी पी आएगा।",
  "Step 6, PAN daaliye, confirm PAN daaliye, aur koi bhi valid mobile number, jis par OTP aayega.",
  "Step 6: enter the PAN, confirm the PAN, and any valid mobile number to receive the OTP.", None),
 ("L5", "स्टेप सेवन, ओ टी पी वेरिफिकेशन के बाद ई पे टैक्स पेज खुलेगा, वहां कंटिन्यू।",
  "Step 7, OTP verification ke baad e-Pay Tax page khulega, wahan Continue.",
  "Step 7: after OTP verification you are taken to the e-Pay Tax page; click 'Continue'.", None),
 ("L5", "स्टेप एट, इनकम टैक्स वाली टाइल में प्रोसीड पर क्लिक कीजिए।",
  "Step 8, Income Tax wali tile mein Proceed par click kijiye.",
  "Step 8: click 'Proceed' in the 'Income Tax' tile.", None),
 ("L5", "स्टेप नाइन, टैक्स ईयर चुनिए, टाइप ऑफ पेमेंट में अदर रिसीट्स पांच सौ,",
  "Step 9, Tax Year chuniye, Type of Payment mein Other Receipts 500,",
  "Step 9: select the Tax Year, Type of Payment as Other Receipts (500),", None),
 ("L5", "और सब टाइप में फी फॉर डिले इन लिंकिंग पैन विद आधार चुनकर कंटिन्यू कीजिए।",
  "aur Sub type mein Fee for delay in Linking Pan with Aadhaar chunkar Continue kijiye.",
  "and the Sub type as 'Fee for delay in Linking Pan with Aadhaar', then 'Continue'.", None),
 ("L5", "स्टेप टेन, अमाउंट अदर्स के सामने पहले से भरा मिलेगा। कंटिन्यू कीजिए, और चालान बन जाएगा।",
  "Step 10, amount Others ke saamne pehle se bhara milega. Continue kijiye, aur challan ban jayega.",
  "Step 10: the amount is pre-filled against Others. Click 'Continue' and the challan is generated.", None),
 ("L5", "अगली स्क्रीन पर पेमेंट मोड चुनिए, और बैंक की वेबसाइट पर पेमेंट पूरा कीजिए।",
  "Agli screen par payment mode chuniye, aur bank ki website par payment poora kijiye.",
  "On the next screen select the mode of payment and complete it on the bank website.", None),
 # ---------------------------------------------------------------- LF  fee card
 ("LF", "फीस का हिसाब एक बार क्लियर कर लेते हैं।",
  "Fees ka hisaab ek baar clear kar lete hain.",
  "Let us make the fee part clear.", None),
 ("LF", "एफ ए क्यू में लिखा है, लेट लिंकिंग के लिए एक हज़ार रुपए की प्रिस्क्राइब्ड फीस है।",
  "FAQ mein likha hai, late linking ke liye ek hazaar rupee ki prescribed fee hai.",
  "The FAQ states a prescribed fee of Rs 1,000 for delayed linkage.", None),
 ("LF", "और छठे सवाल में भी यही लिखा है, एक हज़ार रुपए देकर पैन ऑपरेटिव कराया जा सकता है।",
  "Aur chhathe sawaal mein bhi yahi likha hai, ek hazaar rupee dekar PAN operative karaya ja sakta hai.",
  "Question six repeats it: a fee of one thousand rupees applies to make the PAN operative.", None),
 ("LF", "पेमेंट चालान में माइनर हेड पांच सौ और मेजर हेड शून्य शून्य दो एक के नीचे जाता है।",
  "Payment challan mein minor head 500 aur major head 0021 ke neeche jata hai.",
  "The payment goes under minor head 500 within the major head 0021 on the challan.", None),
 ("LF", "और मैनुअल में एक नोट है, फीस देना लिंक रिक्वेस्ट सबमिट करने की प्री रिक्विज़िट है।",
  "Aur manual mein ek note hai, fees dena link request submit karne ki pre-requisite hai.",
  "And the manual notes that paying the fee is a pre-requisite for submitting the request.", None),
 # ---------------------------------------------------------------- L6  link request
 ("L6", "अब मैनुअल का सेक्शन चार। फीस देने के बाद लिंक रिक्वेस्ट कैसे सबमिट करें।",
  "Ab manual ka section chaar. Fees dene ke baad link request kaise submit karein.",
  "Now section 4 of the manual: how to submit the link request after paying the fee.", None),
 ("L6", "मैनुअल कहता है, ये काम लॉगिन करके भी हो सकता है और लॉगिन के बिना भी।",
  "Manual kehta hai, ye kaam login karke bhi ho sakta hai aur login ke bina bhi.",
  "The manual says this can be done both post-login and pre-login.", None),
 ("L6", "लॉगिन वाले रास्ते में डैशबोर्ड के प्रोफाइल सेक्शन में लिंक आधार टू पैन मिलेगा,",
  "Login wale raaste mein dashboard ke Profile section mein Link Aadhaar to PAN milega,",
  "In the post-login route, the Dashboard's Profile section has 'Link Aadhaar to PAN',", None),
 ("L6", "वहां लिंक आधार पर क्लिक कीजिए, आधार नंबर डालिए, और वैलिडेट कीजिए।",
  "wahan Link Aadhaar par click kijiye, Aadhaar number daaliye, aur Validate kijiye.",
  "click 'Link Aadhaar' there, enter the Aadhaar number and click 'Validate'.", None),
 ("L6", "अब बिना लॉगिन वाला रास्ता। स्टेप वन, क्विक लिंक्स में लिंक आधार पर क्लिक।",
  "Ab bina login wala raasta. Step 1, Quick Links mein Link Aadhaar par click.",
  "Now the pre-login route. Step 1: click 'Link Aadhaar' under Quick Links.", None),
 ("L6", "स्टेप टू, लिंक आधार सेक्शन में कंटिन्यू। स्टेप थ्री, पैन और आधार डालकर वैलिडेट।",
  "Step 2, Link Aadhaar section mein Continue. Step 3, PAN aur Aadhaar daalkar Validate.",
  "Step 2: 'Continue' in the Link Aadhaar section. Step 3: enter PAN and Aadhaar, click 'Validate'.", None),
 ("L6", "अगर फीस दी हुई है, तो पेमेंट डिटेल वेरिफाई हो जाएगी। कंटिन्यू कीजिए।",
  "Agar fees di hui hai, to payment detail verify ho jayegi. Continue kijiye.",
  "If the fee has been paid, the payment details are verified. Click 'Continue'.", None),
 ("L6", "स्टेप फोर, मांगी गई डिटेल भरकर लिंक आधार पर क्लिक कीजिए।",
  "Step 4, maangi gayi detail bharkar Link Aadhaar par click kijiye.",
  "Step 4: enter the mandatory details and click 'Link Aadhaar'.", None),
 ("L6", "स्टेप फाइव, मोबाइल पर आया छह डिजिट ओ टी पी डालकर वैलिडेट कीजिए।",
  "Step 5, mobile par aaya chhe digit OTP daalkar Validate kijiye.",
  "Step 5: enter the 6-digit OTP received on the mobile number and click 'Validate'.", None),
 ("L6", "स्टेप सिक्स, रिक्वेस्ट सक्सेसफुली सबमिट हो गई। अब स्टेटस चेक किया जा सकता है।",
  "Step 6, request successfully submit ho gayi. Ab status check kiya ja sakta hai.",
  "Step 6: the request has been submitted successfully; now the status can be checked.", None),
 # ---------------------------------------------------------------- LG  recap card
 ("LG", "पूरा रास्ता एक लाइन में दोहरा लीजिए।",
  "Poora raasta ek line mein dohra lijiye.",
  "Let us repeat the whole route in one line.", None),
 ("LG", "क्विक लिंक्स से लिंक आधार, कंटिन्यू, पैन और आधार डालकर वैलिडेट।",
  "Quick Links se Link Aadhaar, Continue, PAN aur Aadhaar daalkar Validate.",
  "Quick Links, 'Link Aadhaar', 'Continue', enter PAN and Aadhaar, 'Validate'.", None),
 ("LG", "फिर फीस का पेमेंट, उसके बाद डिटेल भरकर लिंक आधार।",
  "Phir fees ka payment, uske baad detail bharkar Link Aadhaar.",
  "Then the fee payment, and after that the details and 'Link Aadhaar'.", None),
 ("LG", "आखिर में ओ टी पी से वैलिडेट, और रिक्वेस्ट सबमिट।",
  "Aakhir mein OTP se Validate, aur request submit.",
  "Finally validate with the OTP, and the request is submitted.", None),
 ("LG", "एक नोट मैनुअल का, ध्यान रखिए कि सही आधार ही अपने पैन से लिंक करें।",
  "Ek note manual ka, dhyaan rakhiye ki sahi Aadhaar hi apne PAN se link karein.",
  "One note from the manual: please ensure you link your correct Aadhaar with your PAN.", None),
 # ---------------------------------------------------------------- L7  scenarios
 ("L7", "मैनुअल में तीन सिनेरियो भी दिए हैं, जो लोगों के साथ आम तौर पर होते हैं।",
  "Manual mein teen scenario bhi diye hain, jo logon ke saath aam taur par hote hain.",
  "The manual also gives three scenarios that people commonly run into.", None),
 ("L7", "सिनेरियो वन, पेमेंट डिटेल पोर्टल पर वेरिफाई नहीं हुई।",
  "Scenario 1, payment detail portal par verify nahin hui.",
  "Scenario 1: the payment details are not verified on the portal.", None),
 ("L7", "स्क्रीन पर पॉप अप आता है, पेमेंट्स डिटेल्स नॉट फाउंड।",
  "Screen par pop-up aata hai, Payments details not found.",
  "A pop-up appears saying 'Payments details not found'.", None),
 ("L7", "तब फीस देनी पड़ेगी, कंटिन्यू टू पे थ्रू ई पे टैक्स वाले बटन से।",
  "Tab Continue To Pay Through e-Pay Tax se fees deni padegi.",
  "Then the fee has to be paid using 'Continue To Pay Through e-Pay Tax'.", None),
 ("L7", "पर अगर फीस पहले दे चुके हैं, तो मैनुअल कहता है, चार से पांच वर्किंग डे इंतज़ार कीजिए, फिर रिक्वेस्ट डालिए।",
  "Par agar fees pehle de chuke hain, to manual kehta hai, chaar se paanch working day intezaar kijiye, phir request daaliye.",
  "But if you have already paid, the manual says wait 4-5 working days and then submit the request.", None),
 ("L7", "सिनेरियो टू, पैन पहले से किसी आधार से लिंक है, या आधार किसी दूसरे पैन से।",
  "Scenario 2, PAN pehle se kisi Aadhaar se link hai, ya Aadhaar kisi doosre PAN se.",
  "Scenario 2: the PAN is already linked with an Aadhaar, or with some other Aadhaar.", None),
 ("L7", "ऐसे केस में अपने जुरिस्डिक्शनल असेसिंग ऑफिसर से कॉन्टैक्ट करके डीलिंकिंग की रिक्वेस्ट देनी पड़ती है।",
  "Aise case mein apne Jurisdictional Assessing Officer se contact karke delinking ki request deni padti hai.",
  "There you have to contact your Jurisdictional Assessing Officer and request delinking.", None),
 ("L7", "ऑफिसर की डिटेल नो योर ए ओ सर्विस से, या लॉगिन करके माय प्रोफाइल से मिल जाती है।",
  "Officer ki detail Know Your AO service se, ya login karke My Profile se mil jaati hai.",
  "The officer's details are in the Know Your AO service, or in My Profile after login.", None),
 ("L7", "सिनेरियो थ्री, चालान का पेमेंट हो गया और डिटेल वेरिफाई है। पॉप अप आता है, योर पेमेंट डिटेल्स आर वेरिफाइड।",
  "Scenario 3, challan ka payment ho gaya aur detail verify hai. Pop-up aata hai, Your payment details are verified.",
  "Scenario 3: the challan is paid and verified. The pop-up reads 'Your payment details are verified'.", None),
 # ---------------------------------------------------------------- LH  mismatch card
 ("LH", "अब वो प्रॉब्लम जो सबसे ज़्यादा आती है। नाम या डेट ऑफ बर्थ का मिसमैच।",
  "Ab wo problem jo sabse zyada aati hai. Naam ya Date of Birth ka mismatch.",
  "Now the most common problem: a mismatch in the name or the date of birth.", None),
 ("LH", "एफ ए क्यू कहता है, पैन या आधार, किसी एक में करेक्शन कराइए, ताकि दोनों की डिटेल मैच कर जाए।",
  "FAQ kehta hai, PAN ya Aadhaar, kisi ek mein correction karaiye, taaki dono ki detail match kar jaye.",
  "The FAQ says: correct the details in either PAN or Aadhaar so that both match.", None),
 ("LH", "पैन में नाम चेंज के लिए प्रोटीन या यू टी आई आई टी एस एल के पास जाना है।",
  "PAN mein naam change ke liye Protean ya UTIITSL ke paas jana hai.",
  "To update the name in PAN, go to Protean or UTIITSL.", None),
 ("LH", "और आधार में नाम चेंज के लिए यू आई डी ए आई के पास।",
  "Aur Aadhaar mein naam change ke liye UIDAI ke paas.",
  "And to update the name in Aadhaar, go to UIDAI.", None),
 ("LH", "फिर भी लिंकिंग फेल हो, तो एफ ए क्यू बायोमेट्रिक ऑथेंटिकेशन की सलाह देता है।",
  "Phir bhi linking fail ho, to FAQ biometric authentication ki salaah deta hai.",
  "If the linking still fails, the FAQ advises biometric based authentication.", None),
 ("LH", "ये प्रोटीन और यू टी आई आई टी एस एल के डेडिकेटेड सेंटर पर होता है।",
  "Ye Protean aur UTIITSL ke dedicated centre par hota hai.",
  "This is done at the dedicated centres of Protean and UTIITSL.", None),
 ("LH", "साथ में पैन, आधार और एक हज़ार रुपए फीस का चालान ले जाइए, और सेंटर का बायोमेट्रिक चार्ज अलग लगेगा।",
  "Saath mein PAN, Aadhaar aur ek hazaar rupee fees ka challan le jaiye, aur centre ka biometric charge alag lagega.",
  "Carry the PAN, the Aadhaar and the Rs 1,000 fee challan; the centre's biometric charge is extra.", None),
 # ---------------------------------------------------------------- L8  status check
 ("L8", "अब लास्ट हिस्सा। लिंक आधार स्टेटस कैसे चेक करें। मैनुअल का सेक्शन पांच।",
  "Ab aakhiri hissa. Link Aadhaar status kaise check karein. Manual ka section paanch.",
  "Now the last part: how to check the Link Aadhaar status. Section 5 of the manual.", None),
 ("L8", "स्टेप वन, होम पेज के क्विक लिंक्स में लिंक आधार स्लैश व्यू स्टेटस पर क्लिक कीजिए।",
  "Step 1, home page ke Quick Links mein Link Aadhaar slash View Status par click kijiye.",
  "Step 1: on the home page, under Quick Links, click 'Link Aadhaar/View Status'.", None),
 ("L8", "स्टेप टू, व्यू स्टेटस वाली टाइल में कंटिन्यू पर क्लिक।",
  "Step 2, View Status wali tile mein Continue par click.",
  "Step 2: click 'Continue' in the 'View Status' tile.", None),
 ("L8", "स्टेप थ्री, पैन और आधार नंबर डालकर व्यू लिंक आधार स्टेटस पर क्लिक कीजिए।",
  "Step 3, PAN aur Aadhaar number daalkar View Link Aadhaar Status par click kijiye.",
  "Step 3: enter the PAN and Aadhaar number and click 'View Link Aadhaar Status'.", None),
 ("L8", "वैलिडेशन के बाद स्क्रीन पर स्टेटस का मैसेज आ जाता है।",
  "Validation ke baad screen par status ka message aa jata hai.",
  "After validation, a message with the status is displayed.", None),
 ("L8", "मैनुअल में दोनों मैसेज के स्क्रीनशॉट हैं। एक, लिंकिंग इन प्रोग्रेस। और दूसरा, लिंकिंग सक्सेसफुल।",
  "Manual mein dono message ke screenshot hain. Ek, linking in progress. Aur doosra, linking successful.",
  "The manual shows both screenshots: the link in progress, and the link successful.", None),
 ("L8", "सेक्शन छह में लॉगिन वाला रास्ता है। डैशबोर्ड पर लिंक आधार पर क्लिक,",
  "Section chhe mein login wala raasta hai. Dashboard par Link Aadhaar par click,",
  "Section 6 gives the post-login route: on the Dashboard, click 'Link Aadhaar',", None),
 ("L8", "या माय प्रोफाइल में जाकर लिंक आधार स्टेटस देखिए। लिंक्ड है तो आधार नंबर दिख जाएगा।",
  "ya My Profile mein jaakar Link Aadhaar Status dekhiye. Linked hai to Aadhaar number dikh jayega.",
  "or go to 'My Profile' and 'Link Aadhaar Status'. If linked, the Aadhaar number is displayed.", None),
 ("L8", "और अगर रिक्वेस्ट यू आई डी ए आई के पास वैलिडेशन के लिए पेंडिंग है, तो स्टेटस बाद में चेक करना पड़ेगा।",
  "Aur agar request UIDAI ke paas validation ke liye pending hai, to status baad mein check karna padega.",
  "And if the request is pending with UIDAI for validation, the status has to be checked later.", None),
 # ---------------------------------------------------------------- LI  status card
 ("LI", "स्टेटस चेक का रास्ता एक बार और।",
  "Status check ka raasta ek baar aur.",
  "The status route once more.", None),
 ("LI", "बिना लॉगिन, क्विक लिंक्स, लिंक आधार स्लैश व्यू स्टेटस, व्यू स्टेटस टाइल में कंटिन्यू,",
  "Bina login, Quick Links, Link Aadhaar slash View Status, View Status tile mein Continue,",
  "Pre-login: Quick Links, 'Link Aadhaar/View Status', 'Continue' in the View Status tile,", None),
 ("LI", "पैन और आधार डालकर व्यू लिंक आधार स्टेटस। बस, मैसेज सामने।",
  "PAN aur Aadhaar daalkar View Link Aadhaar Status. Bas, message saamne.",
  "enter PAN and Aadhaar, click 'View Link Aadhaar Status', and the message is on screen.", None),
 ("LI", "लॉगिन करके, डैशबोर्ड या माय प्रोफाइल में लिंक आधार स्टेटस।",
  "Login karke, dashboard ya My Profile mein Link Aadhaar Status.",
  "Post-login: the Dashboard, or 'My Profile' and 'Link Aadhaar Status'.", None),
 ("LI", "और अगर वैलिडेशन फेल हो जाए, तो स्टेटस पेज पर लिंक आधार दबाकर स्टेप फिर से करने होंगे।",
  "Aur agar validation fail ho jaye, to Status page par Link Aadhaar dabakar step phir se karne honge.",
  "If the validation fails, click 'Link Aadhaar' on the Status page and repeat the steps.", None),
 # ---------------------------------------------------------------- LJ  common queries
 ("LJ", "अब वो सवाल, जो लोग सबसे ज़्यादा पूछते हैं।",
  "Ab wo sawaal, jo log sabse zyada poochhte hain.",
  "Now the questions people ask the most.", None),
 ("LJ", "लॉगिन कंपलसरी है? नहीं। एफ ए क्यू के मुताबिक, लॉगिन के बिना भी लिंक हो जाता है।",
  "Login compulsory hai? Nahin. FAQ ke mutabik, login ke bina bhi link ho jata hai.",
  "Is login compulsory? No. Per the FAQ, linking works even without logging in.", None),
 ("LJ", "फीस कितनी? एफ ए क्यू में एक हज़ार रुपए की प्रिस्क्राइब्ड फीस लिखी है।",
  "Fees kitni? FAQ mein ek hazaar rupee ki prescribed fee likhi hai.",
  "How much is the fee? The FAQ states a prescribed fee of Rs 1,000.", None),
 ("LJ", "फीस देकर तुरंत रिक्वेस्ट डाल सकते हैं? मैनुअल कहता है, पेमेंट न दिखे तो चार से पांच वर्किंग डे रुकिए।",
  "Fees dekar turant request daal sakte hain? Manual kehta hai, payment na dikhe to chaar se paanch working day rukiye.",
  "Can you submit right after paying? The manual says wait 4-5 working days if the payment is not found.", None),
 ("LJ", "नया पैन बनवा रहे हैं तो? मैनुअल के मुताबिक, नए अप्लिकेशन में लिंकिंग अपने आप हो जाती है।",
  "Naya PAN banwa rahe hain to? Manual ke mutabik, naye application mein linking apne aap ho jaati hai.",
  "Applying for a new PAN? Per the manual, the linking happens automatically at that stage.", None),
 ("LJ", "अस्सी साल से ऊपर हैं या नॉन रेज़िडेंट हैं? एफ ए क्यू के हिसाब से आप छूट वाली कैटेगरी में हैं।",
  "Assi saal se oopar hain ya non-resident hain? FAQ ke hisaab se aap exempted category mein hain.",
  "Over eighty, or a non-resident? Per the FAQ you fall in the exempted category.", None),
 ("LJ", "और डिपार्टमेंट का डिस्क्लेमर भी याद रखिए। एफ ए क्यू और मैनुअल जनरल गाइडेंस के लिए हैं।",
  "Aur department ka disclaimer bhi yaad rakhiye. FAQ aur manual general guidance ke liye hain.",
  "And remember the department's own disclaimer: the FAQ and manual are general guidance.", None),
 # ---------------------------------------------------------------- LK  outro
 ("LK", "तो ये था पैन और आधार लिंक करने का पूरा प्रोसेस, और स्टेटस चेक करने का भी।",
  "To ye tha PAN aur Aadhaar link karne ka poora process, aur status check karne ka bhi.",
  "So that was the whole PAN-Aadhaar linking process, and the status check as well.", None),
 ("LK", "कोई भी डिटेल डालने से पहले देख लीजिए कि ब्राउज़र में इनकम टैक्स का ऑफिशियल पोर्टल ही खुला है।",
  "Koi bhi detail daalne se pehle dekh lijiye ki browser mein Income Tax ka official portal hi khula hai.",
  "Before entering any detail, check that the official Income Tax portal is open in your browser.", None),
 ("LK", "पैन अप्लाई, करेक्शन और स्टेटस चेक से लेकर फ्री ई पैन तक, सबके वीडियो चैनल पर हैं।",
  "PAN apply, correction aur status check se lekar free e-PAN tak, sabke video channel par hain.",
  "From PAN apply, correction and status check to a free e-PAN, every video is on the channel.", None),
 ("LK", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
  "Video achha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
  "If you liked the video, please like and share, and subscribe to Service Queries. Thank you!", "voice_dlf/line_045.wav"),
]

out, new, k = [], {}, 0
for seg, d, h, e, wav in L:
    if wav is None:
        k += 1
        wav = f"{V}/line_{k:03d}.wav"
    if wav.startswith(V + "/"):
        new[int(wav[-7:-4])] = d
    out.append([seg, d, h, e, wav])
json.dump(out, open(f"{HERE}/script_la.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(new[i] for i in sorted(new)) + "\n")
segs = []
for s, *_ in out:
    if not segs or segs[-1][0] != s:
        segs.append([s, 0])
    segs[-1][1] += 1
print(len(out), "lines,", len(new), "new |", " ".join(f"{s}{n}" for s, n in segs))
