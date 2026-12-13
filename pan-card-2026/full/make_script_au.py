"""Script for the "PAN address change (Aadhaar e-KYC)" video.
   Writes script_au.json and a TTS text file that holds ONLY the new lines.
   python3 make_script_au.py [tts_text_file_for_new_lines]

Every fact below is taken from Protean's own PAN pages, read 13 December 2026. Nothing else is
stated in the video.

 - Protean PAN services home page (tinpan.proteantech.in)
   A notice pop-up with a 'Continue' button opens first. Under 'PAN Services links' the third
   entry is 'Address/Mobile number/Email ID update in PAN'; the list also has 'Re-print PAN
   Card'. Under 'Other Services links' there is 'Link PAN to Aadhar'.

 - Address Update Facility (onlineservices.proteantech.in/paam/endUserAddressUpdate.html)
   "Important instructions for Address Update facility through Aadhaar based e-KYC:
    1. This facility is free of cost.
    2. This facility can be used by those users who have linked their PAN with Aadhaar & want
       to update their address in PAN database as per Aadhaar.
    3. To avail Address Update facility, Aadhaar is mandatory and Mobile number / email ID
       should have been registered in Aadhaar. (To check registered mobile number/email ID in
       Aadhaar, please visit at https://uidai.gov.in/)
    4. One time password (OTP) would be sent on your mobile number/email ID linked with your
       Aadhaar to generate Aadhaar Based e-KYC.
    5. After generation of Aadhaar based e-KYC, the address as per Aadhaar will be updated in
       PAN Database.
    6. After update of address in PAN Database, an intimation of the same will be sent via
       email to the mobile number and e-mail ID mentioned by the user while using this facility.
    7. Mobile number & e-mail ID confirmed by user would be updated in PAN database of Income
       Tax Department."
   The form has exactly three inputs: PAN, Aadhaar, Date of Birth (Month of Birth, Year of
   Birth). There is no address field. Below them: a consent (Aadhaar details used for the
   Address Update Facility; authentication through OTP or Biometric; Photo and Demographic
   details - Name, Gender, Date of Birth and Address - used for the address update facility)
   with a tick box, 'Select Language' (English, Hindi, Gujarati, Marathi, Tamil, Telugu,
   Bengali) with 'Play audio' / 'Stop audio' that reads the consent aloud, 'Validate
   reCAPTCHA', and the 'Submit' and 'Reset' buttons. Footer: customer care 020-27218080, any
   day between 7 am to 11 pm.

 - PAN FAQ (tinpan.proteantech.in/faqs/pan/faq-pan-reqfornewpan.html)
   "What is the procedure to be followed when the applicant wants to update only the
   communication address?" - For any update in existing PAN details the applicant is required
   to fill the form 'Request for New PAN Card or / and Changes or Correction in PAN Data Form';
   fill all the columns and tick the box on the left margin of address for communication (in
   case of online application this box is ticked by default); indicate whether this is the
   Residence or Office address; it is mandatory for the applicant to provide proof of
   communication address.

 - Guidelines for the change request (tinpan.proteantech.in/services/pan/correction.html)
   The page carries a fee table for the change request application (so that form is not free).

Nothing is ever submitted in the recording: the captcha is not solved, no OTP is requested and
the Submit button is only highlighted. The PAN / Aadhaar typed on screen are fictional samples.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_auf"

L = [
 # ---------------------------------------------------------------- UA  intro (card)
 ("UA", "क्या आपके पैन कार्ड में अभी भी पुराना एड्रेस है?",
  "Kya aapke PAN card mein abhi bhi purana address hai?",
  "Does your PAN card still carry your old address?", None),
 ("UA", "घर या शहर बदल गया, पर पैन के रिकॉर्ड में एड्रेस वही पुराना।",
  "Ghar ya shehar badal gaya, par PAN ke record mein address wahi purana.",
  "The house or the city changed, but the PAN record still has the old address.", None),
 ("UA", "इसे चेंज करने का एक फ्री ऑप्शन है, वो भी ऑनलाइन, आधार की मदद से।",
  "Ise change karne ka ek free option hai, wo bhi online, Aadhaar ki madad se.",
  "There is a free way to change it, online, with the help of Aadhaar.", None),
 ("UA", "इस वीडियो में प्रोटीन के ऑफिशियल पोर्टल पर, पूरा प्रोसेस स्क्रीन पर देखेंगे।",
  "Is video mein Protean ke official portal par, poora process screen par dekhenge.",
  "In this video we go through the whole process on Protean's official portal, on screen.", None),
 ("UA", "और ये भी, कि किन लोगों के लिए ये ऑप्शन नहीं है, और तब क्या करना है।",
  "Aur ye bhi, ki kin logon ke liye ye option nahin hai, aur tab kya karna hai.",
  "And also who cannot use this option, and what to do then.", None),
 # ---------------------------------------------------------------- U1  home page -> the link
 ("U1", "सबसे पहले प्रोटीन की पैन सर्विसेज़ वाली ऑफिशियल साइट खोलिए।",
  "Sabse pehle Protean ki PAN services wali official site kholiye.",
  "First, open Protean's official PAN services site.", None),
 ("U1", "साइट खुलते ही एक नोटिस आता है। इसे पढ़कर कंटिन्यू दबा दीजिए।",
  "Site khulte hi ek notice aata hai. Ise padhkar Continue daba dijiye.",
  "A notice opens with the site. Read it and press Continue.", None),
 ("U1", "अब पेज को थोड़ा नीचे स्क्रॉल कीजिए। यहां पैन सर्विसेज़ लिंक्स की लिस्ट है।",
  "Ab page ko thoda neeche scroll kijiye. Yahan PAN Services links ki list hai.",
  "Now scroll down a little. Here is the list of PAN Services links.", None),
 ("U1", "इसमें तीसरा ऑप्शन है, एड्रेस, मोबाइल नंबर, ईमेल आई डी अपडेट इन पैन।",
  "Ismein teesra option hai, Address, Mobile number, Email ID update in PAN.",
  "The third option is 'Address/Mobile number/Email ID update in PAN'.", None),
 ("U1", "इसी पर क्लिक करना है।",
  "Isi par click karna hai.",
  "This is the one to click.", None),
 # ---------------------------------------------------------------- U2  the seven instructions
 ("U2", "एड्रेस अपडेट फैसिलिटी का पेज खुल गया।",
  "Address Update Facility ka page khul gaya.",
  "The Address Update Facility page is open.", None),
 ("U2", "फॉर्म भरने से पहले राइट साइड की इंस्ट्रक्शन्स पढ़ लीजिए। पूरा प्रोसेस यहीं लिखा है।",
  "Form bharne se pehle right side ki instructions padh lijiye. Poora process yahin likha hai.",
  "Before filling the form, read the instructions on the right. The whole process is written here.", None),
 ("U2", "पहली बात, ये फैसिलिटी बिल्कुल फ्री है। कोई फीस नहीं लगती।",
  "Pehli baat, ye facility bilkul free hai. Koi fees nahin lagti.",
  "First, this facility is completely free. There is no fee.", None),
 ("U2", "दूसरी बात, ये उन्हीं लोगों के लिए है, जिनका पैन आधार से लिंक है,",
  "Doosri baat, ye unhin logon ke liye hai, jinka PAN Aadhaar se link hai,",
  "Second, it is for those whose PAN is linked with Aadhaar,", None),
 ("U2", "और जो पैन डेटाबेस में अपना एड्रेस, आधार के हिसाब से अपडेट करना चाहते हैं।",
  "aur jo PAN database mein apna address, Aadhaar ke hisaab se update karna chahte hain.",
  "and who want to update their address in the PAN database as per Aadhaar.", None),
 ("U2", "तीसरी बात, आधार कंपलसरी है, और आधार में मोबाइल नंबर या ईमेल आई डी रजिस्टर्ड होना चाहिए।",
  "Teesri baat, Aadhaar compulsory hai, aur Aadhaar mein mobile number ya email ID registered hona chahiye.",
  "Third, Aadhaar is mandatory, and a mobile number or email ID must be registered in Aadhaar.", None),
 ("U2", "चौथा पॉइंट, ओ टी पी उसी मोबाइल या ईमेल पर आएगा, जो आधार से लिंक है।",
  "Chautha point, OTP usi mobile ya email par aayega, jo Aadhaar se link hai.",
  "Fourth, the OTP comes on the mobile or email that is linked with Aadhaar.", None),
 ("U2", "उसी ओ टी पी से, आधार बेस्ड, ई के वाई सी जनरेट होता है।",
  "Usi OTP se, Aadhaar based e-KYC generate hota hai.",
  "That OTP is used to generate the Aadhaar based e-KYC.", None),
 ("U2", "पांचवां पॉइंट, ई के वाई सी के बाद, आधार वाला एड्रेस पैन डेटाबेस में अपडेट हो जाएगा।",
  "Paanchvan point, e-KYC ke baad, Aadhaar wala address PAN database mein update ho jayega.",
  "Fifth, after the e-KYC, the address as per Aadhaar is updated in the PAN database.", None),
 ("U2", "छठा पॉइंट, अपडेट के बाद इसका इंटिमेशन भेजा जाएगा, आपके मोबाइल नंबर और ईमेल पर।",
  "Chhatha point, update ke baad iska intimation bheja jayega, aapke mobile number aur email par.",
  "Sixth, after the update an intimation is sent to your mobile number and email.", None),
 ("U2", "और सातवां, जो मोबाइल नंबर और ईमेल आप यहां कन्फर्म करेंगे, वो भी पैन डेटाबेस में अपडेट हो जाएगा।",
  "Aur saatvan, jo mobile number aur email aap yahan confirm karenge, wo bhi PAN database mein update ho jayega.",
  "And seventh, the mobile number and email you confirm here are also updated in the PAN database.", None),
 # ---------------------------------------------------------------- UB  what you need (card)
 ("UB", "तो शुरू करने से पहले, तीन चीज़ें चेक कर लीजिए।",
  "To shuru karne se pehle, teen cheezein check kar lijiye.",
  "So before you start, check three things.", None),
 ("UB", "एक, आपका पैन और आधार लिंक होना चाहिए।",
  "Ek, aapka PAN aur Aadhaar link hona chahiye.",
  "One, your PAN and Aadhaar must be linked.", None),
 ("UB", "दो, आधार में मोबाइल नंबर या ईमेल रजिस्टर्ड हो, और वो फोन आपके पास हो।",
  "Do, Aadhaar mein mobile number ya email registered ho, aur wo phone aapke paas ho.",
  "Two, a mobile number or email is registered in Aadhaar, and that phone is with you.", None),
 ("UB", "तीन, आधार में जो एड्रेस है, वो सही हो। क्योंकि पैन में वही एड्रेस जाएगा।",
  "Teen, Aadhaar mein jo address hai, wo sahi ho. Kyonki PAN mein wahi address jayega.",
  "Three, the address in Aadhaar is the right one, because that is the address that goes into PAN.", None),
 ("UB", "पैन अभी आधार से लिंक नहीं है? तो लिंक करने का पूरा वीडियो चैनल पर है।",
  "PAN abhi Aadhaar se link nahin hai? To link karne ka poora video channel par hai.",
  "PAN not linked with Aadhaar? The full linking video is on the channel.", None),
 # ---------------------------------------------------------------- U3  the form
 ("U3", "अब फॉर्म देखते हैं। इसमें बस तीन चीज़ें भरनी हैं।",
  "Ab form dekhte hain. Ismein bas teen cheezein bharni hain.",
  "Now the form. There are just three things to fill in.", None),
 ("U3", "पहले बॉक्स में अपना पैन नंबर डालिए।",
  "Pehle box mein apna PAN number daaliye.",
  "Enter your PAN in the first box.", None),
 ("U3", "दूसरे बॉक्स में आधार नंबर।",
  "Doosre box mein Aadhaar number.",
  "The Aadhaar number in the second box.", None),
 ("U3", "फिर डेट ऑफ बर्थ। यहां बस महीना और साल देना है।",
  "Phir Date of Birth. Yahan bas mahina aur saal dena hai.",
  "Then the Date of Birth. Only the month and the year are asked here.", None),
 ("U3", "महीना सेलेक्ट कीजिए, और साल टाइप कीजिए।",
  "Month select kijiye, aur year type kijiye.",
  "Select the month, and type the year.", None),
 ("U3", "ध्यान से देखिए, इस पूरे फॉर्म में कहीं भी, एड्रेस टाइप करने का कोई बॉक्स नहीं है।",
  "Dhyan se dekhiye, is poore form mein kahin bhi, address type karne ka koi box nahin hai.",
  "Look closely: nowhere in this form is there a box to type an address.", None),
 ("U3", "क्योंकि एड्रेस आप नहीं लिखते, वो सीधा आधार से लिया जाता है।",
  "Kyonki address aap nahin likhte, wo seedha Aadhaar se liya jata hai.",
  "Because you do not write the address; it is taken straight from Aadhaar.", None),
 ("U3", "नीचे एक कंसेंट लिखा हुआ है, कि आधार की डिटेल एड्रेस अपडेट के लिए यूज़ होगी,",
  "Neeche ek consent likha hua hai, ki Aadhaar ki detail address update ke liye use hogi,",
  "Below is the consent: your Aadhaar details will be used for the address update,", None),
 ("U3", "और ऑथेंटिकेशन, ओ टी पी या बायोमेट्रिक से होगा।",
  "aur authentication, OTP ya biometric se hoga.",
  "and the authentication is through OTP or biometric.", None),
 ("U3", "इसे पढ़कर चेक बॉक्स पर टिक कीजिए।",
  "Ise padhkar check box par tick kijiye.",
  "Read it and tick the check box.", None),
 ("U3", "चाहें तो कंसेंट अपनी लैंग्वेज में सुन भी सकते हैं।",
  "Chahein to consent apni language mein sun bhi sakte hain.",
  "You can also listen to the consent in your own language.", None),
 ("U3", "सेलेक्ट लैंग्वेज में हिंदी, गुजराती, मराठी, तमिल, तेलुगु और बंगाली है। फिर प्ले ऑडियो दबाइए।",
  "Select Language mein Hindi, Gujarati, Marathi, Tamil, Telugu aur Bengali hai. Phir Play audio dabaiye.",
  "'Select Language' has Hindi, Gujarati, Marathi, Tamil, Telugu and Bengali. Then press 'Play audio'.", None),
 ("U3", "इसके बाद कैप्चा वैलिडेट कीजिए।",
  "Iske baad captcha validate kijiye.",
  "After that, validate the captcha.", None),
 ("U3", "और लास्ट में सबमिट। इस वीडियो में सबमिट नहीं दबा रहे, क्योंकि ये डेमो डिटेल है।",
  "Aur last mein Submit. Is video mein Submit nahin daba rahe, kyonki ye demo detail hai.",
  "And finally Submit. We are not pressing Submit in this video, because these are demo details.", None),
 # ---------------------------------------------------------------- UC  after Submit (card)
 ("UC", "सबमिट के बाद क्या होता है, ये उसी पेज की इंस्ट्रक्शन्स में लिखा है।",
  "Submit ke baad kya hota hai, ye usi page ki instructions mein likha hai.",
  "What happens after Submit is written in the instructions on that same page.", None),
 ("UC", "आधार से लिंक मोबाइल या ईमेल पर ओ टी पी आता है।",
  "Aadhaar se link mobile ya email par OTP aata hai.",
  "An OTP comes on the mobile or email linked with Aadhaar.", None),
 ("UC", "उस ओ टी पी से, आधार बेस्ड, ई के वाई सी जनरेट होता है।",
  "Us OTP se, Aadhaar based e-KYC generate hota hai.",
  "With that OTP the Aadhaar based e-KYC is generated.", None),
 ("UC", "फिर आधार वाला एड्रेस, पैन डेटाबेस में अपडेट हो जाता है।",
  "Phir Aadhaar wala address, PAN database mein update ho jata hai.",
  "Then the address as per Aadhaar is updated in the PAN database.", None),
 ("UC", "अपडेट का इंटिमेशन, आपके मोबाइल और ईमेल पर भेजा जाता है।",
  "Update ka intimation, aapke mobile aur email par bheja jata hai.",
  "An intimation of the update is sent to your mobile and email.", None),
 ("UC", "और कन्फर्म किया हुआ मोबाइल नंबर और ईमेल भी, पैन डेटाबेस में अपडेट हो जाता है।",
  "Aur confirm kiya hua mobile number aur email bhi, PAN database mein update ho jata hai.",
  "And the mobile number and email you confirmed are also updated in the PAN database.", None),
 # ---------------------------------------------------------------- U4  the other route (FAQ)
 ("U4", "अब एक सवाल। जिनका काम इस फैसिलिटी से नहीं होगा, वो लोग क्या करें?",
  "Ab ek sawaal. Jinka kaam is facility se nahin hoga, wo log kya karein?",
  "Now the question: what about those for whom this facility will not work?", None),
 ("U4", "जैसे, पैन में कोई दूसरा एड्रेस चाहिए, जो आधार में नहीं है।",
  "Jaise, PAN mein koi doosra address chahiye, jo Aadhaar mein nahin hai.",
  "For example, you want a different address in PAN, one that is not in Aadhaar.", None),
 ("U4", "इसका जवाब प्रोटीन के एफ ए क्यू में है।",
  "Iska jawab Protean ke FAQ mein hai.",
  "The answer is in Protean's FAQ.", None),
 ("U4", "सवाल है, बस कम्युनिकेशन एड्रेस अपडेट करना हो, तो प्रोसीजर क्या है।",
  "Sawaal hai, bas communication address update karna ho, to procedure kya hai.",
  "The question: what is the procedure to update only the communication address.", None),
 ("U4", "जवाब में लिखा है, पैन की किसी भी डिटेल के अपडेट के लिए, चेंजेस ऑर करेक्शन इन पैन डेटा वाला फॉर्म भरना है।",
  "Jawab mein likha hai, PAN ki kisi bhi detail ke update ke liye, Changes or Correction in PAN Data wala form bharna hai.",
  "The answer says: for any update in PAN details, fill the 'Changes or Correction in PAN Data' form.", None),
 ("U4", "फॉर्म में एड्रेस फॉर कम्युनिकेशन वाले बॉक्स पर टिक करना है। ऑनलाइन एप्लिकेशन में ये पहले से टिक रहता है।",
  "Form mein address for communication wale box par tick karna hai. Online application mein ye pehle se tick rehta hai.",
  "Tick the box for 'address for communication'. In the online application it is ticked by default.", None),
 ("U4", "ये भी बताना है, कि एड्रेस रेज़िडेंस का है या ऑफिस का।",
  "Ye bhi batana hai, ki address residence ka hai ya office ka.",
  "You also indicate whether it is the Residence or the Office address.", None),
 ("U4", "और कम्युनिकेशन एड्रेस का प्रूफ देना कंपलसरी है।",
  "Aur communication address ka proof dena compulsory hai.",
  "And proof of the communication address is mandatory.", None),
 ("U4", "करेक्शन फॉर्म का पूरा प्रोसेस, चैनल के अलग वीडियो में दिखाया गया है।",
  "Correction form ka poora process, channel ke alag video mein dikhaya gaya hai.",
  "The full correction form process is shown in a separate video on the channel.", None),
 # ---------------------------------------------------------------- UD  the two routes (card)
 ("UD", "तो दोनों रास्ते एक बार साथ में देख लीजिए।",
  "To dono raaste ek baar saath mein dekh lijiye.",
  "So look at both routes side by side.", None),
 ("UD", "पहला, एड्रेस अपडेट फैसिलिटी। ये फ्री है, और एड्रेस आधार वाला ही जाएगा।",
  "Pehla, Address Update Facility. Ye free hai, aur address Aadhaar wala hi jayega.",
  "First, the Address Update Facility. It is free, and only the Aadhaar address goes in.", None),
 ("UD", "इसके लिए पैन आधार लिंक होना चाहिए, और आधार में मोबाइल या ईमेल रजिस्टर्ड होना चाहिए।",
  "Iske liye PAN Aadhaar link hona chahiye, aur Aadhaar mein mobile ya email registered hona chahiye.",
  "For it, PAN and Aadhaar must be linked, and a mobile or email registered in Aadhaar.", None),
 ("UD", "दूसरा, चेंजेस ऑर करेक्शन वाला फॉर्म। इसमें एड्रेस आप खुद भरते हैं, और एड्रेस का प्रूफ देना पड़ता है।",
  "Doosra, Changes or Correction wala form. Ismein address aap khud bharte hain, aur address ka proof dena padta hai.",
  "Second, the Changes or Correction form. You fill in the address yourself, and give proof of address.", None),
 ("UD", "और इस फॉर्म की फीस भी लगती है।",
  "Aur is form ki fees bhi lagti hai.",
  "And this form carries a fee.", None),
 # ---------------------------------------------------------------- U5  two more links on the home page
 ("U5", "प्रोटीन के इसी होम पेज पर, इन्हीं लिंक्स में दो और काम के ऑप्शन हैं।",
  "Protean ke isi home page par, inhin links mein do aur kaam ke option hain.",
  "On Protean's home page, the same links have two more useful options.", None),
 ("U5", "रीप्रिंट पैन कार्ड। कार्ड दोबारा मंगाना हो, तो ये ऑप्शन है।",
  "Re-print PAN Card. Card dobara mangana ho, to ye option hai.",
  "'Re-print PAN Card', if you want the card sent again.", None),
 ("U5", "और अदर सर्विसेज़ में, लिंक पैन टू आधार। पैन आधार लिंक करना हो, तो यहां से।",
  "Aur Other Services mein, Link PAN to Aadhaar. PAN Aadhaar link karna ho, to yahan se.",
  "And under Other Services, 'Link PAN to Aadhar', for linking PAN with Aadhaar.", None),
 # ---------------------------------------------------------------- UE  common queries (card)
 ("UE", "अब वो सवाल, जो लोग सबसे ज़्यादा पूछते हैं।",
  "Ab wo sawaal, jo log sabse zyada poochhte hain.",
  "Now the questions people ask the most.", None),
 ("UE", "फीस कितनी है? पेज पर लिखा है, ये फैसिलिटी फ्री ऑफ कॉस्ट है।",
  "Fees kitni hai? Page par likha hai, ye facility free of cost hai.",
  "How much is the fee? The page says this facility is free of cost.", None),
 ("UE", "क्या एड्रेस खुद टाइप कर सकते हैं? नहीं। यहां एड्रेस आधार के हिसाब से ही अपडेट होता है।",
  "Kya address khud type kar sakte hain? Nahin. Yahan address Aadhaar ke hisaab se hi update hota hai.",
  "Can you type the address yourself? No. Here the address is updated only as per Aadhaar.", None),
 ("UE", "आधार में कौन सा मोबाइल रजिस्टर्ड है, ये कैसे पता चलेगा? पेज पर इसके लिए, यू आई डी ए आई की साइट का लिंक दिया है।",
  "Aadhaar mein kaun sa mobile registered hai, ye kaise pata chalega? Page par iske liye, UIDAI ki site ka link diya hai.",
  "How do you know which mobile is registered in Aadhaar? The page gives the link to the UIDAI site for that.", None),
 ("UE", "क्या इससे नया पैन कार्ड घर आएगा? पेज पर बस डेटाबेस में एड्रेस अपडेट की बात लिखी है।",
  "Kya isse naya PAN card ghar aayega? Page par bas database mein address update ki baat likhi hai.",
  "Will a new PAN card be delivered? The page only speaks of updating the address in the database.", None),
 ("UE", "कार्ड चाहिए, तो रीप्रिंट पैन कार्ड का अलग ऑप्शन है।",
  "Card chahiye, to Re-print PAN Card ka alag option hai.",
  "If you want a card, 'Re-print PAN Card' is a separate option.", None),
 ("UE", "कोई प्रॉब्लम आ जाए तो क्या करें? प्रोटीन का कस्टमर केयर नंबर पेज के नीचे दिया है।",
  "Koi problem aa jaye to kya karein? Protean ka customer care number page ke neeche diya hai.",
  "What if you face a problem? Protean's customer care number is at the bottom of the page.", None),
 ("UE", "ये नंबर सुबह सात से रात ग्यारह बजे तक, हर दिन चालू रहता है।",
  "Ye number subah saat se raat gyarah baje tak, har din chaalu rehta hai.",
  "The number works every day, from 7 am to 11 pm.", None),
 # ---------------------------------------------------------------- UF  outro (card)
 ("UF", "तो ये था पैन में एड्रेस चेंज करने का पूरा प्रोसेस।",
  "To ye tha PAN mein address change karne ka poora process.",
  "So that was the whole process of changing the address in PAN.", None),
 ("UF", "कोई भी डिटेल डालने से पहले, एड्रेस बार में ऑफिशियल साइट का नाम चेक कर लीजिए।",
  "Koi bhi detail daalne se pehle, address bar mein official site ka naam check kar lijiye.",
  "Before entering any detail, check the official site's name in the address bar.", None),
 ("UF", "पैन अप्लाई, करेक्शन, रीप्रिंट और आधार लिंक, सबके वीडियो चैनल पर हैं।",
  "PAN apply, correction, reprint aur Aadhaar link, sabke video channel par hain.",
  "PAN apply, correction, reprint and Aadhaar link: every video is on the channel.", None),
 ("UF", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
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
json.dump(out, open(f"{HERE}/script_au.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(new[i] for i in sorted(new)) + "\n")
segs = []
for s, *_ in out:
    if not segs or segs[-1][0] != s:
        segs.append([s, 0])
    segs[-1][1] += 1
print(len(out), "lines,", len(new), "new |", " ".join(f"{s}{n}" for s, n in segs))
