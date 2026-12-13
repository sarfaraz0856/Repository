# Titanic Shorts: Title-Tags-Description.txt per Short + the playlist text. Usage: python3 meta_t.py OUTDIR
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
• Related video (IMPORTANT): in YouTube Studio > the Short > Details > "Related video", pick your full Titanic documentary. The Short ends by asking viewers to tap the link below, and this is that link.
• Altered or synthetic content: choose YES (3D animation and a cloned narration voice).
• Audience: "No, it's not made for kids".
• Language: Hindi. Category: Education.
"""
M = [
 ('Short-15-Titanic-The-Iceberg', 'Titanic: सिर्फ़ 37 सेकंड और हिमखंड सामने 🧊 #shorts',
  ['Titanic Iceberg Story in Hindi | 37 सेकंड जिसने सब बदल दिया', 'Titanic हिमखंड से कैसे टकराया? 40 सेकंड में'],
  'Titanic हिमखंड से कैसे टकराया? 14 अप्रैल 1912, रात 11:40 बजे पहरेदार फ़्रेडरिक फ़्लीट ने अंधेरे में हिमखंड देखा। उनके पास दूरबीन तक नहीं थी। जहाज़ के पास बचने के लिए सिर्फ़ क़रीब 37 सेकंड थे। पूरी Titanic documentary इसी चैनल पर है।',
  '#Shorts #Titanic #TitanicStory #HistoryInHindi',
  'titanic, titanic iceberg, titanic in hindi, titanic story, titanic 1912, titanic sinking, titanic real story, titanic facts, titanic documentary hindi, history in hindi',
  'पूरी Titanic documentary इसी चैनल पर है 👆 क्या आपको पता था कि पहरेदारों के पास दूरबीन नहीं थी?'),
 ('Short-16-Titanic-Lifeboats', 'Titanic: 2,200 लोग, सिर्फ़ 20 लाइफ़बोट 😨 #shorts',
  ['Titanic Lifeboats Story in Hindi | आधी ख़ाली नावें', 'Titanic पर लाइफ़बोट कम क्यों थीं? 40 सेकंड में'],
  'Titanic पर लाइफ़बोट कम क्यों थीं? जहाज़ पर क़रीब 2,200 लोग थे, पर 20 लाइफ़बोट में सिर्फ़ 1,178 लोगों की जगह थी। पहली नाव में 65 की जगह थी, पर सिर्फ़ 28 लोग बैठे थे। 1,500 से ज़्यादा लोगों की जान गई। पूरी Titanic documentary इसी चैनल पर है।',
  '#Shorts #Titanic #TitanicStory #HistoryInHindi',
  'titanic, titanic lifeboats, titanic in hindi, titanic story, titanic 1912, titanic sinking, titanic real story, titanic facts, titanic documentary hindi, history in hindi',
  'अगर आप उस रात टाइटैनिक पर होते, तो क्या लाइफ़बोट में बैठते? कमेंट में बताइए 👇'),
 ('Short-17-Titanic-The-Band', 'Titanic: जहाज़ डूबता रहा, बैंड बजता रहा 🎻 #shorts',
  ['Titanic Band Story in Hindi | आख़िर तक बजता रहा संगीत', 'Titanic के 8 संगीतकारों की सच्ची कहानी'],
  'Titanic band की सच्ची कहानी। 15 अप्रैल 1912 की रात, जब टाइटैनिक डूब रहा था, जहाज़ के 8 संगीतकार डेक पर बजाते रहे, ताकि लोग घबराएँ नहीं। उनमें से कोई नहीं बचा। पूरी Titanic documentary इसी चैनल पर है।',
  '#Shorts #Titanic #TitanicBand #HistoryInHindi',
  'titanic, titanic band, titanic musicians, titanic in hindi, titanic story, titanic 1912, titanic sinking, titanic real story, titanic documentary hindi, history in hindi',
  'पूरी Titanic documentary इसी चैनल पर है 👆 इन 8 संगीतकारों के बारे में आप क्या कहेंगे?'),
 ('Short-18-Titanic-The-Californian', 'Titanic: पास था, पर मदद को नहीं आया 🚢 #shorts',
  ['SS Californian Story in Hindi | वो जहाज़ जो Titanic को बचा सकता था', 'Titanic को कौन बचा सकता था? 40 सेकंड में'],
  'वो जहाज़ जो Titanic को बचा सकता था। टाइटैनिक से CQD और SOS जा रहे थे। कार्पेथिया क़रीब 100 किलोमीटर दूर था और पूरी ताक़त से आया। लेकिन कैलिफ़ोर्नियन कहीं ज़्यादा पास था, उसका रेडियो ऑपरेटर सो चुका था, और उसके अफ़सरों ने रॉकेट देखकर भी उन्हें मदद की पुकार नहीं समझा। पूरी Titanic documentary इसी चैनल पर है।',
  '#Shorts #Titanic #Californian #HistoryInHindi',
  'titanic, ss californian, titanic californian, carpathia, titanic sos, titanic in hindi, titanic story, titanic 1912, titanic documentary hindi, history in hindi',
  'अगर कैलिफ़ोर्नियन आ जाता, तो क्या सब बच जाते? कमेंट में बताइए 👇'),
 ('Short-19-Titanic-The-Wreck', 'Titanic: 73 साल बाद मिला मलबा 🌊 #shorts',
  ['Titanic Wreck Story in Hindi | 4 किलोमीटर नीचे', 'Titanic का मलबा कैसे मिला? 40 सेकंड में'],
  'Titanic का मलबा कैसे मिला? 1912 में डूबा टाइटैनिक 73 साल तक खोया रहा। 1 सितंबर 1985 को रॉबर्ट बैलार्ड और ज़ाँ-लुई मिशेल की टीम ने उसे क़रीब 4 किलोमीटर की गहराई में खोजा। जहाज़ के दोनों हिस्से क़रीब 600 मीटर दूर पड़े हैं। पूरी Titanic documentary इसी चैनल पर है।',
  '#Shorts #Titanic #TitanicWreck #HistoryInHindi',
  'titanic, titanic wreck, titanic wreck found, titanic in hindi, titanic story, titanic 1912, robert ballard, titanic underwater, titanic documentary hindi, history in hindi',
  'पूरी Titanic documentary इसी चैनल पर है 👆 क्या आप कभी टाइटैनिक का मलबा देखना चाहेंगे?'),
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
open(f'{OUT}/Titanic-Shorts-Playlist-Title-Description.txt', 'w').write("""TITANIC SHORTS – PLAYLIST
============================================================

PLAYLIST TITLE
------------------------------------------------------------
Titanic Untold Stories | Titanic Shorts in Hindi

PLAYLIST DESCRIPTION
------------------------------------------------------------
The Titanic disaster of 1912 in short, true stories, told in Hindi: the 37 seconds before the iceberg, the half-empty lifeboats, the band that played to the end, the ship that was close but never came, and the wreck found 73 years later.

टाइटैनिक हादसे (14–15 अप्रैल 1912) की सच्ची कहानियाँ, छोटे-छोटे Shorts में। पूरी Titanic documentary इसी चैनल पर है।

#Titanic #TitanicStory #HistoryInHindi

PLAYLIST SETTINGS
------------------------------------------------------------
• Visibility: Public
• Order: Manual, in this order:
  1. Short-15-Titanic-The-Iceberg
  2. Short-16-Titanic-Lifeboats
  3. Short-17-Titanic-The-Band
  4. Short-18-Titanic-The-Californian
  5. Short-19-Titanic-The-Wreck
• Add the full Titanic documentary at the top of the playlist.
""")
print('ok')
