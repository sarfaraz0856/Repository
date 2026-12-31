# MH370 upload text: title options, description with chapter timestamps, tags, pinned comment, upload notes.
import sys, json
OUT = sys.argv[1]; T = json.load(open(f'{OUT}/timing.json'))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in T['chapters'])
tot = T['total']
txt = f"""MH370: THE PLANE THAT VANISHED | Full Documentary in Hindi
==========================================================

TITLE (pick one)
----------------
1. MH370 Ka Rahasya | 239 Log, Ek Vimaan, Aur 12 Saal Se Koi Jawab Nahin – Full Documentary (Hindi)   <- recommended
2. MH370 Aakhir Gaya Kahan? | Satellite Ke 7 Suraag Aur Sabse Badi Khoj Ki Poori Kahani (Hindi)
3. Us Raat Kya Hua Tha? | Malaysia Airlines Flight MH370 – Hindi Documentary


DESCRIPTION
-----------
8 मार्च 2014 की रात, मलेशिया एयरलाइंस की उड़ान MH370, 239 लोगों को लेकर कुआलालंपुर से बीजिंग के लिए निकली। 40 मिनट बाद वह रडार की स्क्रीन से ग़ायब हो गई। 12 साल बाद भी विमान नहीं मिला है। इस डॉक्यूमेंट्री में, आसान हिंदी में, एक-एक क़दम समझिए: उस रात क्या हुआ, सैटेलाइट के "हैंडशेक" से रास्ता कैसे निकाला गया, खोज कहाँ-कहाँ हुई, मलबा क्या बताता है, और अब तक हम क्या जानते हैं और क्या नहीं।

On 8 March 2014, Malaysia Airlines flight MH370 left Kuala Lumpur for Beijing with 239 people on board, and disappeared from radar about 40 minutes later. This {mmss(tot)}-minute documentary, narrated in Hindi, explains step by step:
- the flight, the aircraft and the last words from the cockpit (01:19)
- how aircraft are tracked: radio, transponder and automatic reports
- the turn back seen by military radar, and the last radar contact at 02:22
- the hours of confusion on the ground, and the search in the wrong sea
- the satellite "handshakes" and how seven arcs were drawn from them
- why the aircraft is believed to have flown south until its fuel ran out
- the sea-floor searches of 2014–2017, 2018 and 2025–2026
- the flaperon found on Réunion island and what the debris tells us
- the possibilities investigators have considered, and why none is proven
- the 2018 final report: cause undetermined
- how flight tracking rules changed afterwards

Animated maps: the planned route, the turn back, the handshake, the seven arcs, the search areas and the drift of the debris.

A note on accuracy and respect: 239 people were lost and their families are still waiting. This film blames no one. Where the cause is unknown, the narration says so; the possibilities are presented only as possibilities. Main sources: the Malaysian safety investigation report (July 2018), the Australian Transport Safety Bureau search reports, and public statements about the 2025–2026 search. The December 2026 resumption of the search is described as reported, not officially confirmed.

A cinematic reconstruction (3D animation, not real footage). The aircraft shown carries a generic livery. Narration in Hindi. Hindi and English subtitles are available.

Hindi voice base: Piper "pratham" (CC BY-NC-SA 4.0). Map coastlines: Natural Earth (public domain).

CHAPTERS
{CH}

#MH370 #Aviation #Mystery #HistoryInHindi #Documentary


TAGS
----
mh370, mh370 documentary hindi, mh370 ka rahasya, malaysia airlines flight 370, mh370 kahan gaya, missing plane, lapata vimaan, mh370 search 2026, ocean infinity, inmarsat handshake, seventh arc, flaperon reunion, boeing 777, aviation mystery hindi, air crash investigation hindi, hindi documentary, itihaas ke saaye


PINNED COMMENT
--------------
239 परिवार आज भी जवाब का इंतज़ार कर रहे हैं। आपको क्या लगता है, क्या नई खोज में विमान मिल पाएगा? अपनी राय लिखिए, पर कृपया किसी पर बिना सबूत के इल्ज़ाम न लगाएँ।


UPLOAD SETTINGS
---------------
• Video: MH370-Documentary-Hindi-1080p.mp4
• Thumbnail: MH370-Documentary-Thumbnail-A.jpg (recommended). B and C are for an A/B test ("Test & compare" in YouTube Studio).
• Subtitles: YouTube Studio > Subtitles > Add language > Hindi > Upload file > "With timing" > MH370-Subtitles-Hindi.srt. Then English with MH370-Subtitles-English.srt.
• Chapters: they come from the timestamps in the description (the first must be 0:00, which it is).
• Altered or synthetic content: YES (3D animation and a synthetic narration voice).
• Audience: "No, it's not made for kids". Language: Hindi. Category: Education.
• Before uploading: if the aircraft has been found, or the search status has changed, since December 2026, update the description (and consider a pinned note).
• End screen: add the Dinosaur, Sahara and Krakatoa documentaries and a Subscribe element over the last 20 seconds.
"""
open(f'{OUT}/MH370-Hindi-Title-Description.txt', 'w').write(txt)
print(CH)
