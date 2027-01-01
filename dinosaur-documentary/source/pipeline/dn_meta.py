# Dinosaur upload text: title options, description with chapter timestamps, tags, pinned comment, upload notes.
import sys, json
OUT = sys.argv[1]; T = json.load(open(f'{OUT}/timing.json'))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in T['chapters'])
tot = T['total']
txt = f"""THE LAST DAY OF THE DINOSAURS | Full Documentary in Hindi
==========================================================

TITLE (pick one)
----------------
1. Dinosaur Ka Aakhri Din! | 6.6 Crore Saal Pehle Us Din Kya Hua Tha? – Full Documentary (Hindi)   <- recommended
2. Everest Se Bada Patthar Jisne Dinosaur Mita Diye | Chicxulub Asteroid Ki Poori Kahani (Hindi)
3. Dinosaur Kaise Khatam Hue? | Asteroid, Aag Ki Baarish Aur Lambi Raat – Hindi Documentary


DESCRIPTION
-----------
6.6 करोड़ साल पहले, एवरेस्ट से भी बड़ा एक पत्थर, 20 किलोमीटर प्रति सेकंड की रफ़्तार से धरती से टकराया। कुछ ही घंटों में दुनिया बदल गई, और 16 करोड़ साल से राज कर रहे डायनासोर मिट गए। इस वीडियो में उस दिन की पूरी कहानी, एक-एक क़दम समझाकर: टक्कर, गड्ढा, आग की बारिश, लंबी रात, कौन बचा, वैज्ञानिकों ने यह सब कैसे खोजा, और भारत के डेक्कन ट्रैप्स की बहस।

Sixty-six million years ago an asteroid 10 to 15 km wide struck the shallow sea off today's Yucatán, Mexico. This {mmss(tot)}-minute documentary, narrated in Hindi, explains step by step what happened on that day and afterwards:
- the Cretaceous world: T. rex, Triceratops, pterosaurs, mosasaurs, and India as an island with Rajasaurus
- the asteroid: how big, how fast, and where it hit
- how the 180 km Chicxulub crater formed within minutes
- the first hour: heat, earthquake and air blast
- the mega-tsunami and the fossil site of Tanis
- the rain of fire, the long dark winter and the broken food chain
- who died and who survived, and why
- the detectives: the Alvarez iridium layer (1980), the buried crater (1978, 1991) and the 2016 drilling
- the Deccan Traps of India: volcanoes or asteroid?
- why birds are living dinosaurs, and how mammals (and we) got our chance
- could it happen again? Asteroid surveys and NASA's DART test (2022)

Animated infographics: the size of the asteroid, how the crater formed, the food chain, the iridium layer, the Deccan timeline, and the reign of the dinosaurs.

A cinematic reconstruction (3D animation). Narration in Hindi. Hindi and English subtitles are available.
Where scientists are still debating a point, the narration says "माना जाता है" (it is thought).

Hindi voice base: Piper "pratham" (CC BY-NC-SA 4.0).

CHAPTERS
{CH}

#Dinosaurs #Asteroid #Chicxulub #HistoryInHindi #Documentary #Science


TAGS
----
dinosaur, dinosaur documentary hindi, dinosaur kaise khatam hue, dinosaur ka ant, asteroid, chicxulub, chicxulub crater, kpg extinction, mass extinction hindi, t rex, triceratops, rajasaurus, deccan traps, iridium layer, alvarez, tanis fossil site, dart mission, birds are dinosaurs, history in hindi, hindi documentary, science documentary hindi, itihaas ke saaye


PINNED COMMENT
--------------
आपकी छत पर बैठा कबूतर भी एक डायनासोर है! इस वीडियो की कौन सी बात आपको सबसे हैरान करने वाली लगी? कमेंट में बताइए 👇 क्राकाटोआ और सहारा वाली डॉक्यूमेंट्री भी चैनल पर है।


UPLOAD SETTINGS
---------------
• Video: Dinosaur-Documentary-Hindi-1080p.mp4
• Thumbnail: Dinosaur-Documentary-Thumbnail-A.jpg (recommended). B and C are for an A/B test ("Test & compare" in YouTube Studio).
• Subtitles: YouTube Studio > Subtitles > Add language > Hindi > Upload file > "With timing" > Dinosaur-Subtitles-Hindi.srt. Then English with Dinosaur-Subtitles-English.srt.
• Chapters: they come from the timestamps in the description (the first must be 0:00, which it is).
• Altered or synthetic content: YES (3D animation and a synthetic narration voice).
• Audience: "No, it's not made for kids". Language: Hindi. Category: Education.
• End screen: add the Sahara and Krakatoa documentaries and a Subscribe element over the last 20 seconds.
"""
open(f'{OUT}/Dinosaur-Hindi-Title-Description.txt', 'w').write(txt)
print(CH)
