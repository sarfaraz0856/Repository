"""Upload-ready subtitles for the PAN videos (status, apply, download, correction) from the raw SRTs that assemble.py writes (one long cue per spoken line):
 - Hindi: spoken-out forms are written the way they should be read on screen (SMS, PTNPAN, 15, 57575, UTI, e-PAN ...)
 - long cues are split into short ones (max 2 lines), time shared by length
   python make_srt.py <raw.srt> <out.srt> hi|en"""
import re, sys
src, out, lang = sys.argv[1:4]
HI = [# PAN apply on mobile video
      ("डॉक्यूमेंट्स टू बी सबमिटेड", "'Documents to be Submitted'"), ("पांच रुपये नब्बे पैसे", "₹5.90"),
      # SBI Net Banking registration video
      ("ऑनलाइन एस बी आई, डॉट एस बी आई, डॉट बैंक, डॉट इन", "onlinesbi.sbi.bank.in"),
      ("न्यू यूज़र रजिस्ट्रेशन, एक्टिवेशन", "'New User Registration / Activation'"), ("न्यू यूज़र रजिस्ट्रेशन", "New User Registration"),
      ("योनो एस बी आई नेट बैंकिंग", "YONO SBI Net-Banking"), ("योनो मोबाइल ऐप", "YONO Mobile App"), ("योनो ऐप", "YONO ऐप"),
      ("अकाउंट आइडेंटिफिकेशन", "Account Identification"), ("डेबिट कार्ड ऑथेंटिकेशन", "Debit Card Authentication"),
      ("अप नेक्स्ट", "'up next'"), ("स्कैन क्यू आर कोड", "Scan QR Code"), ("क्यू आर कोड", "QR कोड"),
      ("सेट यूज़रनेम एंड पासवर्ड", "Set Username & Password"), ("व्यू अकाउंट राइट्स", "View Account Rights"),
      ("सेल्फ अकाउंट ट्रांज़ैक्शन्स", "Self Account Transactions"), ("ऑल ट्रांज़ैक्शन्स", "All Transactions"),
      ("रजिस्टर नाओ", "Register Now"), ("रजिस्टर नाउ", "Register Now"), ("एक्टिवेट यूज़रनेम", "Activate Username"), ("लॉक, अनलॉक यूज़र", "Lock/Unlock User"),
      ("फॉरगॉट पासवर्ड", "Forgot Password"), ("डूज़ एंड डोंट्स", "Do's & Don'ts"), ("कॉन्फिडेंशियलिटी", "Confidentiality"),
      ("वन एट डबल ज़ीरो, वन टू थ्री फोर", "1800 1234"), ("वन एट डबल ज़ीरो, टू वन डबल ज़ीरो", "1800 2100"),
      ("एक सौ अस्सी दिन", "180 दिन"), ("कम से कम आठ कैरेक्टर", "कम से कम 8 कैरेक्टर"), ("ज़्यादा से ज़्यादा बीस", "ज़्यादा से ज़्यादा 20"),
      ("एस बी आई", "SBI"), ("ए टी एम", "ATM"), ("ओ टी पी", "OTP"), ("एस एम एस", "SMS"), ("पर्सनल बैंकिंग", "Personal Banking"),
      ("ब्रांच एक्टिवेशन", "Branch Activation"), ("प्रोसीड", "Proceed"),
      # PAN address change (Aadhaar e-KYC) video
      ("एड्रेस, मोबाइल नंबर, ईमेल आई डी अपडेट इन पैन", "'Address/Mobile number/Email ID update in PAN'"),
      ("पैन सर्विसेज़ लिंक्स", "PAN Services links"), ("अदर सर्विसेज़ में", "Other Services में"),
      ("लिंक पैन टू आधार", "Link PAN to Aadhar"), ("रीप्रिंट पैन कार्ड", "Re-print PAN Card"),
      ("चेंजेस ऑर करेक्शन इन पैन डेटा", "Changes or Correction in PAN Data"), ("चेंजेस ऑर करेक्शन", "Changes or Correction"),
      ("एड्रेस फॉर कम्युनिकेशन", "address for communication"), ("एड्रेस अपडेट फैसिलिटी", "Address Update Facility"),
      ("सेलेक्ट लैंग्वेज", "Select Language"), ("प्ले ऑडियो", "Play audio"), ("ई के वाई सी", "e-KYC"),
      ("सुबह सात से रात ग्यारह बजे", "सुबह 7 से रात 11 बजे"), ("तीन चीज़ें", "3 चीज़ें"), ("प्रोटीन", "Protean"),
      ("नो स्टेटस ऑफ पैन एप्लीकेशन", "Know Status Of PAN Application"), ("पैन न्यू या चेंज रिक्वेस्ट", "PAN - New / Change Request"),
      ("पी टी एन पैन", "PTNPAN"), ("पी टी एन", "PTN"), ("एस एम एस", "SMS"), ("फाइव सेवन फाइव सेवन फाइव", "57575"), ("यू टी आई", "UTI"),
      # apply + download videos
      ("प्रोटियन टेक डॉट इन", "proteantech.in"), ("एनएसडीएल", "NSDL"), ("एन एस डी एल", "NSDL"),
      ("एक अप्रैल दो हज़ार छब्बीस", "1 अप्रैल 2026"), ("एक अक्टूबर दो हज़ार तेईस", "1 अक्टूबर 2023"),
      ("दो जनवरी दो हज़ार दो", "2 जनवरी 2002"), ("ज़ीरो दो, ज़ीरो एक, दो हज़ार दो", "02012002"),
      ("बारह अप्रैल उन्नीस सौ छियानवे", "12 अप्रैल 1996"), ("बारह, ज़ीरो चार उन्नीस सौ छियानवे", "12041996"), ("उन्नीस सौ छियानवे", "1996"),
      ("फॉर्म नंबर नाइंटी थ्री", "Form No. 93"), ("फॉर्म नाइंटी थ्री", "Form 93"),
      ("ए ओ कोड", "AO Code"), ("ए ओ टाइप", "AO Type"), ("ए ओ नंबर", "AO Number"), ("ए ओ का", "AO का"),
      ("डब्ल्यू का मतलब", "W का मतलब"), ("और सी का मतलब", "और C का मतलब"), ("वार्ड चार एक की", "वार्ड 4(1) की"),
      ("एक सौ सात रुपये", "₹107"), ("छियासठ रुपये", "₹66"), ("एक हज़ार सत्रह रुपये", "₹1,017"), ("आठ रुपये छब्बीस पैसे", "₹8.26"),
      ("साढ़े तीन सेंटीमीटर", "3.5 cm"), ("ढाई सेंटीमीटर", "2.5 cm"), ("पचास केबी", "50 KB"), ("तीन सौ केबी", "300 KB"),
      ("जेपीईजी", "JPEG"), ("पीडीएफ", "PDF"), ("जी एस टी एन", "GSTN"), ("जीएसटी", "GST"), ("ई साइन", "e-Sign"), ("ई फाइलिंग", "e-Filing"),
      ("ओ टी पी", "OTP"), ("ओटीपी", "OTP"), ("यू पी आई", "UPI"), ("यूपीआई", "UPI"),
      ("लास्ट चार डिजिट", "लास्ट 4 डिजिट"), ("दस डिजिट", "10 डिजिट"), ("बारह डिजिट", "12 डिजिट"), ("छह डिजिट", "6 डिजिट"), ("आठ डिजिट", "8 डिजिट"),
      ("तीस दिन", "30 दिन"), ("तीन बार", "3 बार"), ("तीन महीने", "3 महीने"), ("दो वीक", "2 वीक"), ("सर्विस क्वेरीज़", "Service Queries"),
      # correction video
      ("चेंज और करेक्शन इन पैन डेटा", "Change/Correction in PAN Data"), ("सिटिज़न ऑफ इंडिया", "Citizen of India"), ("रीप्रिंट पैन कार्ड", "Reprint PAN Card"),
      ("एक सौ एक रुपये", "₹101"), ("नाइन हंड्रेड फिफ्टी नाइन रुपये", "₹959"), ("पचास रुपये", "₹50"), ("दसवीं", "10वीं"),
      ("पैन सी आर ज़ीरो वन", "PAN CR-01"), ("एक हज़ार ग्यारह रुपये", "₹1,011"), ("बहत्तर रुपये", "₹72"), ("डी एस सी", "DSC"), ("ई केवाईसी", "e-KYC"),
      ("पंद्रह दिन", "15 दिन"), ("स्कैन इमेज", "Scan Image"),
      ("जे पी ई जी", "JPEG"), ("दो सौ डी पी आई", "200 DPI"), ("पचास के बी", "50 KB"), ("तीन सौ के बी", "300 KB"), ("पी डी एफ", "PDF"),
      # minor (child) PAN video
      ("इनकम टैक्स एक्ट दो हज़ार पच्चीस", "Income Tax Act 2025"), ("सेक्शन तीन सौ तीन", "Section 303"),
      ("रिप्रेज़ेंटेटिव असेसी", "Representative Assessee"), ("पार्ट ई", "Part E"), ("नोट वन", "Note 1"), ("नोट थ्री", "Note 3"),
      ("अठारह साल", "18 साल"), ("एड्रेस फॉर कम्युनिकेशन", "Address for Communication"),
      # minor (child) PAN - full step by step video
      ("फॉर्म नाइंटी थ्री", "Form 93"), ("पार्ट ए", "Part A"), ("पार्ट बी", "Part B"), ("पार्ट सी", "Part C"),
      ("पार्ट डी", "Part D"), ("पार्ट एफ", "Part F"), ("पार्ट जी", "Part G"),
      ("ए ओ कोड", "AO code"), ("ए ओ टाइप", "AO Type"), ("ए ओ नंबर", "AO Number"), ("एरिया कोड", "Area Code"),
      ("रेंज कोड", "Range Code"), ("असेसिंग ऑफिसर", "Assessing Officer"),
      ("ई के वाई सी", "e-KYC"), ("ई साइन", "e-Sign"), ("डी एस सी", "DSC"), ("टी आई एन", "TIN"),
      ("नेम ऐज़ पर आधार", "Name as per Aadhaar"), ("सोर्स ऑफ इनकम", "Source of Income"),
      ("नो इनकम", "No Income"), ("रेज़िडेंशियल स्टेटस", "Residential Status"), ("रेज़िडेंस एड्रेस", "Residence Address"),
      ("कम्युनिकेशन एड्रेस", "Communication Address"), ("एकनॉलेजमेंट", "Acknowledgement"),
      ("आइटम फिफ्टीन", "Item 15"), ("आइटम ट्वेंटी थ्री", "Item 23"), ("आइटम ट्वेंटी फोर", "Item 24"),
      ("पंद्रह दिन", "15 दिन"), ("एक अक्टूबर दो हज़ार तेईस", "1 October 2023"),
      # PAN-Aadhaar link + link status video
      ("सेक्शन एक सौ उनतालीस डबल ए टू ए", "Section 139AA(2A)"), ("एक सौ उनतालीस डबल ए", "139AA"),
      ("सेक्शन दो सौ बासठ", "Section 262"), ("दो सौ छह डबल ए", "206AA"), ("दो सौ छह सी सी", "206CC"),
      ("माइनर हेड फाइव हंड्रेड", "minor head 500"), ("मेजर हेड ज़ीरो ज़ीरो टू वन", "major head 0021"),
      ("लिंक आधार स्लैश व्यू स्टेटस", "\"Link Aadhaar/View Status\""), ("व्यू लिंक आधार स्टेटस", "\"View Link Aadhaar Status\""),
      ("कंटिन्यू टू पे थ्रू ई पे टैक्स", "\"Continue to Pay Through e-Pay Tax\""),
      ("पेमेंट्स डिटेल्स नॉट फाउंड", "\"Payments details not found\""),
      ("योर पेमेंट डिटेल्स आर वेरिफाइड", "\"Your payment details are verified\""),
      ("फी फॉर डिले इन लिंकिंग पैन विद आधार", "\"Fee for delay in Linking Pan with Aadhaar\""),
      ("एप्लीकेबल इनकम टैक्स एक्ट दो हज़ार पच्चीस", "Applicable Income Tax Act, 2025"),
      ("अदर रिसीट्स पांच सौ", "Other Receipts (500)"), ("टाइप ऑफ पेमेंट", "Type of Payment"),
      ("टैक्स ईयर", "Tax Year"), ("सब टाइप", "Sub type"), ("ई पे टैक्स", "e-Pay Tax"),
      ("जुरिस्डिक्शनल असेसिंग ऑफिसर", "Jurisdictional Assessing Officer"), ("नो योर ए ओ", "Know Your AO"),
      ("लिंक आधार टू पैन", "\"Link Aadhaar to PAN\""), ("लिंक आधार स्टेटस", "Link Aadhaar Status"),
      ("लिंक आधार", "Link Aadhaar"), ("माय प्रोफाइल", "My Profile"), ("डैशबोर्ड", "Dashboard"),
      ("सिंप्लिफाई योर टैक्स जर्नी", "Simplify Your Tax Journey"), ("यूज़र मैनुअल", "User Manual"), ("वीडियोज़", "Videos"),
      ("सिनेरियो वन", "Scenario 1"), ("सिनेरियो टू", "Scenario 2"), ("सिनेरियो थ्री", "Scenario 3"),
      ("प्रिस्क्राइब्ड फीस", "prescribed fee"), ("छूट वाली कैटेगरी", "exempted category"),
      ("बायोमेट्रिक ऑथेंटिकेशन", "biometric authentication"), ("यू टी आई आई टी एस एल", "UTIITSL"),
      ("वी स्टेटस", "View Status"), ("व्यू स्टेटस", "View Status"), ("वैलिडेट", "Validate"), ("प्रोसीड", "Proceed"),
      ("एक जुलाई दो हज़ार सत्रह", "1 July 2017"), ("तीस जून दो हज़ार तेईस", "30 June 2023"),
      ("इकतीस मई दो हज़ार चौबीस", "31 May 2024"), ("ग्यारह मई दो हज़ार सत्रह", "11 May 2017"),
      ("एक हज़ार रुपए", "₹1,000"), ("अस्सी साल", "80 साल"), ("चार से पांच वर्किंग डे", "4-5 working days"),
      ("टी डी एस", "TDS"), ("टी सी एस", "TCS"), ("इनकम टैक्स एक्ट उन्नीस सौ इकसठ", "Income Tax Act, 1961"),
      # Instant e-PAN (free PAN through Aadhaar) video
      ("नो, द सर्विस इज़ फ्री ऑफ कॉस्ट", "\"No. The service is free of cost\""), ("फ्री ऑफ कॉस्ट", "free of cost"),
      ("एफ ए क्यू", "FAQ"), ("लोड मोर", "Load More"), ("प्री लॉगिन", "pre-login"), ("पच्चीस सवाल", "25 सवाल"),
      ("वैलिडेट आधार ओ टी पी एंड कंटिन्यू", "Validate Aadhaar OTP and Continue"),
      ("चेक स्टेटस स्लैश डाउनलोड ई पैन", "Check Status / Download e-PAN"), ("व्यू स्लैश डाउनलोड ई पैन", "View / Download e-PAN"),
      ("इंस्टेंट ई पैन यूज़र मैनुअल", "Instant e-PAN User Manual"), ("इंस्टेंट ई पैन", "Instant e-PAN"),
      ("गेट न्यू ई पैन", "Get New e-PAN"), ("व्यू ई पैन", "View e-PAN"), ("डाउनलोड ई पैन", "Download e-PAN"),
      ("क्रिएट ई फाइलिंग अकाउंट", "Create e-Filing Account"), ("फॉरगॉट सिक्योरिटी पिन", "Forgot security PIN"),
      ("रिसेंड ओ टी पी", "Resend OTP"), ("आई एक्सेप्ट दैट", "I Accept that"), ("प्री रिक्विज़िट्स", "Pre-requisites"),
      ("क्विक लिंक्स", "Quick Links"), ("सिक्योरिटी पिन", "security PIN"), ("डिजिलॉकर", "DigiLocker"),
      ("वी आई डी", "VID"), ("यू आई डी ए आई", "UIDAI"), ("सी जी एच एस", "CGHS"), ("मैट्रिकुलेशन", "Matriculation"),
      ("डेट ऑफ बर्थ", "Date of Birth"), ("ओवरव्यू", "Overview"),
      ("स्टेप वन", "Step 1"), ("स्टेप टू", "Step 2"), ("स्टेप थ्री", "Step 3"), ("स्टेप फोर", "Step 4"),
      ("स्टेप फाइव", "Step 5"), ("स्टेप सिक्स", "Step 6"), ("स्टेप सेवन", "Step 7"), ("स्टेप एट", "Step 8"),
      ("स्टेप नाइन", "Step 9"), ("स्टेप टेन", "Step 10"), ("स्टेप इलेवन", "Step 11"),
      ("तीन पॉइंट दो", "3.2"), ("सोलह डिजिट", "16 डिजिट"), ("पंद्रह मिनट", "15 मिनट"), ("तीन ही चांस", "3 ही चांस"),
      ("ई पैन", "e-PAN"), ("पंद्रह डिजिट", "15 डिजिट"), ("तीन दिन", "3 दिन"), ("दो हफ्ते", "2 हफ्ते"), ("प्रोटियन", "Protean"), ("पैन", "PAN")]
LINE = 46 if lang == 'hi' else 42            # characters per subtitle line
def ts(x): h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}".replace(',1000', ',999')
def sec(t): h, m, s = t.replace(',', '.').split(':'); return int(h) * 3600 + int(m) * 60 + float(s)
def parts(text):                              # split at clause ends, then at spaces, into pieces that fit two lines
    cl = [c.strip() for c in re.split(r'(?<=[,।?!.])\s+', text) if c.strip()]; res = []; cur = ''
    for c in cl:
        if cur and len(cur) + 1 + len(c) > 2 * LINE: res.append(cur); cur = c
        else: cur = (cur + ' ' + c).strip()
    if cur: res.append(cur)
    fin = []
    for r in res:
        while len(r) > 2 * LINE:
            k = r.rfind(' ', 0, 2 * LINE); fin.append(r[:k]); r = r[k + 1:]
        fin.append(r)
    i = 0
    while i < len(fin) and len(fin) > 1:      # no tiny cues: join a short piece to its neighbour
        j = i + 1 if i + 1 < len(fin) else i - 1
        if len(fin[i]) < 24 and len(fin[i]) + 1 + len(fin[j]) <= 2 * LINE + 14:
            lo, hi = min(i, j), max(i, j); fin[lo:hi + 1] = [fin[lo] + ' ' + fin[hi]]; i = 0
        else: i += 1
    return fin
def wrap(s):
    if len(s) <= LINE: return s
    mid = len(s) / 2; sp = [i for i, ch in enumerate(s) if ch == ' ']; k = min(sp, key=lambda i: abs(i - mid)); return s[:k] + '\n' + s[k + 1:]
cues = []
for blk in re.split(r'\n\s*\n', open(src, encoding='utf-8').read().strip()):
    ln = blk.strip().split('\n'); a, b = [sec(x.strip()) for x in ln[1].split('-->')]; t = ' '.join(ln[2:]).strip()
    if lang == 'hi':
        for x, y in HI: t = t.replace(x, y)
    ps = parts(t); tot = sum(len(p) for p in ps); x = a
    for p in ps:
        d = (b - a) * len(p) / tot; cues.append((x, x + d - 0.04, wrap(p))); x += d
open(out, 'w', encoding='utf-8').write(''.join(f"{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n" for i, (a, b, t) in enumerate(cues, 1)))
print(out.split('/')[-1], len(cues), 'cues; longest line', max(len(l) for _, _, t in cues for l in t.split('\n')))
