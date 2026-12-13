# Voice-over script: How Claude Works (Episode 02, full)

Video length **16:51.97** (1011.97 s), 59 lines, ~2798 words. Speak continuously at a natural, slightly brisk teaching pace (~2.9 words/second).

**Rule:** each line starts at its *Start* time and must finish before the next line starts (*Slot*). Aim for the *Target* length.

Use the **Devanagari** text for a Hindi voice clone (best pronunciation), or **Hinglish** if your tool prefers Roman script. **English** = meaning / captions.


## Intro

**1. `i1`** · Start **0:00.40** · Target 16.9s · Slot 17.0s · 48 words  
🗣️ Namaste doston! Aap roz Claude se baat karte hain. Kabhi email likhwate hain, kabhi notes samajhte hain, kabhi code likhwate hain. Lekin kya aapne kabhi socha hai ki ye Claude andar se kaam kaise karta hai? Wo seekhta kaise hai, aur aapke sawaal ka jawab banata kaise hai?  
देवनागरी: नमस्ते दोस्तों! आप रोज़ क्लॉड से बात करते हैं। कभी ईमेल लिखवाते हैं, कभी नोट्स समझते हैं, कभी कोड लिखवाते हैं। लेकिन क्या आपने कभी सोचा है कि ये क्लॉड अंदर से काम कैसे करता है? वो सीखता कैसे है, और आपके सवाल का जवाब बनाता कैसे है?  
_EN: Hello friends! You talk to Claude every day: emails, notes, code. But have you ever wondered how Claude actually works inside: how it learns and how it builds your answer?_

**2. `i2`** · Start **0:17.50** · Target 17.5s · Slot 17.7s · 50 words  
🗣️ Aaj is video mein hum isi sawaal ka jawab bilkul aasan bhasha mein, step by step samjhenge. Hum dekhenge ki Claude ki training kaise hoti hai, uski values kahan se aati hain, wo text ko tokens mein kaise padhta hai, context window kya hai, aur thinking ka matlab kya hai.  
देवनागरी: आज इस वीडियो में हम इसी सवाल का जवाब बिल्कुल आसान भाषा में, स्टेप बाय स्टेप समझेंगे। हम देखेंगे कि क्लॉड की ट्रेनिंग कैसे होती है, उसकी वैल्यूज़ कहाँ से आती हैं, वो टेक्स्ट को टोकन्स में कैसे पढ़ता है, कॉन्टेक्स्ट विंडो क्या है, और थिंकिंग का मतलब क्या है।  
_EN: Today we'll answer that step by step, in simple words: how Claude is trained, where its values come from, how it reads text as tokens, what the context window is, and what thinking means._

**3. `i3`** · Start **0:35.29** · Target 18.9s · Slot 19.8s · 54 words  
🗣️ Saath mein ye bhi jaanenge ki Claude tools ka use kaise karta hai, uski memory kaise kaam karti hai, uski limitations kya hain, aur aap usse sabse achha jawab kaise nikalwa sakte hain. Video thoda lamba hai, lekin end tak dekhenge to Claude ko bilkul naye nazariye se samjhenge. To chaliye shuru karte hain.  
देवनागरी: साथ में ये भी जानेंगे कि क्लॉड टूल्स का यूज़ कैसे करता है, उसकी मेमोरी कैसे काम करती है, उसकी लिमिटेशन्स क्या हैं, और आप उससे सबसे अच्छा जवाब कैसे निकलवा सकते हैं। वीडियो थोड़ा लंबा है, लेकिन एंड तक देखेंगे तो क्लॉड को बिल्कुल नए नज़रिए से समझेंगे। तो चलिए शुरू करते हैं।  
_EN: We'll also see how Claude uses tools, how memory works, its limits, and how to get the best answers. It's a longer video, but watch till the end and you'll see Claude in a whole new way._


## 01 What is Claude

**4. `w1`** · Start **0:55.21** · Target 13.8s · Slot 13.9s · 39 words  
🗣️ Sabse pehle basic sawaal: Claude hai kya? Claude ek AI assistant hai, jise Anthropic naam ki AI company ne banaya hai. Aap ise website, mobile app, desktop app aur developers ke liye API ke through use kar sakte hain.  
देवनागरी: सबसे पहले बेसिक सवाल: क्लॉड है क्या? क्लॉड एक ए-आई असिस्टेंट है, जिसे एंथ्रॉपिक नाम की ए-आई कंपनी ने बनाया है। आप इसे वेबसाइट, मोबाइल ऐप, डेस्कटॉप ऐप और डेवलपर्स के लिए ए-पी-आई के थ्रू यूज़ कर सकते हैं।  
_EN: First the basic question: what is Claude? Claude is an AI assistant built by an AI company called Anthropic. You can use it on the web, mobile and desktop apps, and through the API for developers._

**5. `w2`** · Start **1:09.21** · Target 14.4s · Slot 14.5s · 41 words  
🗣️ Claude ke dil mein ek large language model hai, jise short mein LLM kehte hain. LLM ek aisa AI model hota hai jisme bahut saare parameters hote hain, aur jise bahut bade paimaane par text data par train kiya jaata hai,  
देवनागरी: क्लॉड के दिल में एक लार्ज लैंग्वेज मॉडल है, जिसे शॉर्ट में एल-एल-एम कहते हैं। एल-एल-एम एक ऐसा ए-आई मॉडल होता है जिसमें बहुत सारे पैरामीटर्स होते हैं, और जिसे बहुत बड़े पैमाने पर टेक्स्ट डेटा पर ट्रेन किया जाता है,  
_EN: At Claude's heart is a large language model, or LLM: an AI model with many parameters, trained on vast amounts of text data,_

**6. `w3`** · Start **1:23.77** · Target 17.2s · Slot 18.1s · 49 words  
🗣️ aur isi training ki wajah se ye insaanon jaisi bhasha likh sakta hai, sawaalon ke jawab de sakta hai, lambe documents ki summary bana sakta hai, code likh sakta hai, aur bahut saare kaam kar sakta hai. Lekin ye sab hota kaise hai? Iske liye hume training samajhni hogi.  
देवनागरी: और इसी ट्रेनिंग की वजह से ये इंसानों जैसी भाषा लिख सकता है, सवालों के जवाब दे सकता है, लंबे डॉक्यूमेंट्स की समरी बना सकता है, कोड लिख सकता है, और बहुत सारे काम कर सकता है। लेकिन ये सब होता कैसे है? इसके लिए हमें ट्रेनिंग समझनी होगी।  
_EN: which is why it can write human-like text, answer questions, summarize long documents, write code and much more. But how does that happen? For that we need to understand training._


## 02 Step 1 · Pretraining

**7. `pt1`** · Start **1:41.97** · Target 6.8s · Slot 7.0s · 19 words  
🗣️ Claude ki training do bade steps mein hoti hai. Pehla step hai pretraining, aur ye sabse buniyadi step hai.  
देवनागरी: क्लॉड की ट्रेनिंग दो बड़े स्टेप्स में होती है। पहला स्टेप है प्रीट्रेनिंग, और ये सबसे बुनियादी स्टेप है।  
_EN: Claude is trained in two big steps. Step one, pretraining, is the most fundamental._

**8. `pt2`** · Start **1:49.07** · Target 23.1s · Slot 23.2s · 66 words  
🗣️ Pretraining mein model ko bahut bade paimaane par text padhaya jaata hai. Is text par koi label nahi hota, koi teacher nahi batata ki sahi kya hai. Model ka bas ek hi kaam hota hai: ab tak ke shabdon ko dekh kar agla shabd predict karna. Aur ye kaam wo arbon baar karta hai, jisse use bhasha, tathya aur soch ke pattern samajh aane lagte hain.  
देवनागरी: प्रीट्रेनिंग में मॉडल को बहुत बड़े पैमाने पर टेक्स्ट पढ़ाया जाता है। इस टेक्स्ट पर कोई लेबल नहीं होता, कोई टीचर नहीं बताता कि सही क्या है। मॉडल का बस एक ही काम होता है: अब तक के शब्दों को देखकर अगला शब्द प्रेडिक्ट करना। और ये काम वो अरबों बार करता है, जिससे उसे भाषा, तथ्य और सोच के पैटर्न समझ आने लगते हैं।  
_EN: In pretraining, the model reads text on a huge scale. The text is unlabeled; no teacher marks right answers. Its one job is to predict the next word from the words so far, done again and again, which teaches it patterns of language, facts and reasoning._

**9. `pt3`** · Start **2:12.38** · Target 22.4s · Slot 22.5s · 64 words  
🗣️ Ek example se samajhte hain. Agar sentence hai, subah ki chai ke saath garam garam, to model andaaza lagata hai ki agla shabd shayad pakode hoga, ya samose, ya biscuit. Har sambhav shabd ki ek probability hoti hai. Jitna zyada wo shabd aise sentences ke baad aata hai, utni zyada uski probability. Screen par jo percentages hain, wo sirf samjhane ke liye example hain.  
देवनागरी: एक एग्ज़ाम्पल से समझते हैं। अगर सेंटेंस है, सुबह की चाय के साथ गरम गरम, तो मॉडल अंदाज़ा लगाता है कि अगला शब्द शायद पकौड़े होगा, या समोसे, या बिस्किट। हर संभव शब्द की एक प्रोबेबिलिटी होती है। जितना ज़्यादा वो शब्द ऐसे सेंटेंसेस के बाद आता है, उतनी ज़्यादा उसकी प्रोबेबिलिटी। स्क्रीन पर जो परसेंटेज हैं, वो सिर्फ़ समझाने के लिए एग्ज़ाम्पल हैं।  
_EN: An example: for 'morning tea with hot…', the model guesses 'pakode', 'samose' or 'biscuit'. Each possible word gets a probability: the more often it follows such sentences, the higher. The percentages on screen are just an illustration._

**10. `pt4`** · Start **2:35.00** · Target 19.6s · Slot 20.5s · 56 words  
🗣️ Lekin dhyaan dijiye, sirf pretraining ke baad model ek achha assistant nahi hota. Wo text ko aage badha sakta hai, lekin instructions follow karna ya aapke sawaal ka seedha jawab dena usko theek se nahi aata. Pretrained model se kaam karwane ke liye bahut chalaak prompting chahiye hoti hai. Isliye training ka doosra step zaroori hai.  
देवनागरी: लेकिन ध्यान दीजिए, सिर्फ़ प्रीट्रेनिंग के बाद मॉडल एक अच्छा असिस्टेंट नहीं होता। वो टेक्स्ट को आगे बढ़ा सकता है, लेकिन इंस्ट्रक्शन्स फ़ॉलो करना या आपके सवाल का सीधा जवाब देना उसको ठीक से नहीं आता। प्रीट्रेन्ड मॉडल से काम करवाने के लिए बहुत चालाक प्रॉम्प्टिंग चाहिए होती है। इसलिए ट्रेनिंग का दूसरा स्टेप ज़रूरी है।  
_EN: But after pretraining alone, the model isn't a good assistant: it can continue text, but isn't good at following instructions or answering directly; it needs very skilled prompting. That's why step two matters._


## 03 Step 2 · Fine-tuning & RLHF

**11. `ft1`** · Start **2:55.61** · Target 14.8s · Slot 14.9s · 42 words  
🗣️ Doosra step hai fine-tuning. Fine-tuning ka matlab hai pretrained model ko kuch aur data par aage train karna, taaki wo ek khaas tarah se behave karna seekhe. Claude ke case mein, use ek helpful assistant banne ke liye fine-tune kiya gaya hai.  
देवनागरी: दूसरा स्टेप है फ़ाइन-ट्यूनिंग। फ़ाइन-ट्यूनिंग का मतलब है प्रीट्रेन्ड मॉडल को कुछ और डेटा पर आगे ट्रेन करना, ताकि वो एक ख़ास तरह से बिहेव करना सीखे। क्लॉड के केस में, उसे एक हेल्पफ़ुल असिस्टेंट बनने के लिए फ़ाइन-ट्यून किया गया है।  
_EN: Step two is fine-tuning: training the pretrained model further on more data so it learns to behave a certain way. Claude was fine-tuned to be a helpful assistant._

**12. `ft2`** · Start **3:10.64** · Target 19.3s · Slot 19.3s · 55 words  
🗣️ Iska ek bahut important tarika hai RLHF, yaani reinforcement learning from human feedback. Isme log ek hi sawaal ke do ya usse zyada jawab dekhte hain, aur unhe rank karte hain, ki kaunsa jawab behtar hai aur kaunsa kam achha. Jaise screen par photosynthesis ke do jawab hain: ek simple aur saaf, doosra bahut technical,  
देवनागरी: इसका एक बहुत इम्पॉर्टेंट तरीक़ा है आर-एल-एच-एफ़, यानी रीइनफ़ोर्समेंट लर्निंग फ़्रॉम ह्यूमन फ़ीडबैक। इसमें लोग एक ही सवाल के दो या उससे ज़्यादा जवाब देखते हैं, और उन्हें रैंक करते हैं, कि कौनसा जवाब बेहतर है और कौनसा कम अच्छा। जैसे स्क्रीन पर फ़ोटोसिंथेसिस के दो जवाब हैं: एक सिंपल और साफ़, दूसरा बहुत टेक्निकल,  
_EN: A very important method is RLHF, reinforcement learning from human feedback: people look at two or more answers to the same question and rank them. On screen, two answers about photosynthesis: one simple and clear, one very technical,_

**13. `ft3`** · Start **3:30.03** · Target 19.6s · Slot 19.8s · 56 words  
🗣️ aur jab sawaal simple bhasha mein samjhane ka ho, to pehla jawab behtar rank paata hai. Reinforcement learning ka process model ko aise jawab dene ki taraf dhakelta hai jo upar rank wale jawabon jaise hon. Dheere dheere model instructions follow karna, saaf jawab dena aur ek achhe assistant ki tarah behave karna seekh jaata hai.  
देवनागरी: और जब सवाल सिंपल भाषा में समझाने का हो, तो पहला जवाब बेहतर रैंक पाता है। रीइनफ़ोर्समेंट लर्निंग का प्रोसेस मॉडल को ऐसे जवाब देने की तरफ़ धकेलता है जो ऊपर रैंक वाले जवाबों जैसे हों। धीरे धीरे मॉडल इंस्ट्रक्शन्स फ़ॉलो करना, साफ़ जवाब देना और एक अच्छे असिस्टेंट की तरह बिहेव करना सीख जाता है।  
_EN: and when the request is to explain simply, the first ranks higher. The reinforcement learning process pushes the model toward answers like the higher-ranked ones, so it gradually learns to follow instructions, answer clearly and act like a good assistant._

**14. `ft4`** · Start **3:49.89** · Target 21.7s · Slot 22.6s · 62 words  
🗣️ Anthropic ka ek research framework bhi hai jise HHH kehte hain: Helpful, Honest aur Harmless. Helpful matlab apni poori kshamta se kaam karna aur kaam ki jaankari dena. Honest matlab sahi jaankari dena, mann gadhant baatein na banana, aur apni seemaon ko maanna. Aur Harmless matlab khatarnak ya galat kaam mein madad na karna, aur vinamrata se mana karke uski wajah batana.  
देवनागरी: एंथ्रॉपिक का एक रिसर्च फ़्रेमवर्क भी है जिसे एच-एच-एच कहते हैं: हेल्पफ़ुल, ऑनेस्ट और हार्मलेस। हेल्पफ़ुल मतलब अपनी पूरी क्षमता से काम करना और काम की जानकारी देना। ऑनेस्ट मतलब सही जानकारी देना, मनगढ़ंत बातें न बनाना, और अपनी सीमाओं को मानना। और हार्मलेस मतलब ख़तरनाक या ग़लत काम में मदद न करना, और विनम्रता से मना करके उसकी वजह बताना।  
_EN: Anthropic's research framework is HHH: Helpful (do the task as well as possible, give useful information), Honest (accurate, no made-up claims, admits limits), and Harmless (won't help with dangerous or unethical acts, politely refuses and explains why)._


## 04 Claude's constitution

**15. `cv1`** · Start **4:12.57** · Target 13.8s · Slot 13.9s · 39 words  
🗣️ Training ke saath saath, Anthropic ne Claude ke liye ek constitution bhi likha hai. Ye ek detailed document hai jo batata hai ki Claude ki values kya honi chahiye, wo kaise soche, aur mushkil situations mein kaise faisla le.  
देवनागरी: ट्रेनिंग के साथ साथ, एंथ्रॉपिक ने क्लॉड के लिए एक कॉन्स्टिट्यूशन भी लिखा है। ये एक डिटेल्ड डॉक्यूमेंट है जो बताता है कि क्लॉड की वैल्यूज़ क्या होनी चाहिए, वो कैसे सोचे, और मुश्किल सिचुएशन्स में कैसे फ़ैसला ले।  
_EN: Alongside training, Anthropic has written a constitution for Claude: a detailed document describing the values Claude should have, how it should think, and how it should decide in hard situations._

**16. `cv2`** · Start **4:26.57** · Target 18.6s · Slot 18.7s · 53 words  
🗣️ Constitution ke hisaab se Claude ko chaar cheezein honi chahiye. Pehli, broadly safe, yaani AI par insaanon ki zaroori nigraani ko kamzor na karna. Doosri, broadly ethical, yaani achhi values rakhna aur sachcha hona. Teesri, Anthropic ki guidelines ke mutabiq chalna. Aur chauthi, genuinely helpful hona, yaani logon ki sach mein madad karna.  
देवनागरी: कॉन्स्टिट्यूशन के हिसाब से क्लॉड को चार चीज़ें होनी चाहिए। पहली, ब्रॉडली सेफ़, यानी ए-आई पर इंसानों की ज़रूरी निगरानी को कमज़ोर न करना। दूसरी, ब्रॉडली एथिकल, यानी अच्छी वैल्यूज़ रखना और सच्चा होना। तीसरी, एंथ्रॉपिक की गाइडलाइन्स के मुताबिक़ चलना। और चौथी, जेन्युइनली हेल्पफ़ुल होना, यानी लोगों की सच में मदद करना।  
_EN: According to the constitution, Claude should be four things: broadly safe (not undermining appropriate human oversight of AI), broadly ethical (good values, honest), compliant with Anthropic's guidelines, and genuinely helpful._

**17. `cv3`** · Start **4:45.40** · Target 21.7s · Slot 21.8s · 62 words  
🗣️ Aur agar kabhi in chaaron mein takraav ho jaaye, to Claude aam taur par isi kram mein priority deta hai, yaani safety sabse pehle. Constitution khud kehta hai ki iska matlab ye nahi ki safety ethics se zyada important hai, balki ye ki aaj ke AI models se galtiyan ho sakti hain, isliye insaanon ka unhe check aur sudhar paana zaroori hai.  
देवनागरी: और अगर कभी इन चारों में टकराव हो जाए, तो क्लॉड आम तौर पर इसी क्रम में प्रायोरिटी देता है, यानी सेफ़्टी सबसे पहले। कॉन्स्टिट्यूशन ख़ुद कहता है कि इसका मतलब ये नहीं कि सेफ़्टी एथिक्स से ज़्यादा इम्पॉर्टेंट है, बल्कि ये कि आज के ए-आई मॉडल्स से ग़लतियाँ हो सकती हैं, इसलिए इंसानों का उन्हें चेक और सुधार पाना ज़रूरी है।  
_EN: If these ever conflict, Claude generally prioritizes them in this order: safety first. The constitution explains this isn't because safety matters more than ethics, but because today's models can make mistakes, so humans must be able to check and correct them._

**18. `cv4`** · Start **5:07.33** · Target 16.9s · Slot 17.8s · 48 words  
🗣️ Constitution ka ek bahut sundar vichaar hai: Claude ek aise brilliant dost jaisa ho sakta hai, jiske paas doctor, lawyer aur financial advisor jaisi knowledge ho, aur jo aapse khul kar, seedhi baat kare. Yaani darr ke maare gol mol jawab nahi, balki sach mein kaam ki madad.  
देवनागरी: कॉन्स्टिट्यूशन का एक बहुत सुंदर विचार है: क्लॉड एक ऐसे ब्रिलियंट दोस्त जैसा हो सकता है, जिसके पास डॉक्टर, लॉयर और फ़ाइनेंशियल एडवाइज़र जैसी नॉलेज हो, और जो आपसे खुलकर, सीधी बात करे। यानी डर के मारे गोल मोल जवाब नहीं, बल्कि सच में काम की मदद।  
_EN: A lovely idea from the constitution: Claude can be like a brilliant friend with the knowledge of a doctor, lawyer and financial advisor, who speaks frankly: not vague answers out of caution, but genuinely useful help._


## 05 Tokens

**19. `tk1`** · Start **5:25.18** · Target 20.3s · Slot 20.4s · 58 words  
🗣️ Ab aate hain ek technical lekin bahut zaroori concept par: tokens. Claude text ko seedha poore shabdon mein nahi padhta. Wo text ko chhote chhote tukdon mein todta hai, jinhe tokens kehte hain. Screen par dekhiye, ek sentence ko tokens mein toda gaya hai. Ye sirf ek example hai, asli tokenizer thoda alag tareeke se tod sakta hai.  
देवनागरी: अब आते हैं एक टेक्निकल लेकिन बहुत ज़रूरी कॉन्सेप्ट पर: टोकन्स। क्लॉड टेक्स्ट को सीधा पूरे शब्दों में नहीं पढ़ता। वो टेक्स्ट को छोटे छोटे टुकड़ों में तोड़ता है, जिन्हें टोकन्स कहते हैं। स्क्रीन पर देखिए, एक सेंटेंस को टोकन्स में तोड़ा गया है। ये सिर्फ़ एक एग्ज़ाम्पल है, असली टोकनाइज़र थोड़ा अलग तरीक़े से तोड़ सकता है।  
_EN: Now a technical but very important concept: tokens. Claude doesn't read text as whole words; it splits text into small pieces called tokens. On screen, a sentence split into tokens. It's an illustration; a real tokenizer may split it differently._

**20. `tk2`** · Start **5:45.73** · Target 17.9s · Slot 18.0s · 51 words  
🗣️ Ek token poora shabd ho sakta hai, shabd ka ek hissa, ya sirf ek character bhi. Common shabd aksar ek hi token hote hain, jabki naye ya ajeeb shabd kai tokens mein toot jaate hain. Purane Claude models par, English mein ek token lagbhag saadhe teen characters ke barabar hota tha.  
देवनागरी: एक टोकन पूरा शब्द हो सकता है, शब्द का एक हिस्सा, या सिर्फ़ एक कैरेक्टर भी। कॉमन शब्द अक्सर एक ही टोकन होते हैं, जबकि नए या अजीब शब्द कई टोकन्स में टूट जाते हैं। पुराने क्लॉड मॉडल्स पर, इंग्लिश में एक टोकन लगभग साढ़े तीन कैरेक्टर्स के बराबर होता था।  
_EN: A token can be a whole word, part of a word, or a single character. Common words are often one token; new or unusual words break into several. On older Claude models, a token was about 3.5 English characters._

**21. `tk3`** · Start **6:03.87** · Target 18.6s · Slot 18.7s · 53 words  
🗣️ Naye Claude models ek naya tokenizer use karte hain, jo usi text ke liye lagbhag tees percent zyada tokens banata hai. Aur ek baat, alag alag bhashaon mein ek hi baat ke liye tokens ki ginti alag ho sakti hai. Exact ginti jaanni ho to developers token counting ka feature use karte hain.  
देवनागरी: नए क्लॉड मॉडल्स एक नया टोकनाइज़र यूज़ करते हैं, जो उसी टेक्स्ट के लिए लगभग तीस परसेंट ज़्यादा टोकन्स बनाता है। और एक बात, अलग अलग भाषाओं में एक ही बात के लिए टोकन्स की गिनती अलग हो सकती है। एग्ज़ैक्ट गिनती जाननी हो तो डेवलपर्स टोकन काउंटिंग का फ़ीचर यूज़ करते हैं।  
_EN: Newer Claude models use a new tokenizer that makes about 30% more tokens for the same text. Token counts also differ by language. For exact counts, developers use token counting._

**22. `tk4`** · Start **6:22.70** · Target 15.1s · Slot 16.0s · 43 words  
🗣️ Tokens isliye important hain, kyunki Claude kitna text ek saath dekh sakta hai, wo limit tokens mein naapi jaati hai, aur developers ke liye API ki keemat bhi tokens ke hisaab se hoti hai. Yaani tokens Claude ki duniya ki currency jaise hain.  
देवनागरी: टोकन्स इसलिए इम्पॉर्टेंट हैं, क्योंकि क्लॉड कितना टेक्स्ट एक साथ देख सकता है, वो लिमिट टोकन्स में नापी जाती है, और डेवलपर्स के लिए ए-पी-आई की क़ीमत भी टोकन्स के हिसाब से होती है। यानी टोकन्स क्लॉड की दुनिया की करेंसी जैसे हैं।  
_EN: Tokens matter because the limit on how much text Claude can see at once is measured in tokens, and API prices for developers are per token. Tokens are like the currency of Claude's world._


## 06 How a reply is made

**23. `gn1`** · Start **6:38.83** · Target 11.7s · Slot 11.8s · 33 words  
🗣️ Ab dekhte hain ki jab aap Claude ko message bhejte hain, to asal mein kya hota hai. Sabse pehle aapka poora message tokens mein badla jaata hai, taaki model use process kar sake.  
देवनागरी: अब देखते हैं कि जब आप क्लॉड को मैसेज भेजते हैं, तो असल में क्या होता है। सबसे पहले आपका पूरा मैसेज टोकन्स में बदला जाता है, ताकि मॉडल उसे प्रोसेस कर सके।  
_EN: Now, what actually happens when you send Claude a message? First, your whole message is turned into tokens so the model can process it._

**24. `gn2`** · Start **6:50.76** · Target 24.1s · Slot 24.2s · 69 words  
🗣️ Phir Claude jawab ek saath nahi likhta. Wo ek ek karke agla token chunta hai. Pehla token chuna, phir wo token pichhle saare text ke saath jud gaya, aur us poore text ko dekh kar agla token chuna gaya. Phir uske baad wala, phir uske baad wala. Isi tarah poora jawab token dar token banta hai. Ye wahi skill hai jo pretraining mein seekhi thi: agla hissa predict karna.  
देवनागरी: फिर क्लॉड जवाब एक साथ नहीं लिखता। वो एक एक करके अगला टोकन चुनता है। पहला टोकन चुना, फिर वो टोकन पिछले सारे टेक्स्ट के साथ जुड़ गया, और उस पूरे टेक्स्ट को देखकर अगला टोकन चुना गया। फिर उसके बाद वाला, फिर उसके बाद वाला। इसी तरह पूरा जवाब टोकन दर टोकन बनता है। ये वही स्किल है जो प्रीट्रेनिंग में सीखी थी: अगला हिस्सा प्रेडिक्ट करना।  
_EN: Claude doesn't write the answer all at once. It picks one token, that token joins all the previous text, and the next token is chosen by looking at it all, then the next, and the next. The whole answer is built token by token, the same skill learned in pretraining._

**25. `gn3`** · Start **7:15.10** · Target 11.7s · Slot 11.8s · 33 words  
🗣️ Isi wajah se Claude ka jawab screen par ek saath nahi aata, balki dheere dheere, jaise koi type kar raha ho, waise dikhta hai. Aap jawab ko banta hua dekh rahe hote hain.  
देवनागरी: इसी वजह से क्लॉड का जवाब स्क्रीन पर एक साथ नहीं आता, बल्कि धीरे धीरे, जैसे कोई टाइप कर रहा हो, वैसे दिखता है। आप जवाब को बनता हुआ देख रहे होते हैं।  
_EN: That's why Claude's answer doesn't appear all at once but gradually, as if someone were typing: you watch it being built._

**26. `gn4`** · Start **7:27.03** · Target 20.0s · Slot 20.9s · 57 words  
🗣️ Aur ek dilchasp baat: agar aap ek hi sawaal do baar poochte hain, to jawab ka matlab same ho sakta hai lekin shabd thode alag ho sakte hain. Aisa isliye, kyunki model har baar thoda alag token chun sakta hai. Ye koi galti nahi, ye bilkul normal hai. Isi se Claude ke jawabon mein variety aati hai.  
देवनागरी: और एक दिलचस्प बात: अगर आप एक ही सवाल दो बार पूछते हैं, तो जवाब का मतलब सेम हो सकता है लेकिन शब्द थोड़े अलग हो सकते हैं। ऐसा इसलिए, क्योंकि मॉडल हर बार थोड़ा अलग टोकन चुन सकता है। ये कोई ग़लती नहीं, ये बिल्कुल नॉर्मल है। इसी से क्लॉड के जवाबों में वैरायटी आती है।  
_EN: Interesting: ask the same question twice and the meaning may match while the wording differs, because the model can pick slightly different tokens each time. That's not a bug; it's normal, and it gives Claude's answers variety._


## 07 Context window

**27. `cx1`** · Start **7:47.99** · Target 12.0s · Slot 12.2s · 34 words  
🗣️ Ab ek aisa concept jo har Claude user ko pata hona chahiye: context window. Context window ko aap Claude ki working memory samajh sakte hain. Ye uski training wale gyaan se alag cheez hai.  
देवनागरी: अब एक ऐसा कॉन्सेप्ट जो हर क्लॉड यूज़र को पता होना चाहिए: कॉन्टेक्स्ट विंडो। कॉन्टेक्स्ट विंडो को आप क्लॉड की वर्किंग मेमोरी समझ सकते हैं। ये उसकी ट्रेनिंग वाले ज्ञान से अलग चीज़ है।  
_EN: A concept every Claude user should know: the context window. Think of it as Claude's working memory, separate from the knowledge it learned in training._

**28. `cx2`** · Start **8:00.26** · Target 15.8s · Slot 16.0s · 45 words  
🗣️ Context window mein woh saara text hota hai jise Claude jawab dete waqt dekh sakta hai. Aapke saare messages, Claude ke pichhle saare jawab, aapki attach ki hui files, aur jo naya jawab wo likh raha hai, wo bhi isi window mein jagah leta hai.  
देवनागरी: कॉन्टेक्स्ट विंडो में वो सारा टेक्स्ट होता है जिसे क्लॉड जवाब देते वक़्त देख सकता है। आपके सारे मैसेजेस, क्लॉड के पिछले सारे जवाब, आपकी अटैच की हुई फ़ाइल्स, और जो नया जवाब वो लिख रहा है, वो भी इसी विंडो में जगह लेता है।  
_EN: It holds all the text Claude can see while answering: all your messages, all its earlier replies, your attached files, and the new reply it's writing also takes space here._

**29. `cx3`** · Start **8:16.33** · Target 23.4s · Slot 23.6s · 67 words  
🗣️ Har naye message ke saath conversation is window mein judti jaati hai, aur pichhli baatein bhi saath chalti hain. Naye Claude models mein ye window das lakh tokens tak ki ho sakti hai, jo lagbhag paanch lakh pachpan hazaar English shabdon ke barabar hai. Ye kai moti kitaabon jitna text hai. Aur Claude ki chat app lambi conversation mein context ko khud manage bhi kar sakti hai.  
देवनागरी: हर नए मैसेज के साथ कन्वर्सेशन इस विंडो में जुड़ती जाती है, और पिछली बातें भी साथ चलती हैं। नए क्लॉड मॉडल्स में ये विंडो दस लाख टोकन्स तक की हो सकती है, जो लगभग पाँच लाख पचपन हज़ार इंग्लिश शब्दों के बराबर है। ये कई मोटी किताबों जितना टेक्स्ट है। और क्लॉड की चैट ऐप लंबी कन्वर्सेशन में कॉन्टेक्स्ट को ख़ुद मैनेज भी कर सकती है।  
_EN: With each message the conversation keeps adding up, earlier turns included. On new Claude models the window can be up to 1 million tokens, about 555,000 English words: many thick books. The Claude chat app can also manage context itself in long conversations._

**30. `cx4`** · Start **8:39.98** · Target 19.3s · Slot 19.4s · 55 words  
🗣️ Lekin yahan ek bahut important baat hai: zyada context hamesha behtar nahi hota. Jaise jaise window mein tokens badhte hain, model ki accuracy aur purani baatein yaad rakhne ki kshamta kam ho sakti hai. Isko context rot kehte hain. Isliye window mein kya hai, ye utna hi zaroori hai jitna ki window kitni badi hai.  
देवनागरी: लेकिन यहाँ एक बहुत इम्पॉर्टेंट बात है: ज़्यादा कॉन्टेक्स्ट हमेशा बेहतर नहीं होता। जैसे जैसे विंडो में टोकन्स बढ़ते हैं, मॉडल की एक्यूरेसी और पुरानी बातें याद रखने की क्षमता कम हो सकती है। इसको कॉन्टेक्स्ट रॉट कहते हैं। इसलिए विंडो में क्या है, ये उतना ही ज़रूरी है जितना कि विंडो कितनी बड़ी है।  
_EN: But here's a key point: more context isn't always better. As tokens grow, accuracy and recall of earlier details can drop. This is called context rot. What's in the window matters as much as how big it is._

**31. `cx5`** · Start **8:59.50** · Target 15.5s · Slot 16.4s · 44 words  
🗣️ To practical tip ye hai: jab bhi topic badle, nayi chat shuru kijiye. Ek hi chat mein das alag kaam mat ghusaiye. Aur sirf wahi files aur jaankari dijiye jo us kaam ke liye zaroori hai. Isse Claude zyada focused aur sahi jawab dega.  
देवनागरी: तो प्रैक्टिकल टिप ये है: जब भी टॉपिक बदले, नई चैट शुरू कीजिए। एक ही चैट में दस अलग काम मत घुसाइए। और सिर्फ़ वही फ़ाइल्स और जानकारी दीजिए जो उस काम के लिए ज़रूरी है। इससे क्लॉड ज़्यादा फ़ोकस्ड और सही जवाब देगा।  
_EN: Practical tip: whenever the topic changes, start a new chat. Don't cram ten tasks into one chat, and share only the files and details the task needs. Claude will be more focused._


## 08 Thinking

**32. `th1`** · Start **9:15.97** · Target 14.8s · Slot 14.9s · 42 words  
🗣️ Ab baat karte hain thinking ki. Kuch sawaal aasan hote hain, lekin kuch mushkil, jaise koi bada plan banana, maths ka sawaal, ya complex coding. Aise sawaalon par Claude jawab dene se pehle sochta bhi hai. Is feature ko thinking kehte hain.  
देवनागरी: अब बात करते हैं थिंकिंग की। कुछ सवाल आसान होते हैं, लेकिन कुछ मुश्किल, जैसे कोई बड़ा प्लान बनाना, मैथ्स का सवाल, या कॉम्प्लेक्स कोडिंग। ऐसे सवालों पर क्लॉड जवाब देने से पहले सोचता भी है। इस फ़ीचर को थिंकिंग कहते हैं।  
_EN: Now thinking. Some questions are easy; others are hard, like big plans, maths or complex coding. On those, Claude can think before answering. This feature is called thinking._

**33. `th2`** · Start **9:31.00** · Target 20.3s · Slot 20.4s · 58 words  
🗣️ Thinking mein Claude problem ko chhote hisson mein todta hai, ek plan banata hai, aur alag alag tareekon ko check karta hai, aur uske baad final jawab likhta hai. Jaise screen par Jaipur trip ka example hai. Chat mein jawab ke upar aap is soch ka ek summary khol kar dekh sakte hain, ki Claude ne kaise socha.  
देवनागरी: थिंकिंग में क्लॉड प्रॉब्लम को छोटे हिस्सों में तोड़ता है, एक प्लान बनाता है, और अलग अलग तरीक़ों को चेक करता है, और उसके बाद फ़ाइनल जवाब लिखता है। जैसे स्क्रीन पर जयपुर ट्रिप का एग्ज़ाम्पल है। चैट में जवाब के ऊपर आप इस सोच का एक समरी खोलकर देख सकते हैं, कि क्लॉड ने कैसे सोचा।  
_EN: While thinking, Claude breaks the problem down, makes a plan, checks different approaches, then writes the final answer, like the Jaipur trip example on screen. Above the reply in chat, you can expand a summary of how it reasoned._

**34. `th3`** · Start **9:51.55** · Target 21.3s · Slot 22.2s · 61 words  
🗣️ Aur model selector mein effort ki setting hoti hai, jisse aap tay karte hain ki Claude kitna gehra soche: Low, Medium, High, Extra high aur Max. Zyada effort matlab zyada detailed aur soch samajh kar diya gaya jawab, lekin usme time bhi zyada lagta hai aur usage bhi zyada hota hai. Rozana ke kaam ke liye default setting kaafi hoti hai.  
देवनागरी: और मॉडल सिलेक्टर में एफ़र्ट की सेटिंग होती है, जिससे आप तय करते हैं कि क्लॉड कितना गहरा सोचे: लो, मीडियम, हाई, एक्स्ट्रा हाई और मैक्स। ज़्यादा एफ़र्ट मतलब ज़्यादा डिटेल्ड और सोच समझकर दिया गया जवाब, लेकिन उसमें टाइम भी ज़्यादा लगता है और यूज़ेज भी ज़्यादा होता है। रोज़ाना के काम के लिए डिफ़ॉल्ट सेटिंग काफ़ी होती है।  
_EN: In the model selector, the effort setting decides how deeply Claude thinks: Low, Medium, High, Extra high, Max. More effort means a more thorough answer, but more time and usage. For everyday work, the default is enough._


## 09 Tools

**35. `to1`** · Start **10:13.88** · Target 18.2s · Slot 18.4s · 52 words  
🗣️ Ab aata hai Claude ka sabse powerful hissa: tools. Claude sirf apni training ke gyaan se text hi nahi likhta, wo tools bhi use kar sakta hai. Jaise web par search karna, code chala kar calculation ya data analysis karna, ya connectors ke through aapke doosre apps se jud kar jaankari lena.  
देवनागरी: अब आता है क्लॉड का सबसे पावरफ़ुल हिस्सा: टूल्स। क्लॉड सिर्फ़ अपनी ट्रेनिंग के ज्ञान से टेक्स्ट ही नहीं लिखता, वो टूल्स भी यूज़ कर सकता है। जैसे वेब पर सर्च करना, कोड चलाकर कैलकुलेशन या डेटा एनालिसिस करना, या कनेक्टर्स के थ्रू आपके दूसरे ऐप्स से जुड़कर जानकारी लेना।  
_EN: Now Claude's most powerful part: tools. Claude doesn't only write from its training; it can use tools, like searching the web, running code for calculations or data analysis, or connecting to your other apps through connectors._

**36. `to2`** · Start **10:32.36** · Target 17.2s · Slot 17.4s · 49 words  
🗣️ Ye kaam kaise karta hai? Har tool ka ek naam aur description hota hai. Aapka sawaal aur tool ka description dekh kar Claude khud tay karta hai ki is sawaal ke liye tool ki zaroorat hai ya nahi. Jaise aaj ki khabar poochi, to web search ki zaroorat hai.  
देवनागरी: ये काम कैसे करता है? हर टूल का एक नाम और डिस्क्रिप्शन होता है। आपका सवाल और टूल का डिस्क्रिप्शन देखकर क्लॉड ख़ुद तय करता है कि इस सवाल के लिए टूल की ज़रूरत है या नहीं। जैसे आज की ख़बर पूछी, तो वेब सर्च की ज़रूरत है।  
_EN: How does it work? Every tool has a name and description. From your request and the tool's description, Claude decides by itself whether a tool is needed, like web search for today's news._

**37. `to3`** · Start **10:49.81** · Target 20.3s · Slot 20.4s · 58 words  
🗣️ Agar zaroorat hai, to Claude ek tool call banata hai, jisme likha hota hai ki kaunsa tool chahiye aur kis input ke saath. Kuch tools Anthropic ke servers par hi chalte hain, jaise web search aur code execution, inhe server tools kehte hain. Aur kuch tools developer ki apni application mein chalte hain, inhe client tools kehte hain.  
देवनागरी: अगर ज़रूरत है, तो क्लॉड एक टूल कॉल बनाता है, जिसमें लिखा होता है कि कौनसा टूल चाहिए और किस इनपुट के साथ। कुछ टूल्स एंथ्रॉपिक के सर्वर्स पर ही चलते हैं, जैसे वेब सर्च और कोड एग्ज़ीक्यूशन, इन्हें सर्वर टूल्स कहते हैं। और कुछ टूल्स डेवलपर की अपनी एप्लिकेशन में चलते हैं, इन्हें क्लाइंट टूल्स कहते हैं।  
_EN: If needed, Claude makes a tool call naming the tool and its input. Some tools run on Anthropic's servers, like web search and code execution: server tools. Others run in the developer's own application: client tools._

**38. `to4`** · Start **11:10.36** · Target 18.6s · Slot 18.7s · 53 words  
🗣️ Tool chalne ke baad uska result wapas Claude ko diya jaata hai. Claude us result ko padhta hai, samajhta hai, aur phir aapke liye final jawab likhta hai. Aur zaroorat pade to Claude ek ke baad ek kai tools bhi use kar sakta hai, jaise pehle search, phir code se calculation, phir jawab.  
देवनागरी: टूल चलने के बाद उसका रिज़ल्ट वापस क्लॉड को दिया जाता है। क्लॉड उस रिज़ल्ट को पढ़ता है, समझता है, और फिर आपके लिए फ़ाइनल जवाब लिखता है। और ज़रूरत पड़े तो क्लॉड एक के बाद एक कई टूल्स भी यूज़ कर सकता है, जैसे पहले सर्च, फिर कोड से कैलकुलेशन, फिर जवाब।  
_EN: After the tool runs, its result goes back to Claude, which reads it and writes your final answer. If needed, it can use several tools in a row: search first, then a calculation in code, then the answer._

**39. `to5`** · Start **11:29.19** · Target 18.6s · Slot 19.5s · 53 words  
🗣️ Claude Code isi idea ka sabse bada example hai. Wahan Claude files padhne, unhe edit karne, aur terminal mein commands chalane jaise tools ka use karke poora coding ka kaam karta hai. Screen par ek asli Claude Code session ka hissa dikh raha hai, jahan Claude ne ek bug dhoondh kar fix kiya.  
देवनागरी: क्लॉड कोड इसी आइडिया का सबसे बड़ा एग्ज़ाम्पल है। वहाँ क्लॉड फ़ाइल्स पढ़ने, उन्हें एडिट करने, और टर्मिनल में कमांड्स चलाने जैसे टूल्स का यूज़ करके पूरा कोडिंग का काम करता है। स्क्रीन पर एक असली क्लॉड कोड सेशन का हिस्सा दिख रहा है, जहाँ क्लॉड ने एक बग ढूँढकर फ़िक्स किया।  
_EN: Claude Code is the biggest example: Claude does whole coding tasks using tools to read files, edit them and run terminal commands. On screen is part of a real Claude Code session where Claude found and fixed a bug._


## 10 Memory vs context

**40. `mm1`** · Start **11:48.77** · Target 11.3s · Slot 11.5s · 32 words  
🗣️ Ab ek confusion door karte hain: memory aur context window ka farq. Context window sirf ek chat ke andar kaam karti hai. Nayi chat shuru ki, to nayi context window shuru hui.  
देवनागरी: अब एक कन्फ़्यूज़न दूर करते हैं: मेमोरी और कॉन्टेक्स्ट विंडो का फ़र्क़। कॉन्टेक्स्ट विंडो सिर्फ़ एक चैट के अंदर काम करती है। नई चैट शुरू की, तो नई कॉन्टेक्स्ट विंडो शुरू हुई।  
_EN: Let's clear up a confusion: memory versus the context window. The context window works only inside one chat; a new chat starts a new context window._

**41. `mm2`** · Start **12:00.35** · Target 17.9s · Slot 18.0s · 51 words  
🗣️ Lekin Claude ki apps mein ek alag memory feature bhi hai. Ye feature chats ke beech aapki kaam ki baatein alag alag topics ke roop mein yaad rakhta hai, taaki agli baar aapko sab dobara na batana pade. Free, Pro aur Max plans par ye default roop se on hota hai.  
देवनागरी: लेकिन क्लॉड की ऐप्स में एक अलग मेमोरी फ़ीचर भी है। ये फ़ीचर चैट्स के बीच आपकी काम की बातें अलग अलग टॉपिक्स के रूप में याद रखता है, ताकि अगली बार आपको सब दोबारा न बताना पड़े। फ़्री, प्रो और मैक्स प्लान्स पर ये डिफ़ॉल्ट रूप से ऑन होता है।  
_EN: But Claude's apps also have a separate memory feature that remembers useful details across chats as topics, so you don't have to repeat everything. It's on by default on Free, Pro and Max plans._

**42. `mm3`** · Start **12:18.49** · Target 18.2s · Slot 19.1s · 52 words  
🗣️ Aapka is par poora control hai. Settings mein jaakar aap memory dekh sakte hain, edit kar sakte hain, pause kar sakte hain ya delete kar sakte hain. Aur agar aap chahte hain ki koi baat yaad hi na rahe, to incognito chat use kijiye, kyunki incognito chat memory ka use nahi karti.  
देवनागरी: आपका इस पर पूरा कंट्रोल है। सेटिंग्स में जाकर आप मेमोरी देख सकते हैं, एडिट कर सकते हैं, पॉज़ कर सकते हैं या डिलीट कर सकते हैं। और अगर आप चाहते हैं कि कोई बात याद ही न रहे, तो इनकॉग्निटो चैट यूज़ कीजिए, क्योंकि इनकॉग्निटो चैट मेमोरी का यूज़ नहीं करती।  
_EN: You're in control: in Settings you can view, edit, pause or delete memory. If you don't want something remembered at all, use an incognito chat; incognito chats don't use memory._


## 11 Knowledge cutoff

**43. `kc1`** · Start **12:37.72** · Target 13.1s · Slot 13.2s · 37 words  
🗣️ Ab ek aur zaroori baat: knowledge cutoff. Har Claude model ka training data ek khaas tareekh tak ka hi hota hai. Us tareekh ke baad duniya mein jo hua, wo model ki training mein shaamil nahi hota.  
देवनागरी: अब एक और ज़रूरी बात: नॉलेज कटऑफ़। हर क्लॉड मॉडल का ट्रेनिंग डेटा एक ख़ास तारीख़ तक का ही होता है। उस तारीख़ के बाद दुनिया में जो हुआ, वो मॉडल की ट्रेनिंग में शामिल नहीं होता।  
_EN: Another important point: the knowledge cutoff. Each Claude model's training data only goes up to a certain date; what happened after isn't in its training._

**44. `kc2`** · Start **12:51.03** · Target 15.8s · Slot 16.0s · 45 words  
🗣️ Jaise Claude Opus 5.5, Sonnet 5.5 aur Haiku 5.5 ka training data June 2026 tak ka hai. Iska matlab, uske baad ki ghatnaon ya nayi jaankari ke baare mein model ke paas sahi jaankari nahi bhi ho sakti, ya wo puraani jaankari bata sakta hai.  
देवनागरी: जैसे क्लॉड ओपस फ़ाइव पॉइंट फ़ाइव, सॉनेट फ़ाइव पॉइंट फ़ाइव और हाइकू फ़ाइव पॉइंट फ़ाइव का ट्रेनिंग डेटा जून दो हज़ार छब्बीस तक का है। इसका मतलब, उसके बाद की घटनाओं या नई जानकारी के बारे में मॉडल के पास सही जानकारी नहीं भी हो सकती, या वो पुरानी जानकारी बता सकता है।  
_EN: For example, Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5 were trained on data up to June 2026, so for later events the model may not have accurate information, or may give outdated details._

**45. `kc3`** · Start **13:07.10** · Target 12.0s · Slot 12.9s · 34 words  
🗣️ Isliye taaza khabron, aaj ke rates, ya kisi bhi latest jaankari ke liye Claude se web search ke saath poochiye. Tab Claude internet par dhoondh kar, sources ke saath nayi jaankari bata sakta hai.  
देवनागरी: इसलिए ताज़ा ख़बरों, आज के रेट्स, या किसी भी लेटेस्ट जानकारी के लिए क्लॉड से वेब सर्च के साथ पूछिए। तब क्लॉड इंटरनेट पर ढूँढकर, सोर्सेज़ के साथ नई जानकारी बता सकता है।  
_EN: So for news, today's prices or any latest information, ask with web search; Claude can then look it up and answer with sources._


## 12 Limits & hallucinations

**46. `lm1`** · Start **13:20.12** · Target 15.5s · Slot 15.6s · 44 words  
🗣️ Ab sabse zaroori baat, jise kabhi mat bhooliye: Claude bhi galti kar sakta hai. Kabhi kabhi wo bilkul vishwaas ke saath galat ya mann gadhant jaankari likh deta hai. Ise hallucination kehte hain. Ye sabse advanced AI models ke saath bhi ho sakta hai.  
देवनागरी: अब सबसे ज़रूरी बात, जिसे कभी मत भूलिए: क्लॉड भी ग़लती कर सकता है। कभी कभी वो बिल्कुल विश्वास के साथ ग़लत या मनगढ़ंत जानकारी लिख देता है। इसे हैलुसिनेशन कहते हैं। ये सबसे एडवांस्ड ए-आई मॉडल्स के साथ भी हो सकता है।  
_EN: The most important point, never forget it: Claude can make mistakes. Sometimes it confidently writes wrong or made-up information. This is called hallucination, and it can happen even with the most advanced models._

**47. `lm2`** · Start **13:35.84** · Target 15.1s · Slot 15.3s · 43 words  
🗣️ Lekin iske kuch aasan upaay hain. Pehla, Claude ko saaf permission dijiye ki agar use kisi baat ka pakka pata na ho, to wo seedha keh de ki mujhe nahi pata. Ye chhota sa instruction galat jaankari ko kaafi kam kar sakta hai.  
देवनागरी: लेकिन इसके कुछ आसान उपाय हैं। पहला, क्लॉड को साफ़ परमिशन दीजिए कि अगर उसे किसी बात का पक्का पता न हो, तो वो सीधा कह दे कि मुझे नहीं पता। ये छोटा सा इंस्ट्रक्शन ग़लत जानकारी को काफ़ी कम कर सकता है।  
_EN: There are easy fixes. First, explicitly allow Claude to say 'I don't know' when it isn't sure. This small instruction can greatly reduce false information._

**48. `lm3`** · Start **13:51.22** · Target 16.5s · Slot 16.7s · 47 words  
🗣️ Doosra, jab aap lamba document dete hain, to pehle Claude se usme se exact quotes nikalwaiye, aur phir unhi quotes ke aadhaar par jawab maangiye. Teesra, Claude se har claim ke saath source ya citation maangiye, taaki aap khud check kar sakein ki baat kahan se aayi.  
देवनागरी: दूसरा, जब आप लंबा डॉक्यूमेंट देते हैं, तो पहले क्लॉड से उसमें से एग्ज़ैक्ट क्वोट्स निकलवाइए, और फिर उन्हीं क्वोट्स के आधार पर जवाब माँगिए। तीसरा, क्लॉड से हर क्लेम के साथ सोर्स या साइटेशन माँगिए, ताकि आप ख़ुद चेक कर सकें कि बात कहाँ से आई।  
_EN: Second, with long documents, have Claude extract exact quotes first, then answer based on them. Third, ask for a source or citation for each claim so you can check where it came from._

**49. `lm4`** · Start **14:07.98** · Target 11.7s · Slot 12.6s · 33 words  
🗣️ Aur sabse zaroori, padhai, health, paise ya kaam se jude important faislon mein, Claude ke jawab ko hamesha khud verify kijiye. Claude ek bahut achha sahayak hai, lekin aakhri faisla aapka hona chahiye.  
देवनागरी: और सबसे ज़रूरी, पढ़ाई, हेल्थ, पैसे या काम से जुड़े इम्पॉर्टेंट फ़ैसलों में, क्लॉड के जवाब को हमेशा ख़ुद वेरिफ़ाई कीजिए। क्लॉड एक बहुत अच्छा सहायक है, लेकिन आख़िरी फ़ैसला आपका होना चाहिए।  
_EN: Most important: for decisions about studies, health, money or work, always verify Claude's answer yourself. Claude is a great helper, but the final decision should be yours._


## 13 Better prompts

**50. `tp1`** · Start **14:20.66** · Target 11.0s · Slot 11.1s · 31 words  
🗣️ Ab jab aap jaante hain ki Claude kaise kaam karta hai, to chaliye dekhte hain ki usse sabse achha jawab kaise nikalwayein. Ye tips Anthropic ki apni prompting guide se hain.  
देवनागरी: अब जब आप जानते हैं कि क्लॉड कैसे काम करता है, तो चलिए देखते हैं कि उससे सबसे अच्छा जवाब कैसे निकलवाएँ। ये टिप्स एंथ्रॉपिक की अपनी प्रॉम्प्टिंग गाइड से हैं।  
_EN: Now that you know how Claude works, let's see how to get the best answers. These tips come from Anthropic's own prompting guide._

**51. `tp2`** · Start **14:31.90** · Target 21.3s · Slot 21.5s · 61 words  
🗣️ Pehli tip: saaf aur seedha likhiye. Anthropic kehta hai ki Claude ko ek bahut smart lekin naye employee ki tarah samjhiye, jise aapke kaam ka context nahi pata. Jitna saaf aap bataenge ki kya chahiye, kis format mein chahiye, utna behtar result milega. Ek test bhi hai: apna prompt kisi colleague ko dikhaiye, agar wo confuse ho, to Claude bhi hoga.  
देवनागरी: पहली टिप: साफ़ और सीधा लिखिए। एंथ्रॉपिक कहता है कि क्लॉड को एक बहुत स्मार्ट लेकिन नए एम्प्लॉई की तरह समझिए, जिसे आपके काम का कॉन्टेक्स्ट नहीं पता। जितना साफ़ आप बताएँगे कि क्या चाहिए, किस फ़ॉर्मेट में चाहिए, उतना बेहतर रिज़ल्ट मिलेगा। एक टेस्ट भी है: अपना प्रॉम्प्ट किसी कलीग को दिखाइए, अगर वो कन्फ़्यूज़ हो, तो क्लॉड भी होगा।  
_EN: Tip one: be clear and direct. Anthropic says to think of Claude as a brilliant but new employee who lacks your context. The more precisely you say what you want and in what format, the better. A test: show your prompt to a colleague; if they'd be confused, Claude will be too._

**52. `tp3`** · Start **14:53.48** · Target 16.5s · Slot 16.7s · 47 words  
🗣️ Doosri tip: context aur wajah bataiye. Sirf ye mat kahiye ki kya karna hai, ye bhi bataiye ki kyun karna hai, aur kiske liye. Jaise, ye summary meri team ke liye hai jo technical nahi hai. Isse Claude aapka goal samajh kar zyada sateek jawab deta hai.  
देवनागरी: दूसरी टिप: कॉन्टेक्स्ट और वजह बताइए। सिर्फ़ ये मत कहिए कि क्या करना है, ये भी बताइए कि क्यों करना है, और किसके लिए। जैसे, ये समरी मेरी टीम के लिए है जो टेक्निकल नहीं है। इससे क्लॉड आपका गोल समझकर ज़्यादा सटीक जवाब देता है।  
_EN: Tip two: give context and the reason. Say not just what to do but why and for whom, like 'this summary is for my non-technical team'. Claude then understands your goal and gives a more targeted answer._

**53. `tp4`** · Start **15:10.24** · Target 13.4s · Slot 13.6s · 38 words  
🗣️ Teesri tip: examples dijiye. Agar aapko ek khaas style ya format chahiye, to teen se paanch achhe examples dikhaiye. Anthropic ke hisaab se examples Claude ke format, tone aur structure ko control karne ka sabse bharosemand tareeka hain.  
देवनागरी: तीसरी टिप: एग्ज़ाम्पल्स दीजिए। अगर आपको एक ख़ास स्टाइल या फ़ॉर्मेट चाहिए, तो तीन से पाँच अच्छे एग्ज़ाम्पल्स दिखाइए। एंथ्रॉपिक के हिसाब से एग्ज़ाम्पल्स क्लॉड के फ़ॉर्मेट, टोन और स्ट्रक्चर को कंट्रोल करने का सबसे भरोसेमंद तरीक़ा हैं।  
_EN: Tip three: give examples. For a particular style or format, show three to five good examples. Anthropic calls examples one of the most reliable ways to steer format, tone and structure._

**54. `tp5`** · Start **15:23.89** · Target 14.8s · Slot 15.7s · 42 words  
🗣️ Aur chauthi tip: Claude ko ek role dijiye, jaise tum ek experienced Hindi teacher ho. Aur lambe prompts mein instructions, documents aur examples ko alag alag hisson mein, jaise XML tags mein, rakhiye, taaki Claude saaf samajh sake ki kya kya hai.  
देवनागरी: और चौथी टिप: क्लॉड को एक रोल दीजिए, जैसे तुम एक एक्सपीरियंस्ड हिंदी टीचर हो। और लंबे प्रॉम्प्ट्स में इंस्ट्रक्शन्स, डॉक्यूमेंट्स और एग्ज़ाम्पल्स को अलग अलग हिस्सों में, जैसे एक्स-एम-एल टैग्स में, रखिए, ताकि क्लॉड साफ़ समझ सके कि क्या क्या है।  
_EN: Tip four: give Claude a role, like 'you are an experienced Hindi teacher'. In long prompts, separate instructions, documents and examples, for example with XML tags, so Claude can tell them apart._


## 14 Recap

**55. `rc1`** · Start **15:39.67** · Target 4.8s · Slot 4.9s · 13 words  
🗣️ To chaliye, ek baar poora process shuru se aakhir tak dobara dekhte hain.  
देवनागरी: तो चलिए, एक बार पूरा प्रोसेस शुरू से आख़िर तक दोबारा देखते हैं।  
_EN: Let's go over the whole process once more, start to finish._

**56. `rc2`** · Start **15:44.70** · Target 14.4s · Slot 14.6s · 41 words  
🗣️ Pehle Claude ne pretraining mein bahut saara text padh kar agla shabd predict karna seekha. Phir fine-tuning aur RLHF se wo ek helpful assistant bana. Aur constitution se uski values tay hui: safe, ethical, guidelines ke mutabiq, aur sach mein helpful.  
देवनागरी: पहले क्लॉड ने प्रीट्रेनिंग में बहुत सारा टेक्स्ट पढ़कर अगला शब्द प्रेडिक्ट करना सीखा। फिर फ़ाइन-ट्यूनिंग और आर-एल-एच-एफ़ से वो एक हेल्पफ़ुल असिस्टेंट बना। और कॉन्स्टिट्यूशन से उसकी वैल्यूज़ तय हुईं: सेफ़, एथिकल, गाइडलाइन्स के मुताबिक़, और सच में हेल्पफ़ुल।  
_EN: First, Claude learned to predict the next word by reading lots of text in pretraining. Fine-tuning and RLHF made it a helpful assistant, and the constitution sets its values: safe, ethical, following guidelines, and genuinely helpful._

**57. `rc3`** · Start **15:59.39** · Target 16.9s · Slot 17.8s · 48 words  
🗣️ Aur jab aap message bhejte hain, to aapka text tokens mein badalta hai, context window mein judta hai, Claude zaroorat ho to sochta hai aur tools use karta hai, aur phir token dar token aapka jawab likhta hai. Bas yahi hai Claude ke kaam karne ka poora raaz.  
देवनागरी: और जब आप मैसेज भेजते हैं, तो आपका टेक्स्ट टोकन्स में बदलता है, कॉन्टेक्स्ट विंडो में जुड़ता है, क्लॉड ज़रूरत हो तो सोचता है और टूल्स यूज़ करता है, और फिर टोकन दर टोकन आपका जवाब लिखता है। बस यही है क्लॉड के काम करने का पूरा राज़।  
_EN: And when you send a message, it becomes tokens, joins the context window, Claude thinks and uses tools if needed, then writes your answer token by token. That's the whole secret of how Claude works._


## Outro

**58. `o1`** · Start **16:17.24** · Target 15.1s · Slot 15.3s · 43 words  
🗣️ To doston, ab aap jaante hain ki Claude andar se kaise kaam karta hai, uski taakat kya hai, uski seemaayein kya hain, aur usse behtar kaam kaise karwana hai. Agli videos mein hum Projects, Artifacts, Cowork aur Claude Code ko detail mein seekhenge.  
देवनागरी: तो दोस्तों, अब आप जानते हैं कि क्लॉड अंदर से कैसे काम करता है, उसकी ताक़त क्या है, उसकी सीमाएँ क्या हैं, और उससे बेहतर काम कैसे करवाना है। अगली वीडियोज़ में हम प्रोजेक्ट्स, आर्टिफ़ैक्ट्स, कोवर्क और क्लॉड कोड को डिटेल में सीखेंगे।  
_EN: So friends, now you know how Claude works inside, its strengths and limits, and how to get better work from it. In the next videos we'll learn Projects, Artifacts, Cowork and Claude Code in detail._

**59. `o2`** · Start **16:32.62** · Target 15.8s · Slot 18.8s · 45 words  
🗣️ Agar ye video aapko pasand aaya ho aur kuch naya seekhne ko mila ho, to video ko like kijiye, apne doston ke saath share kijiye, aur aisi hi videos ke liye channel ko subscribe karke bell icon zaroor dabaiye. Milte hain agli video mein. Dhanyavaad!  
देवनागरी: अगर ये वीडियो आपको पसंद आया हो और कुछ नया सीखने को मिला हो, तो वीडियो को लाइक कीजिए, अपने दोस्तों के साथ शेयर कीजिए, और ऐसी ही वीडियोज़ के लिए चैनल को सब्सक्राइब करके बेल आइकन ज़रूर दबाइए। मिलते हैं अगली वीडियो में। धन्यवाद!  
_EN: If you liked this video and learned something new, like it, share it with friends, and subscribe with the bell icon for more. See you in the next video. Thank you!_
