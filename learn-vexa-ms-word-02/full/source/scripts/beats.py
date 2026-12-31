# EP02 narration: id | Devanagari (for the voice clone) | roman Hinglish (for the repo / description)
import json, os
L = r'''
h1|क्या आपको पता है, कि किसी भी जॉब के लिए, कंपनी सबसे पहले आपका रिज़्यूमे देखती है?|Kya aapko pata hai, ki kisi bhi job ke liye, company sabse pehle aapka *Resume* dekhti hai?
h2|और अक्सर, एक रिज़्यूमे को देखने के लिए, बस कुछ ही सेकंड मिलते हैं।|Aur aksar, ek resume ko dekhne ke liye, bas *kuch hi second* milte hain.
h3|अगर रिज़्यूमे साफ़ और प्रोफेशनल है, तो इंटरव्यू कॉल आने के चांस बहुत बढ़ जाते हैं।|Agar resume saaf aur *professional* hai, toh *interview call* aane ke chance bahut badh jaate hain.
h4|आज के इस वीडियो में, हम माइक्रोसॉफ्ट वर्ड में, एक प्रोफेशनल रिज़्यूमे बिल्कुल ज़ीरो से बनाएंगे। वेलकम टू लर्न वेक्सा!|Aaj ke is video mein, hum *Microsoft Word* mein, ek professional resume bilkul *zero* se banayenge. Welcome to *LEARN VEXA*!
h5|हम पेज सेटअप, बॉर्डर लाइन, टेबल, बुलेट्स, फ़ोटो, और पीडीएफ़, सब कुछ स्टेप बाय स्टेप करेंगे।|Hum *page setup*, *border line*, *table*, *bullets*, *photo*, aur *PDF*, sab kuch step by step karenge.
h6|वीडियो के एंड तक, आपके पास एक ऐसा रिज़्यूमे होगा, जिसे आप सीधे जॉब के लिए भेज सकते हैं। चलिए शुरू करते हैं!|Video ke end tak, aapke paas ek aisa resume hoga, jise aap seedhe job ke liye bhej sakte hain. Chaliye shuru karte hain!
w1|सबसे पहले समझते हैं, कि रिज़्यूमे होता क्या है।|Sabse pehle samajhte hain, ki *resume* hota kya hai.
w2|रिज़्यूमे एक या दो पेज का डॉक्यूमेंट होता है, जिसमें आपकी पढ़ाई, स्किल्स, और एक्सपीरियंस की जानकारी होती है।|Resume ek ya do page ka document hota hai, jisme aapki *padhai*, *skills*, aur *experience* ki jaankari hoti hai.
w3|आम बोलचाल में लोग इसे सीवी, या बायोडेटा भी कह देते हैं। फ़्रेशर्स के लिए, एक पेज का रिज़्यूमे सबसे अच्छा रहता है।|Aam bolchaal mein log ise *CV*, ya *Biodata* bhi keh dete hain. Freshers ke liye, *ek page* ka resume sabse accha rehta hai.
st1|एक अच्छे रिज़्यूमे में, ये सेक्शन्स होते हैं।|Ek acche resume mein, ye *sections* hote hain.
st2|सबसे ऊपर नाम, फ़ोन नंबर, ईमेल, और पता। साथ में एक फ़ोटो।|Sabse upar *naam*, *phone number*, *email*, aur *pata*. Saath mein ek *photo*.
st3|उसके बाद करियर ऑब्जेक्टिव, एजुकेशन और स्किल्स। फिर ट्रेनिंग और एक्सपीरियंस।|Uske baad *Career Objective*, *Education* aur *Skills*. Phir *Training* aur *Experience*.
st4|और लास्ट में, पर्सनल डिटेल्स, और डिक्लेरेशन। हम इसी ऑर्डर में रिज़्यूमे बनाएंगे।|Aur last mein, *Personal Details*, aur *Declaration*. Hum isi order mein resume banayenge.
t1|वर्ड में रिज़्यूमे के लिए, रेडीमेड टेम्पलेट्स भी मिलते हैं।|Word mein resume ke liye, *ready-made templates* bhi milte hain.
t2|वर्ड खोलकर, मोर टेम्पलेट्स पर क्लिक कीजिए, और रिज़्यूम्स एंड कवर लेटर्स चुनिए।|Word kholkar, *More templates* par click kijiye, aur *Resumes and Cover Letters* chuniye.
t3|यहाँ बहुत सारे डिज़ाइन्स हैं। किसी पर भी क्लिक करके, आप अपनी डिटेल्स भर सकते हैं।|Yahan bahut saare *designs* hain. Kisi par bhi click karke, aap apni details bhar sakte hain.
t4|लेकिन आज हम ब्लैंक डॉक्यूमेंट से, खुद अपना रिज़्यूमे बनाएंगे, ताकि आप हर स्टेप अच्छे से समझ सकें।|Lekin aaj hum *Blank document* se, khud apna resume banayenge, taaki aap har step acche se samajh sakein.
ps1|ब्लैंक डॉक्यूमेंट खुल गया। सबसे पहले पेज सेटअप करते हैं।|Blank document khul gaya. Sabse pehle *page setup* karte hain.
ps2|लेआउट टैब में जाकर, मार्जिन्स पर क्लिक कीजिए, और नैरो चुनिए।|*Layout* tab mein jaakar, *Margins* par click kijiye, aur *Narrow* chuniye.
ps3|नैरो मार्जिन से पेज पर ज़्यादा जगह मिलती है, और पूरा रिज़्यूमे एक पेज में आ जाता है।|Narrow margin se page par zyada jagah milti hai, aur poora resume *ek page* mein aa jaata hai.
ps4|फिर साइज़ में, ए फोर साइज़ चुन लीजिए। भारत में ज़्यादातर यही पेज यूज़ होता है।|Phir *Size* mein, *A4* size chun lijiye. Bharat mein zyadatar yahi page use hota hai.
nm1|अब होम टैब पर आकर, सबसे ऊपर अपना नाम टाइप करते हैं।|Ab *Home* tab par aakar, sabse upar apna *naam* type karte hain.
nm2|नाम को सेलेक्ट कीजिए, और फ़ॉन्ट साइज़ छब्बीस कर दीजिए। नाम हमेशा सबसे बड़ा और साफ़ दिखना चाहिए।|Naam ko select kijiye, aur *font size 26* kar dijiye. Naam hamesha sabse bada aur saaf dikhna chahiye.
nm3|बोल्ड कीजिए, और फ़ॉन्ट कलर में एक डार्क ब्लू कलर चुन लीजिए।|*Bold* kijiye, aur *Font Color* mein ek *dark blue* color chun lijiye.
nm4|नाम के नीचे, एक छोटी सी लाइन में बताइए, कि आप क्या हैं। जैसे, बी कॉम ग्रेजुएट, और अकाउंट्स असिस्टेंट।|Naam ke neeche, ek chhoti si line mein bataiye, ki aap kya hain. Jaise, *B.Com Graduate*, aur *Accounts Assistant*.
nm5|फिर अपना फ़ोन नंबर, ईमेल आईडी, और पता, अलग अलग लाइन में टाइप कीजिए।|Phir apna *phone number*, *email ID*, aur *pata*, alag alag line mein type kijiye.
nm6|ध्यान रखिए, ईमेल आईडी प्रोफेशनल होनी चाहिए, जैसे आपका नाम डॉट सरनेम।|Dhyan rakhiye, email ID *professional* honi chahiye, jaise aapka *naam dot surname*.
nm7|इन तीन लाइन्स को सेलेक्ट करके, नो स्पेसिंग स्टाइल लगा देते हैं, ताकि लाइन्स पास पास आ जाएँ।|In teen lines ko select karke, *No Spacing* style laga dete hain, taaki lines paas paas aa jaayein.
hl1|अब कॉन्टैक्ट डिटेल्स के नीचे, एक सीधी लाइन डालते हैं, जो रिज़्यूमे को प्रोफेशनल लुक देती है।|Ab contact details ke neeche, ek *seedhi line* daalte hain, jo resume ko professional look deti hai.
hl2|कर्सर को पता वाली लाइन पर रखिए। होम टैब में, बॉर्डर्स के एरो पर क्लिक कीजिए।|Cursor ko *pata wali line* par rakhiye. Home tab mein, *Borders* ke arrow par click kijiye.
hl3|और बॉटम बॉर्डर चुनिए। देखिए, पूरी चौड़ाई में एक लाइन आ गई।|Aur *Bottom Border* chuniye. Dekhiye, poori chaudai mein ek line aa gayi.
hl4|ये ड्रॉ की हुई लाइन नहीं है, बल्कि पैराग्राफ़ का बॉर्डर है, इसलिए ये हमेशा टेक्स्ट के साथ सही जगह पर रहती है।|Ye draw ki hui line nahi hai, balki *paragraph ka border* hai, isliye ye hamesha text ke saath sahi jagah par rehti hai.
hl5|एक शॉर्टकट भी है। खाली लाइन में तीन हाइफ़न टाइप करके एंटर दबाइए, तो भी ऐसी लाइन बन जाती है।|Ek *shortcut* bhi hai. Khaali line mein *teen hyphen* type karke *Enter* dabaiye, toh bhi aisi line ban jaati hai.
co1|अब नीचे वाली खाली लाइन में, पहला सेक्शन लिखते हैं, करियर ऑब्जेक्टिव।|Ab neeche wali khaali line mein, pehla section likhte hain, *Career Objective*.
co2|सेक्शन हेडिंग्स को कैपिटल लेटर्स में लिखना अच्छा रहता है। इनकी फ़ॉर्मेटिंग हम बाद में एक साथ करेंगे।|Section headings ko *capital letters* mein likhna accha rehta hai. Inki formatting hum baad mein *ek saath* karenge.
co3|इसके नीचे, दो तीन लाइन्स में लिखिए, कि आप कैसी जॉब चाहते हैं, और कंपनी के लिए क्या कर सकते हैं।|Iske neeche, do teen lines mein likhiye, ki aap kaisi *job* chahte hain, aur company ke liye kya kar sakte hain.
co4|पैराग्राफ़ को जस्टिफ़ाई कर दीजिए, ताकि दोनों तरफ़ से टेक्स्ट सीधा दिखे।|Paragraph ko *Justify* kar dijiye, taaki dono taraf se text seedha dikhe.
ed1|अगला सेक्शन है एजुकेशन। पढ़ाई की डिटेल्स के लिए, टेबल सबसे अच्छी रहती है।|Agla section hai *Education*. Padhai ki details ke liye, *table* sabse acchi rehti hai.
ed2|एजुकेशन हेडिंग टाइप करके, एंटर दबाइए। फिर इन्सर्ट टैब में, टेबल पर क्लिक कीजिए।|Education heading type karke, Enter dabaiye. Phir *Insert* tab mein, *Table* par click kijiye.
ed3|ग्रिड में, चार कॉलम और चार रो सेलेक्ट कीजिए।|Grid mein, *4 columns* aur *4 rows* select kijiye.
ed4|पहली रो में हेडिंग्स लिखिए। क्वालिफ़िकेशन, बोर्ड या यूनिवर्सिटी, ईयर, और मार्क्स।|Pehli row mein headings likhiye. *Qualification*, *Board ya University*, *Year*, aur *Marks*.
ed5|अगले सेल में जाने के लिए टैब की दबाइए। अब नीचे की रोज़ में, अपनी डिग्री की डिटेल्स भरिए।|Agle cell mein jaane ke liye *Tab* key dabaiye. Ab neeche ki rows mein, apni degree ki details bhariye.
ed6|सबसे लेटेस्ट डिग्री सबसे ऊपर लिखिए। पहले बी कॉम, फिर ट्वेल्फ़्थ, और फिर टेंथ।|Sabse *latest degree* sabse upar likhiye. Pehle *B.Com*, phir *12th*, aur phir *10th*.
td1|टेबल के अंदर क्लिक करते ही, ऊपर टेबल डिज़ाइन टैब आ जाता है।|Table ke andar click karte hi, upar *Table Design* tab aa jaata hai.
td2|टेबल स्टाइल्स में से, एक सिंपल ब्लू स्टाइल चुन लेते हैं। हेडर रो अपने आप हाईलाइट हो गई।|*Table Styles* mein se, ek simple *blue style* chun lete hain. Header row apne aap highlight ho gayi.
td3|रिज़्यूमे में बहुत ज़्यादा कलर्स मत डालिए। एक या दो कलर्स ही काफ़ी हैं।|Resume mein bahut zyada colors mat daaliye. *Ek ya do colors* hi kaafi hain.
sk1|अब स्किल्स सेक्शन। टेबल के नीचे क्लिक करके, स्किल्स हेडिंग टाइप करते हैं।|Ab *Skills* section. Table ke neeche click karke, Skills heading type karte hain.
sk2|फिर अपनी स्किल्स, एक एक लाइन में लिखिए।|Phir apni skills, *ek ek line* mein likhiye.
sk3|एम एस ऑफ़िस, टैली प्राइम विद जीएसटी, टाइपिंग स्पीड, और कम्युनिकेशन स्किल्स।|*MS Office*, *Tally Prime with GST*, *Typing Speed*, aur *Communication Skills*.
sk4|इन लाइन्स को सेलेक्ट कीजिए, और बुलेट्स के एरो पर क्लिक कीजिए।|In lines ko select kijiye, aur *Bullets* ke arrow par click kijiye.
sk5|बुलेट लाइब्रेरी से, ये एरो वाला बुलेट चुनते हैं। रिज़्यूमे में ये काफ़ी अच्छा दिखता है।|*Bullet Library* se, ye *arrow wala bullet* chunte hain. Resume mein ye kaafi accha dikhta hai.
tr1|इसके बाद, ट्रेनिंग एंड एक्सपीरियंस सेक्शन बनाते हैं।|Iske baad, *Training and Experience* section banate hain.
tr2|फ़्रेशर हैं, तो कंप्यूटर कोर्स, सर्टिफ़िकेट, या इंटर्नशिप यहाँ लिखिए।|Fresher hain, toh *computer course*, *certificate*, ya *internship* yahan likhiye.
tr3|बुलेट्स बटन पर क्लिक करते ही, वही एरो बुलेट लग जाता है।|*Bullets* button par click karte hi, wahi *arrow bullet* lag jaata hai.
tr4|जॉब एक्सपीरियंस हो, तो कंपनी का नाम, पोस्ट, और कितने समय काम किया, ये ज़रूर लिखिए।|Job experience ho, toh *company ka naam*, *post*, aur kitne samay kaam kiya, ye zaroor likhiye.
pd1|अब पर्सनल डिटेल्स। यहाँ एक प्रो ट्रिक यूज़ करते हैं, बिना बॉर्डर वाली टेबल।|Ab *Personal Details*. Yahan ek *pro trick* use karte hain, *bina border wali table*.
pd2|हेडिंग के नीचे, दो कॉलम, और चार रो की टेबल इन्सर्ट कीजिए।|Heading ke neeche, *2 columns*, aur *4 rows* ki table insert kijiye.
pd3|लेफ़्ट कॉलम में लेबल, और राइट कॉलम में डिटेल्स भरिए। जैसे फ़ादर्स नेम, डेट ऑफ़ बर्थ, लैंग्वेजेज़, और हॉबीज़।|*Left column* mein label, aur *right column* mein details bhariye. Jaise *Father's Name*, *Date of Birth*, *Languages*, aur *Hobbies*.
pd4|अब पूरी टेबल सेलेक्ट कीजिए। टेबल डिज़ाइन में, बॉर्डर्स पर क्लिक करके, नो बॉर्डर चुनिए।|Ab poori table select kijiye. Table Design mein, *Borders* par click karke, *No Border* chuniye.
pd5|देखिए, बॉर्डर्स गायब हो गए, लेकिन टेक्स्ट दो कॉलम में एकदम सीधा अलाइन है।|Dekhiye, borders gayab ho gaye, lekin text do column mein *ekdam seedha align* hai.
pd6|ये हल्की डॉटेड लाइन्स सिर्फ़ स्क्रीन पर दिखती हैं। प्रिंट या पीडीएफ़ में ये नहीं आतीं।|Ye halki *dotted lines* sirf screen par dikhti hain. *Print ya PDF* mein ye nahi aatin.
dc1|और आख़िरी सेक्शन है, डिक्लेरेशन।|Aur aakhiri section hai, *Declaration*.
dc2|इसमें लिखते हैं, कि ऊपर दी गई सारी जानकारी सही है।|Isme likhte hain, ki upar di gayi saari jaankari *sahi* hai.
dc3|नीचे डेट और प्लेस लिखिए, और अपना नाम राइट साइड में।|Neeche *Date* aur *Place* likhiye, aur apna *naam right side* mein.
dc4|नाम वाली लाइन पर क्लिक करके, अलाइन राइट कर दीजिए। कंट्रोल आर से भी ये हो जाता है।|Naam wali line par click karke, *Align Right* kar dijiye. *Ctrl + R* se bhi ye ho jaata hai.
fh1|अब सारे सेक्शन हेडिंग्स को, एक जैसा प्रोफेशनल लुक देते हैं।|Ab saare section headings ko, *ek jaisa professional look* dete hain.
fh2|पहले करियर ऑब्जेक्टिव हेडिंग को सेलेक्ट कीजिए। इसे बोल्ड कीजिए, साइज़ बारह कीजिए, और नाम वाला ब्लू कलर दीजिए।|Pehle Career Objective heading ko select kijiye. Ise *Bold* kijiye, *size 12* kijiye, aur naam wala *blue color* dijiye.
fh3|फिर बॉर्डर्स से, इसके नीचे भी बॉटम बॉर्डर लगा दीजिए।|Phir *Borders* se, iske neeche bhi *Bottom Border* laga dijiye.
fh4|लाइन स्पेसिंग में, ऐड स्पेस बिफ़ोर पैराग्राफ़ चुनिए, ताकि हर सेक्शन के ऊपर थोड़ी जगह रहे।|*Line Spacing* mein, *Add Space Before Paragraph* chuniye, taaki har section ke upar thodi jagah rahe.
fh5|अब यही फ़ॉर्मेटिंग बाकी हेडिंग्स पर लगानी है। इसके लिए फ़ॉर्मेट पेंटर पर डबल क्लिक कीजिए।|Ab yahi formatting baaki headings par lagaani hai. Iske liye *Format Painter* par *double click* kijiye.
fh6|डबल क्लिक करने से फ़ॉर्मेट पेंटर ऑन रहता है। अब एक एक करके, हर हेडिंग पर ड्रैग करते जाइए।|Double click karne se Format Painter *ON* rehta hai. Ab ek ek karke, *har heading* par drag karte jaaiye.
fh7|सारी हेडिंग्स एक जैसी हो गईं। काम पूरा होने पर, एस्केप दबाकर फ़ॉर्मेट पेंटर बंद कर दीजिए।|Saari headings ek jaisi ho gayin. Kaam poora hone par, *Esc* dabakar Format Painter band kar dijiye.
ph1|अब रिज़्यूमे में अपनी फ़ोटो लगाते हैं। स्क्रॉल करके ऊपर चलते हैं।|Ab resume mein apni *photo* lagate hain. Scroll karke upar chalte hain.
ph2|कर्सर को नाम की शुरुआत में रखिए। फिर इन्सर्ट टैब में, पिक्चर्स, और दिस डिवाइस पर क्लिक कीजिए।|Cursor ko naam ki shuruaat mein rakhiye. Phir *Insert* tab mein, *Pictures*, aur *This Device* par click kijiye.
ph3|अपनी पासपोर्ट साइज़ फ़ोटो चुनिए, और इन्सर्ट दबाइए।|Apni *passport size photo* chuniye, aur *Insert* dabaiye.
ph4|फ़ोटो लाइन के अंदर आ गई, और नाम साइड में खिसक गया। इसे ठीक करने के लिए, रैप टेक्स्ट यूज़ करते हैं।|Photo line ke andar aa gayi, aur naam side mein khisak gaya. Ise theek karne ke liye, *Wrap Text* use karte hain.
ph5|पिक्चर फ़ॉर्मेट टैब में, रैप टेक्स्ट पर क्लिक कीजिए, और स्क्वेयर चुनिए।|*Picture Format* tab mein, *Wrap Text* par click kijiye, aur *Square* chuniye.
ph6|अब फ़ोटो को आसानी से कहीं भी ड्रैग कर सकते हैं। इसे ऊपर राइट साइड में ले जाते हैं।|Ab photo ko aasani se kahin bhi *drag* kar sakte hain. Ise upar *right side* mein le jaate hain.
ph7|कॉर्नर से ड्रैग करके साइज़ थोड़ा छोटा कीजिए, और पिक्चर बॉर्डर से एक पतली बॉर्डर लगा दीजिए।|*Corner* se drag karke size thoda chhota kijiye, aur *Picture Border* se ek patli border laga dijiye.
fc1|रिज़्यूमे तैयार हो चुका है। अब एक बार पूरा पेज चेक करते हैं।|Resume taiyaar ho chuka hai. Ab ek baar *poora page check* karte hain.
fc2|स्पेलिंग की कोई गलती नहीं होनी चाहिए। लाल लाइन दिखे, तो राइट क्लिक करके उसे ठीक कीजिए।|*Spelling* ki koi galti nahi honi chahiye. *Laal line* dikhe, toh *right click* karke use theek kijiye.
fc3|फिर कंट्रोल पी दबाकर, प्रिंट प्रीव्यू में देखिए, कि सब कुछ एक ही पेज में आ रहा है।|Phir *Ctrl + P* dabakar, *Print Preview* mein dekhiye, ki sab kuch *ek hi page* mein aa raha hai.
sv1|अब रिज़्यूमे को सेव करते हैं। कंट्रोल एस दबाइए, और ब्राउज़ पर क्लिक कीजिए।|Ab resume ko *save* karte hain. *Ctrl + S* dabaiye, aur *Browse* par click kijiye.
sv2|फ़ाइल का नाम प्रोफेशनल रखिए, जैसे प्रिया शर्मा रिज़्यूमे। फिर सेव कीजिए।|File ka naam *professional* rakhiye, jaise *Priya Sharma Resume*. Phir save kijiye.
sv3|कंपनी को रिज़्यूमे भेजना हो, तो पीडीएफ़ सबसे सही रहता है, क्योंकि पीडीएफ़ का डिज़ाइन, किसी भी मोबाइल या कंप्यूटर पर नहीं बिगड़ता।|Company ko resume bhejna ho, toh *PDF* sabse sahi rehta hai, kyunki PDF ka design, kisi bhi *mobile ya computer* par nahi bigadta.
sv4|फ़ाइल में जाकर, सेव ऐज़, और ब्राउज़ पर क्लिक कीजिए। सेव ऐज़ टाइप में, पीडीएफ़ चुनिए।|*File* mein jaakar, *Save As*, aur *Browse* par click kijiye. *Save as type* mein, *PDF* chuniye.
sv5|ओपन फ़ाइल आफ़्टर पब्लिशिंग पर टिक लगाइए, और सेव दबाइए।|*Open file after publishing* par tick lagaiye, aur *Save* dabaiye.
sv6|देखिए, हमारा रिज़्यूमे पीडीएफ़ बन कर खुल गया। अब इसे ईमेल कर सकते हैं, या जॉब पोर्टल पर अपलोड कर सकते हैं।|Dekhiye, hamara resume *PDF* ban kar khul gaya. Ab ise *email* kar sakte hain, ya *job portal* par upload kar sakte hain.
tp1|जाते जाते, रिज़्यूमे के कुछ ज़रूरी टिप्स।|Jaate jaate, resume ke kuch *zaroori tips*.
tp2|पहला, रिज़्यूमे को एक पेज में रखिए, और सिंपल फ़ॉन्ट यूज़ कीजिए, जैसे कैलिब्री या एरियल।|Pehla, resume ko *ek page* mein rakhiye, aur *simple font* use kijiye, jaise *Calibri* ya *Arial*.
tp3|दूसरा, कोई भी गलत जानकारी मत लिखिए। इंटरव्यू में, इन्हीं चीज़ों के बारे में सवाल पूछे जाते हैं।|Doosra, koi bhi *galat jaankari* mat likhiye. Interview mein, inhi cheezon ke baare mein sawaal poochhe jaate hain.
tp4|तीसरा, हर जॉब के हिसाब से, करियर ऑब्जेक्टिव और स्किल्स को थोड़ा बदल लीजिए।|Teesra, *har job ke hisaab se*, Career Objective aur Skills ko thoda badal lijiye.
tp5|और चौथा, भेजने से पहले, फ़ोन नंबर और ईमेल, दो बार चेक कर लीजिए।|Aur chautha, bhejne se pehle, *phone number* aur *email*, do baar check kar lijiye.
rc1|तो दोस्तो, आज हमने वर्ड में, एक पूरा प्रोफेशनल रिज़्यूमे बनाया।|Toh dosto, aaj humne Word mein, ek poora *professional resume* banaya.
rc2|पेज सेटअप, बॉर्डर लाइन, टेबल, कस्टम बुलेट्स, फ़ॉर्मेट पेंटर, फ़ोटो, और पीडीएफ़।|*Page setup*, *border line*, *table*, *custom bullets*, *Format Painter*, *photo*, aur *PDF*.
rc3|आज की प्रैक्टिस, आप अपनी डिटेल्स के साथ, अपना खुद का रिज़्यूमे बनाइए।|Aaj ki practice, aap apni details ke saath, *apna khud ka resume* banaiye.
rc4|नेक्स्ट वीडियो में हम सीखेंगे, वर्ड में प्रोफेशनल कवर लेटर, और जॉब एप्लिकेशन कैसे लिखते हैं।|Next video mein hum seekhenge, Word mein professional *Cover Letter*, aur *Job Application* kaise likhte hain.
rc5|अगर वीडियो पसंद आया हो, तो लाइक कीजिए, शेयर कीजिए, और लर्न वेक्सा को सब्सक्राइब ज़रूर कीजिए। थैंक यू!|Agar video pasand aaya ho, toh *like* kijiye, *share* kijiye, aur *LEARN VEXA* ko *subscribe* zaroor kijiye. Thank you!
'''
D = os.path.dirname(os.path.abspath(__file__))
beats = []
for ln in L.strip().splitlines():
    i, hi, en = ln.split('|')
    beats.append({'id': i, 'hi': hi, 'en': en})
assert len({b['id'] for b in beats}) == len(beats)
json.dump(beats, open(f'{D}/beats.json', 'w'), ensure_ascii=False, indent=0)
open(f'{D}/voice_script_devanagari.txt', 'w').write('\n'.join(f"{b['id']}\t{b['hi']}" for b in beats) + '\n')
open(f'{D}/narration_hinglish_roman.txt', 'w').write('\n'.join(f"{b['id']}\t{b['en'].replace('*', '')}" for b in beats) + '\n')
print(len(beats), 'beats', sum(len(b['hi']) for b in beats) / 15.5 / 60, 'min est')
