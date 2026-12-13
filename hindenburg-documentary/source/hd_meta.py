# Hindenburg upload text: title options, description with chapter timestamps, tags, pinned comment, upload notes.
import sys, json
OUT = sys.argv[1]; T = json.load(open(f'{OUT}/timing.json'))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in T['chapters'])
tot = T['total']
txt = f"""HINDENBURG 1937: 34 Seconds That Ended the Age of Airships | Full Documentary in Hindi
================================================================

TITLE (pick one)
----------------
1. Hindenburg Ki Asli Kahani | 34 Second Mein Jal Gaya Aasmaan Ka Sabse Bada Jahaz – Full Documentary (Hindi)   <- recommended
2. Hindenburg 1937: Woh 34 Second Jinhone Itihaas Badal Diya | Hindi Documentary
3. 6 May 1937: Hindenburg Mein Aag Kyon Lagi? | Hindenburg Disaster Explained in Hindi


DESCRIPTION
-----------
6 मई 1937, शाम 7:25 बजे। अमेरिका के लेकहर्स्ट में, दुनिया का सबसे बड़ा हवाई जहाज़, हिंडनबर्ग, ज़मीन पर उतर रहा था। तभी उसकी पूँछ पर एक छोटी सी लौ दिखी, और सिर्फ़ 34 सेकंड में, 245 मीटर लंबा यह जहाज़ आग के गोले में बदल गया। 97 में से 62 लोग बच गए, और 36 लोगों की जान गई।

On 6 May 1937 the German airship LZ 129 Hindenburg, the largest aircraft ever to fly, caught fire while landing at Lakehurst, New Jersey, and was destroyed in about 34 seconds. Of the 97 people on board, 62 survived; 35 died on the ship and one man on the ground. This {mmss(tot)}-minute documentary, narrated in Hindi, tells the whole story:
- Count Zeppelin's dream and the first rigid airships
- how a 245-metre giant was built at Friedrichshafen
- why it flew on hydrogen and not helium
- the flying hotel: cabins, lounge, piano and a pressurised smoking room
- propaganda, the Atlantic crossings and the last voyage
- the storm, the landing, the 34 seconds of fire and the survivors
- Herbert Morrison's "Oh, the humanity", the inquiries and the end of the airship age

A cinematic historical reconstruction (CGI). The narration is in Hindi, and English subtitles are available.

CHAPTERS
{CH}

#Hindenburg #HindenburgDisaster #HistoryInHindi #Hindenburg1937 #Documentary #Zeppelin


TAGS
----
hindenburg, hindenburg in hindi, hindenburg disaster, hindenburg disaster hindi, hindenburg documentary hindi, hindenburg 1937, lz 129 hindenburg, hindenburg airship, zeppelin, hindenburg kaise jala, oh the humanity, lakehurst, airship history, history in hindi, hindi documentary, hydrogen airship fire


PINNED COMMENT
--------------
अगर आप 1937 में हिंडनबर्ग का टिकट ले पाते, तो क्या उसमें सफ़र करते? कमेंट में बताइए 👇 टाइटैनिक, चेर्नोबिल, भोपाल और फ़ुकुशिमा की पूरी कहानियाँ भी इसी चैनल पर हैं।


UPLOAD SETTINGS
---------------
• Video: Hindenburg-Documentary-in-Hindi-1080p.mp4 (upload this one). The 720p file is a smaller copy for sharing.
• Thumbnail: Hindenburg-Documentary-Thumbnail-A.jpg (recommended). B and C are for an A/B test ("Test & compare" in YouTube Studio).
• Subtitles: YouTube Studio > Subtitles > Add language > Hindi > Upload file > "With timing" > Hindenburg-Subtitles-Hindi.srt. Then English with Hindenburg-Subtitles-English.srt.
• Chapters: they come from the timestamps in the description (the first must be 0:00, which it is).
• Altered or synthetic content: YES (3D animation and a cloned narration voice).
• Audience: "No, it's not made for kids". Language: Hindi. Category: Education.
• End screen: add the Titanic, Chernobyl and Bhopal documentaries and a Subscribe element over the last 20 seconds.
"""
open(f'{OUT}/Hindenburg-Title-Tags-Description.txt', 'w').write(txt)
print(CH)
