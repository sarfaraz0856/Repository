# Titanic v2 upload text: title options, description with chapter timestamps, tags, pinned comment, upload notes.
import sys, json
OUT = sys.argv[1]; T = json.load(open(f'{OUT}/timing.json'))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in T['chapters'])
tot = T['total']
txt = f"""TITANIC 1912: The Night the Unsinkable Ship Sank | Full Documentary in Hindi
================================================================

TITLE (pick one)
----------------
1. Titanic Ki Poori Kahani | Woh Raat Jab "Kabhi Na Doobne Wala" Jahaz Doob Gaya – Full Documentary (Hindi)   <- recommended
2. Titanic 1912: 2 Ghante 40 Minute Mein Kya Hua? | Full Hindi Documentary
3. Titanic Ka Sach: Heroes, Secrets Aur Woh Aakhri Raat | Hindi Documentary


DESCRIPTION
-----------
14 अप्रैल 1912, रात 11:40 बजे। उस समय का दुनिया का सबसे बड़ा जहाज़, टाइटैनिक, उत्तरी अटलांटिक में एक हिमखंड से टकराया। जिस जहाज़ को "कभी न डूबने वाला" कहा गया था, वह तीन घंटे से भी कम में समुद्र की तलहटी में था। क़रीब 2,200 लोगों में से 1,500 से ज़्यादा की जान गई।

On the night of 14 April 1912 the RMS Titanic, the largest ship in the world, struck an iceberg in the North Atlantic on her maiden voyage. Less than three hours later she was gone, and more than 1,500 people died. This {mmss(tot)}-minute documentary, narrated in Hindi, tells the whole story:
- how the "unsinkable" ship was built in Belfast
- first class, third class, and the people on board
- the ignored ice warnings and the iceberg
- the half-empty lifeboats and the band that kept playing
- the SOS, the Carpathia, and the Californian that never came
- the heroes of that night: the engineers, Margaret Brown, Captain Rostron, Violet Jessop
- the inquiries, the new safety rules, little-known facts, and the wreck found in 1985

Animated maps and infographics: the ship's size, the route, the lifeboats, the 16 compartments, the timeline, and who survived.

A cinematic historical reconstruction (CGI). The narration is in Hindi. Audio tracks: Hindi (original), English, Arabic, Tamil and Spanish (Settings > Audio track). Hindi and English subtitles are available.

Tamil voice: Piper "ta_IN-google-medium", trained on the Google Tamil speech dataset (CC BY-SA 4.0).

CHAPTERS
{CH}

#Titanic #TitanicStory #HistoryInHindi #Titanic1912 #Documentary #RMSTitanic


TAGS
----
titanic, titanic in hindi, titanic story, titanic real story, titanic documentary hindi, titanic 1912, rms titanic, titanic kaise dooba, titanic sinking, titanic iceberg, titanic wreck, titanic history, titanic full story hindi, history in hindi, hindi documentary, unsinkable ship


PINNED COMMENT
--------------
अगर आप उस रात टाइटैनिक पर होते, तो क्या करते? कमेंट में बताइए 👇 चेर्नोबिल, भोपाल और फ़ुकुशिमा की पूरी कहानियाँ भी इसी चैनल पर हैं।


UPLOAD SETTINGS
---------------
• Video: Titanic-Documentary-in-Hindi-1080p.mp4 (upload this one). The 720p file is a smaller copy for sharing.
• Thumbnail: Titanic-Documentary-Thumbnail-A.jpg (recommended). B and C are for an A/B test ("Test & compare" in YouTube Studio).
• Subtitles: YouTube Studio > Subtitles > Add language > Hindi > Upload file > "With timing" > Titanic-Subtitles-Hindi.srt. Then English with Titanic-Subtitles-English.srt.
• Chapters: they come from the timestamps in the description (the first must be 0:00, which it is).
• Audio tracks: YouTube Studio > Languages > Add language (English / Arabic / Tamil / Spanish) > Dub > Add > upload Titanic-<Language>-Dub.wav. (Multi-language audio must be enabled for your channel.)
• Altered or synthetic content: YES (3D animation and synthetic narration voices).
• Audience: "No, it's not made for kids". Language: Hindi. Category: Education.
• End screen: add the Fukushima, Chernobyl and Bhopal documentaries and a Subscribe element over the last 20 seconds.
"""
open(f'{OUT}/Titanic-Title-Tags-Description.txt', 'w').write(txt)
print(CH)
