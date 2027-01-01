# Pompeii Shorts: Title-Tags-Description.txt per Short + the playlist text. Usage: python3 meta_t.py OUTDIR
import sys, os
OUT = sys.argv[1]
COMMON = """
------------------------------------------------------------
UPLOAD SETTINGS
------------------------------------------------------------
• Video: upload the MP4 in this folder (vertical 1080x1920; it is under 60 s, so YouTube treats it as a Short).
• Title: copy the TITLE above as it is. The first words carry the main keyword, so the title stays short enough to show fully in the Shorts feed.
• Description: paste the DESCRIPTION above. The first three hashtags appear above the title.
• Tags: paste the TAGS line into "Tags" (YouTube Studio > Show more).
• Thumbnail: in the YouTube app's Shorts upload, tap "Thumbnail". Pick the strongest frame, or upload the Thumbnail.jpg in this folder if your app shows that option.
• Subtitles: YouTube Studio > Subtitles > the Short > Add language > Hindi > Upload file > "With timing" > Hindi.srt. Do the same for English with English.srt.
• Related video (IMPORTANT): in YouTube Studio > the Short > Details > "Related video", pick your full Pompeii documentary. The Short ends by asking viewers to tap the link below, and this is that link.
• Altered or synthetic content: choose YES (3D animation and a cloned narration voice).
• Audience: "No, it's not made for kids".
• Language: Hindi. Category: Education.
"""
M = [
 ('Short-20-Pompeii-The-Eruption', 'Pompeii: एक दिन में ग़ायब हो गया पूरा शहर 🌋 #shorts',
  ['Pompeii Eruption Story in Hindi | 79 AD का ज्वालामुखी', 'Pompeii कैसे ख़त्म हुआ? 30 सेकंड में'],
  'Pompeii कैसे ख़त्म हुआ? सन 79 में, दोपहर लगभग एक बजे वेसुवियस ज्वालामुखी फट पड़ा। राख और पत्थरों का खंभा लगभग 30 किलोमीटर ऊपर तक उठा, दिन में अँधेरा छा गया और अगली सुबह गरम गैस और राख का बादल शहर में घुस गया। पूरी Pompeii documentary इसी चैनल पर है।',
  '#Shorts #Pompeii #Vesuvius #HistoryInHindi',
  'pompeii, pompeii in hindi, pompeii eruption, vesuvius, mount vesuvius, pompeii 79 ad, pompeii story, pompeii volcano, pompeii documentary hindi, history in hindi',
  'पूरी Pompeii documentary इसी चैनल पर है 👆 अगर आप उस दिन पॉम्पेई में होते, तो क्या करते?'),
 ('Short-21-Pompeii-Pliny-the-Elder', 'Pompeii: सबको बचाने गया, ख़ुद नहीं लौटा ⚓ #shorts',
  ['Pliny the Elder Story in Hindi | पॉम्पेई का असली हीरो', 'वेसुवियस की ओर जाने वाला रोमन सेनापति'],
  'प्लिनी द एल्डर, रोमन नौसेना का सेनापति। सन 79 में जब वेसुवियस फटा, तो तट पर फँसे लोगों ने उससे मदद माँगी। वह जंगी जहाज़ों के साथ सीधे ज्वालामुखी की ओर गया, स्टाबिया पहुँचा, और अगले दिन समुद्र तट पर उसकी मौत हो गई। उसके भांजे प्लिनी द यंगर ने यह पूरी कहानी लिखी। पूरी Pompeii documentary इसी चैनल पर है।',
  '#Shorts #Pompeii #PlinyTheElder #HistoryInHindi',
  'pompeii, pliny the elder, pliny the younger, vesuvius, pompeii in hindi, roman navy, pompeii 79 ad, pompeii story, pompeii documentary hindi, history in hindi',
  'पूरी Pompeii documentary इसी चैनल पर है 👆 प्लिनी द एल्डर के बारे में आप क्या कहेंगे?'),
 ('Short-22-Herculaneum-300-Skeletons', 'Herculaneum: समुद्र किनारे मिले 300 कंकाल 💀 #shorts',
  ['Herculaneum Story in Hindi | नाव-घरों का रहस्य', 'वेसुवियस का दूसरा शिकार: हरकुलेनियम'],
  'हरकुलेनियम, पॉम्पेई का पड़ोसी शहर। सन 79 में वेसुवियस फटा, तो लोग समुद्र तट के नाव-घरों में छिपकर जहाज़ों का इंतज़ार करने लगे। आधी रात के बाद, लगभग 500 डिग्री तक गरम गैस और राख का बादल पहाड़ से नीचे आया। 1980 के दशक में वहाँ लगभग 300 कंकाल मिले। पूरी Pompeii documentary इसी चैनल पर है।',
  '#Shorts #Herculaneum #Pompeii #HistoryInHindi',
  'herculaneum, herculaneum skeletons, pompeii, vesuvius, pyroclastic flow, pompeii in hindi, pompeii 79 ad, pompeii story, pompeii documentary hindi, history in hindi',
  'पूरी Pompeii documentary इसी चैनल पर है 👆 क्या आपने हरकुलेनियम का नाम पहले सुना था?'),
 ('Short-23-Pompeii-Plaster-Casts', 'Pompeii: ये मूर्तियाँ नहीं, असली लोग थे 😢 #shorts',
  ['Pompeii Plaster Casts in Hindi | राख में बचे इंसानी साँचे', 'Pompeii के साँचे कैसे बने?'],
  'Pompeii के प्लास्टर साँचे कैसे बने? राख के नीचे शरीर गल गए, लेकिन कड़ी राख में उनका आकार खोखली जगह के रूप में बचा रहा। 1863 में पुरातत्वविद ज्युसेप्पे फ़ियोरेल्ली ने इन खोखलों में प्लास्टर भर दिया, और इंसानों के साँचे सामने आए। पूरी Pompeii documentary इसी चैनल पर है।',
  '#Shorts #Pompeii #PompeiiCasts #HistoryInHindi',
  'pompeii, pompeii casts, pompeii plaster casts, pompeii bodies, giuseppe fiorelli, pompeii in hindi, pompeii 79 ad, pompeii story, pompeii documentary hindi, history in hindi',
  'पूरी Pompeii documentary इसी चैनल पर है 👆 इन साँचों को देखकर आपको कैसा लगा?'),
 ('Short-24-Vesuvius-Today', 'Vesuvius: आज भी ज़िंदा है ये ज्वालामुखी 🌋 #shorts',
  ['Mount Vesuvius Today in Hindi | 7 लाख लोग ख़तरे में', 'पॉम्पेई को दफ़न करने वाला ज्वालामुखी आज'],
  'जिस ज्वालामुखी ने पॉम्पेई को दफ़न किया, वह आज भी ज़िंदा है। वेसुवियस आख़िरी बार 1944 में फटा। आज इसके आसपास लाखों लोग रहते हैं, और लगभग 7 लाख लोग सबसे ख़तरनाक रेड ज़ोन में बसे हैं। वैज्ञानिक दिन-रात इस पर नज़र रखते हैं। पूरी Pompeii documentary इसी चैनल पर है।',
  '#Shorts #Vesuvius #Pompeii #HistoryInHindi',
  'vesuvius, mount vesuvius, vesuvius today, vesuvius red zone, naples, pompeii, active volcano, vesuvius in hindi, pompeii documentary hindi, history in hindi',
  'पूरी Pompeii documentary इसी चैनल पर है 👆 क्या आप ज्वालामुखी के पास रहना चाहेंगे?'),
]
for name, title, alts, desc, hsh, tags, pin in M:
    d = f'{OUT}/{name}'; os.makedirs(d, exist_ok=True)
    t = f"""{name} – YouTube Short
============================================================

TITLE (use this one)
------------------------------------------------------------
{title}

Other title options
""" + ''.join(f'• {a}\n' for a in alts) + f"""
DESCRIPTION (paste as it is)
------------------------------------------------------------
{desc}

{hsh}

TAGS (paste into Tags, comma separated)
------------------------------------------------------------
{tags}

PINNED COMMENT
------------------------------------------------------------
{pin}
""" + COMMON
    open(f'{d}/Title-Tags-Description.txt', 'w').write(t)
open(f'{OUT}/Pompeii-Shorts-Playlist-Title-Description.txt', 'w').write("""POMPEII SHORTS – PLAYLIST
============================================================

PLAYLIST TITLE
------------------------------------------------------------
Pompeii Untold Stories | Pompeii Shorts in Hindi

PLAYLIST DESCRIPTION
------------------------------------------------------------
The eruption of Vesuvius in 79 AD in short, true stories, told in Hindi: the city that vanished in a day, the admiral who sailed towards the volcano, the 300 skeletons of Herculaneum, the plaster casts, and the volcano that is still alive today.

सन 79 में वेसुवियस ज्वालामुखी और पॉम्पेई की सच्ची कहानियाँ, छोटे-छोटे Shorts में। पूरी Pompeii documentary इसी चैनल पर है।

#Pompeii #Vesuvius #HistoryInHindi

PLAYLIST SETTINGS
------------------------------------------------------------
• Visibility: Public
• Order: Manual, in this order:
  1. Short-20-Pompeii-The-Eruption
  2. Short-21-Pompeii-Pliny-the-Elder
  3. Short-22-Herculaneum-300-Skeletons
  4. Short-23-Pompeii-Plaster-Casts
  5. Short-24-Vesuvius-Today
• Add the full Pompeii documentary at the top of the playlist.
""")
print('ok')
