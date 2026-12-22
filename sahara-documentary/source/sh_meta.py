# Sahara upload text: title options, description with chapter timestamps, tags, pinned comment, upload notes.
import sys, json
OUT = sys.argv[1]; T = json.load(open(f'{OUT}/timing.json'))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in T['chapters'])
tot = T['total']
txt = f"""SAHARA: The Desert That Was Once Green | Full Documentary in Hindi
==================================================================

TITLE (pick one)
----------------
1. Sahara Registan Kabhi Hara-Bhara Tha! | 7,000 Saal Pehle Yahan Jheelein Aur Nadiyan Thi – Full Documentary (Hindi)   <- recommended
2. Sahara Ka Raaz: Registan Ke Neeche Dabi Nadiyan, Jheelein Aur Whale | Hindi Documentary
3. Jab Sahara Mein Dariyai Ghode Rehte The | Green Sahara Ki Poori Kahani (Hindi)


DESCRIPTION
-----------
सहारा, दुनिया का सबसे बड़ा गर्म रेगिस्तान। लेकिन सिर्फ़ 7,000 साल पहले यहाँ रेत नहीं थी। यहाँ झीलें थीं, नदियाँ थीं, घास के मैदान थे, और दरियाई घोड़े थे। गुफाओं की दीवारों पर आज भी तैरते हुए इंसानों के चित्र बने हैं। यह डॉक्यूमेंट्री बताती है कि हरा-भरा सहारा रेगिस्तान कैसे बना, और वह फिर से हरा क्यों होगा।

The Sahara is the largest hot desert on Earth: 9.2 million square kilometres of sand and rock. Yet only a few thousand years ago it was green, with lakes, rivers, grasslands, hippos and people who painted swimmers on cave walls. This {mmss(tot)}-minute documentary, narrated in Hindi, tells the whole story:
- how big the Sahara really is, and why only a quarter of it is sand
- the Cave of Swimmers and the rock art of Tassili n'Ajjer
- the African Humid Period and Lake Mega-Chad, a lake about the size of the Caspian Sea
- the Stone Age cemetery of Gobero
- the wobble of the Earth's axis and the monsoon that turned the desert green
- how the rain stopped, and how people moved towards the Nile
- buried rivers found by radar, fossil water, and whale skeletons in the desert
- the camel caravans, salt, gold and Mansa Musa
- the dust that crosses the Atlantic and feeds the Amazon
- the growing desert, the Great Green Wall, and why the Sahara will be green again

Animated maps and infographics: the size of the Sahara, Lake Mega-Chad, the Earth's wobble, the monsoon, the timeline, and the dust route to the Amazon.

A cinematic reconstruction (3D animation). Narration in Hindi. Hindi and English subtitles are available.
Where scientists are still debating a point, the narration says "माना जाता है" (it is thought).

Hindi voice base: Piper "pratham" (CC BY-NC-SA 4.0).

CHAPTERS
{CH}

#Sahara #GreenSahara #HistoryInHindi #Documentary #Desert #Africa


TAGS
----
sahara, sahara desert, sahara desert in hindi, sahara registan, green sahara, sahara documentary hindi, african humid period, lake mega chad, cave of swimmers, tassili n'ajjer, gobero, wadi al hitan, mansa musa, sahara dust amazon, great green wall, registan ka itihaas, history in hindi, hindi documentary, science documentary hindi


PINNED COMMENT
--------------
सहारा 200 से ज़्यादा बार हरा हो चुका है, और फिर होगा! आपको इस वीडियो की कौन सी बात सबसे हैरान करने वाली लगी? कमेंट में बताइए 👇 क्राकाटोआ, टाइटैनिक और चेर्नोबिल की डॉक्यूमेंट्री भी चैनल पर देखिए।


UPLOAD SETTINGS
---------------
• Video: Sahara-Documentary-Hindi-1080p.mp4
• Thumbnail: Sahara-Documentary-Thumbnail-A.jpg (recommended). B and C are for an A/B test ("Test & compare" in YouTube Studio).
• Subtitles: YouTube Studio > Subtitles > Add language > Hindi > Upload file > "With timing" > Sahara-Subtitles-Hindi.srt. Then English with Sahara-Subtitles-English.srt.
• Chapters: they come from the timestamps in the description (the first must be 0:00, which it is).
• Altered or synthetic content: YES (3D animation and a synthetic narration voice).
• Audience: "No, it's not made for kids". Language: Hindi. Category: Education.
• End screen: add the Krakatoa, Titanic and Chernobyl documentaries and a Subscribe element over the last 20 seconds.
"""
open(f'{OUT}/Sahara-Hindi-Title-Description.txt', 'w').write(txt)
print(CH)
