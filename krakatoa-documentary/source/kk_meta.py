# Krakatoa upload text: title options, description with chapter timestamps, tags, pinned comment, upload notes.
import sys, json
OUT = sys.argv[1]; T = json.load(open(f'{OUT}/timing.json'))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in T['chapters'])
tot = T['total']
txt = f"""KRAKATOA 1883: The Loudest Sound in History | Full Documentary in Hindi
=======================================================================

TITLE (pick one)
----------------
1. Krakatoa: Woh Dhamaka Jo Poori Duniya Ne Suna | 1883 Ki Sabse Badi Tabahi – Full Documentary (Hindi)   <- recommended
2. Itihaas Ki Sabse Oonchi Awaaz: Krakatoa 1883 | 4,800 KM Door Tak Suna Gaya Dhamaka | Hindi Documentary
3. Ek Dhamaka, 36,000 Maut Aur Laal Aasmaan | Krakatoa Volcano Ki Poori Kahani (Hindi)


DESCRIPTION
-----------
27 अगस्त 1883, सुबह 10:02 बजे। जावा और सुमात्रा के बीच, क्राकाटोआ ज्वालामुखी इतनी ज़ोर से फटा कि उसकी आवाज़ 4,800 किलोमीटर दूर तक सुनी गई। यह दर्ज इतिहास की सबसे ऊँची आवाज़ थी। 30 मीटर से ऊँची लहरों ने किनारे के शहरों को मिटा दिया, 36,000 से ज़्यादा लोग मारे गए, और महीनों तक दुनिया भर का आसमान लाल रहा।

On 27 August 1883 the volcanic island of Krakatoa, in the Sunda Strait between Java and Sumatra, tore itself apart. The blast was heard 4,800 km away, its pressure wave circled the Earth seven times, and tsunamis more than 30 metres high destroyed 165 towns and villages. This {mmss(tot)}-minute documentary, narrated in Hindi, tells the whole story:
- the island before 1883 and the "sleeping" mountain
- the first eruption in May, and the tourists who climbed the crater
- Sunday 26 August, the night of terror and St Elmo's fire
- 10:02: the loudest sound in recorded history, and the Norham Castle's crew
- the pressure wave recorded seven times around the world
- the giant waves, the Berouw carried 3 km inland, and fire across the sea
- darkness at noon, the island that vanished, and the red skies over the world
- the first global news story, and Anak Krakatau, the child of Krakatoa

Animated maps and infographics: the Sunda Strait, the timeline, how far the sound travelled, the pressure wave, the size of the waves, and the island before and after.

A cinematic historical reconstruction (CGI). The narration is in Hindi. Audio tracks: Hindi (original), English, Arabic, Tamil and Spanish (Settings > Audio track). Hindi and English subtitles are available.

Tamil voice: Piper "ta_IN-google-medium", trained on the Google Tamil speech dataset (CC BY-SA 4.0).

CHAPTERS
{CH}

#Krakatoa #Volcano #HistoryInHindi #Krakatoa1883 #Documentary #Tsunami


TAGS
----
krakatoa, krakatoa in hindi, krakatoa volcano, krakatoa 1883, krakatoa eruption, loudest sound in history, krakatoa documentary hindi, volcano documentary hindi, anak krakatau, tsunami 1883, sunda strait, indonesia volcano, jwalamukhi, history in hindi, hindi documentary, natural disaster hindi


PINNED COMMENT
--------------
4,800 किलोमीटर दूर तक सुनाई देने वाला धमाका! अगर आप 1883 में अंजेर में होते, तो क्या करते? कमेंट में बताइए 👇 टाइटैनिक, चेर्नोबिल और फ़ुकुशिमा की पूरी कहानियाँ भी इसी चैनल पर हैं।


UPLOAD SETTINGS
---------------
• Video: Krakatoa-Documentary-in-Hindi-1080p.mp4 (upload this one). The 720p file is a smaller copy for sharing.
• Thumbnail: Krakatoa-Documentary-Thumbnail-A.jpg (recommended). B and C are for an A/B test ("Test & compare" in YouTube Studio).
• Subtitles: YouTube Studio > Subtitles > Add language > Hindi > Upload file > "With timing" > Krakatoa-Subtitles-Hindi.srt. Then English with Krakatoa-Subtitles-English.srt.
• Chapters: they come from the timestamps in the description (the first must be 0:00, which it is).
• Audio tracks: YouTube Studio > Languages > Add language (English / Arabic / Tamil / Spanish) > Dub > Add > upload Krakatoa-<Language>-Dub.wav. (Multi-language audio must be enabled for your channel.)
• Altered or synthetic content: YES (3D animation and synthetic narration voices).
• Audience: "No, it's not made for kids". Language: Hindi. Category: Education.
• End screen: add the Titanic, Fukushima and Chernobyl documentaries and a Subscribe element over the last 20 seconds.
"""
open(f'{OUT}/Krakatoa-Title-Tags-Description.txt', 'w').write(txt)
print(CH)
