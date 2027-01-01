# Hindenburg Shorts: Title-Tags-Description.txt per Short + the playlist text. Usage: python3 meta_t.py OUTDIR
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
• Related video (IMPORTANT): in YouTube Studio > the Short > Details > "Related video", pick your full Hindenburg documentary. The Short ends by asking viewers to tap the link below, and this is that link.
• Altered or synthetic content: choose YES (3D animation and a cloned narration voice).
• Audience: "No, it's not made for kids".
• Language: Hindi. Category: Education.
"""
M = [
 ('Short-20-Hindenburg-34-Seconds', 'Hindenburg: सिर्फ़ 34 सेकंड में राख 🔥 #shorts',
  ['Hindenburg Disaster in Hindi | 34 सेकंड जिसने इतिहास बदल दिया', 'Hindenburg कैसे जला? 40 सेकंड में'],
  'Hindenburg कैसे जला? 6 मई 1937, अमेरिका के लेकहर्स्ट में दुनिया का सबसे बड़ा हवाई जहाज़ उतर रहा था। तभी उसकी पूँछ पर एक छोटी सी लौ दिखी, और सिर्फ़ 34 सेकंड में, हाइड्रोजन से भरा यह जहाज़ राख हो गया। 97 में से 62 लोग बच गए। पूरी Hindenburg documentary इसी चैनल पर है।',
  '#Shorts #Hindenburg #HindenburgDisaster #HistoryInHindi',
  'hindenburg, hindenburg disaster, hindenburg in hindi, hindenburg 1937, hindenburg fire, airship fire, zeppelin, hindenburg story, hindenburg documentary hindi, history in hindi',
  'पूरी Hindenburg documentary इसी चैनल पर है 👆 क्या आप 1937 में इस जहाज़ में सफ़र करते?'),
 ('Short-21-Hindenburg-Hydrogen', 'Hindenburg में हाइड्रोजन क्यों भरी गई? 🎈 #shorts',
  ['Hydrogen vs Helium | Hindenburg की सबसे बड़ी ग़लती', 'Hindenburg हीलियम के लिए बना था, फिर हाइड्रोजन क्यों?'],
  'Hindenburg में हाइड्रोजन क्यों थी? यह जहाज़ हीलियम के लिए बना था, जो जलती नहीं। लेकिन लगभग सारी हीलियम अमेरिका के पास थी, और 1927 के एक क़ानून से उसके निर्यात पर रोक थी। इसलिए जहाज़ में हाइड्रोजन भरी गई, जो एक चिंगारी से भी जल उठती है। पूरी Hindenburg documentary इसी चैनल पर है।',
  '#Shorts #Hindenburg #Hydrogen #HistoryInHindi',
  'hindenburg, hindenburg hydrogen, hydrogen vs helium, hindenburg in hindi, hindenburg 1937, hindenburg disaster, zeppelin, airship, science in hindi, history in hindi',
  'हाइड्रोजन या हीलियम, आप कौन सी गैस चुनते? कमेंट में बताइए 👇'),
 ('Short-22-Hindenburg-Smoking-Room', 'Hindenburg: हाइड्रोजन के जहाज़ में स्मोकिंग रूम! 🚬 #shorts',
  ['Hindenburg Smoking Room | उड़ता हुआ होटल', 'हाइड्रोजन से भरे जहाज़ में स्मोकिंग रूम कैसे?'],
  'हाइड्रोजन से भरे Hindenburg में एक स्मोकिंग रूम था! दरवाज़ा दो परतों वाला था, अंदर हवा का दबाव ज़्यादा रखा जाता था ताकि गैस अंदर न आ सके, और पूरे कमरे में सिर्फ़ एक बिजली का लाइटर था। यात्रियों की माचिस और लाइटर पहले ही ले लिए जाते थे। पूरी Hindenburg documentary इसी चैनल पर है।',
  '#Shorts #Hindenburg #Zeppelin #HistoryInHindi',
  'hindenburg, hindenburg smoking room, hindenburg interior, flying hotel, zeppelin, hindenburg in hindi, hindenburg 1937, airship, history facts hindi, history in hindi',
  'क्या आप हाइड्रोजन से भरे जहाज़ में सिगरेट पीने की हिम्मत करते? 😅 कमेंट में बताइए 👇'),
 ('Short-23-Hindenburg-Werner-Franz', 'Hindenburg: 14 साल का बच्चा आग से कैसे बचा? 💧 #shorts',
  ['Werner Franz Story in Hindi | Hindenburg का सबसे छोटा सर्वाइवर', 'पानी की टंकी ने बचाई जान | Hindenburg'],
  'Hindenburg का कैबिन बॉय, 14 साल का वर्नर फ़्रांज़, आग लगने के समय जहाज़ के अंदर था। तभी उसके ऊपर पानी की एक टंकी फट गई। भीगकर वह लपटों से बचा, एक दरवाज़ा खोलकर नीचे कूदा, और हवा की उल्टी दिशा में भाग निकला। पूरी Hindenburg documentary इसी चैनल पर है।',
  '#Shorts #Hindenburg #WernerFranz #HistoryInHindi',
  'hindenburg, werner franz, hindenburg survivor, hindenburg cabin boy, hindenburg in hindi, hindenburg 1937, hindenburg disaster, survival story, history in hindi, true story hindi',
  'पूरी Hindenburg documentary इसी चैनल पर है 👆 इसे क़िस्मत कहेंगे या हिम्मत?'),
 ('Short-24-Hindenburg-Oh-The-Humanity', 'Hindenburg: "Oh, the humanity!" 🎙️ #shorts',
  ['Herbert Morrison Story in Hindi | Hindenburg की वो रिकॉर्डिंग', 'वो रिपोर्टर जिसने Hindenburg की आग रिकॉर्ड की'],
  '"Oh, the humanity!" 6 मई 1937 को रेडियो रिपोर्टर हर्बर्ट मॉरिसन Hindenburg के उतरने की रिपोर्ट रिकॉर्ड कर रहे थे, जब जहाज़ में आग लग गई। वे रिकॉर्ड करते रहे, और उनकी काँपती आवाज़ इतिहास बन गई। न्यूज़रील कैमरों ने भी पूरी आग फ़िल्म पर उतार ली। पूरी Hindenburg documentary इसी चैनल पर है।',
  '#Shorts #Hindenburg #OhTheHumanity #HistoryInHindi',
  'hindenburg, oh the humanity, herbert morrison, hindenburg radio, hindenburg newsreel, hindenburg in hindi, hindenburg 1937, hindenburg disaster, history in hindi, hindenburg documentary hindi',
  'पूरी Hindenburg documentary इसी चैनल पर है 👆 क्या आपने यह रिकॉर्डिंग कभी सुनी है?'),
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
open(f'{OUT}/Hindenburg-Shorts-Playlist-Title-Description.txt', 'w').write("""HINDENBURG SHORTS – PLAYLIST
============================================================

PLAYLIST TITLE
------------------------------------------------------------
Hindenburg Untold Stories | Hindenburg Shorts in Hindi

PLAYLIST DESCRIPTION
------------------------------------------------------------
The Hindenburg disaster of 1937 in short, true stories, told in Hindi: the 34 seconds of fire, why the airship flew on hydrogen, the smoking room on board, the 14-year-old cabin boy who escaped, and the reporter who recorded it all.

हिंडनबर्ग हादसे (6 मई 1937) की सच्ची कहानियाँ, छोटे-छोटे Shorts में। पूरी Hindenburg documentary इसी चैनल पर है।

#Hindenburg #HindenburgDisaster #HistoryInHindi

PLAYLIST SETTINGS
------------------------------------------------------------
• Visibility: Public
• Order: Manual, in this order:
  1. Short-20-Hindenburg-34-Seconds
  2. Short-21-Hindenburg-Hydrogen
  3. Short-22-Hindenburg-Smoking-Room
  4. Short-23-Hindenburg-Werner-Franz
  5. Short-24-Hindenburg-Oh-The-Humanity
• Add the full Hindenburg documentary at the top of the playlist.
""")
print('ok')
