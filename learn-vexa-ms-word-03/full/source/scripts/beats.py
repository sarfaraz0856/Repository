# EP03 narration: id | Devanagari (for the voice clone) | roman Hinglish (for the repo / description)
import json, os
L = r'''
h1|रिज़्यूमे तो आपने बना लिया। लेकिन क्या आपको पता है, कि रिज़्यूमे के साथ, एक कवर लेटर भी भेजा जाता है?|Resume toh aapne bana liya. Lekin kya aapko pata hai, ki resume ke saath, ek *Cover Letter* bhi bheja jaata hai?
h2|कवर लेटर से कंपनी को पता चलता है, कि आप इस जॉब के लिए, सही क्यों हैं।|Cover letter se company ko pata chalta hai, ki aap is job ke liye, *sahi kyon hain*.
h3|आज के इस वीडियो में, हम माइक्रोसॉफ्ट वर्ड में, एक प्रोफेशनल कवर लेटर, और जॉब एप्लिकेशन लिखना सीखेंगे। वेलकम टू लर्न वेक्सा!|Aaj ke is video mein, hum *Microsoft Word* mein, ek professional *Cover Letter*, aur *Job Application* likhna seekhenge. Welcome to *LEARN VEXA*!
h4|हम लेटर का फ़ॉर्मेट, डेट इन्सर्ट करना, लाइन स्पेसिंग, फ़ाइंड एंड रिप्लेस, और पीडीएफ़, सब कुछ स्टेप बाय स्टेप करेंगे। चलिए शुरू करते हैं!|Hum *letter ka format*, *date insert* karna, *line spacing*, *Find and Replace*, aur *PDF*, sab kuch step by step karenge. Chaliye shuru karte hain!
w1|सबसे पहले समझते हैं, कि कवर लेटर होता क्या है।|Sabse pehle samajhte hain, ki *cover letter* hota kya hai.
w2|कवर लेटर, एक पेज का छोटा सा लेटर होता है, जो रिज़्यूमे के साथ भेजा जाता है।|Cover letter, *ek page* ka chhota sa letter hota hai, jo resume ke saath bheja jaata hai.
w3|रिज़्यूमे में आपकी पूरी जानकारी होती है। और कवर लेटर में आप बताते हैं, कि आप किस पोस्ट के लिए अप्लाई कर रहे हैं, और क्यों।|Resume mein aapki poori jaankari hoti hai. Aur cover letter mein aap batate hain, ki aap *kis post* ke liye apply kar rahe hain, aur *kyon*.
st1|एक प्रोफेशनल लेटर का फ़ॉर्मेट, हमेशा एक जैसा होता है।|Ek professional letter ka *format*, hamesha ek jaisa hota hai.
st2|सबसे ऊपर, आपका नाम और कॉन्टैक्ट डिटेल्स। फिर डेट, और कंपनी का पता।|Sabse upar, aapka *naam* aur *contact details*. Phir *date*, aur *company ka pata*.
st3|उसके बाद सब्जेक्ट लाइन, और ग्रीटिंग। जैसे, डियर सर या मैडम।|Uske baad *subject line*, aur *greeting*. Jaise, *Dear Sir ya Madam*.
st4|फिर तीन छोटे पैराग्राफ़। और लास्ट में, क्लोज़िंग के साथ आपका नाम।|Phir *teen chhote paragraph*. Aur last mein, *closing* ke saath aapka naam.
bd1|वर्ड खोलकर, ब्लैंक डॉक्यूमेंट पर क्लिक कीजिए।|Word kholkar, *Blank document* par click kijiye.
bd2|लेआउट टैब में, मार्जिन्स को नॉर्मल ही रहने दीजिए। लेटर के लिए यही सबसे अच्छा है।|*Layout* tab mein, *Margins* ko *Normal* hi rehne dijiye. Letter ke liye yahi sabse accha hai.
sd1|अब होम टैब पर आकर, सबसे ऊपर अपना नाम टाइप कीजिए।|Ab *Home* tab par aakar, sabse upar apna *naam* type kijiye.
sd2|नाम को सेलेक्ट करके, बोल्ड कीजिए, और फ़ॉन्ट साइज़ सोलह कर दीजिए।|Naam ko select karke, *Bold* kijiye, aur *font size 16* kar dijiye.
sd3|नाम के नीचे, अपना पता, फ़ोन नंबर, और ईमेल आईडी लिखिए।|Naam ke neeche, apna *pata*, *phone number*, aur *email ID* likhiye.
sd4|इन लाइन्स को सेलेक्ट करके, नो स्पेसिंग स्टाइल लगा दीजिए, ताकि लाइन्स पास पास आ जाएँ।|In lines ko select karke, *No Spacing* style laga dijiye, taaki lines paas paas aa jaayein.
sd5|फिर पिछले वीडियो की तरह, बॉर्डर्स में से बॉटम बॉर्डर लगा दीजिए। इससे लेटरहेड जैसा लुक आता है।|Phir pichhle video ki tarah, *Borders* mein se *Bottom Border* laga dijiye. Isse *letterhead* jaisa look aata hai.
dt1|अब डेट डालते हैं। नीचे वाली खाली लाइन में क्लिक कीजिए।|Ab *date* daalte hain. Neeche wali khaali line mein click kijiye.
dt2|डेट खुद टाइप करने की ज़रूरत नहीं है। इन्सर्ट टैब में, डेट एंड टाइम पर क्लिक कीजिए।|Date khud type karne ki zaroorat nahi hai. *Insert* tab mein, *Date and Time* par click kijiye.
dt3|यहाँ से अपनी पसंद का फ़ॉर्मेट चुनिए, और ओके कर दीजिए। आज की डेट अपने आप आ गई।|Yahan se apni pasand ka *format* chuniye, aur *OK* kar dijiye. Aaj ki date apne aap aa gayi.
dt4|इसका शॉर्टकट है, ऑल्ट, शिफ़्ट, डी।|Iska shortcut hai, *Alt + Shift + D*.
rv1|डेट के नीचे, जिसे लेटर भेजना है, उसकी डिटेल्स लिखते हैं। सबसे पहले लिखिए, टू।|Date ke neeche, jise letter bhejna hai, uski details likhte hain. Sabse pehle likhiye, *To*.
rv2|अब एक प्रो ट्रिक। लाइन बदलने के लिए, एंटर की जगह, शिफ़्ट एंटर दबाइए।|Ab ek *pro trick*. Line badalne ke liye, Enter ki jagah, *Shift + Enter* dabaiye.
rv3|इससे नई लाइन तो बनती है, लेकिन बीच में एक्स्ट्रा स्पेस नहीं आती।|Isse nayi line toh banti hai, lekin beech mein *extra space* nahi aati.
rv4|इसी तरह लिखिए, द एचआर मैनेजर, कंपनी का नाम, और कंपनी का पता।|Isi tarah likhiye, *The HR Manager*, *company ka naam*, aur *company ka pata*.
sb1|अब सबसे ज़रूरी लाइन, सब्जेक्ट। इसमें साफ़ लिखिए, कि आप किस पोस्ट के लिए अप्लाई कर रहे हैं।|Ab sabse zaroori line, *Subject*. Isme saaf likhiye, ki aap *kis post* ke liye apply kar rahe hain.
sb2|सब्जेक्ट लाइन को सेलेक्ट करके, बोल्ड, और अंडरलाइन कर दीजिए। कंट्रोल बी, और कंट्रोल यू।|Subject line ko select karke, *Bold*, aur *Underline* kar dijiye. *Ctrl + B*, aur *Ctrl + U*.
gr1|इसके बाद ग्रीटिंग लिखिए। डियर सर या मैडम, और उसके बाद कॉमा।|Iske baad *greeting* likhiye. *Dear Sir ya Madam*, aur uske baad *comma*.
b1|अब लेटर का मेन हिस्सा, यानी बॉडी। इसे तीन छोटे पैराग्राफ़ में लिखिए।|Ab letter ka main hissa, yaani *body*. Ise *teen chhote paragraph* mein likhiye.
b2|पहले पैराग्राफ़ में बताइए, कि आप किस पोस्ट के लिए अप्लाई कर रहे हैं, और इस जॉब के बारे में, आपको कहाँ से पता चला।|*Pehle paragraph* mein bataiye, ki aap kis post ke liye apply kar rahe hain, aur is job ke baare mein, aapko kahan se pata chala.
b3|दूसरे पैराग्राफ़ में, अपनी पढ़ाई, स्किल्स, और एक्सपीरियंस लिखिए। वही बातें लिखिए, जो इस जॉब के काम की हैं।|*Doosre paragraph* mein, apni *padhai*, *skills*, aur *experience* likhiye. Wahi baatein likhiye, jo is job ke kaam ki hain.
b4|तीसरे पैराग्राफ़ में बताइए, कि रिज़्यूमे साथ में अटैच है, और आप इंटरव्यू के लिए तैयार हैं। लास्ट में थैंक यू लिखना मत भूलिए।|*Teesre paragraph* mein bataiye, ki resume saath mein *attach* hai, aur aap *interview* ke liye taiyaar hain. Last mein *Thank you* likhna mat bhooliye.
f1|अब तीनों पैराग्राफ़ सेलेक्ट कीजिए, और जस्टिफ़ाई कर दीजिए। कंट्रोल जे।|Ab teenon paragraph select kijiye, aur *Justify* kar dijiye. *Ctrl + J*.
f2|फिर लाइन स्पेसिंग में, वन पॉइंट वन फ़ाइव चुनिए। इससे लेटर पढ़ने में आसान हो जाता है।|Phir *Line Spacing* mein, *1.15* chuniye. Isse letter padhne mein aasaan ho jaata hai.
cl1|अब क्लोज़िंग। योर्स फ़ेथफ़ुली लिखकर, कॉमा लगाइए।|Ab *closing*. *Yours faithfully* likhkar, comma lagaiye.
cl2|साइन करने के लिए, थोड़ी जगह छोड़िए, और नीचे अपना पूरा नाम लिखिए।|*Sign* karne ke liye, thodi jagah chhodiye, aur neeche apna *poora naam* likhiye.
cl3|सबसे नीचे एनक्लोज़र लिखिए। यानी लेटर के साथ, आप क्या भेज रहे हैं। जैसे, रिज़्यूमे।|Sabse neeche *Enclosure* likhiye. Yaani letter ke saath, aap kya bhej rahe hain. Jaise, *Resume*.
sp1|लेटर भेजने से पहले, स्पेलिंग ज़रूर चेक कीजिए। एक छोटी सी गलती भी, बुरा इम्प्रेशन डालती है।|Letter bhejne se pehle, *spelling* zaroor check kijiye. Ek chhoti si galti bhi, bura impression daalti hai.
sp2|रिव्यू टैब में, स्पेलिंग एंड ग्रामर पर क्लिक कीजिए। या सीधे एफ़ सेवन दबाइए।|*Review* tab mein, *Spelling and Grammar* par click kijiye. Ya seedhe *F7* dabaiye.
sp3|वर्ड ने गलती पकड़ ली। सही स्पेलिंग पर क्लिक करते ही, वो ठीक हो गई।|Word ne galti pakad li. *Sahi spelling* par click karte hi, wo theek ho gayi.
sv1|अब कंट्रोल एस दबाकर, फ़ाइल सेव कीजिए। नाम में अपना नाम, और साथ में कवर लेटर लिखिए।|Ab *Ctrl + S* dabakar, file save kijiye. Naam mein apna naam, aur saath mein *Cover Letter* likhiye.
sv2|ईमेल से भेजने के लिए, इसे पीडीएफ़ में भी सेव कीजिए। फ़ाइल, सेव ऐज़, और टाइप में पीडीएफ़ चुनिए।|Email se bhejne ke liye, ise *PDF* mein bhi save kijiye. *File*, *Save As*, aur type mein *PDF* chuniye.
sv3|लीजिए, आपका कवर लेटर, पीडीएफ़ में तैयार है।|Lijiye, aapka cover letter, *PDF* mein taiyaar hai.
fr1|अब एक बहुत काम की ट्रिक। अगर यही लेटर, किसी दूसरी कंपनी को भेजना हो, तो पूरा लेटर दोबारा टाइप मत कीजिए।|Ab ek bahut kaam ki *trick*. Agar yahi letter, kisi *doosri company* ko bhejna ho, toh poora letter dobara type mat kijiye.
fr2|कंट्रोल एच दबाइए। फ़ाइंड एंड रिप्लेस खुल जाएगा।|*Ctrl + H* dabaiye. *Find and Replace* khul jaayega.
fr3|फ़ाइंड व्हाट में, पुरानी कंपनी का नाम लिखिए। और रिप्लेस विद में, नई कंपनी का नाम।|*Find what* mein, purani company ka naam likhiye. Aur *Replace with* mein, nayi company ka naam.
fr4|अब रिप्लेस ऑल पर क्लिक कीजिए। देखिए, पूरे लेटर में, कंपनी का नाम बदल गया।|Ab *Replace All* par click kijiye. Dekhiye, poore letter mein, company ka naam badal gaya.
fr5|बस पता और पोस्ट चेक कर लीजिए, और फ़ाइल को नए नाम से सेव कर लीजिए।|Bas *pata* aur *post* check kar lijiye, aur file ko *naye naam* se save kar lijiye.
ja1|अब बात करते हैं, जॉब एप्लिकेशन की। स्कूल, ऑफ़िस, या सरकारी नौकरी में, अक्सर एप्लिकेशन माँगी जाती है।|Ab baat karte hain, *Job Application* ki. School, office, ya sarkari naukri mein, aksar *application* maangi jaati hai.
ja2|इसका फ़ॉर्मेट भी ऐसा ही होता है। बस दो छोटे बदलाव कीजिए।|Iska format bhi aisa hi hota hai. Bas *do chhote badlav* kijiye.
ja3|पहला, डियर की जगह, रिस्पेक्टेड सर या मैडम लिखिए।|Pehla, Dear ki jagah, *Respected Sir ya Madam* likhiye.
ja4|दूसरा, लास्ट में एनक्लोज़र्स की पूरी लिस्ट दीजिए। जैसे रिज़्यूमे, मार्कशीट की कॉपी, और आई डी प्रूफ़।|Doosra, last mein *enclosures ki poori list* dijiye. Jaise *resume*, *marksheet ki copy*, aur *ID proof*.
ja5|इन लाइन्स को सेलेक्ट करके, नंबरिंग पर क्लिक कीजिए। एक, दो, तीन, लिस्ट अपने आप बन गई।|In lines ko select karke, *Numbering* par click kijiye. Ek, do, teen, list apne aap ban gayi.
tp1|जाते जाते, कुछ ज़रूरी टिप्स।|Jaate jaate, kuch *zaroori tips*.
tp2|पहला, कवर लेटर हमेशा एक पेज का रखिए। छोटा, और साफ़।|Pehla, cover letter hamesha *ek page* ka rakhiye. Chhota, aur saaf.
tp3|दूसरा, हर कंपनी के लिए, कंपनी का नाम और पोस्ट, ध्यान से बदलिए।|Doosra, har company ke liye, *company ka naam* aur *post*, dhyan se badaliye.
tp4|तीसरा, ईमेल में, रिज़्यूमे और कवर लेटर, दोनों पीडीएफ़ में अटैच कीजिए।|Teesra, email mein, *resume* aur *cover letter*, dono *PDF* mein attach kijiye.
rc1|तो दोस्तो, आज हमने वर्ड में, प्रोफेशनल कवर लेटर, और जॉब एप्लिकेशन लिखना सीखा।|Toh dosto, aaj humne Word mein, professional *Cover Letter*, aur *Job Application* likhna seekha.
rc2|लेटर फ़ॉर्मेट, डेट एंड टाइम, शिफ़्ट एंटर, लाइन स्पेसिंग, स्पेल चेक, फ़ाइंड एंड रिप्लेस, और नंबरिंग।|*Letter format*, *Date and Time*, *Shift + Enter*, *Line Spacing*, *Spell Check*, *Find and Replace*, aur *Numbering*.
rc3|आज की प्रैक्टिस, आप अपनी पसंद की जॉब के लिए, अपना खुद का कवर लेटर लिखिए।|Aaj ki practice, aap apni pasand ki job ke liye, *apna khud ka cover letter* likhiye.
rc4|नेक्स्ट वीडियो में हम सीखेंगे, वर्ड में टेबल का पूरा इस्तेमाल। टाइम टेबल, और बिल कैसे बनाते हैं।|Next video mein hum seekhenge, Word mein *Table* ka poora istemaal. *Time Table*, aur *Bill* kaise banate hain.
rc5|अगर वीडियो पसंद आया हो, तो लाइक कीजिए, शेयर कीजिए, और लर्न वेक्सा को सब्सक्राइब ज़रूर कीजिए। थैंक यू!|Agar video pasand aaya ho, toh *like* kijiye, *share* kijiye, aur *LEARN VEXA* ko *subscribe* zaroor kijiye. Thank you!
'''
beats = []
for ln in L.strip().split('\n'):
    i, hi, en = ln.split('|')
    beats.append({'id': i, 'hi': hi, 'en': en})
here = os.path.dirname(os.path.abspath(__file__))
json.dump(beats, open(os.path.join(here, 'beats.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(here, 'voice_script_devanagari.txt'), 'w').write('\n'.join(b['hi'] for b in beats) + '\n')
open(os.path.join(here, 'narration_hinglish_roman.txt'), 'w').write('\n'.join(f"[{b['id']}] {b['en'].replace('*', '')}" for b in beats) + '\n')
print(len(beats), 'beats;', sum(len(b['hi']) for b in beats), 'chars; est', round(sum(len(b['hi']) for b in beats) / 14.5), 's speech')
