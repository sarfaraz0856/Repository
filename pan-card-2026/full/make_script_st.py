"""Script for the PAN application status video. Writes script_st.json and the TTS text file (one Devanagari line each).
   python3 make_script_st.py [tts_text_file]"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
V = "voice_stf"
L = [
 ("SA", "पैन कार्ड अप्लाई कर दिया है, और जानना है कि कार्ड कहां तक पहुंचा तो ये वीडियो आपके लिए है।",
  "PAN card apply kar diya hai, aur jaanna hai ki card kahan tak pahuncha, to ye video aapke liye hai.",
  "Applied for a PAN card and want to know how far it has reached? Then this video is for you."),
 ("SA", "इस वीडियो में प्रोटियन की ऑफिशियल वेबसाइट से, पैन कार्ड का स्टेटस चेक करना स्टेप बाय स्टेप बताऊंगा।",
  "Is video mein Protean ki official website se, PAN card ka status check karna, step by step bataunga.",
  "In this video I'll show, step by step, how to check your PAN card status on Protean's official website."),
 ("SA", "साथ ही एस एम एस और कॉल से स्टेटस कैसे पता करें, ये भी बताऊंगा, तो वीडियो एंड तक देखिए।",
  "Saath hi SMS aur call se status kaise pata karein, ye bhi bataunga, to video end tak dekhiye.",
  "I'll also tell you how to get the status by SMS and by call, so watch till the end."),

 ("SN", "स्टेटस चेक करने के लिए बस एक ही चीज़ चाहिए, पंद्रह डिजिट का एक्नॉलेजमेंट नंबर।",
  "Status check karne ke liye bas ek hi cheez chahiye, 15 digit ka acknowledgement number.",
  "To check the status you need just one thing: the 15-digit acknowledgement number."),
 ("SN", "ये नंबर पैन अप्लाई करने के बाद मिलता है, एक्नॉलेजमेंट स्लिप पर लिखा होता है, और ईमेल पर भी आता है।",
  "Ye number PAN apply karne ke baad milta hai, acknowledgement slip par likha hota hai, aur email par bhi aata hai.",
  "You get this number after applying for PAN; it is printed on the acknowledgement slip and also comes by email."),
 ("SN", "एक बात ध्यान रखिए, स्टेटस अप्लाई करने के तीन दिन बाद दिखना शुरू होता है।",
  "Ek baat dhyan rakhiye, status apply karne ke teen din baad dikhna shuru hota hai.",
  "Keep one thing in mind: the status starts showing three days after you apply."),
 ("SN", "और नॉर्मली पैन कार्ड बनकर डिस्पैच होने में दो हफ्ते तक लग जाते हैं।",
  "Aur normally PAN card bankar dispatch hone mein do hafte tak lag jate hain.",
  "And normally it takes up to two weeks for the PAN card to be made and dispatched."),

 ("S1", "अब ब्राउज़र में प्रोटियन का ऑनलाइन पैन वाला पेज खोलिए, इसका लिंक डिस्क्रिप्शन में दिया है।",
  "Ab browser mein Protean ka online PAN wala page kholiye, iska link description mein diya hai.",
  "Now open Protean's online PAN page in your browser; the link is in the description."),
 ("S1", "यहां ऊपर, नो स्टेटस ऑफ पैन एप्लीकेशन का बटन है, इस पर क्लिक कीजिए।",
  "Yahan upar, Know Status Of PAN Application ka button hai, is par click kijiye.",
  "At the top there is a Know Status Of PAN Application button; click it."),

 ("S2", "अब एक नया पेज खुलेगा, जहां पैन एप्लीकेशन का स्टेटस ट्रैक कर सकते हैं।",
  "Ab ek naya page khulega, jahan PAN application ka status track kar sakte hain.",
  "A new page opens where you can track the status of your PAN application."),
 ("S2", "यहां एप्लीकेशन टाइप में, पैन न्यू या चेंज रिक्वेस्ट वाला ऑप्शन चुनिए।",
  "Yahan Application Type mein, PAN - New / Change Request wala option chuniye.",
  "Under Application Type, choose the PAN - New / Change Request option."),
 ("S2", "फिर इस बॉक्स में, अपना पंद्रह डिजिट का एक्नॉलेजमेंट नंबर भरिए।",
  "Phir is box mein, apna 15 digit ka acknowledgement number bhariye.",
  "Then enter your 15-digit acknowledgement number in this box."),
 ("S2", "अब कैप्चा पूरा कीजिए, और सबमिट पर क्लिक कीजिए।",
  "Ab captcha poora kijiye, aur Submit par click kijiye.",
  "Now complete the captcha and click Submit."),

 ("S3", "सबमिट करते ही, आपकी एप्लीकेशन का स्टेटस स्क्रीन पर आ जाएगा।",
  "Submit karte hi, aapki application ka status screen par aa jayega.",
  "As soon as you submit, the status of your application appears on the screen."),
 ("S3", "जैसे यहां लिखा है, कि एप्लीकेशन अभी इनकम टैक्स डिपार्टमेंट के पास अंडर प्रोसेस है।",
  "Jaise yahan likha hai, ki application abhi Income Tax Department ke paas under process hai.",
  "For example, here it says the application is under process at the Income Tax Department."),

 ("ST", "स्टेटस में अलग अलग मैसेज आ सकते हैं।",
  "Status mein alag alag message aa sakte hain.",
  "The status can show different messages."),
 ("ST", "अंडर प्रोसेस लिखा है, तो मतलब आपकी एप्लीकेशन पर अभी काम चल रहा है।",
  "Under process likha hai, to matlab aapki application par abhi kaam chal raha hai.",
  "If it says under process, your application is still being worked on."),
 ("ST", "कार्ड डिस्पैच हो गया है, तो स्पीड पोस्ट का ट्रैकिंग नंबर भी दिखता है, जिससे इंडिया पोस्ट की वेबसाइट पर कार्ड ट्रैक कर सकते हैं।",
  "Card dispatch ho gaya hai, to Speed Post ka tracking number bhi dikhta hai, jisse India Post ki website par card track kar sakte hain.",
  "If the card has been dispatched, the Speed Post tracking number is shown too, so you can track the card on India Post's website."),
 ("ST", "और अगर एप्लीकेशन में कोई प्रॉब्लम है, तो वो भी यहीं लिखा आता है।",
  "Aur agar application mein koi problem hai, to wo bhi yahin likha aata hai.",
  "And if there is any problem with the application, that is written here too."),

 ("SM", "वेबसाइट के साथ साथ, स्टेटस पता करने के दो और ऑप्शन भी हैं।",
  "Website ke saath saath, status pata karne ke do aur option bhi hain.",
  "Besides the website, there are two more ways to get the status."),
 ("SM", "पहला एस एम एस। मैसेज में पी टी एन पैन लिखिए, फिर स्पेस देकर पंद्रह डिजिट का एक्नॉलेजमेंट नंबर लिखिए, और फाइव सेवन फाइव सेवन फाइव पर भेज दीजिए।",
  "Pehla SMS. Message mein PTNPAN likhiye, phir space dekar 15 digit ka acknowledgement number likhiye, aur 57575 par bhej dijiye.",
  "First, SMS. Type PTNPAN, then a space and the 15-digit acknowledgement number, and send it to 57575."),
 ("SM", "दूसरा कॉल। प्रोटियन की हेल्पलाइन पर कॉल करके भी स्टेटस पूछ सकते हैं जिसका नंबर स्क्रीन पर है।",
  "Doosra call. Protean ki helpline par call karke bhi status pooch sakte hain, jiska number screen par hai.",
  "Second, call. You can also ask for the status on Protean's helpline; the number is on screen."),
 ("SM", "और अगर आपने यू टी आई से अप्लाई किया था, तो स्टेटस यू टी आई की वेबसाइट पर चेक होगा।",
  "Aur agar aapne UTI se apply kiya tha, to status UTI ki website par check hoga.",
  "And if you applied through UTI, the status is checked on UTI's website."),

 ("SI", "तो दोस्तों, ऐसे आप घर बैठे, अपने पैन कार्ड का स्टेटस चेक कर सकते हैं।",
  "To doston, aise aap ghar baithe, apne PAN card ka status check kar sakte hain.",
  "So friends, this is how you can check your PAN card status from home."),
 ("SI", "पैन बन जाए, तो ई पैन डाउनलोड करने का वीडियो भी चैनल पर है, लिंक डिस्क्रिप्शन में मिल जाएगा।",
  "PAN ban jaye, to e-PAN download karne ka video bhi channel par hai, link description mein mil jayega.",
  "Once the PAN is made, the e-PAN download video is also on the channel; the link is in the description."),
]
out = [[s, d, h, e, f"{V}/line_{i+1:03d}.wav"] for i, (s, d, h, e) in enumerate(L)]
# the outro line is the same sentence as in the e-PAN download video: its cleaned take is reused
out.append(["SI", "वीडियो अच्छा लगा हो, तो लाइक और शेयर कीजिए, और सर्विस क्वेरीज़ चैनल को सब्सक्राइब कीजिए। थैंक यू!",
            "Video achha laga ho, to like aur share kijiye, aur Service Queries channel ko subscribe kijiye. Thank you!",
            "If you liked the video, please like and share, and subscribe to Service Queries. Thank you!", "voice_dlf/line_045.wav"])
json.dump(out, open(f"{HERE}/script_st.json", "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 1:
    open(sys.argv[1], "w", encoding="utf-8").write("\n".join(x[1] for x in out[:-1]) + "\n")
print(len(out), "lines")
