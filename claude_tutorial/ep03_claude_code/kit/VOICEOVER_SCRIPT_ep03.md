# Voice-over script: Claude Code tutorial (Episode 03)

Video length **12:57.95** (777.95 s), 67 lines, ~1906 words. Speak continuously at a natural teaching pace (~2.7 words/second).

**Rule:** each line starts at its *Start* time and must finish before the next line starts (*Slot*). Aim for the *Target* length. In the terminal chapters the screen shows a real Claude Code session, so the line must match what is happening on screen at that moment.

Use the **Devanagari** text for a Hindi voice clone (best pronunciation), or **Hinglish** if your tool prefers Roman script. **English** = meaning / captions.


## Intro

**1. `i1`** · Start **0:00.60** · Target 10.9s · Slot 11.3s · 29 words  
🗣️ Namaste doston! Aaj ke video mein hum seekhenge Claude Code. Ye Anthropic ka AI coding agent hai, jo seedha aapke computer par, aapke project ke andar kaam karta hai.  
देवनागरी: नमस्ते दोस्तों! आज के वीडियो में हम सीखेंगे क्लॉड कोड। ये एंथ्रोपिक का AI कोडिंग एजेंट है, जो सीधा आपके कंप्यूटर पर, आपके प्रोजेक्ट के अंदर काम करता है।  
_EN: Hello friends! Today we learn Claude Code, Anthropic's AI coding agent that works right on your computer, inside your project._

**2. `i2`** · Start **0:11.99** · Target 8.7s · Slot 9.1s · 23 words  
🗣️ Main aapko ek asli session dikhaunga, shuru se aakhir tak: install, pehla prompt, at the rate se files, slash init, aur permission modes.  
देवनागरी: मैं आपको एक असली सेशन दिखाऊँगा, शुरू से आख़िर तक: इंस्टॉल, पहला प्रॉम्प्ट, ऐट द रेट से फ़ाइलें, स्लैश इनिट, और परमिशन मोड्स।  
_EN: I'll show you a real session from start to finish: install, the first prompt, @ files, /init and permission modes._

**3. `i3`** · Start **0:21.12** · Target 9.4s · Slot 10.8s · 25 words  
🗣️ Phir ek asli bug fix, Plan mode se naya feature, rewind, Git commit, aur end mein zaroori commands aur tips. Video end tak zaroor dekhna!  
देवनागरी: फिर एक असली बग फ़िक्स, प्लान मोड से नया फ़ीचर, रिवाइंड, गिट कमिट, और एंड में ज़रूरी कमांड्स और टिप्स। वीडियो एंड तक ज़रूर देखना!  
_EN: Then a real bug fix, a new feature with Plan mode, rewind, a Git commit, and finally the key commands and tips. Watch till the end!_


## 01 What is Claude Code

**4. `w1`** · Start **0:32.01** · Target 10.2s · Slot 10.6s · 27 words  
🗣️ Sabse pehle samajhte hain, Claude Code hai kya? Simple bhasha mein, ye ek AI coding agent hai jo aapke project ke andar baith kar kaam karta hai.  
देवनागरी: सबसे पहले समझते हैं, क्लॉड कोड है क्या? सिंपल भाषा में, ये एक AI कोडिंग एजेंट है जो आपके प्रोजेक्ट के अंदर बैठ कर काम करता है।  
_EN: First, what is Claude Code? Simply put, it's an AI coding agent that works from inside your project._

**5. `w2`** · Start **0:42.65** · Target 10.2s · Slot 10.6s · 27 words  
🗣️ Normal Claude chat mein aap code copy karke paste karte ho, Claude changes suggest karta hai, aur phir aap khud wo code wapas laga kar chalate ho.  
देवनागरी: नॉर्मल क्लॉड चैट में आप कोड कॉपी करके पेस्ट करते हो, क्लॉड चेंजेस सजेस्ट करता है, और फिर आप ख़ुद वो कोड वापस लगा कर चलाते हो।  
_EN: In normal Claude chat you paste your code in, Claude suggests changes, and you put them back and run them yourself._

**6. `w3`** · Start **0:53.28** · Target 10.9s · Slot 11.3s · 29 words  
🗣️ Claude Code mein ye sab Claude khud karta hai. Wo aapki files khud padhta hai, code edit karta hai, commands chalata hai, aur result check karke aapko batata hai.  
देवनागरी: क्लॉड कोड में ये सब क्लॉड ख़ुद करता है। वो आपकी फ़ाइलें ख़ुद पढ़ता है, कोड एडिट करता है, कमांड्स चलाता है, और रिज़ल्ट चेक करके आपको बताता है।  
_EN: In Claude Code, Claude does it all: it reads your files, edits code, runs commands, checks the result and reports back._

**7. `w4`** · Start **1:04.68** · Target 11.3s · Slot 12.7s · 30 words  
🗣️ Aur sabse zaroori, file badalne ya command chalane se pehle wo permission maangta hai. Ye terminal, VS Code, JetBrains, desktop app aur web par milta hai. Aaj hum terminal dekhenge.  
देवनागरी: और सबसे ज़रूरी, फ़ाइल बदलने या कमांड चलाने से पहले वो परमिशन माँगता है। ये टर्मिनल, VS कोड, जेटब्रेन्स, डेस्कटॉप ऐप और वेब पर मिलता है। आज हम टर्मिनल देखेंगे।  
_EN: Most importantly, it asks permission before changing a file or running a command. It's available in the terminal, VS Code, JetBrains, the desktop app and the web. Today: the terminal._


## 02 What you need

**8. `n1`** · Start **1:17.45** · Target 13.2s · Slot 13.6s · 35 words  
🗣️ Shuru karne se pehle do cheezein chahiye. Pehli, ek account: Claude ka Pro, Max, Ultra, Team ya Enterprise plan, ya phir Claude Console ka API account. Dhyan rahe, free plan mein Claude Code nahi milta.  
देवनागरी: शुरू करने से पहले दो चीज़ें चाहिए। पहली, एक अकाउंट: क्लॉड का प्रो, मैक्स, अल्ट्रा, टीम या एंटरप्राइज़ प्लान, या फिर क्लॉड कंसोल का API अकाउंट। ध्यान रहे, फ़्री प्लान में क्लॉड कोड नहीं मिलता।  
_EN: You need two things. First, an account: a Claude Pro, Max, Ultra, Team or Enterprise plan, or a Claude Console API account. Note: the free plan doesn't include Claude Code._

**9. `n2`** · Start **1:31.11** · Target 10.2s · Slot 11.6s · 27 words  
🗣️ Doosri, ek computer: Windows 10 ya 11, macOS 13 ya usse naya, ya Ubuntu jaisa Linux, aur kam se kam 4 GB RAM. Bas itna kaafi hai.  
देवनागरी: दूसरी, एक कंप्यूटर: विंडोज़ 10 या 11, macOS 13 या उससे नया, या उबंटू जैसा लिनक्स, और कम से कम 4 GB रैम। बस इतना काफ़ी है।  
_EN: Second, a computer: Windows 10 or 11, macOS 13 or newer, or Linux such as Ubuntu, with at least 4 GB of RAM. That's all._


## 03 Install

**10. `in1`** · Start **1:42.74** · Target 11.3s · Slot 11.7s · 30 words  
🗣️ Ab install karte hain. Windows par PowerShell kholo, ye ek line wala command paste karo aur Enter dabao. Ye Anthropic ki official site se Claude Code install kar deta hai.  
देवनागरी: अब इंस्टॉल करते हैं। विंडोज़ पर पावरशेल खोलो, ये एक लाइन वाला कमांड पेस्ट करो और एंटर दबाओ। ये एंथ्रोपिक की ऑफ़िशियल साइट से क्लॉड कोड इंस्टॉल कर देता है।  
_EN: Now let's install. On Windows, open PowerShell, paste this one-line command and press Enter. It installs Claude Code from Anthropic's official site._

**11. `in2`** · Start **1:54.52** · Target 7.5s · Slot 8.0s · 20 words  
🗣️ Mac ya Linux par Terminal kholo aur ye curl wala command chalao. Bas itna hi, koi alag setup nahi chahiye.  
देवनागरी: मैक या लिनक्स पर टर्मिनल खोलो और ये कर्ल वाला कमांड चलाओ। बस इतना ही, कोई अलग सेटअप नहीं चाहिए।  
_EN: On Mac or Linux, open Terminal and run this curl command. That's it, no other setup._

**12. `in3`** · Start **2:02.51** · Target 14.7s · Slot 16.1s · 39 words  
🗣️ Install ke baad check karne ke liye likho claude dash dash version. Phir apne project ke folder mein jao aur sirf claude likho. Pehli baar ye browser mein login karne ko bolega, apne Claude account se login kar lo.  
देवनागरी: इंस्टॉल के बाद चेक करने के लिए लिखो क्लॉड डैश डैश वर्ज़न। फिर अपने प्रोजेक्ट के फ़ोल्डर में जाओ और सिर्फ़ क्लॉड लिखो। पहली बार ये ब्राउज़र में लॉगिन करने को बोलेगा, अपने क्लॉड अकाउंट से लॉगिन कर लो।  
_EN: To check, type claude --version. Then go to your project folder and just type claude. The first time, it asks you to log in through the browser with your Claude account._

**13. `v1`** · Start **2:18.68** · Target 10.6s · Slot 11.0s · 28 words  
🗣️ Ab asli terminal par chalte hain. Yahan Claude Code pehle se install hai. claude dash dash version chalaya, aur ye raha version: 2.1.346. Matlab installation bilkul sahi hai.  
देवनागरी: अब असली टर्मिनल पर चलते हैं। यहाँ क्लॉड कोड पहले से इंस्टॉल है। क्लॉड डैश डैश वर्ज़न चलाया, और ये रहा वर्ज़न: 2.1.346। मतलब इंस्टॉलेशन बिल्कुल सही है।  
_EN: Now to a real terminal. Claude Code is already installed here. I ran claude --version and there it is: 2.1.346. The installation works._


## 04 The demo project

**14. `p1`** · Start **2:29.69** · Target 14.3s · Slot 15.2s · 38 words  
🗣️ Ye hamara demo project hai, Python mein ek chhota sa todo app. ls se files dekhi: app dot py, storage dot py, tasks dot json aur README. Aur cat se app dot py ka code dekh rahe hain.  
देवनागरी: ये हमारा डेमो प्रोजेक्ट है, पाइथन में एक छोटा सा टूडू ऐप। ls से फ़ाइलें देखीं: ऐप डॉट पाई, स्टोरेज डॉट पाई, टास्क्स डॉट जेसन और README। और cat से ऐप डॉट पाई का कोड देख रहे हैं।  
_EN: This is our demo project, a small to-do app in Python. ls shows the files: app.py, storage.py, tasks.json and a README. cat shows the code of app.py._

**15. `p2`** · Start **2:44.96** · Target 10.2s · Slot 10.8s · 27 words  
🗣️ Ab app chalate hain: python3 app dot py. Aur ye crash ho gaya! KeyError, name. Is bug ko hum thodi der mein Claude se hi fix karwayenge.  
देवनागरी: अब ऐप चलाते हैं: python3 ऐप डॉट पाई। और ये क्रैश हो गया! KeyError, नेम। इस बग को हम थोड़ी देर में क्लॉड से ही फ़िक्स करवाएँगे।  
_EN: Let's run the app: python3 app.py. And it crashes! KeyError: 'name'. We'll get Claude to fix this bug in a moment._


## 05 First launch

**16. `f1`** · Start **2:55.79** · Target 11.7s · Slot 12.1s · 31 words  
🗣️ Screen clear karke bas likho claude, aur Enter. Pehli baar Claude Code kuch setup screens dikhata hai. Pehli hai theme, yaani text ka style. Main Dark mode choose kar raha hoon.  
देवनागरी: स्क्रीन क्लियर करके बस लिखो क्लॉड, और एंटर। पहली बार क्लॉड कोड कुछ सेटअप स्क्रीन्स दिखाता है। पहली है थीम, यानी टेक्स्ट का स्टाइल। मैं डार्क मोड चूज़ कर रहा हूँ।  
_EN: Clear the screen, type claude and press Enter. The first time, Claude Code shows a few setup screens. First the theme, the text style. I pick Dark mode._

**17. `f2`** · Start **3:07.94** · Target 10.9s · Slot 11.3s · 29 words  
🗣️ Phir security notes. Pehla, Claude galti kar sakta hai, isliye uske actions aapko review karne hain. Doosra, sirf us code par use karo jis par aap trust karte ho.  
देवनागरी: फिर सिक्योरिटी नोट्स। पहला, क्लॉड ग़लती कर सकता है, इसलिए उसके एक्शन्स आपको रिव्यू करने हैं। दूसरा, सिर्फ़ उस कोड पर यूज़ करो जिस पर आप ट्रस्ट करते हो।  
_EN: Then the security notes. One: Claude can make mistakes, so you review its actions. Two: only use it on code you trust._

**18. `f3`** · Start **3:19.34** · Target 9.8s · Slot 10.6s · 26 words  
🗣️ Ab ye poochta hai: kya aap is folder par trust karte ho? Ye hamara apna project hai, to main chunta hoon: Yes, I trust this folder.  
देवनागरी: अब ये पूछता है: क्या आप इस फ़ोल्डर पर ट्रस्ट करते हो? ये हमारा अपना प्रोजेक्ट है, तो मैं चुनता हूँ: यस, आई ट्रस्ट दिस फ़ोल्डर।  
_EN: Now it asks: do you trust this folder? It's our own project, so I choose: Yes, I trust this folder._

**19. `f4`** · Start **3:30.00** · Target 13.2s · Slot 13.6s · 35 words  
🗣️ Aur ye raha Claude Code! Upar version, model Opus 5.5, aur project ka folder. Neeche ek note hai: naye version mein Auto mode default permission mode hai. Iske baare mein aage detail mein baat karenge.  
देवनागरी: और ये रहा क्लॉड कोड! ऊपर वर्ज़न, मॉडल ओपस 5.5, और प्रोजेक्ट का फ़ोल्डर। नीचे एक नोट है: नए वर्ज़न में ऑटो मोड डिफ़ॉल्ट परमिशन मोड है। इसके बारे में आगे डिटेल में बात करेंगे।  
_EN: And here is Claude Code! At the top: the version, the model Opus 5.5 and the project folder. Below, a note: Auto mode is now the default permission mode. More on that later._


## 06 First prompt & @ files

**20. `q1`** · Start **3:43.66** · Target 11.7s · Slot 12.5s · 31 words  
🗣️ Chaliye pehla sawaal poochte hain, bilkul simple English mein: what does this project do? Enter dabaya, aur Claude khud project ki files padhne laga. Maine ek bhi file attach nahi ki.  
देवनागरी: चलिए पहला सवाल पूछते हैं, बिल्कुल सिंपल इंग्लिश में: व्हाट डज़ दिस प्रोजेक्ट डू? एंटर दबाया, और क्लॉड ख़ुद प्रोजेक्ट की फ़ाइलें पढ़ने लगा। मैंने एक भी फ़ाइल अटैच नहीं की।  
_EN: Let's ask the first question in plain English: what does this project do? I press Enter and Claude starts reading the project files by itself. I didn't attach a single file._

**21. `q2`** · Start **3:56.20** · Target 14.3s · Slot 15.1s · 38 words  
🗣️ Aur jawab dekho: ye ek chhota Python todo app hai. Har file ka kaam bataya, aur code padh kar hi bug bhi pakad liya, ki t name ki jagah t title hona chahiye. Wo bhi bina app chalaye!  
देवनागरी: और जवाब देखो: ये एक छोटा पाइथन टूडू ऐप है। हर फ़ाइल का काम बताया, और कोड पढ़ कर ही बग भी पकड़ लिया, कि t नेम की जगह t टाइटल होना चाहिए। वो भी बिना ऐप चलाए!  
_EN: Look at the answer: a small Python to-do app. It explains every file, and just by reading the code it spots the bug: t['name'] should be t['title']. Without even running the app!_

**22. `q3`** · Start **4:11.39** · Target 9.4s · Slot 9.8s · 25 words  
🗣️ Ek file ke baare mein poochna ho, to at the rate likho, naam shuru karo, aur Tab. Phir likha: explain this file in simple words.  
देवनागरी: एक फ़ाइल के बारे में पूछना हो, तो ऐट द रेट लिखो, नाम शुरू करो, और टैब। फिर लिखा: एक्सप्लेन दिस फ़ाइल इन सिंपल वर्ड्स।  
_EN: To ask about one file, type @, start the name and press Tab. Then I wrote: explain this file in simple words._

**23. `q4`** · Start **4:21.28** · Target 15.8s · Slot 16.6s · 42 words  
🗣️ Claude ne storage dot py ko line by line samjhaya: ye file tasks ko tasks dot json mein save karti hai, aur wapas load karti hai. Aur end mein ek badhiya analogy bhi di: tasks dot json ek notebook ki tarah hai.  
देवनागरी: क्लॉड ने स्टोरेज डॉट पाई को लाइन बाय लाइन समझाया: ये फ़ाइल टास्क्स को टास्क्स डॉट जेसन में सेव करती है, और वापस लोड करती है। और एंड में एक बढ़िया एनालॉजी भी दी: टास्क्स डॉट जेसन एक नोटबुक की तरह है।  
_EN: Claude explains storage.py line by line: it saves the tasks to tasks.json and loads them back. And it ends with a nice analogy: tasks.json is like a notebook._


## 07 /init & CLAUDE.md

**24. `c1`** · Start **4:37.98** · Target 15.1s · Slot 15.5s · 40 words  
🗣️ Ab ek bahut kaam ki command: slash init. Ye poore project ko padh kar ek CLAUDE dot md file banati hai. Auto mode on hai, isliye file likhne se pehle permission nahi maangi. Neeche likha hai: Allowed by auto mode.  
देवनागरी: अब एक बहुत काम की कमांड: स्लैश इनिट। ये पूरे प्रोजेक्ट को पढ़ कर एक क्लॉड डॉट एमडी फ़ाइल बनाती है। ऑटो मोड ऑन है, इसलिए फ़ाइल लिखने से पहले परमिशन नहीं माँगी। नीचे लिखा है: अलाउड बाय ऑटो मोड।  
_EN: Now a very useful command: /init. It reads the whole project and creates a CLAUDE.md file. Auto mode is on, so it didn't ask before writing the file; it says 'Allowed by auto mode'._

**25. `c2`** · Start **4:53.52** · Target 13.2s · Slot 13.6s · 35 words  
🗣️ CLAUDE dot md ek tarah se Claude ki project memory hai. Isme overview, app chalane ka tareeka, code ka structure aur known issues likhe hain. Har naye session mein Claude ise sabse pehle padhta hai.  
देवनागरी: क्लॉड डॉट एमडी एक तरह से क्लॉड की प्रोजेक्ट मेमोरी है। इसमें ओवरव्यू, ऐप चलाने का तरीक़ा, कोड का स्ट्रक्चर और नोन इश्यूज़ लिखे हैं। हर नए सेशन में क्लॉड इसे सबसे पहले पढ़ता है।  
_EN: CLAUDE.md is like Claude's project memory: an overview, how to run the app, the code structure and known issues. Claude reads it first in every new session._

**26. `c3`** · Start **5:07.18** · Target 13.6s · Slot 14.7s · 36 words  
🗣️ File dekhni ho to exclamation lagao. Isse aap khud ek normal shell command chala sakte ho, jaise cat CLAUDE dot md. Aur dekho, Claude ne output padh kar khud hi offer kiya: bug fix kar doon?  
देवनागरी: फ़ाइल देखनी हो तो एक्सक्लेमेशन लगाओ। इससे आप ख़ुद एक नॉर्मल शेल कमांड चला सकते हो, जैसे cat क्लॉड डॉट एमडी। और देखो, क्लॉड ने आउटपुट पढ़ कर ख़ुद ही ऑफ़र किया: बग फ़िक्स कर दूँ?  
_EN: To view the file, start with an exclamation mark: you run a normal shell command yourself, like cat CLAUDE.md. And Claude read the output and offered: shall I fix the bug?_


## 08 Permission modes

**27. `m1`** · Start **5:21.97** · Target 10.6s · Slot 11.0s · 28 words  
🗣️ Ab ek bahut zaroori cheez, permission modes. Ye decide karte hain ki Claude bina pooche kya kar sakta hai. Shift aur Tab dabakar aap mode badal sakte ho.  
देवनागरी: अब एक बहुत ज़रूरी चीज़, परमिशन मोड्स। ये डिसाइड करते हैं कि क्लॉड बिना पूछे क्या कर सकता है। शिफ़्ट और टैब दबाकर आप मोड बदल सकते हो।  
_EN: Now something very important: permission modes. They decide what Claude may do without asking. Press Shift+Tab to switch modes._

**28. `m2`** · Start **5:32.98** · Target 8.3s · Slot 8.7s · 22 words  
🗣️ Manual mode mein Claude har file edit aur har command se pehle aapse poochta hai. Beginners ke liye ye sabse safe hai.  
देवनागरी: मैनुअल मोड में क्लॉड हर फ़ाइल एडिट और हर कमांड से पहले आपसे पूछता है। बिगिनर्स के लिए ये सबसे सेफ़ है।  
_EN: In Manual mode, Claude asks before every file edit and every command. It's the safest for beginners._

**29. `m3`** · Start **5:41.73** · Target 7.5s · Slot 8.0s · 20 words  
🗣️ Accept edits mode mein wo files khud edit kar leta hai, lekin risky commands ke liye phir bhi poochta hai.  
देवनागरी: एक्सेप्ट एडिट्स मोड में वो फ़ाइलें ख़ुद एडिट कर लेता है, लेकिन रिस्की कमांड्स के लिए फिर भी पूछता है।  
_EN: In Accept edits mode it edits files on its own, but still asks before risky commands._

**30. `m4`** · Start **5:49.73** · Target 6.0s · Slot 6.4s · 16 words  
🗣️ Plan mode mein Claude sirf padhta hai aur plan banata hai, kuch bhi change nahi karta.  
देवनागरी: प्लान मोड में क्लॉड सिर्फ़ पढ़ता है और प्लान बनाता है, कुछ भी चेंज नहीं करता।  
_EN: In Plan mode, Claude only reads and makes a plan; it changes nothing._

**31. `m5`** · Start **5:56.22** · Target 12.1s · Slot 13.5s · 32 words  
🗣️ Aur Auto mode mein ek alag safety classifier aapki jagah actions ko check karta hai. Meri salah hai, shuru mein Manual mode use karo, aur har request padh kar hi Enter dabao.  
देवनागरी: और ऑटो मोड में एक अलग सेफ़्टी क्लासिफ़ायर आपकी जगह एक्शन्स को चेक करता है। मेरी सलाह है, शुरू में मैनुअल मोड यूज़ करो, और हर रिक्वेस्ट पढ़ कर ही एंटर दबाओ।  
_EN: And in Auto mode, a separate safety classifier checks actions for you. My advice: start in Manual mode and read every request before pressing Enter._

**32. `md1`** · Start **6:09.75** · Target 5.7s · Slot 6.6s · 15 words  
🗣️ Ab asli terminal mein. Shift Tab dabaya, aur neeche likha aa gaya: manual mode on.  
देवनागरी: अब असली टर्मिनल में। शिफ़्ट टैब दबाया, और नीचे लिखा आ गया: मैनुअल मोड ऑन।  
_EN: Now in the real terminal. Shift+Tab, and the status line says: manual mode on._

**33. `md2`** · Start **6:16.36** · Target 4.9s · Slot 5.8s · 13 words  
🗣️ Phir se Shift Tab: accept edits on. Ab files bina pooche edit hongi.  
देवनागरी: फिर से शिफ़्ट टैब: एक्सेप्ट एडिट्स ऑन। अब फ़ाइलें बिना पूछे एडिट होंगी।  
_EN: Shift+Tab again: accept edits on. Now files get edited without asking._

**34. `md3`** · Start **6:22.17** · Target 4.2s · Slot 5.0s · 11 words  
🗣️ Ek baar aur: plan mode on. Ab Claude sirf plan banayega.  
देवनागरी: एक बार और: प्लान मोड ऑन। अब क्लॉड सिर्फ़ प्लान बनाएगा।  
_EN: Once more: plan mode on. Now Claude only plans._

**35. `md4`** · Start **6:27.17** · Target 4.2s · Slot 5.0s · 11 words  
🗣️ Aur ab auto mode on, jo is version mein default hai.  
देवनागरी: और अब ऑटो मोड ऑन, जो इस वर्ज़न में डिफ़ॉल्ट है।  
_EN: And now auto mode on, the default in this version._

**36. `md5`** · Start **6:32.17** · Target 7.2s · Slot 7.6s · 19 words  
🗣️ Aur wapas manual mode. Bug fix ke liye hum Manual mode mein hi rahenge, taaki har step dekh sakein.  
देवनागरी: और वापस मैनुअल मोड। बग फ़िक्स के लिए हम मैनुअल मोड में ही रहेंगे, ताकि हर स्टेप देख सकें।  
_EN: And back to manual mode. For the bug fix we stay in Manual mode, so we can see every step._


## 09 How it works

**37. `l1`** · Start **6:39.79** · Target 10.9s · Slot 11.3s · 29 words  
🗣️ Ab samjho Claude Code andar se kaam kaise karta hai. Ise kehte hain agentic loop. Pehle wo context ikattha karta hai: files padhta hai aur code search karta hai.  
देवनागरी: अब समझो क्लॉड कोड अंदर से काम कैसे करता है। इसे कहते हैं एजेंटिक लूप। पहले वो कॉन्टेक्स्ट इकट्ठा करता है: फ़ाइलें पढ़ता है और कोड सर्च करता है।  
_EN: Now, how does Claude Code work inside? It's called the agentic loop. First it gathers context: it reads files and searches the code._

**38. `l2`** · Start **6:51.19** · Target 10.6s · Slot 11.0s · 28 words  
🗣️ Phir action leta hai, jaise file edit ya command. Aur phir result verify karta hai, app ya tests chala kar. Kuch galat nikla, to loop dobara chalta hai.  
देवनागरी: फिर एक्शन लेता है, जैसे फ़ाइल एडिट या कमांड। और फिर रिज़ल्ट वेरीफ़ाई करता है, ऐप या टेस्ट्स चला कर। कुछ ग़लत निकला, तो लूप दोबारा चलता है।  
_EN: Then it takes action, like an edit or a command, and verifies the result by running the app or the tests. If something is wrong, the loop runs again._

**39. `l3`** · Start **7:02.20** · Target 13.2s · Slot 14.6s · 35 words  
🗣️ Iske liye Claude ke paas tools hote hain: files padhna aur badalna, search, shell commands, web search, aur code intelligence. Aur control hamesha aapke haath mein hai. Escape dabao, aur Claude wahin ruk jaata hai.  
देवनागरी: इसके लिए क्लॉड के पास टूल्स होते हैं: फ़ाइलें पढ़ना और बदलना, सर्च, शेल कमांड्स, वेब सर्च, और कोड इंटेलिजेंस। और कंट्रोल हमेशा आपके हाथ में है। एस्केप दबाओ, और क्लॉड वहीं रुक जाता है।  
_EN: For this Claude has tools: reading and editing files, search, shell commands, web search and code intelligence. And you're always in control: press Escape and Claude stops right there._


## 10 Fix a real bug

**40. `b1`** · Start **7:16.86** · Target 10.6s · Slot 11.0s · 28 words  
🗣️ Ab asli kaam. Maine likha: app KeyError se crash hota hai, bug dhoondo, fix karo, aur app chala kar confirm karo. Check karne ka tareeka bhi bata diya.  
देवनागरी: अब असली काम। मैंने लिखा: ऐप KeyError से क्रैश होता है, बग ढूँढो, फ़िक्स करो, और ऐप चला कर कन्फ़र्म करो। चेक करने का तरीक़ा भी बता दिया।  
_EN: Now the real work. I wrote: the app crashes with a KeyError; find the bug, fix it, and run the app to confirm. I also told it how to check._

**41. `b2`** · Start **7:27.88** · Target 11.3s · Slot 11.7s · 30 words  
🗣️ Claude ne file padhi aur edit dikhaya. Laal line purani, hari line nayi: name ki jagah title. Manual mode mein ye poochta hai, to main padh kar Yes karta hoon.  
देवनागरी: क्लॉड ने फ़ाइल पढ़ी और एडिट दिखाया। लाल लाइन पुरानी, हरी लाइन नई: नेम की जगह टाइटल। मैनुअल मोड में ये पूछता है, तो मैं पढ़ कर यस करता हूँ।  
_EN: Claude read the file and shows the edit: red is old, green is new: 'title' instead of 'name'. In Manual mode it asks, so I read it and say Yes._

**42. `b3`** · Start **7:39.65** · Target 12.1s · Slot 12.5s · 32 words  
🗣️ Edit ho gaya. Ab Claude CLAUDE dot md ka purana bug note bhi update karna chahta hai. Yes. Phir fix confirm karne ke liye wo app chalana chahta hai. Ye bhi Yes.  
देवनागरी: एडिट हो गया। अब क्लॉड क्लॉड डॉट एमडी का पुराना बग नोट भी अपडेट करना चाहता है। यस। फिर फ़िक्स कन्फ़र्म करने के लिए वो ऐप चलाना चाहता है। ये भी यस।  
_EN: Edit done. Now Claude also wants to update the old bug note in CLAUDE.md. Yes. Then it wants to run the app to confirm the fix. Yes again._

**43. `b4`** · Start **7:52.17** · Target 15.1s · Slot 15.9s · 40 words  
🗣️ Beech mein ek plugin suggestion aaya, abhi ke liye Not now. Aur result: crash fix ho gaya, app dono tasks dikha raha hai. Claude ne bataya bug kya tha aur kya badla. Yahi hai agentic loop: padho, badlo, verify karo.  
देवनागरी: बीच में एक प्लगइन सजेशन आया, अभी के लिए नॉट नाउ। और रिज़ल्ट: क्रैश फ़िक्स हो गया, ऐप दोनों टास्क्स दिखा रहा है। क्लॉड ने बताया बग क्या था और क्या बदला। यही है एजेंटिक लूप: पढ़ो, बदलो, वेरीफ़ाई करो।  
_EN: A plugin suggestion pops up: Not now for today. And the result: the crash is fixed and the app lists both tasks. Claude explains the bug and the change. That's the agentic loop: read, change, verify._


## 11 Plan mode

**44. `pl1`** · Start **8:08.12** · Target 15.1s · Slot 15.9s · 40 words  
🗣️ Ab ek naya feature banwate hain, lekin is baar Plan mode mein. Shift Tab se plan mode on kiya. Aur likha: command line se task ko done mark karne ka tareeka add karo, jaise python3 app dot py done 2.  
देवनागरी: अब एक नया फ़ीचर बनवाते हैं, लेकिन इस बार प्लान मोड में। शिफ़्ट टैब से प्लान मोड ऑन किया। और लिखा: कमांड लाइन से टास्क को डन मार्क करने का तरीक़ा ऐड करो, जैसे python3 ऐप डॉट पाई डन 2।  
_EN: Now a new feature, this time in Plan mode. Shift+Tab to turn plan mode on, and I write: add a way to mark a task as done from the command line, for example python3 app.py done 2._

**45. `pl2`** · Start **8:24.06** · Target 12.4s · Slot 14.2s · 33 words  
🗣️ Plan mode mein Claude koi file nahi badalta. Pehle code padhta hai, phir pura plan dikhata hai: kaunsa naya function banega, command line arguments kaise handle honge, aur galat number par kya hoga.  
देवनागरी: प्लान मोड में क्लॉड कोई फ़ाइल नहीं बदलता। पहले कोड पढ़ता है, फिर पूरा प्लान दिखाता है: कौनसा नया फ़ंक्शन बनेगा, कमांड लाइन आर्गुमेंट्स कैसे हैंडल होंगे, और ग़लत नंबर पर क्या होगा।  
_EN: In Plan mode Claude changes no files. It reads the code, then shows the full plan: which new function it adds, how command-line arguments are handled, and what happens with a wrong number._

**46. `pl3`** · Start **8:38.34** · Target 13.2s · Slot 14.0s · 35 words  
🗣️ Plan theek laga, to maine chuna: Yes, manually approve edits, taaki har badlaav main khud dekh sakoon. Ab Claude code likh raha hai, aur poochta hai: kya app dot py ko update kar doon? Yes.  
देवनागरी: प्लान ठीक लगा, तो मैंने चुना: यस, मैनुअली अप्रूव एडिट्स, ताकि हर बदलाव मैं ख़ुद देख सकूँ। अब क्लॉड कोड लिख रहा है, और पूछता है: क्या ऐप डॉट पाई को अपडेट कर दूँ? यस।  
_EN: The plan looks good, so I choose 'Yes, manually approve edits' to see every change myself. Now Claude writes the code and asks: update app.py? Yes._

**47. `pl4`** · Start **8:52.40** · Target 13.2s · Slot 14.0s · 35 words  
🗣️ Phir CLAUDE dot md mein naye command ki line jodi. Aur end mein Claude khud test chala raha hai: sahi number, galat number, galat input, sab check. Ye command bhi pehle permission maang raha hai.  
देवनागरी: फिर क्लॉड डॉट एमडी में नए कमांड की लाइन जोड़ी। और एंड में क्लॉड ख़ुद टेस्ट चला रहा है: सही नंबर, ग़लत नंबर, ग़लत इनपुट, सब चेक। ये कमांड भी पहले परमिशन माँग रहा है।  
_EN: Then it adds a line about the new command to CLAUDE.md. Finally Claude runs its own tests: a valid number, a wrong number, bad input. This command also asks for permission first._

**48. `pl5`** · Start **9:06.46** · Target 14.3s · Slot 15.1s · 38 words  
🗣️ Feature tayyar! Claude ne bataya kya badla, aur test results bhi: sahi number, galat number aur galat input. Aur ek samajhdaari ki baat: test se pehle tasks dot json ka backup liya, aur baad mein restore kar diya.  
देवनागरी: फ़ीचर तैयार! क्लॉड ने बताया क्या बदला, और टेस्ट रिज़ल्ट्स भी: सही नंबर, ग़लत नंबर और ग़लत इनपुट। और एक समझदारी की बात: टेस्ट से पहले टास्क्स डॉट जेसन का बैकअप लिया, और बाद में रिस्टोर कर दिया।  
_EN: Feature ready! Claude explains what changed, plus the test results: a valid number, a wrong number and bad input. A smart touch: it backed up tasks.json before testing and restored it afterwards._

**49. `pl6`** · Start **9:21.65** · Target 13.2s · Slot 15.5s · 35 words  
🗣️ Ab khud check karte hain. Exclamation se chalaya python3 app dot py done 2, aur jawab aaya: Marked 2 done. Phir list dekhi, aur dono tasks done! Claude ne bhi output dekh kar confirm kiya.  
देवनागरी: अब ख़ुद चेक करते हैं। एक्सक्लेमेशन से चलाया python3 ऐप डॉट पाई डन 2, और जवाब आया: मार्क्ड 2 डन। फिर लिस्ट देखी, और दोनों टास्क्स डन! क्लॉड ने भी आउटपुट देख कर कन्फ़र्म किया।  
_EN: Let's check ourselves. With ! I run python3 app.py done 2 and it says 'Marked #2 done'. Then the list: both tasks done! Claude also confirms from the output._


## 12 Rewind

**50. `r1`** · Start **9:37.17** · Target 6.8s · Slot 7.2s · 18 words  
🗣️ Ab maan lo koi change pasand nahi aaya. Escape do baar dabao, aur Rewind menu khul jaata hai.  
देवनागरी: अब मान लो कोई चेंज पसंद नहीं आया। एस्केप दो बार दबाओ, और रिवाइंड मेनू खुल जाता है।  
_EN: Now suppose you don't like a change. Press Escape twice and the Rewind menu opens._

**51. `r2`** · Start **9:44.41** · Target 11.3s · Slot 11.8s · 30 words  
🗣️ Har prompt ek checkpoint hai, saath mein kitni files badli. Arrow keys se pehle ke point par jaakar code ya conversation wapas la sakte ho. Abhi undo nahi, to Escape.  
देवनागरी: हर प्रॉम्प्ट एक चेकपॉइंट है, साथ में कितनी फ़ाइलें बदलीं। एरो कीज़ से पहले के पॉइंट पर जाकर कोड या कन्वर्सेशन वापस ला सकते हो। अभी अनडू नहीं, तो एस्केप।  
_EN: Every prompt is a checkpoint, showing how many files changed. Use the arrows to go back and restore the code or the conversation. No undo now, so Escape._


## 13 Git commit

**52. `g1`** · Start **9:56.29** · Target 10.9s · Slot 11.7s · 29 words  
🗣️ Ab kaam save karte hain. Maine bola: git repository initialize karo, aur saari files ek descriptive message ke saath commit karo. Pehle Claude git init chalana chahta hai. Yes.  
देवनागरी: अब काम सेव करते हैं। मैंने बोला: गिट रिपॉज़िटरी इनिशियलाइज़ करो, और सारी फ़ाइलें एक डिस्क्रिप्टिव मैसेज के साथ कमिट करो। पहले क्लॉड गिट इनिट चलाना चाहता है। यस।  
_EN: Now let's save our work: initialize a git repository and commit all files with a descriptive message. First Claude wants to run git init. Yes._

**53. `g2`** · Start **10:08.08** · Target 6.8s · Slot 7.2s · 18 words  
🗣️ Ab commit. Message dekho: pehli line mein summary, phir detail, aur end mein Co-Authored-By Claude wali line. Yes.  
देवनागरी: अब कमिट। मैसेज देखो: पहली लाइन में समरी, फिर डिटेल, और एंड में को-ऑथर्ड-बाय क्लॉड वाली लाइन। यस।  
_EN: Now the commit. Look at the message: a summary line, then details, and a Co-Authored-By Claude line at the end. Yes._

**54. `g3`** · Start **10:15.33** · Target 7.9s · Slot 11.2s · 21 words  
🗣️ Commit ho gaya, main branch par. Claude ne bataya ki commit mein kya kya gaya, aur kis naam se commit hua.  
देवनागरी: कमिट हो गया, मेन ब्रांच पर। क्लॉड ने बताया कि कमिट में क्या क्या गया, और किस नाम से कमिट हुआ।  
_EN: Committed on the main branch. Claude tells us what went into the commit and under which name._

**55. `g4`** · Start **10:26.60** · Target 11.7s · Slot 13.8s · 31 words  
🗣️ Aur jab poocha, show me the commit history, to Claude ne git log chala kar poori history dikha di: commit id, author, date, message, aur kaunsi file mein kitni lines aayi.  
देवनागरी: और जब पूछा, शो मी द कमिट हिस्ट्री, तो क्लॉड ने गिट लॉग चला कर पूरी हिस्ट्री दिखा दी: कमिट आईडी, ऑथर, डेट, मैसेज, और कौनसी फ़ाइल में कितनी लाइन्स आईं।  
_EN: When I ask 'show me the commit history', Claude runs git log and shows it all: commit id, author, date, message and lines per file._


## 14 Useful commands

**56. `h1`** · Start **10:40.46** · Target 9.8s · Slot 10.6s · 26 words  
🗣️ Ab kuch zaroori commands. Slash help: saare shortcuts ek jagah. Exclamation se shell, slash se commands, at the rate se files, aur Shift Tab se modes.  
देवनागरी: अब कुछ ज़रूरी कमांड्स। स्लैश हेल्प: सारे शॉर्टकट्स एक जगह। एक्सक्लेमेशन से शेल, स्लैश से कमांड्स, ऐट द रेट से फ़ाइलें, और शिफ़्ट टैब से मोड्स।  
_EN: Some essential commands. /help: all shortcuts in one place: ! for shell, / for commands, @ for files, Shift+Tab for modes._

**57. `h2`** · Start **10:51.12** · Target 11.7s · Slot 12.5s · 31 words  
🗣️ Slash model: yahan model chun sakte ho, Sonnet, Fable, Opus ya Haiku. Aur left right arrow se effort kam ya zyada. Kam effort matlab tez jawab, zyada effort matlab gehri soch.  
देवनागरी: स्लैश मॉडल: यहाँ मॉडल चुन सकते हो, सॉनेट, फ़ेबल, ओपस या हाइकू। और लेफ़्ट राइट एरो से एफ़र्ट कम या ज़्यादा। कम एफ़र्ट मतलब तेज़ जवाब, ज़्यादा एफ़र्ट मतलब गहरी सोच।  
_EN: /model: choose the model: Sonnet, Fable, Opus or Haiku, and use left/right arrows for effort. Less effort means faster answers, more effort means deeper thinking._

**58. `h3`** · Start **11:03.66** · Target 10.6s · Slot 12.8s · 28 words  
🗣️ Slash context: context window kitni bhari hai, ye dikhata hai. System prompt, tools, aur aapke messages ne kitne tokens liye. Yahan abhi sirf terah percent use hua hai.  
देवनागरी: स्लैश कॉन्टेक्स्ट: कॉन्टेक्स्ट विंडो कितनी भरी है, ये दिखाता है। सिस्टम प्रॉम्प्ट, टूल्स, और आपके मैसेजेस ने कितने टोकन्स लिए। यहाँ अभी सिर्फ़ तेरह परसेंट यूज़ हुआ है।  
_EN: /context shows how full the context window is: how many tokens the system prompt, tools and your messages use. Only 13% is used here._

**59. `h4`** · Start **11:16.56** · Target 11.3s · Slot 12.2s · 30 words  
🗣️ Naya, alag kaam shuru karna ho to slash clear se conversation saaf karo. Aur kaam khatam, to slash exit. Claude batata hai ki ye session baad mein resume kaise karein.  
देवनागरी: नया, अलग काम शुरू करना हो तो स्लैश क्लियर से कन्वर्सेशन साफ़ करो। और काम ख़त्म, तो स्लैश एग्ज़िट। क्लॉड बताता है कि ये सेशन बाद में रिज़्यूम कैसे करें।  
_EN: Starting a new, unrelated task? /clear wipes the conversation. Done? /exit. Claude even tells you how to resume this session later._


## 15 Best practices

**60. `t1`** · Start **11:28.86** · Target 7.5s · Slot 8.0s · 20 words  
🗣️ Ab kuch best practices. Pehla, specific raho: file ka naam, error, aur kaam kab poora maana jaayega, ye saaf batao.  
देवनागरी: अब कुछ बेस्ट प्रैक्टिसेज़। पहला, स्पेसिफ़िक रहो: फ़ाइल का नाम, एरर, और काम कब पूरा माना जाएगा, ये साफ़ बताओ।  
_EN: Now some best practices. One: be specific: name the file, the error and what 'done' means._

**61. `t2`** · Start **11:36.86** · Target 10.9s · Slot 11.3s · 29 words  
🗣️ Doosra, Claude ko check karne ka tareeka do. Jaise humne bola tha, fix karo aur phir app chala kar confirm karo. Isse Claude apna kaam khud verify karta hai.  
देवनागरी: दूसरा, क्लॉड को चेक करने का तरीक़ा दो। जैसे हमने बोला था, फ़िक्स करो और फिर ऐप चला कर कन्फ़र्म करो। इससे क्लॉड अपना काम ख़ुद वेरीफ़ाई करता है।  
_EN: Two: give Claude a way to check. Like we said: fix it, then run the app to confirm. That way Claude verifies its own work._

**62. `t3`** · Start **11:48.25** · Target 6.8s · Slot 7.2s · 18 words  
🗣️ Teesra, bade changes ke liye pehle Plan mode use karo. Plan padho, theek lage tabhi build karne do.  
देवनागरी: तीसरा, बड़े चेंजेस के लिए पहले प्लान मोड यूज़ करो। प्लान पढ़ो, ठीक लगे तभी बिल्ड करने दो।  
_EN: Three: for big changes use Plan mode first. Read the plan, and only let it build if it looks right._

**63. `t4`** · Start **11:55.50** · Target 9.4s · Slot 10.8s · 25 words  
🗣️ Aur chautha, context saaf rakho. CLAUDE dot md chhoti rakho, alag alag kaam ke beech slash clear karo, aur baar baar git commit karte raho.  
देवनागरी: और चौथा, कॉन्टेक्स्ट साफ़ रखो। क्लॉड डॉट एमडी छोटी रखो, अलग अलग काम के बीच स्लैश क्लियर करो, और बार बार गिट कमिट करते रहो।  
_EN: Four: keep context clean. Keep CLAUDE.md short, use /clear between unrelated tasks, and commit often._


## 16 Cheat sheet

**64. `k1`** · Start **12:06.38** · Target 13.2s · Slot 13.6s · 35 words  
🗣️ Chaliye jaldi se sab revise kar lete hain. At the rate se file mention, exclamation se apna shell command, Shift Tab se mode change, Escape se Claude ko roko, aur do baar Escape se rewind.  
देवनागरी: चलिए जल्दी से सब रिवाइज़ कर लेते हैं। ऐट द रेट से फ़ाइल मेंशन, एक्सक्लेमेशन से अपना शेल कमांड, शिफ़्ट टैब से मोड चेंज, एस्केप से क्लॉड को रोको, और दो बार एस्केप से रिवाइंड।  
_EN: Quick revision: @ to mention a file, ! for your own shell command, Shift+Tab to change mode, Escape to stop Claude, and Escape twice to rewind._

**65. `k2`** · Start **12:20.04** · Target 12.1s · Slot 13.5s · 32 words  
🗣️ Aur commands: slash init se CLAUDE dot md, slash model se model aur effort, slash context se context window, slash usage se plan ki limit, aur slash clear, slash help, slash exit.  
देवनागरी: और कमांड्स: स्लैश इनिट से क्लॉड डॉट एमडी, स्लैश मॉडल से मॉडल और एफ़र्ट, स्लैश कॉन्टेक्स्ट से कॉन्टेक्स्ट विंडो, स्लैश यूसेज से प्लान की लिमिट, और स्लैश क्लियर, स्लैश हेल्प, स्लैश एग्ज़िट।  
_EN: And commands: /init for CLAUDE.md, /model for model and effort, /context for the context window, /usage for plan limits, plus /clear, /help and /exit._


## Outro

**66. `o1`** · Start **12:33.56** · Target 10.6s · Slot 11.0s · 28 words  
🗣️ To doston, ye tha Claude Code ka poora beginner tutorial. Agle videos mein hum VS Code mein Claude Code, Skills aur MCP, aur ek poora app banana seekhenge.  
देवनागरी: तो दोस्तों, ये था क्लॉड कोड का पूरा बिगिनर ट्यूटोरियल। अगले वीडियोज़ में हम VS कोड में क्लॉड कोड, स्किल्स और MCP, और एक पूरा ऐप बनाना सीखेंगे।  
_EN: So friends, that was the complete beginner tutorial for Claude Code. Next we'll cover Claude Code in VS Code, Skills and MCP, and building a full app._

**67. `o2`** · Start **12:44.58** · Target 11.3s · Slot 13.0s · 30 words  
🗣️ Video achha laga ho to like karo, channel ko subscribe karo, aur bell icon zaroor dabao. Koi sawaal ho to comment mein poochho. Milte hain agle video mein. Happy coding!  
देवनागरी: वीडियो अच्छा लगा हो तो लाइक करो, चैनल को सब्सक्राइब करो, और बेल आइकन ज़रूर दबाओ। कोई सवाल हो तो कमेंट में पूछो। मिलते हैं अगले वीडियो में। हैप्पी कोडिंग!  
_EN: If you liked the video, like it, subscribe and hit the bell. Questions? Ask in the comments. See you in the next video. Happy coding!_
