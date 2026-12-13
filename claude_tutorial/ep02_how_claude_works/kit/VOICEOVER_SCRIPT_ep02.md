# Voice-over script: How Claude Works (Episode 02)

Video length **9:46.23** (586.23 s), 54 lines. Speak continuously and naturally; each line has its own slot.

**Rule:** each line starts at its *Start* time and must finish before the next line starts (*Slot*). Aim for the *Target* length.

Use the **Devanagari** text for a Hindi voice clone (best pronunciation), or the **Hinglish** text if your tool prefers Roman script. **English** is the meaning (also used for captions).


## Intro

**1. `i1`** · Start **0:00.40** · Target 11.4s · Slot 11.6s · 27 words  
🗣️ Namaste doston! Aap roz Claude se baat karte hain, sawaal poochte hain, code likhwate hain. Lekin kabhi socha hai ki Claude andar se kaam kaise karta hai?  
देवनागरी: नमस्ते दोस्तों! आप रोज़ क्लॉड से बात करते हैं, सवाल पूछते हैं, कोड लिखवाते हैं। लेकिन कभी सोचा है कि क्लॉड अंदर से काम कैसे करता है?  
_EN: Hello friends! You talk to Claude every day, ask questions, get code written. But have you ever wondered how Claude actually works inside?_

**2. `i2`** · Start **0:12.07** · Target 12.2s · Slot 12.4s · 29 words  
🗣️ Aaj is video mein hum bilkul aasan bhasha mein samjhenge ki Claude kaise seekhta hai, kaise sochta hai, aur aapke sawaal ka jawab shabd dar shabd kaise banata hai.  
देवनागरी: आज इस वीडियो में हम बिल्कुल आसान भाषा में समझेंगे कि क्लॉड कैसे सीखता है, कैसे सोचता है, और आपके सवाल का जवाब शब्द दर शब्द कैसे बनाता है।  
_EN: Today, in simple words, we'll see how Claude learns, how it thinks, and how it builds your answer word by word._

**3. `i3`** · Start **0:24.56** · Target 10.6s · Slot 11.7s · 25 words  
🗣️ Saath mein ye bhi jaanenge ki Claude kya kar sakta hai, kya nahi, aur usse sabse achha kaam kaise karwayein. To chaliye shuru karte hain.  
देवनागरी: साथ में ये भी जानेंगे कि क्लॉड क्या कर सकता है, क्या नहीं, और उससे सबसे अच्छा काम कैसे करवाएँ। तो चलिए शुरू करते हैं।  
_EN: We'll also see what Claude can and can't do, and how to get the best work from it. Let's begin._


## 01 What is Claude

**4. `w1`** · Start **0:36.31** · Target 7.7s · Slot 7.9s · 18 words  
🗣️ Sabse pehle, Claude hai kya? Claude ek AI assistant hai, jise Anthropic naam ki company ne banaya hai.  
देवनागरी: सबसे पहले, क्लॉड है क्या? क्लॉड एक ए-आई असिस्टेंट है, जिसे एंथ्रॉपिक नाम की कंपनी ने बनाया है।  
_EN: First, what is Claude? Claude is an AI assistant built by a company called Anthropic._

**5. `w2`** · Start **0:44.31** · Target 12.2s · Slot 12.2s · 29 words  
🗣️ Claude ke andar ek large language model hai, jise short mein LLM kehte hain. LLM ek aisa AI model hai jise bahut saare text par train kiya gaya hai,  
देवनागरी: क्लॉड के अंदर एक लार्ज लैंग्वेज मॉडल है, जिसे शॉर्ट में एल-एल-एम कहते हैं। एल-एल-एम एक ऐसा ए-आई मॉडल है जिसे बहुत सारे टेक्स्ट पर ट्रेन किया गया है,  
_EN: Inside Claude is a large language model, or LLM: an AI model trained on vast amounts of text,_

**6. `w3`** · Start **0:56.65** · Target 11.4s · Slot 12.5s · 27 words  
🗣️ aur isi wajah se ye insaanon jaisi bhasha likh sakta hai, sawaalon ke jawab de sakta hai, summary bana sakta hai, aur bahut kuch kar sakta hai.  
देवनागरी: और इसी वजह से ये इंसानों जैसी भाषा लिख सकता है, सवालों के जवाब दे सकता है, समरी बना सकता है, और बहुत कुछ कर सकता है।  
_EN: which is why it can write human-like text, answer questions, summarize and much more._


## 02 Step 1 · Pretraining

**7. `pt1`** · Start **1:09.22** · Target 5.7s · Slot 5.9s · 13 words  
🗣️ Claude ki training do bade steps mein hoti hai. Pehla step hai pretraining.  
देवनागरी: क्लॉड की ट्रेनिंग दो बड़े स्टेप्स में होती है। पहला स्टेप है प्रीट्रेनिंग।  
_EN: Claude is trained in two big steps. Step one is pretraining._

**8. `pt2`** · Start **1:15.18** · Target 11.8s · Slot 12.0s · 28 words  
🗣️ Pretraining mein model ko bahut bade paimaane par text padhaya jaata hai, aur uska ek hi kaam hota hai: pichhle shabdon ko dekh kar agla shabd predict karna.  
देवनागरी: प्रीट्रेनिंग में मॉडल को बहुत बड़े पैमाने पर टेक्स्ट पढ़ाया जाता है, और उसका एक ही काम होता है: पिछले शब्दों को देखकर अगला शब्द प्रेडिक्ट करना।  
_EN: In pretraining, the model reads text on a huge scale with one job: look at the previous words and predict the next word._

**9. `pt3`** · Start **1:27.26** · Target 13.4s · Slot 13.6s · 32 words  
🗣️ Jaise agar sentence hai, subah ki chai ke saath garam garam, to model andaaza lagata hai ki agla shabd shayad pakode ya samose hoga. Har sambhav shabd ki ek probability hoti hai.  
देवनागरी: जैसे अगर सेंटेंस है, सुबह की चाय के साथ गरम गरम, तो मॉडल अंदाज़ा लगाता है कि अगला शब्द शायद पकौड़े या समोसे होगा। हर संभव शब्द की एक प्रोबेबिलिटी होती है।  
_EN: For 'morning tea with hot…', the model guesses the next word is probably 'pakode' or 'samose'. Every possible word gets a probability._

**10. `pt4`** · Start **1:40.97** · Target 13.0s · Slot 14.1s · 31 words  
🗣️ Lekin sirf pretraining ke baad model achha assistant nahi hota. Wo text aage badha sakta hai, par instructions follow karna ya sawaalon ka seedha jawab dena usko theek se nahi aata.  
देवनागरी: लेकिन सिर्फ़ प्रीट्रेनिंग के बाद मॉडल अच्छा असिस्टेंट नहीं होता। वो टेक्स्ट आगे बढ़ा सकता है, पर इंस्ट्रक्शन्स फ़ॉलो करना या सवालों का सीधा जवाब देना उसको ठीक से नहीं आता।  
_EN: But after pretraining alone, the model isn't a good assistant yet: it can continue text, but it's not good at following instructions or answering questions._


## 03 Step 2 · Fine-tuning & RLHF

**11. `ft1`** · Start **1:55.17** · Target 7.7s · Slot 7.9s · 18 words  
🗣️ Isliye doosra step hota hai fine-tuning. Isme model ko aage train karke ek helpful assistant banaya jaata hai.  
देवनागरी: इसलिए दूसरा स्टेप होता है फ़ाइन-ट्यूनिंग। इसमें मॉडल को आगे ट्रेन करके एक हेल्पफ़ुल असिस्टेंट बनाया जाता है।  
_EN: So step two is fine-tuning: further training that turns the model into a helpful assistant._

**12. `ft2`** · Start **2:03.17** · Target 11.8s · Slot 11.8s · 28 words  
🗣️ Iska ek important tarika hai RLHF, yaani reinforcement learning from human feedback. Isme log ek hi sawaal ke do ya zyada jawabon ko compare karke rank karte hain,  
देवनागरी: इसका एक इम्पॉर्टेंट तरीक़ा है आर-एल-एच-एफ़, यानी रीइनफ़ोर्समेंट लर्निंग फ़्रॉम ह्यूमन फ़ीडबैक। इसमें लोग एक ही सवाल के दो या ज़्यादा जवाबों को कम्पेयर करके रैंक करते हैं,  
_EN: A key method is RLHF, reinforcement learning from human feedback: people compare and rank two or more answers to the same question,_

**13. `ft3`** · Start **2:15.10** · Target 11.4s · Slot 11.6s · 27 words  
🗣️ aur model seekhta hai ki behtar rank wale jawabon jaisa jawab dena hai. Dheere dheere model instructions follow karna aur ek achha assistant banna seekh jaata hai.  
देवनागरी: और मॉडल सीखता है कि बेहतर रैंक वाले जवाबों जैसा जवाब देना है। धीरे धीरे मॉडल इंस्ट्रक्शन्स फ़ॉलो करना और एक अच्छा असिस्टेंट बनना सीख जाता है।  
_EN: and the model learns to prefer answers like the higher-ranked ones. Step by step it learns to follow instructions and be a good assistant._

**14. `ft4`** · Start **2:26.77** · Target 8.1s · Slot 9.2s · 19 words  
🗣️ Anthropic ka ek research framework hai, HHH: Helpful, Honest aur Harmless. Yaani madadgaar, sachcha, aur nuksaan na pahunchane wala.  
देवनागरी: एंथ्रॉपिक का एक रिसर्च फ़्रेमवर्क है, एच-एच-एच: हेल्पफ़ुल, ऑनेस्ट और हार्मलेस। यानी मददगार, सच्चा, और नुक़सान न पहुँचाने वाला।  
_EN: Anthropic's research framework is HHH: Helpful, Honest and Harmless._


## 04 Claude's constitution

**15. `cv1`** · Start **2:36.08** · Target 8.5s · Slot 8.7s · 20 words  
🗣️ Anthropic ne Claude ke liye ek constitution bhi likha hai, jo batata hai ki Claude ki values kya honi chahiye.  
देवनागरी: एंथ्रॉपिक ने क्लॉड के लिए एक कॉन्स्टिट्यूशन भी लिखा है, जो बताता है कि क्लॉड की वैल्यूज़ क्या होनी चाहिए।  
_EN: Anthropic has also written a constitution for Claude that describes the values Claude should have._

**16. `cv2`** · Start **2:44.89** · Target 8.9s · Slot 9.1s · 21 words  
🗣️ Iske hisaab se Claude ko chaar cheezein honi chahiye: broadly safe, broadly ethical, Anthropic ki guidelines ke mutabiq, aur genuinely helpful.  
देवनागरी: इसके हिसाब से क्लॉड को चार चीज़ें होनी चाहिए: ब्रॉडली सेफ़, ब्रॉडली एथिकल, एंथ्रॉपिक की गाइडलाइन्स के मुताबिक़, और जेन्युइनली हेल्पफ़ुल।  
_EN: It says Claude should be four things: broadly safe, broadly ethical, compliant with Anthropic's guidelines, and genuinely helpful._

**17. `cv3`** · Start **2:54.11** · Target 8.9s · Slot 9.1s · 21 words  
🗣️ Aur agar kabhi inme takraav ho, to Claude aam taur par isi kram mein priority deta hai. Yaani safety sabse pehle.  
देवनागरी: और अगर कभी इनमें टकराव हो, तो क्लॉड आम तौर पर इसी क्रम में प्रायोरिटी देता है। यानी सेफ़्टी सबसे पहले।  
_EN: If these ever conflict, Claude generally prioritizes them in that order: safety first._

**18. `cv4`** · Start **3:03.33** · Target 12.2s · Slot 13.3s · 29 words  
🗣️ Constitution kehta hai ki Claude aisa ho jaise ek brilliant dost, jiske paas doctor, lawyer aur financial advisor jaisi knowledge ho, aur jo aapse khul kar seedhi baat kare.  
देवनागरी: कॉन्स्टिट्यूशन कहता है कि क्लॉड ऐसा हो जैसे एक ब्रिलियंट दोस्त, जिसके पास डॉक्टर, लॉयर और फ़ाइनेंशियल एडवाइज़र जैसी नॉलेज हो, और जो आपसे खुलकर सीधी बात करे।  
_EN: The constitution says Claude can be like a brilliant friend with the knowledge of a doctor, lawyer and financial advisor, who speaks frankly._


## 05 Tokens

**19. `tk1`** · Start **3:16.72** · Target 9.3s · Slot 9.5s · 22 words  
🗣️ Ab samajhte hain tokens. Claude text ko seedha shabdon mein nahi, balki chhote chhote tukdon mein padhta hai, jinhe tokens kehte hain.  
देवनागरी: अब समझते हैं टोकन्स। क्लॉड टेक्स्ट को सीधा शब्दों में नहीं, बल्कि छोटे छोटे टुकड़ों में पढ़ता है, जिन्हें टोकन्स कहते हैं।  
_EN: Now tokens. Claude doesn't read text as whole words but as small pieces called tokens._

**20. `tk2`** · Start **3:26.35** · Target 12.6s · Slot 12.8s · 30 words  
🗣️ Ek token poora shabd ho sakta hai, shabd ka ek hissa, ya ek character bhi. Purane Claude models par English mein ek token lagbhag saadhe teen characters ka hota tha.  
देवनागरी: एक टोकन पूरा शब्द हो सकता है, शब्द का एक हिस्सा, या एक कैरेक्टर भी। पुराने क्लॉड मॉडल्स पर इंग्लिश में एक टोकन लगभग साढ़े तीन कैरेक्टर्स का होता था।  
_EN: A token can be a whole word, part of a word, or even a character. On older Claude models, a token was about 3.5 English characters._

**21. `tk3`** · Start **3:39.24** · Target 8.5s · Slot 8.7s · 20 words  
🗣️ Naye models ek naya tokenizer use karte hain, jo usi text ke liye lagbhag tees percent zyada tokens banata hai.  
देवनागरी: नए मॉडल्स एक नया टोकनाइज़र यूज़ करते हैं, जो उसी टेक्स्ट के लिए लगभग तीस परसेंट ज़्यादा टोकन्स बनाता है।  
_EN: Newer models use a new tokenizer that makes about 30% more tokens for the same text._

**22. `tk4`** · Start **3:48.05** · Target 8.9s · Slot 10.0s · 21 words  
🗣️ Tokens isliye important hain kyunki Claude ki memory ki limit aur API ki keemat, dono tokens mein hi naapi jaati hain.  
देवनागरी: टोकन्स इसलिए इम्पॉर्टेंट हैं क्योंकि क्लॉड की मेमोरी की लिमिट और ए-पी-आई की क़ीमत, दोनों टोकन्स में ही नापी जाती हैं।  
_EN: Tokens matter because Claude's context limit and API prices are both measured in tokens._


## 06 How a reply is made

**23. `gn1`** · Start **3:58.17** · Target 6.9s · Slot 7.1s · 16 words  
🗣️ Jab aap Claude ko message bhejte hain, to pehle aapka text tokens mein badla jaata hai.  
देवनागरी: जब आप क्लॉड को मैसेज भेजते हैं, तो पहले आपका टेक्स्ट टोकन्स में बदला जाता है।  
_EN: When you send Claude a message, your text is first turned into tokens._

**24. `gn2`** · Start **4:05.35** · Target 13.8s · Slot 14.0s · 33 words  
🗣️ Phir Claude ek ek karke agla token chunta hai. Har naya token pichhle saare text ke saath judkar agle token ka aadhaar banta hai. Isi tarah poora jawab token dar token banta hai.  
देवनागरी: फिर क्लॉड एक एक करके अगला टोकन चुनता है। हर नया टोकन पिछले सारे टेक्स्ट के साथ जुड़कर अगले टोकन का आधार बनता है। इसी तरह पूरा जवाब टोकन दर टोकन बनता है।  
_EN: Then Claude picks the next token, one at a time. Each new token joins the text before it and becomes the basis for the next. That's how the whole answer is built, token by token._

**25. `gn3`** · Start **4:19.47** · Target 5.2s · Slot 5.5s · 12 words  
🗣️ Isi wajah se jawab screen par dheere dheere, likhte hue dikhta hai.  
देवनागरी: इसी वजह से जवाब स्क्रीन पर धीरे धीरे, लिखते हुए दिखता है।  
_EN: That's why the answer appears on screen gradually, as if being typed._

**26. `gn4`** · Start **4:25.02** · Target 13.4s · Slot 14.5s · 32 words  
🗣️ Aur ek baat: ek hi sawaal do baar poochne par jawab ke shabd thode alag ho sakte hain, kyunki model har baar thoda alag token chun sakta hai. Ye bilkul normal hai.  
देवनागरी: और एक बात: एक ही सवाल दो बार पूछने पर जवाब के शब्द थोड़े अलग हो सकते हैं, क्योंकि मॉडल हर बार थोड़ा अलग टोकन चुन सकता है। ये बिल्कुल नॉर्मल है।  
_EN: Also: ask the same question twice and the wording may differ slightly, because the model can pick slightly different tokens each time. That's normal._


## 07 Context window

**27. `cx1`** · Start **4:39.63** · Target 6.1s · Slot 6.3s · 14 words  
🗣️ Ab ek bahut important concept: context window. Context window Claude ki working memory hai.  
देवनागरी: अब एक बहुत इम्पॉर्टेंट कॉन्सेप्ट: कॉन्टेक्स्ट विंडो। कॉन्टेक्स्ट विंडो क्लॉड की वर्किंग मेमोरी है।  
_EN: A very important concept: the context window. It's Claude's working memory._

**28. `cx2`** · Start **4:45.99** · Target 11.0s · Slot 11.2s · 26 words  
🗣️ Isme woh saara text hota hai jise Claude jawab dete waqt dekh sakta hai: aapke messages, Claude ke purane jawab, attached files, aur naya jawab bhi.  
देवनागरी: इसमें वो सारा टेक्स्ट होता है जिसे क्लॉड जवाब देते वक़्त देख सकता है: आपके मैसेजेस, क्लॉड के पुराने जवाब, अटैच्ड फ़ाइल्स, और नया जवाब भी।  
_EN: It holds all the text Claude can see while answering: your messages, its earlier replies, attached files, and the new reply too._

**29. `cx3`** · Start **4:57.25** · Target 14.2s · Slot 14.4s · 34 words  
🗣️ Har naye message ke saath conversation is window mein judti jaati hai. Naye Claude models mein ye window das lakh tokens tak ki ho sakti hai, yaani lagbhag paanch lakh pachpan hazaar English shabd.  
देवनागरी: हर नए मैसेज के साथ कन्वर्सेशन इस विंडो में जुड़ती जाती है। नए क्लॉड मॉडल्स में ये विंडो दस लाख टोकन्स तक की हो सकती है, यानी लगभग पाँच लाख पचपन हज़ार इंग्लिश शब्द।  
_EN: With each new message, the conversation keeps adding up in this window. On new Claude models it can be up to 1 million tokens, about 555,000 English words._

**30. `cx4`** · Start **5:11.78** · Target 12.2s · Slot 12.4s · 29 words  
🗣️ Lekin zyada context hamesha behtar nahi hota. Jaise jaise tokens badhte hain, model ki accuracy aur yaad rakhne ki kshamta kam ho sakti hai. Ise context rot kehte hain.  
देवनागरी: लेकिन ज़्यादा कॉन्टेक्स्ट हमेशा बेहतर नहीं होता। जैसे जैसे टोकन्स बढ़ते हैं, मॉडल की एक्यूरेसी और याद रखने की क्षमता कम हो सकती है। इसे कॉन्टेक्स्ट रॉट कहते हैं।  
_EN: But more context isn't always better: as tokens grow, accuracy and recall can drop. This is called context rot._

**31. `cx5`** · Start **5:24.27** · Target 7.3s · Slot 8.4s · 17 words  
🗣️ Isliye naye topic ke liye nayi chat shuru kijiye, aur sirf zaroori files aur jaankari hi dijiye.  
देवनागरी: इसलिए नए टॉपिक के लिए नई चैट शुरू कीजिए, और सिर्फ़ ज़रूरी फ़ाइल्स और जानकारी ही दीजिए।  
_EN: So start a new chat for a new topic, and share only the files and information that matter._


## 08 Thinking

**32. `th1`** · Start **5:32.76** · Target 6.9s · Slot 7.1s · 16 words  
🗣️ Kuch mushkil sawaalon par Claude jawab dene se pehle sochta bhi hai. Ise thinking kehte hain.  
देवनागरी: कुछ मुश्किल सवालों पर क्लॉड जवाब देने से पहले सोचता भी है। इसे थिंकिंग कहते हैं।  
_EN: For harder questions, Claude can think before it answers. This is called thinking._

**33. `th2`** · Start **5:39.94** · Target 13.8s · Slot 14.0s · 33 words  
🗣️ Thinking mein Claude problem ko chhote hisson mein todta hai, plan banata hai, aur alag alag tareeke check karta hai. Chat mein aap is soch ka ek summary khol kar dekh sakte hain.  
देवनागरी: थिंकिंग में क्लॉड प्रॉब्लम को छोटे हिस्सों में तोड़ता है, प्लान बनाता है, और अलग अलग तरीक़े चेक करता है। चैट में आप इस सोच का एक समरी खोलकर देख सकते हैं।  
_EN: While thinking, Claude works through the problem, plans, and explores approaches. In the chat you can expand a summary of its reasoning._

**34. `th3`** · Start **5:54.06** · Target 10.6s · Slot 11.7s · 25 words  
🗣️ Effort setting se aap tay kar sakte hain ki Claude kitna gehra soche. Zyada effort matlab zyada detailed jawab, lekin zyada time aur zyada usage.  
देवनागरी: एफ़र्ट सेटिंग से आप तय कर सकते हैं कि क्लॉड कितना गहरा सोचे। ज़्यादा एफ़र्ट मतलब ज़्यादा डिटेल्ड जवाब, लेकिन ज़्यादा टाइम और ज़्यादा यूज़ेज।  
_EN: The effort setting decides how deeply Claude thinks: more effort means more thorough answers, but more time and usage._


## 09 Tools

**35. `to1`** · Start **6:05.81** · Target 12.2s · Slot 12.4s · 29 words  
🗣️ Ab sabse powerful cheez: tools. Claude sirf text hi nahi likhta, wo tools bhi use kar sakta hai, jaise web search, code chalana, ya aapke apps se connect karna.  
देवनागरी: अब सबसे पावरफ़ुल चीज़: टूल्स। क्लॉड सिर्फ़ टेक्स्ट ही नहीं लिखता, वो टूल्स भी यूज़ कर सकता है, जैसे वेब सर्च, कोड चलाना, या आपके ऐप्स से कनेक्ट करना।  
_EN: Now the most powerful part: tools. Claude doesn't only write text; it can use tools like web search, running code, or connecting to your apps._

**36. `to2`** · Start **6:18.30** · Target 11.0s · Slot 11.2s · 26 words  
🗣️ Ye kaise kaam karta hai? Aapke sawaal aur tool ke description ko dekh kar Claude khud tay karta hai ki tool ki zaroorat hai ya nahi.  
देवनागरी: ये कैसे काम करता है? आपके सवाल और टूल के डिस्क्रिप्शन को देखकर क्लॉड ख़ुद तय करता है कि टूल की ज़रूरत है या नहीं।  
_EN: How? Based on your request and the tool's description, Claude decides by itself whether a tool is needed._

**37. `to3`** · Start **6:29.56** · Target 12.2s · Slot 12.4s · 29 words  
🗣️ Zaroorat ho to Claude ek tool call banata hai. Kuch tools Anthropic ke servers par chalte hain, jaise web search aur code execution, aur kuch aapki apni application mein.  
देवनागरी: ज़रूरत हो तो क्लॉड एक टूल कॉल बनाता है। कुछ टूल्स एंथ्रॉपिक के सर्वर्स पर चलते हैं, जैसे वेब सर्च और कोड एग्ज़ीक्यूशन, और कुछ आपकी अपनी एप्लिकेशन में।  
_EN: If so, Claude makes a tool call. Some tools run on Anthropic's servers, like web search and code execution; others run in your own application._

**38. `to4`** · Start **6:42.05** · Target 14.2s · Slot 14.4s · 34 words  
🗣️ Tool ka result wapas Claude ko milta hai, aur Claude us result ko padh kar final jawab banata hai. Zaroorat pade to Claude kai tools ek ke baad ek bhi use kar sakta hai.  
देवनागरी: टूल का रिज़ल्ट वापस क्लॉड को मिलता है, और क्लॉड उस रिज़ल्ट को पढ़कर फ़ाइनल जवाब बनाता है। ज़रूरत पड़े तो क्लॉड कई टूल्स एक के बाद एक भी यूज़ कर सकता है।  
_EN: The tool's result comes back to Claude, which reads it and writes the final answer. If needed, Claude can use several tools one after another._

**39. `to5`** · Start **6:56.58** · Target 10.2s · Slot 11.2s · 24 words  
🗣️ Claude Code isi ka ek bada example hai, jahan Claude files padhne, edit karne aur commands chalane jaise tools use karke coding karta hai.  
देवनागरी: क्लॉड कोड इसी का एक बड़ा एग्ज़ाम्पल है, जहाँ क्लॉड फ़ाइल्स पढ़ने, एडिट करने और कमांड्स चलाने जैसे टूल्स यूज़ करके कोडिंग करता है।  
_EN: Claude Code is a big example: Claude codes using tools to read files, edit them and run commands._


## 10 Memory vs context

**40. `mm1`** · Start **7:07.93** · Target 6.9s · Slot 7.1s · 16 words  
🗣️ Ab memory aur context ka farq samajhiye. Context window ek chat ke andar kaam karti hai.  
देवनागरी: अब मेमोरी और कॉन्टेक्स्ट का फ़र्क़ समझिए। कॉन्टेक्स्ट विंडो एक चैट के अंदर काम करती है।  
_EN: Now the difference between memory and context: the context window works inside one chat._

**41. `mm2`** · Start **7:15.11** · Target 14.2s · Slot 14.4s · 34 words  
🗣️ Lekin Claude app mein ek alag memory feature bhi hai, jo chats ke beech kaam ki baatein topics ke roop mein yaad rakhta hai. Free, Pro aur Max par ye default on hota hai.  
देवनागरी: लेकिन क्लॉड ऐप में एक अलग मेमोरी फ़ीचर भी है, जो चैट्स के बीच काम की बातें टॉपिक्स के रूप में याद रखता है। फ़्री, प्रो और मैक्स पर ये डिफ़ॉल्ट ऑन होता है।  
_EN: But the Claude app also has a separate memory feature that remembers useful things across chats as topics. It's on by default on Free, Pro and Max._

**42. `mm3`** · Start **7:29.64** · Target 8.5s · Slot 9.6s · 20 words  
🗣️ Aap Settings mein memory dekh, edit, pause ya delete kar sakte hain. Aur incognito chat memory ka use nahi karti.  
देवनागरी: आप सेटिंग्स में मेमोरी देख, एडिट, पॉज़ या डिलीट कर सकते हैं। और इनकॉग्निटो चैट मेमोरी का यूज़ नहीं करती।  
_EN: In Settings you can view, edit, pause or delete memory. Incognito chats don't use memory._


## 11 Knowledge cutoff

**43. `kc1`** · Start **7:39.35** · Target 8.5s · Slot 8.7s · 20 words  
🗣️ Har Claude model ki ek knowledge cutoff hoti hai, yaani uska training data ek tareekh tak ka hi hota hai.  
देवनागरी: हर क्लॉड मॉडल की एक नॉलेज कटऑफ़ होती है, यानी उसका ट्रेनिंग डेटा एक तारीख़ तक का ही होता है।  
_EN: Every Claude model has a knowledge cutoff: its training data only goes up to a certain date._

**44. `kc2`** · Start **7:48.16** · Target 13.4s · Slot 13.6s · 32 words  
🗣️ Jaise Opus 5.5, Sonnet 5.5 aur Haiku 5.5 ka training data June 2026 tak ka hai. Uske baad ki ghatnaon ke baare mein model ke paas sahi jaankari nahi bhi ho sakti.  
देवनागरी: जैसे ओपस फ़ाइव पॉइंट फ़ाइव, सॉनेट फ़ाइव पॉइंट फ़ाइव और हाइकू फ़ाइव पॉइंट फ़ाइव का ट्रेनिंग डेटा जून दो हज़ार छब्बीस तक का है। उसके बाद की घटनाओं के बारे में मॉडल के पास सही जानकारी नहीं भी हो सकती।  
_EN: For example, Opus 5.5, Sonnet 5.5 and Haiku 5.5 were trained on data up to June 2026. The model may not know about events after that._

**45. `kc3`** · Start **8:01.87** · Target 9.7s · Slot 10.8s · 23 words  
🗣️ Isliye taaza khabron ya latest jaankari ke liye Claude se web search ke saath poochiye, taaki wo nayi jaankari dhoondh kar bata sake.  
देवनागरी: इसलिए ताज़ा ख़बरों या लेटेस्ट जानकारी के लिए क्लॉड से वेब सर्च के साथ पूछिए, ताकि वो नई जानकारी ढूँढकर बता सके।  
_EN: So for news or the latest information, ask with web search, so Claude can look it up._


## 12 Limits & hallucinations

**46. `lm1`** · Start **8:12.81** · Target 10.6s · Slot 10.8s · 25 words  
🗣️ Ab sabse zaroori baat: Claude bhi galti kar sakta hai. Kabhi kabhi ye galat ya mann gadhant jaankari likh deta hai. Ise hallucination kehte hain.  
देवनागरी: अब सबसे ज़रूरी बात: क्लॉड भी ग़लती कर सकता है। कभी कभी ये ग़लत या मनगढ़ंत जानकारी लिख देता है। इसे हैलुसिनेशन कहते हैं।  
_EN: Most important: Claude can make mistakes. Sometimes it writes wrong or made-up information. This is called hallucination._

**47. `lm2`** · Start **8:23.66** · Target 9.7s · Slot 9.9s · 23 words  
🗣️ Isse bachne ke kuch aasan tareeke hain. Pehla, Claude ko saaf boliye ki agar pata na ho to mujhe nahi pata keh de.  
देवनागरी: इससे बचने के कुछ आसान तरीक़े हैं। पहला, क्लॉड को साफ़ बोलिए कि अगर पता न हो तो मुझे नहीं पता कह दे।  
_EN: A few easy ways to reduce it. First, tell Claude clearly it may say 'I don't know'._

**48. `lm3`** · Start **8:33.70** · Target 10.6s · Slot 10.8s · 25 words  
🗣️ Doosra, lambe documents ke saath pehle exact quotes nikalwaiye, phir unhi ke aadhaar par jawab maangiye. Teesra, har claim ke saath source ya citation maangiye.  
देवनागरी: दूसरा, लंबे डॉक्यूमेंट्स के साथ पहले एग्ज़ैक्ट क्वोट्स निकलवाइए, फिर उन्हीं के आधार पर जवाब माँगिए। तीसरा, हर क्लेम के साथ सोर्स या साइटेशन माँगिए।  
_EN: Second, with long documents, have it pull exact quotes first and answer from them. Third, ask for a source or citation for each claim._

**49. `lm4`** · Start **8:44.55** · Target 5.2s · Slot 6.3s · 12 words  
🗣️ Aur important kaamon mein, Claude ke jawab ko hamesha khud verify kijiye.  
देवनागरी: और इम्पॉर्टेंट कामों में, क्लॉड के जवाब को हमेशा ख़ुद वेरिफ़ाई कीजिए।  
_EN: And for important work, always verify Claude's answer yourself._


## 13 Recap

**50. `rc1`** · Start **8:51.00** · Target 4.0s · Slot 4.2s · 9 words  
🗣️ To chaliye ek baar poora process dobara dekhte hain.  
देवनागरी: तो चलिए एक बार पूरा प्रोसेस दोबारा देखते हैं।  
_EN: Let's recap the whole process once._

**51. `rc2`** · Start **8:55.32** · Target 10.2s · Slot 10.3s · 24 words  
🗣️ Claude ne pretraining mein agla shabd predict karna seekha, fine-tuning aur RLHF se ek helpful assistant bana, aur constitution se uski values tay hui.  
देवनागरी: क्लॉड ने प्रीट्रेनिंग में अगला शब्द प्रेडिक्ट करना सीखा, फ़ाइन-ट्यूनिंग और आर-एल-एच-एफ़ से एक हेल्पफ़ुल असिस्टेंट बना, और कॉन्स्टिट्यूशन से उसकी वैल्यूज़ तय हुईं।  
_EN: Claude learned to predict the next word in pretraining, became a helpful assistant through fine-tuning and RLHF, and its values come from the constitution._

**52. `rc3`** · Start **9:05.77** · Target 13.8s · Slot 14.9s · 33 words  
🗣️ Aap message bhejte hain, text tokens mein badalta hai, context window mein judta hai, Claude zaroorat ho to sochta hai aur tools use karta hai, aur phir token dar token jawab likhta hai.  
देवनागरी: आप मैसेज भेजते हैं, टेक्स्ट टोकन्स में बदलता है, कॉन्टेक्स्ट विंडो में जुड़ता है, क्लॉड ज़रूरत हो तो सोचता है और टूल्स यूज़ करता है, और फिर टोकन दर टोकन जवाब लिखता है।  
_EN: You send a message, it becomes tokens, joins the context window, Claude thinks and uses tools if needed, then writes the answer token by token._


## Outro

**53. `o1`** · Start **9:20.79** · Target 8.1s · Slot 8.3s · 19 words  
🗣️ Ab aap jaante hain ki Claude andar se kaise kaam karta hai, aur usse behtar kaam kaise karwana hai.  
देवनागरी: अब आप जानते हैं कि क्लॉड अंदर से कैसे काम करता है, और उससे बेहतर काम कैसे करवाना है।  
_EN: Now you know how Claude works inside, and how to get better work from it._

**54. `o2`** · Start **9:29.20** · Target 13.4s · Slot 16.4s · 32 words  
🗣️ Agar video pasand aaya ho to like kijiye, doston ke saath share kijiye, aur aisi hi aur videos ke liye channel subscribe karke bell icon dabaiye. Milte hain agli video mein. Dhanyavaad!  
देवनागरी: अगर वीडियो पसंद आया हो तो लाइक कीजिए, दोस्तों के साथ शेयर कीजिए, और ऐसी ही और वीडियोज़ के लिए चैनल सब्सक्राइब करके बेल आइकन दबाइए। मिलते हैं अगली वीडियो में। धन्यवाद!  
_EN: If you liked it, like and share the video, and subscribe with the bell icon for more. See you in the next video. Thank you!_
