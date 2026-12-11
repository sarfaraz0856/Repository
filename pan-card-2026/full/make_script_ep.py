"""Script for the long "Instant e-PAN (free PAN through Aadhaar)" video.
   Writes script_ep.json and a TTS text file that holds ONLY the new lines.
   python3 make_script_ep.py [tts_text_file_for_new_lines]

Facts are from the Income Tax Department's own e-Filing portal, read 11 December 2026:
 - Instant E-PAN User Manual
   (incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/instant-e-pan/instant-UM)
   1. Overview - "The Instant e-PAN service is available to all Individual taxpayers, who have
      not been allotted a Permanent Account Number (PAN) but possess Aadhaar and access to
      DigiLocker for fetching documents related to valid proof of Date of Birth upon obtaining
      the applicant's consent." Prescribed date-of-birth documents on DigiLocker: birth
      certificate issued by a municipal authority / office authorised to issue birth and death
      certificates / Registrar of Births and Deaths / Indian Consulate; matriculation
      certificate; driving license; matriculation marksheet of a recognised board; CGHS card.
      With the service you can obtain a digitally signed PAN in electronic format free of cost,
      create an e-Filing account after allotment, and check status / download the e-PAN.
   2. Pre-requisites - individual who has not been allotted a PAN; valid Aadhaar and mobile
      number linked to Aadhaar and access to DigiLocker; not a minor as on the date of request;
      not covered under the definition of Representative Assessee u/s 160 of the Income Tax Act,
      1961 or u/s 303 of the Income Tax Act, 2025.
   3.1 Generate New e-PAN - Step 1 home page quick links 'Instant e-PAN'; Step 2 on the 'e-PAN'
      page click 'Get New e-PAN'; Step 3 confirm all four eligibility declaration checkboxes and
      the consent checkbox for generating a new PAN based on DigiLocker data and Aadhaar e-KYC
      details, then Continue; Step 4 read the disclaimer, Continue, redirected to DigiLocker;
      Step 5 enter Aadhaar / VID number and captcha, Next (VID is a temporary 16-digit UIDAI
      number valid 1 day, from the UIDAI site or by SMS "GVID" + last 4 digits of Aadhaar to
      1947); Step 6 OTP sent to the Aadhaar-registered mobile, Continue; Step 7 6-digit
      DigiLocker security PIN, Continue ("Forgot security PIN?" resets it by OTP); Step 8 select
      the documents to be shared as proof of date of birth and click Allow (multiple documents
      may be selected, consent validity date can be edited, and if several are selected they are
      sorted alphabetically and the first is used); Step 9 on the Aadhaar validation page enter
      the Aadhaar number for PAN allotment and generate OTP (errors if Aadhaar does not match
      DigiLocker, or if a PAN is already allotted / linked); Step 10 enter the OTP (valid 15
      minutes, 3 attempts, on-screen expiry timer, Resend OTP); Step 11 on the Aadhaar Details
      page enter father's name, confirm the 'I Accept that' checkbox and Submit, then Continue -
      linking / validating the e-mail ID registered with Aadhaar is optional (Validate Email or
      Link Email ID, then a 6-digit OTP). On successful submission a success message with an
      Acknowledgement Number is shown and a confirmation message goes to the Aadhaar-linked
      mobile.
   3.2 Check status / download - home page quick links 'Instant e-PAN', 'Continue' on the
      Check Status / Download e-PAN tile, 12-digit Aadhaar, 'Validate Aadhaar OTP and Continue',
      then 'View e-PAN', 'Download e-PAN' or 'Create e-Filing Account'.
   3.3 Post login - Dashboard > 'Services' > 'View / Download e-PAN', Aadhaar, OTP, then view or
      download. Registration on the e-Filing portal is needed before logging in, and the e-mail
      must be validated at registration if it was not validated earlier.
 - Instant e-PAN help page (same site): "Instant e-PAN - No Waiting, No Worries"; FAQ 2 "Is there
   any fee for generating an Instant e-PAN?" - "No. The service is free of cost."; FAQ 3 who is
   not eligible; FAQ 4 prerequisites; FAQ 9 validating the e-mail is optional; FAQ 16 it becomes
   compulsory at registration if skipped; FAQ 20 a DigiLocker account can be created inside the
   flow; FAQ 21 if the mobile is not linked to Aadhaar it must first be linked at an Aadhaar
   Enrolment / Update Centre; FAQ 22 if no accepted date-of-birth document is in DigiLocker the
   Instant e-PAN route cannot be completed and the regular PAN application should be used;
   FAQ 23 if DigiLocker is down, wait and retry without refreshing mid-process.
 - e-Filing helpline on the portal: 1800 103 0025, 1800 419 0025, +91-80-46122000,
   +91-80-61464700 (08:00-20:00, Monday to Friday).
Nothing is submitted in the video and no Aadhaar number is ever entered: the screens shown are
the Income Tax Department's own home page, help page and user manual.
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_epf"      # new takes for this video

# (segment, devanagari, hinglish, english, reused_wav or None)
L = [
 # ---------------------------------------------------------------- intro card
 ("PA", "क्या पैन कार्ड बिना एक रुपया दिए, घर बैठे बन सकता है? जी हां, बन सकता है।",
  "Kya PAN card bina ek rupaya diye, ghar baithe ban sakta hai? Ji haan, ban sakta hai.",
  "Can you get a PAN card without paying a rupee, sitting at home? Yes, you can.", None),
 ("PA", "इनकम टैक्स डिपार्टमेंट की ऑफिशियल साइट पर एक सर्विस है, इंस्टेंट ई पैन, और ये बिल्कुल फ्री है।",
  "Income Tax Department ki official site par ek service hai, Instant e-PAN, aur ye bilkul free hai.",
  "The Income Tax Department's official site has a service called Instant e-PAN, and it is completely free.", None),
 ("PA", "इस वीडियो में एक एक स्टेप, ऑफिशियल पेज पर दिखाऊंगा, शुरू से लेकर पैन डाउनलोड करने तक।",
  "Is video mein ek ek step, official page par dikhaunga, shuru se lekar PAN download karne tak.",
  "In this video I'll show every step on the official pages, from the start to downloading the PAN.", None),

 # ---------------------------------------------------------------- P1 home page
 ("P1", "सबसे पहले इनकम टैक्स की ई फाइलिंग साइट खोलिए, लिंक मैं डिस्क्रिप्शन में दे दूंगा।",
  "Sabse pehle Income Tax ki e-Filing site kholiye, link main description mein de dunga.",
  "First open the Income Tax e-Filing site; I'll put the link in the description.", None),
 ("P1", "होम पेज पर नीचे की तरफ क्विक लिंक्स का एक बॉक्स मिलता है।",
  "Home page par neeche ki taraf Quick Links ka ek box milta hai.",
  "On the home page you get a Quick Links box lower down.", None),
 ("P1", "इसी बॉक्स में इंस्टेंट ई पैन का ऑप्शन है, और यहीं से पूरा प्रोसेस शुरू होता है।",
  "Isi box mein Instant e-PAN ka option hai, aur yahin se poora process shuru hota hai.",
  "That box has the Instant e-PAN option, and the whole process starts there.", None),
 ("P1", "एक बात नोट कर लीजिए, ये सर्विस लॉगिन किए बिना चलती है, अकाउंट बनाने की नौबत नहीं आती।",
  "Ek baat note kar lijiye, ye service login kiye bina chalti hai, account banane ki naubat nahi aati.",
  "Note this: the service works without logging in, so no account is needed first.", None),

 # ---------------------------------------------------------------- PB what it is
 ("PB", "अब समझ लीजिए कि इंस्टेंट ई पैन असल में है क्या।",
  "Ab samajh lijiye ki Instant e-PAN asal mein hai kya.",
  "Now let's understand what Instant e-PAN actually is.", None),
 ("PB", "ये इनकम टैक्स डिपार्टमेंट की प्री लॉगिन सर्विस है, जिससे आधार के बेस पर नया पैन मिलता है।",
  "Ye Income Tax Department ki pre-login service hai, jisse Aadhaar ke base par naya PAN milta hai.",
  "It is a pre-login service of the Income Tax Department that gives you a new PAN based on your Aadhaar.", None),
 ("PB", "इसमें पैन इलेक्ट्रॉनिक फॉर्म में मिलता है, एक डिजिटली साइन्ड पी डी एफ के तौर पर।",
  "Isme PAN electronic form mein milta hai, ek digitally signed PDF ke taur par.",
  "The PAN comes in electronic form, as a digitally signed PDF.", None),
 ("PB", "ऑफिशियल पेज पर साफ लिखा है कि इसकी कोई फीस नहीं है, ये सर्विस फ्री ऑफ कॉस्ट है।",
  "Official page par clear likha hai ki iski koi fees nahi hai, ye service free of cost hai.",
  "The official page states plainly that there is no fee: the service is free of cost.", None),
 ("PB", "प्रोटियन वाला नॉर्मल पैन एप्लीकेशन अलग चीज़ है, उसमें फॉर्म, डॉक्यूमेंट और फीस लगती है।",
  "Protean wala normal PAN application alag cheez hai, usme form, document aur fees lagti hai.",
  "The normal PAN application through Protean is a different thing, with a form, documents and a fee.", None),
 ("PB", "इंस्टेंट ई पैन में वो सब नहीं है, बस आधार, उससे लिंक मोबाइल, और डिजिलॉकर चाहिए।",
  "Instant e-PAN mein wo sab nahi hai, bas Aadhaar, usse link mobile, aur DigiLocker chahiye.",
  "Instant e-PAN needs none of that: just Aadhaar, the mobile linked to it, and DigiLocker.", None),

 # ---------------------------------------------------------------- P2 help centre
 ("P2", "साइट के हेल्प सेक्शन में इंस्टेंट ई पैन का अपना पेज भी है।",
  "Site ke Help section mein Instant e-PAN ka apna page bhi hai.",
  "The site's Help section has its own Instant e-PAN page.", None),
 ("P2", "यहां तीन चीज़ें मिलती हैं, वीडियो, एफ ए क्यू, और यूज़र मैनुअल।",
  "Yahan teen cheezein milti hain, video, FAQ, aur user manual.",
  "You get three things here: videos, FAQs and the user manual.", None),
 ("P2", "यूज़र मैनुअल में डिपार्टमेंट ने हर स्टेप का स्क्रीनशॉट खुद डाला हुआ है, वही हम देखेंगे।",
  "User manual mein department ne har step ka screenshot khud dala hua hai, wahi hum dekhenge.",
  "In the user manual the department has published a screenshot of every step; that's what we'll look at.", None),

 # ---------------------------------------------------------------- P8 the official FAQ tab
 ("P8", "पहले एफ ए क्यू वाला टैब खोल लेते हैं, क्योंकि यहां डिपार्टमेंट ने खुद जवाब लिखे हैं।",
  "Pehle FAQ wala tab khol lete hain, kyunki yahan department ne khud jawab likhe hain.",
  "Let's open the FAQ tab first, because the department has written the answers itself here.", "voice_epf/line_099.wav"),
 ("P8", "पहला सवाल यही है कि इंस्टेंट ई पैन है क्या, और इसे कौन यूज़ कर सकता है।",
  "Pehla sawal yahi hai ki Instant e-PAN hai kya, aur ise kaun use kar sakta hai.",
  "The first question is what Instant e-PAN is and who can use it.", "voice_epf/line_100.wav"),
 ("P8", "जवाब में लिखा है, ये एक फ्री, प्री लॉगिन सर्विस है, जिससे डिजिटली साइन्ड पैन इलेक्ट्रॉनिक फॉर्म में मिलता है।",
  "Jawab mein likha hai, ye ek free, pre-login service hai, jisse digitally signed PAN electronic form mein milta hai.",
  "The answer says it is a free, pre-login service that gives a digitally signed PAN in electronic form.", "voice_epf/line_101.wav"),
 ("P8", "दूसरा सवाल फीस का है, और जवाब सिर्फ इतना है, नो, द सर्विस इज़ फ्री ऑफ कॉस्ट।",
  "Doosra sawal fees ka hai, aur jawab sirf itna hai: No, the service is free of cost.",
  "The second question is about the fee, and the whole answer is: No. The service is free of cost.", "voice_epf/line_102.wav"),
 ("P8", "यानी इसके लिए किसी वेबसाइट या एजेंट को पैसे देने की कोई नौबत नहीं आती।",
  "Yaani iske liye kisi website ya agent ko paise dene ki koi naubat nahi aati.",
  "So there is never any need to pay a website or an agent for this.", "voice_epf/line_103.wav"),
 ("P8", "तीसरा सवाल है कि कौन अप्लाई नहीं कर सकता, और यहां तीन कैटेगरी लिखी हैं।",
  "Teesra sawal hai ki kaun apply nahi kar sakta, aur yahan teen category likhi hain.",
  "The third question is who cannot apply, and three categories are listed.", "voice_epf/line_104.wav"),
 ("P8", "जिसके पास पहले से पैन है, जो रिक्वेस्ट की तारीख पर माइनर है, और रिप्रेज़ेंटेटिव असेसी वाला केस।",
  "Jiske paas pehle se PAN hai, jo request ki tareekh par minor hai, aur Representative Assessee wala case.",
  "Someone who already has a PAN, someone who is a minor on the date of the request, and the Representative Assessee case.", "voice_epf/line_105.wav"),
 ("P8", "चौथा सवाल प्री रिक्विज़िट्स का है, वही तीन चीज़ें, आधार, उससे लिंक मोबाइल, और डिजिलॉकर एक्सेस।",
  "Chautha sawal pre-requisites ka hai: wahi teen cheezein, Aadhaar, usse link mobile, aur DigiLocker access.",
  "The fourth question is about the pre-requisites: the same three things, Aadhaar, its linked mobile and DigiLocker access.", "voice_epf/line_106.wav"),
 ("P8", "पांचवां सवाल बताता है कि अप्लाई कहां से करना है, होम पेज के क्विक लिंक्स से।",
  "Panchwa sawal batata hai ki apply kahan se karna hai: home page ke Quick Links se.",
  "The fifth question says where to apply from: the Quick Links on the home page.", "voice_epf/line_107.wav"),
 ("P8", "लोड मोर पर क्लिक करेंगे तो बाकी सवाल भी खुलते जाते हैं, कुल पच्चीस सवाल हैं।",
  "Load More par click karenge to baaki sawal bhi khulte jaate hain; kul pachees sawal hain.",
  "Clicking Load More opens the rest; there are twenty-five questions in all.", "voice_epf/line_108.wav"),
 ("P8", "अब इन्हीं शर्तों को एक एक करके ठीक से समझ लेते हैं।",
  "Ab inhi sharton ko ek ek karke theek se samajh lete hain.", "Now let's go through those conditions one by one.", "voice_epf/line_109.wav"),

 # ---------------------------------------------------------------- PC eligibility
 ("PC", "अब सबसे कंपलसरी बात, कौन अप्लाई कर सकता है और कौन नहीं।",
  "Ab sabse compulsory baat, kaun apply kar sakta hai aur kaun nahi.",
  "Now the most important part: who can apply and who cannot.", None),
 ("PC", "पहली शर्त, आपके पास पहले से कोई पैन नहीं होना चाहिए।",
  "Pehli shart, aapke paas pehle se koi PAN nahi hona chahiye.",
  "First condition: you must not already have a PAN.", None),
 ("PC", "दूसरी, आपके पास वैलिड आधार हो, और उससे एक एक्टिव मोबाइल नंबर लिंक हो।",
  "Doosri, aapke paas valid Aadhaar ho, aur usse ek active mobile number link ho.",
  "Second: you must have a valid Aadhaar with an active mobile number linked to it.", None),
 ("PC", "तीसरी, रिक्वेस्ट की तारीख पर आप माइनर नहीं होने चाहिए, यानी अठारह साल पूरे हों।",
  "Teesri, request ki tareekh par aap minor nahi hone chahiye, yani 18 saal poore hon.",
  "Third: you must not be a minor on the date of the request, so eighteen years completed.", None),
 ("PC", "और चौथी, आप रिप्रेज़ेंटेटिव असेसी की डेफिनिशन में नहीं आने चाहिए।",
  "Aur chauthi, aap Representative Assessee ki definition mein nahi aane chahiye.",
  "And fourth: you must not fall under the definition of a Representative Assessee.", None),
 ("PC", "बच्चे का पैन इस सर्विस से नहीं बनता, उसके लिए फॉर्म नाइंटी थ्री वाला प्रोसेस है, उसका अलग वीडियो चैनल पर है।",
  "Bachche ka PAN is service se nahi banta, uske liye Form 93 wala process hai, uska alag video channel par hai.",
  "A child's PAN cannot be made with this service; that needs the Form 93 process, and there is a separate video for it.", None),

 # ---------------------------------------------------------------- PD what you need
 ("PD", "अब देख लीजिए कि आपके पास क्या क्या तैयार होना चाहिए।",
  "Ab dekh lijiye ki aapke paas kya kya taiyar hona chahiye.",
  "Now let's see what you need to have ready.", None),
 ("PD", "एक, आधार नंबर, या फिर आधार का सोलह डिजिट वाला वी आई डी।",
  "Ek, Aadhaar number, ya phir Aadhaar ka 16 digit wala VID.",
  "One: your Aadhaar number, or the sixteen-digit VID of your Aadhaar.", None),
 ("PD", "दो, वो मोबाइल नंबर जो आधार से लिंक है, क्योंकि ओ टी पी उसी पर आएगा।",
  "Do, wo mobile number jo Aadhaar se link hai, kyunki OTP usi par aayega.",
  "Two: the mobile number linked to your Aadhaar, because the OTP comes there.", None),
 ("PD", "तीन, डिजिलॉकर अकाउंट, जिसमें डेट ऑफ बर्थ का कोई एक प्रूफ पड़ा हो।",
  "Teen, DigiLocker account, jisme date of birth ka koi ek proof pada ho.",
  "Three: a DigiLocker account holding one proof of date of birth.", None),
 ("PD", "डिजिलॉकर अकाउंट नहीं है, तो उसी प्रोसेस के बीच में बना सकते हैं, आधार वाले मोबाइल से।",
  "DigiLocker account nahi hai, to usi process ke beech mein bana sakte hain, Aadhaar wale mobile se.",
  "If you have no DigiLocker account you can create one inside the same process, with your Aadhaar-linked mobile.", None),

 # ---------------------------------------------------------------- P3 manual overview
 ("P3", "ये रहा ऑफिशियल इंस्टेंट ई पैन यूज़र मैनुअल, और इसका पहला सेक्शन ओवरव्यू है।",
  "Ye raha official Instant e-PAN user manual, aur iska pehla section Overview hai.",
  "This is the official Instant e-PAN user manual, and its first section is the Overview.", None),
 ("P3", "यहां लिखा है कि ये सर्विस उन इंडिविजुअल टैक्सपेयर्स के लिए है जिन्हें अभी तक पैन अलॉट नहीं हुआ।",
  "Yahan likha hai ki ye service un individual taxpayers ke liye hai jinhein abhi tak PAN allot nahi hua.",
  "It says the service is for individual taxpayers who have not yet been allotted a PAN.", None),
 ("P3", "और डिजिलॉकर से डेट ऑफ बर्थ का प्रूफ, आपकी कनसेंट लेकर फेच किया जाता है।",
  "Aur DigiLocker se date of birth ka proof, aapki consent lekar fetch kiya jata hai.",
  "And the date-of-birth proof is fetched from DigiLocker with your consent.", None),
 ("P3", "नीचे सेकंड सेक्शन में प्री रिक्विज़िट्स हैं, यानी वही चार शर्तें जो अभी हमने देखीं।",
  "Neeche second section mein pre-requisites hain, yani wahi chaar shartein jo abhi humne dekhin.",
  "Below, the second section lists the pre-requisites, the same four conditions we just saw.", None),
 ("P3", "इसके बाद स्टेप बाय स्टेप गाइड शुरू होती है, और हम एक एक स्टेप देखेंगे।",
  "Iske baad step by step guide shuru hoti hai, aur hum ek ek step dekhenge.",
  "After that the step-by-step guide begins, and we'll go through each step.", None),

 # ---------------------------------------------------------------- PE DOB documents
 ("PE", "डेट ऑफ बर्थ के प्रूफ की लिस्ट भी ऑफिशियल मैनुअल में दी हुई है।",
  "Date of birth ke proof ki list bhi official manual mein di hui hai.",
  "The list of date-of-birth proofs is also given in the official manual.", None),
 ("PE", "पहला, म्युनिसिपल अथॉरिटी या रजिस्ट्रार ऑफ बर्थ्स एंड डेथ्स का बर्थ सर्टिफिकेट।",
  "Pehla, municipal authority ya Registrar of Births and Deaths ka birth certificate.",
  "First, a birth certificate from a municipal authority or the Registrar of Births and Deaths.", None),
 ("PE", "दूसरा, मैट्रिकुलेशन सर्टिफिकेट, और तीसरा, ड्राइविंग लाइसेंस।",
  "Doosra, matriculation certificate, aur teesra, driving license.",
  "Second, the matriculation certificate, and third, a driving license.", None),
 ("PE", "चौथा, किसी रेकग्नाइज़्ड बोर्ड की मैट्रिकुलेशन मार्कशीट, और पांचवां, सी जी एच एस कार्ड।",
  "Chautha, kisi recognized board ki matriculation marksheet, aur paanchva, CGHS card.",
  "Fourth, a matriculation marksheet of a recognised board, and fifth, a CGHS card.", None),
 ("PE", "इनमें से कोई एक डॉक्यूमेंट आपके डिजिलॉकर में होना चाहिए।",
  "Inmein se koi ek document aapke DigiLocker mein hona chahiye.",
  "One of these documents must be in your DigiLocker.", None),
 ("PE", "अगर इनमें से कुछ भी डिजिलॉकर में नहीं है, तो इंस्टेंट ई पैन नहीं बन पाएगा, नॉर्मल पैन एप्लीकेशन करनी होगी।",
  "Agar inmein se kuchh bhi DigiLocker mein nahi hai, to Instant e-PAN nahi ban payega, normal PAN application karni hogi.",
  "If none of these is in your DigiLocker, Instant e-PAN will not work and you must use the normal PAN application.", None),

 # ---------------------------------------------------------------- P4 steps 1-4
 ("P4", "अब स्टेप वन, होम पेज के क्विक लिंक्स में इंस्टेंट ई पैन पर क्लिक करना है।",
  "Ab step one, home page ke Quick Links mein Instant e-PAN par click karna hai.",
  "Now step one: in the Quick Links on the home page, click Instant e-PAN.", None),
 ("P4", "स्टेप टू, ई पैन वाले पेज पर गेट न्यू ई पैन का बटन दबाना है।",
  "Step two, e-PAN wale page par Get New e-PAN ka button dabana hai.",
  "Step two: on the e-PAN page, click the Get New e-PAN button.", None),
 ("P4", "इसी पेज पर दूसरी टाइल भी दिखती है, चेक स्टेटस स्लैश डाउनलोड ई पैन, वो बाद में काम आएगी।",
  "Isi page par doosri tile bhi dikhti hai, Check Status slash Download e-PAN, wo baad mein kaam aayegi.",
  "The same page shows a second tile, Check Status / Download e-PAN, which you'll need later.", None),
 ("P4", "स्टेप थ्री, गेट न्यू ई पैन पेज पर पांच चेकबॉक्स टिक करने होते हैं।",
  "Step three, Get New e-PAN page par paanch checkbox tick karne hote hain.",
  "Step three: on the Get New e-PAN page you have to tick five checkboxes.", None),
 ("P4", "चार चेकबॉक्स एलिजिबिलिटी डिक्लेरेशन के हैं, और पांचवां डिजिलॉकर डेटा और आधार ई के वाई सी की कनसेंट का।",
  "Chaar checkbox eligibility declaration ke hain, aur paanchva DigiLocker data aur Aadhaar e-KYC ki consent ka.",
  "Four of them are eligibility declarations, and the fifth is consent for DigiLocker data and Aadhaar e-KYC.", None),
 ("P4", "जब तक सारे चेकबॉक्स टिक नहीं होते, कंटिन्यू बटन एनेबल ही नहीं होता।",
  "Jab tak saare checkbox tick nahi hote, Continue button enable hi nahi hota.",
  "Until all the checkboxes are ticked, the Continue button does not even become active.", None),
 ("P4", "स्टेप फोर, डिस्क्लेमर पढ़कर कंटिन्यू दबाइए, और साइट आपको डिजिलॉकर पर भेज देती है।",
  "Step four, disclaimer padhkar Continue dabaiye, aur site aapko DigiLocker par bhej deti hai.",
  "Step four: read the disclaimer and click Continue, and the site sends you to DigiLocker.", None),

 # ---------------------------------------------------------------- PF DigiLocker
 ("PF", "डिजिलॉकर वाले हिस्से में दो चीज़ें लोगों को कन्फ्यूज़ करती हैं, वी आई डी और सिक्योरिटी पिन।",
  "DigiLocker wale hisse mein do cheezein logon ko confuse karti hain, VID aur security PIN.",
  "Two things confuse people in the DigiLocker part: the VID and the security PIN.", None),
 ("PF", "वी आई डी यू आई डी ए आई का एक टेम्पररी सोलह डिजिट नंबर है, जो आधार नंबर की जगह यूज़ होता है।",
  "VID UIDAI ka ek temporary 16 digit number hai, jo Aadhaar number ki jagah use hota hai.",
  "The VID is a temporary sixteen-digit UIDAI number used in place of the Aadhaar number.", None),
 ("PF", "ये एक दिन के लिए वैलिड रहता है, और फ्री में दोबारा जनरेट हो जाता है।",
  "Ye ek din ke liye valid rehta hai, aur free mein dobara generate ho jata hai.",
  "It stays valid for one day and can be generated again free of cost.", None),
 ("PF", "आप इसे यू आई डी ए आई की साइट से ले सकते हैं, या रजिस्टर्ड मोबाइल से एस एम एस भेजकर।",
  "Aap ise UIDAI ki site se le sakte hain, ya registered mobile se SMS bhejkar.",
  "You can get it from the UIDAI site, or by sending an SMS from your registered mobile.", None),
 ("PF", "सिक्योरिटी पिन वो छह डिजिट का कोड है जो डिजिलॉकर पर रजिस्टर करते टाइम सेट किया था।",
  "Security PIN wo chhah digit ka code hai jo DigiLocker par register karte time set kiya tha.",
  "The security PIN is the six-digit code you set when you first registered on DigiLocker.", None),
 ("PF", "पिन याद नहीं है, तो फॉरगॉट सिक्योरिटी पिन पर क्लिक करके ओ टी पी से नया सेट कर सकते हैं।",
  "PIN yaad nahi hai, to Forgot security PIN par click karke OTP se naya set kar sakte hain.",
  "If you don't remember the PIN, click Forgot security PIN and set a new one using an OTP.", None),

 # ---------------------------------------------------------------- P5 steps 5-8
 ("P5", "अब स्टेप फाइव, डिजिलॉकर के पेज पर आधार या वी आई डी नंबर और कैप्चा डालकर नेक्स्ट करना है।",
  "Ab step five, DigiLocker ke page par Aadhaar ya VID number aur captcha dalkar Next karna hai.",
  "Now step five: on the DigiLocker page, enter the Aadhaar or VID number and the captcha, then Next.", None),
 ("P5", "स्टेप सिक्स, आधार से लिंक मोबाइल पर जो ओ टी पी आया है, वो डालकर कंटिन्यू कीजिए।",
  "Step six, Aadhaar se link mobile par jo OTP aaya hai, wo dalkar Continue kijiye.",
  "Step six: enter the OTP sent to your Aadhaar-linked mobile and click Continue.", None),
 ("P5", "स्टेप सेवन, अपना छह डिजिट का डिजिलॉकर सिक्योरिटी पिन डालकर कंटिन्यू कीजिए।",
  "Step seven, apna chhah digit ka DigiLocker security PIN dalkar Continue kijiye.",
  "Step seven: enter your six-digit DigiLocker security PIN and click Continue.", None),
 ("P5", "स्टेप एट, अब सेलेक्ट करना है कि कौन सा डॉक्यूमेंट इनकम टैक्स डिपार्टमेंट के साथ शेयर करना है।",
  "Step eight, ab select karna hai ki kaun sa document Income Tax Department ke saath share karna hai.",
  "Step eight: now select which document to share with the Income Tax Department.", None),
 ("P5", "यही आपकी डेट ऑफ बर्थ का प्रूफ बनेगा, और सेलेक्ट करके अलाउ पर क्लिक करना है।",
  "Yahi aapki date of birth ka proof banega, aur select karke Allow par click karna hai.",
  "This becomes your date-of-birth proof; select it and click Allow.", None),
 ("P5", "एक से ज़्यादा डॉक्यूमेंट भी सेलेक्ट कर सकते हैं, और कनसेंट की वैलिडिटी डेट भी एडिट कर सकते हैं।",
  "Ek se zyada document bhi select kar sakte hain, aur consent ki validity date bhi edit kar sakte hain.",
  "You may select more than one document, and you can also edit the consent validity date.", None),
 ("P5", "ध्यान रखिए, एक से ज़्यादा सेलेक्ट करने पर डॉक्यूमेंट अल्फाबेटिकल ऑर्डर में लगते हैं।",
  "Dhyan rakhiye, ek se zyada select karne par document alphabetical order mein lagte hain.",
  "Remember, if you select more than one, the documents are sorted alphabetically.", None),
 ("P5", "और पहला वाला डॉक्यूमेंट ही डेट ऑफ बर्थ के प्रूफ की तरह यूज़ होता है।",
  "Aur pehla wala document hi date of birth ke proof ki tarah use hota hai.",
  "And only the first one is used as the proof of date of birth.", None),

 # ---------------------------------------------------------------- PG OTP rules
 ("PG", "ओ टी पी के कुछ रूल्स भी ऑफिशियल मैनुअल में लिखे हुए हैं।",
  "OTP ke kuchh rules bhi official manual mein likhe hue hain.",
  "The official manual also states some rules about the OTP.", None),
 ("PG", "ओ टी पी पंद्रह मिनट तक वैलिड रहता है, और गलत डालने के तीन ही चांस मिलते हैं।",
  "OTP 15 minute tak valid rehta hai, aur galat dalne ke teen hi chance milte hain.",
  "The OTP stays valid for fifteen minutes, and you get only three attempts.", None),
 ("PG", "स्क्रीन पर एक टाइमर भी चलता है, जो बताता है कि ओ टी पी कब एक्सपायर होगा।",
  "Screen par ek timer bhi chalta hai, jo batata hai ki OTP kab expire hoga.",
  "A timer runs on screen showing when the OTP will expire.", None),
 ("PG", "ओ टी पी नहीं आया, तो रिसेंड ओ टी पी पर क्लिक करते ही नया ओ टी पी चला जाता है।",
  "OTP nahi aaya, to Resend OTP par click karte hi naya OTP chala jata hai.",
  "If the OTP doesn't arrive, clicking Resend OTP sends a new one.", None),

 # ---------------------------------------------------------------- P6 steps 9-11
 ("P6", "स्टेप नाइन, अब आधार वैलिडेशन पेज आता है।",
  "Step nine, ab Aadhaar validation page aata hai.",
  "Step nine: now the Aadhaar validation page appears.", None),
 ("P6", "यहां पैन अलॉटमेंट के लिए आधार नंबर डालकर जनरेट ओ टी पी पर क्लिक करना है।",
  "Yahan PAN allotment ke liye Aadhaar number dalkar Generate OTP par click karna hai.",
  "Here you enter the Aadhaar number for PAN allotment and click Generate OTP.", None),
 ("P6", "अगर आधार की डिटेल डिजिलॉकर से मैच नहीं हुई, तो यहीं एरर आ जाता है।",
  "Agar Aadhaar ki detail DigiLocker se match nahi hui, to yahin error aa jata hai.",
  "If the Aadhaar details do not match DigiLocker, an error appears right here.", None),
 ("P6", "और अगर पैन पहले से अलॉट है या किसी और पैन से लिंक है, तब भी एरर दिखता है।",
  "Aur agar PAN pehle se allot hai ya kisi aur PAN se link hai, tab bhi error dikhta hai.",
  "And if a PAN is already allotted, or linked to another PAN, an error is shown too.", None),
 ("P6", "स्टेप टेन, आधार वाले मोबाइल पर आया ओ टी पी डालकर कंटिन्यू कीजिए।",
  "Step ten, Aadhaar wale mobile par aaya OTP dalkar Continue kijiye.",
  "Step ten: enter the OTP received on your Aadhaar-linked mobile and click Continue.", None),
 ("P6", "स्टेप इलेवन, आधार डिटेल्स पेज पर फादर का नाम भरना है।",
  "Step eleven, Aadhaar Details page par father ka naam bharna hai.",
  "Step eleven: on the Aadhaar Details page, enter your father's name.", None),
 ("P6", "फिर आई एक्सेप्ट दैट वाला चेकबॉक्स टिक करके सबमिट कीजिए, और कंटिन्यू कीजिए।",
  "Phir I Accept that wala checkbox tick karke Submit kijiye, aur Continue kijiye.",
  "Then tick the I Accept that checkbox, click Submit, and then Continue.", None),
 ("P6", "ईमेल आई डी लिंक या वैलिडेट करना ऑप्शनल है, आप चाहें तो यहीं कर सकते हैं।",
  "Email ID link ya validate karna optional hai, aap chahein to yahin kar sakte hain.",
  "Linking or validating the e-mail ID is optional; you can do it here if you want.", None),

 # ---------------------------------------------------------------- PI after submit
 ("PI", "सबमिट होते ही स्क्रीन पर एक सक्सेस मैसेज आता है।",
  "Submit hote hi screen par ek success message aata hai.",
  "As soon as you submit, a success message appears on the screen.", None),
 ("PI", "उसी के साथ एक एकनॉलेजमेंट नंबर मिलता है, जिसे संभालकर रखना है।",
  "Usi ke saath ek acknowledgement number milta hai, jise sambhalkar rakhna hai.",
  "Along with it you get an acknowledgement number, which you should keep safe.", None),
 ("PI", "आधार से लिंक मोबाइल पर एक कन्फर्मेशन मैसेज भी आ जाता है।",
  "Aadhaar se link mobile par ek confirmation message bhi aa jata hai.",
  "A confirmation message also comes to your Aadhaar-linked mobile.", None),
 ("PI", "अगर ईमेल वैलिडेट नहीं किया था, तो ई फाइलिंग अकाउंट बनाते टाइम वो कंपलसरी हो जाता है।",
  "Agar email validate nahi kiya tha, to e-Filing account banate time wo compulsory ho jata hai.",
  "If you did not validate the e-mail, it becomes compulsory when you create the e-Filing account.", None),
 ("PI", "और अगर रिक्वेस्ट रिजेक्ट हो जाए, तो नॉर्मल पैन एप्लीकेशन का रास्ता खुला रहता है।",
  "Aur agar request reject ho jaye, to normal PAN application ka rasta khula rehta hai.",
  "And if the request is rejected, the normal PAN application route is still open.", None),

 # ---------------------------------------------------------------- P7 status / download
 ("P7", "अब मैनुअल का तीन पॉइंट दो वाला सेक्शन, यानी स्टेटस चेक और ई पैन डाउनलोड।",
  "Ab manual ka three point two wala section, yani status check aur e-PAN download.",
  "Now section three point two of the manual: checking the status and downloading the e-PAN.", None),
 ("P7", "फिर से होम पेज के क्विक लिंक्स में इंस्टेंट ई पैन पर जाइए।",
  "Phir se home page ke Quick Links mein Instant e-PAN par jaiye.",
  "Again go to Instant e-PAN in the Quick Links on the home page.", None),
 ("P7", "इस बार चेक स्टेटस स्लैश डाउनलोड ई पैन वाली टाइल पर कंटिन्यू दबाइए।",
  "Is baar Check Status slash Download e-PAN wali tile par Continue dabaiye.",
  "This time click Continue on the Check Status / Download e-PAN tile.", None),
 ("P7", "यहां बारह डिजिट का आधार नंबर डालकर कंटिन्यू कीजिए।",
  "Yahan 12 digit ka Aadhaar number dalkar Continue kijiye.",
  "Here enter your twelve-digit Aadhaar number and click Continue.", None),
 ("P7", "फिर छह डिजिट का ओ टी पी डालकर वैलिडेट आधार ओ टी पी एंड कंटिन्यू पर क्लिक कीजिए।",
  "Phir chhah digit ka OTP dalkar Validate Aadhaar OTP and Continue par click kijiye.",
  "Then enter the six-digit OTP and click Validate Aadhaar OTP and Continue.", None),
 ("P7", "अगली स्क्रीन पर आपकी रिक्वेस्ट का करंट स्टेटस दिख जाता है।",
  "Agli screen par aapki request ka current status dikh jata hai.",
  "The next screen shows the current status of your request.", None),
 ("P7", "पैन अलॉट हो चुका है तो व्यू ई पैन, डाउनलोड ई पैन और क्रिएट ई फाइलिंग अकाउंट, तीनों ऑप्शन मिलते हैं।",
  "PAN allot ho chuka hai to View e-PAN, Download e-PAN aur Create e-Filing Account, teenon option milte hain.",
  "If the PAN has been allotted you get three options: View e-PAN, Download e-PAN and Create e-Filing Account.", None),

 # ---------------------------------------------------------------- PJ download after login
 ("PJ", "ई पैन लॉगिन करके भी डाउनलोड किया जा सकता है।",
  "e-PAN login karke bhi download kiya ja sakta hai.",
  "The e-PAN can also be downloaded after logging in.", None),
 ("PJ", "इसके लिए पहले ई फाइलिंग पोर्टल पर रजिस्टर करना होता है, पैन मिलने के बाद।",
  "Iske liye pehle e-Filing portal par register karna hota hai, PAN milne ke baad.",
  "For that you must first register on the e-Filing portal, after the PAN is issued.", None),
 ("PJ", "लॉगिन करके डैशबोर्ड पर सर्विसेज़ में जाइए, और व्यू स्लैश डाउनलोड ई पैन चुनिए।",
  "Login karke dashboard par Services mein jaiye, aur View slash Download e-PAN chuniye.",
  "After logging in, go to Services on the dashboard and choose View / Download e-PAN.", None),
 ("PJ", "वहां भी आधार नंबर और ओ टी पी डालना होता है, और फिर पैन डाउनलोड हो जाता है।",
  "Wahan bhi Aadhaar number aur OTP dalna hota hai, aur phir PAN download ho jata hai.",
  "There too you enter the Aadhaar number and OTP, and then the PAN downloads.", None),
 ("PJ", "ये पी डी एफ डिजिटली साइन्ड होती है, इसलिए इसे अलग से प्रिंट करवाने की नौबत नहीं आती।",
  "Ye PDF digitally signed hoti hai, isliye ise alag se print karwane ki naubat nahi aati.",
  "This PDF is digitally signed, so you don't need to get it printed separately.", None),

 # ---------------------------------------------------------------- PK common queries
 ("PK", "अब कुछ सवाल, जो इस टॉपिक पर सबसे ज़्यादा पूछे जाते हैं।",
  "Ab kuchh sawal, jo is topic par sabse zyada pooche jate hain.",
  "Now some questions people ask the most on this topic.", None),
 ("PK", "पहला, इसकी फीस कितनी है? ऑफिशियल एफ ए क्यू में लिखा है, ये सर्विस फ्री ऑफ कॉस्ट है।",
  "Pehla, iski fees kitni hai? Official FAQ mein likha hai, ye service free of cost hai.",
  "First, what does it cost? The official FAQ says the service is free of cost.", None),
 ("PK", "दूसरा, मोबाइल आधार से लिंक नहीं है तो? पहले आधार सेंटर जाकर मोबाइल लिंक करवाना होगा।",
  "Doosra, mobile Aadhaar se link nahi hai to? Pehle Aadhaar centre jakar mobile link karwana hoga.",
  "Second, what if the mobile is not linked to Aadhaar? You must first get it linked at an Aadhaar centre.", None),
 ("PK", "तीसरा, डिजिलॉकर अकाउंट नहीं है तो? उसी फ्लो के अंदर आधार वाले मोबाइल से अकाउंट बन जाता है।",
  "Teesra, DigiLocker account nahi hai to? Usi flow ke andar Aadhaar wale mobile se account ban jata hai.",
  "Third, what if you have no DigiLocker account? One can be created inside the same flow with your Aadhaar mobile.", None),
 ("PK", "चौथा, डिजिलॉकर खुल ही नहीं रहा? थोड़ी देर रुककर दोबारा कोशिश कीजिए, और बीच में पेज रिफ्रेश मत कीजिए।",
  "Chautha, DigiLocker khul hi nahi raha? Thodi der rukkar dobara koshish kijiye, aur beech mein page refresh mat kijiye.",
  "Fourth, what if DigiLocker won't open? Wait a while and try again, and don't refresh the page mid-process.", None),
 ("PK", "पांचवां, पहले से पैन है तो? तब ये सर्विस नहीं चलेगी, और एक से ज़्यादा पैन रखना अलाउड भी नहीं है।",
  "Paanchva, pehle se PAN hai to? Tab ye service nahi chalegi, aur ek se zyada PAN rakhna allowed bhi nahi hai.",
  "Fifth, what if you already have a PAN? Then this service won't work, and holding more than one PAN is not allowed.", None),
 ("PK", "छठा, ईमेल डालना कंपलसरी है? नहीं, ईमेल लिंक या वैलिडेट करना ऑप्शनल रखा गया है।",
  "Chhatha, email dalna compulsory hai? Nahi, email link ya validate karna optional rakha gaya hai.",
  "Sixth, is the e-mail compulsory? No, linking or validating the e-mail is optional.", None),

 # ---------------------------------------------------------------- PL recap + outro
 ("PL", "तो दोस्तों, आधार और डिजिलॉकर से पैन कार्ड बिना फीस के बन जाता है, और वो भी घर बैठे।",
  "To doston, Aadhaar aur DigiLocker se PAN card bina fees ke ban jata hai, aur wo bhi ghar baithe.",
  "So friends, with Aadhaar and DigiLocker a PAN card is made without any fee, sitting at home.", None),
 ("PL", "बस आधार से मोबाइल लिंक हो, डिजिलॉकर में डेट ऑफ बर्थ का प्रूफ हो, और पहले से पैन न हो।",
  "Bas Aadhaar se mobile link ho, DigiLocker mein date of birth ka proof ho, aur pehle se PAN na ho.",
  "Just make sure the mobile is linked to Aadhaar, DigiLocker has a date-of-birth proof, and you have no PAN already.", None),
 ("PL", "पैन अप्लाई, करेक्शन और स्टेटस चेक से लेकर बच्चे के पैन तक, सबके वीडियो चैनल पर हैं।",
  "PAN apply, correction aur status check se lekar bachche ke PAN tak, sabke video channel par hain.",
  "From PAN apply, correction and status check to a child's PAN, every video is on the channel.", None),
 ("PL", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
  "Video achha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
  "If you liked the video, please like and share, and subscribe to Service Queries. Thank you!", "voice_dlf/line_045.wav"),
]

out, new, k = [], {}, 0
for seg, d, h, e, wav in L:
    if wav is None:                      # next free number for a line that still has to be spoken
        k += 1
        wav = f"{V}/line_{k:03d}.wav"
    if wav.startswith(V + "/"):          # lines pinned to a number (added after the first run) keep it
        new[int(wav[-7:-4])] = d
    out.append([seg, d, h, e, wav])
json.dump(out, open(f"{HERE}/script_ep.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(new[i] for i in sorted(new)) + "\n")
segs = []
for s, *_ in out:
    if not segs or segs[-1][0] != s:
        segs.append([s, 0])
    segs[-1][1] += 1
print(len(out), "lines,", len(new), "new |", " ".join(f"{s}{n}" for s, n in segs))
