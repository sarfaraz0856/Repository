# Pompeii upload text: title options, description with chapter timestamps, tags, pinned comment, upload notes.
import sys, json
OUT = sys.argv[1]; T = json.load(open(f'{OUT}/timing.json'))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in T['chapters'])
tot = T['total']
txt = f"""POMPEII 79 AD: The City Buried by Vesuvius | Full Documentary in Hindi
================================================================

TITLE (pick one)
----------------
1. Pompeii Ki Asli Kahani | Ek Din Mein Kaise Dafan Ho Gaya Poora Shehar – Full Documentary (Hindi)   <- recommended
2. Pompeii 79 AD: Jab Vesuvius Ne Ek Shehar Nigal Liya | Hindi Documentary
3. Pompeii Mein Kya Hua Tha? | Vesuvius Eruption Explained in Hindi


DESCRIPTION
-----------
सन 79, इटली का दक्षिणी तट। माउंट वेसुवियस के नीचे पॉम्पेई एक हँसता-खेलता रोमन शहर था – बाज़ार, बेकरियाँ, थिएटर और लगभग 20,000 सीटों वाला एम्फ़ीथिएटर। फिर एक दोपहर पहाड़ फट पड़ा। लगभग एक दिन में पॉम्पेई और हरकुलेनियम राख के नीचे दफ़न हो गए, और लगभग 1,700 साल तक दुनिया उन्हें भूल गई।

In 79 AD Mount Vesuvius erupted and buried the Roman towns of Pompeii and Herculaneum in about a day. This {mmss(tot)}-minute documentary, narrated in Hindi, tells the whole story:
- daily life in a busy Roman town
- the earthquake of 62 AD and the warnings nobody understood
- the eruption column, the falling pumice, and Pliny the Elder's rescue fleet
- the night, the pyroclastic surges, and the boathouses of Herculaneum
- the last morning of Pompeii
- the rediscovery in the 1700s and Giuseppe Fiorelli's plaster casts
- the 1944 eruption and the 700,000 people who live near Vesuvius today

A cinematic historical reconstruction (CGI). The narration is in Hindi, and English subtitles are available.

CHAPTERS
{CH}

#Pompeii #Vesuvius #HistoryInHindi #Pompeii79AD #Documentary #RomanHistory


TAGS
----
pompeii, pompeii in hindi, pompeii story, pompeii real story, pompeii documentary hindi, pompeii 79 ad, mount vesuvius, vesuvius eruption, pompeii kaise khatam hua, herculaneum, pompeii plaster casts, roman empire hindi, history in hindi, hindi documentary, volcano documentary, lost city


PINNED COMMENT
--------------
अगर आप सन 79 में पॉम्पेई में होते, तो क्या पहली चेतावनी पर शहर छोड़ देते? कमेंट में बताइए 👇 टाइटैनिक, चेर्नोबिल और भोपाल की पूरी कहानियाँ भी इसी चैनल पर हैं।


UPLOAD SETTINGS
---------------
• Video: Pompeii-Documentary-in-Hindi-1080p.mp4 (upload this one). The 720p file is a smaller copy for sharing.
• Thumbnail: Pompeii-Documentary-Thumbnail-A.jpg (recommended). B and C are for an A/B test ("Test & compare" in YouTube Studio).
• Subtitles: YouTube Studio > Subtitles > Add language > Hindi > Upload file > "With timing" > Pompeii-Subtitles-Hindi.srt. Then English with Pompeii-Subtitles-English.srt.
• Chapters: they come from the timestamps in the description (the first must be 0:00, which it is).
• Audio tracks: the film has three: Hindi (original), English and Arabic. The demo after the cold open shows viewers how to switch (Settings > Audio track). Upload the English and Arabic dubs as extra audio tracks in YouTube Studio > Languages, so the menu shows exactly these three.
• Altered or synthetic content: YES (3D animation and a cloned narration voice).
• Audience: "No, it's not made for kids" (the chapters on the victims and the plaster casts are serious). Language: Hindi. Category: Education.
• End screen: add the Titanic, Chernobyl and Bhopal documentaries and a Subscribe element over the last 20 seconds.
"""
open(f'{OUT}/Pompeii-Title-Tags-Description.txt', 'w').write(txt)
print(CH)
