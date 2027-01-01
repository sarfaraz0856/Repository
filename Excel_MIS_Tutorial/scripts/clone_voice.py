#!/usr/bin/env python3
"""
Narration in the channel owner's own cloned voice (their Voice Clone Kit).

The kit (kept outside the repository, it holds a recording of their voice):
  voice_reference.wav  14 s clean clip of the owner's voice
  make_voice.py        Chatterbox Multilingual (Resemble AI, MIT), exact settings
The kit's script is run unchanged; this file only prepares its input and checks
its output.

  python3 scripts/clone_voice.py text  KIT/script.txt   one Devanagari line per beat
  python3 scripts/clone_voice.py chunks KIT/chunks.json the same lines cut into the kit's chunks
                                                        (input of scripts/clone_chunks.py)
  python3 scripts/clone_voice.py slots KIT/slots.json   speech slot and room per line in the video
  (cbx venv) python KIT/make_voice.py --ref KIT/voice_reference.wav --text KIT/script.txt --out KIT/voice_out --takes 3
  python3 scripts/clone_voice.py check KIT/voice_out    durations vs the video's speech slots

build_video.py picks the lines up with MIS_VOICE_DIR=KIT/voice_out (see voice_mode there).
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

# The kit's text rule: every word in Devanagari. pronunciation.py leaves these in Latin
# for Kokoro (it misread "रोज़" as "daily"); Chatterbox reads the Devanagari fine.
CLONE_WORDS = {"Sales": "सेल्स", "Rows": "रोज़", "rows": "रोज़"}


# Lines rewritten for the cloned voice.
#  * Kokoro needed English numbers ("थ्री लाख ..."); Chatterbox reads Hindi amounts cleanly.
#  * Cell and row references stay English ("ए टू", "आई वन एटी टू"), as the owner asked.
#  * 22, 28, 58: plainer office wording the owner asked for ("डैशबोर्ड शीट पर", no "लपेट दिया").
#  * 2, 4, 6, 18, 26, 36, 63: the voice kept slurring one phrase in every take ("ड्रैग एंड ड्रॉप",
#    "ट्रांज़ैक्शन्स", "पिवट टेबल्स, चार्ट्स और स्लाइसर्स", a lone "एम आई एस"), so the sentence says the
#    same thing in easier words.
CLONE_LINES = {
    2: "आज हम बनाएंगे एक कम्प्लीट और प्रोफ़ेशनल, सेल्स एम आई एस रिपोर्ट, बिल्कुल उसी तरह, "
       "जैसे कंपनीज़ में एम आई एस एग्ज़ीक्यूटिव्स बनाते हैं।",
    4: "इस वीडियो के एंड तक आपके पास होगा एक लाइव डैशबोर्ड, के पी आईज़, रीजन और प्रोडक्ट एनालिसिस, "
       "और साथ में पिवट टेबल, चार्ट और स्लाइसर।",
    63: "एक्सेल टेबल, स्ट्रक्चर्ड रेफ़रेंस फ़ॉर्मूला, सम इफ़्स और काउंट इफ़्स फ़ॉर्मूला, के पी आईज़, रीजन और प्रोडक्ट एनालिसिस, "
        "और साथ में पिवट टेबल, चार्ट और स्लाइसर।",
    # the same formula, with the commas placed so that no piece starts on the lone word "ऐट";
    # "ब्रैकेट्स क्लोज़" came out slurred in every take, "क्लोज़ ब्रैकेट" does not
    18: "एच थ्री सेल में टाइप कीजिए, इक्वल्स, ब्रैकेट, ऐट, क्यू टी वाई, क्लोज़ ब्रैकेट, स्टार, फिर ब्रैकेट ऐट, "
        "ब्रैकेट यूनिट प्राइस, और दो बार क्लोज़ ब्रैकेट।",
    6: "सबसे पहले डेटा को समझते हैं। यह रॉ डेटा शीट है, और इसमें अक्टूबर दो हज़ार छब्बीस की, कुल एक सौ अस्सी इनवॉइस हैं।",
    26: "दूसरा, टोटल ऑर्डर्स। क्योंकि एक रो एक यूनीक इनवॉइस है, हम काउंट इफ़्स से अक्टूबर के नॉन ब्लैंक इनवॉइसेज़ गिनते हैं। "
        "टोटल आता है, एक सौ अस्सी।",
    36: "फ़ॉर्मूलाज़ के साथ साथ, अब पिवट टेबल भी सीखते हैं, जिससे समरी तुरंत बन जाती है।",
    10: "एक यूज़फ़ुल शॉर्टकट, कंट्रोल और डाउन ऐरो दबाइए। कर्सर सीधा आख़िरी रो, यानी रो नंबर वन एटी टू पर पहुंच जाता है। "
        "मतलब हेडर के नीचे कुल एक सौ अस्सी डेटा रोज़।",
    14: "क्रिएट टेबल बॉक्स में रेंज अपने आप आ गई, ए टू से आई वन एटी टू तक। ध्यान रखिए, "
        "माई टेबल हैज़ हेडर्स टिक होना चाहिए। फिर ओके दबाइए।",
    21: "चेक कर लीजिए, रो थ्री में पचपन गुणा एक सौ बीस, बराबर छह हज़ार छह सौ। और पूरा कॉलम सिलेक्ट करें, "
        "तो स्टेटस बार में सम दिखता है, चौदह लाख अट्ठाईस हज़ार एक सौ नब्बे।",
    22: "अब आते हैं डैशबोर्ड शीट पर। सबसे पहले, के पी आई कार्ड्स। याद रखिए, फ़ाइनल वैल्यूज़ हम कभी हाथ से टाइप नहीं करते।",
    27: "तीसरा, टोटल यूनिट्स सोल्ड। वही डेट कंडीशन, लेकिन क्वांटिटी का सम इफ़्स। रिज़ल्ट, ग्यारह हज़ार आठ सौ चौंतीस यूनिट्स।",
    28: "चौथा, एवरेज सेल्स पर ऑर्डर। टोटल सेल्स को टोटल ऑर्डर्स से डिवाइड किया। साथ में इफ़ एरर फ़ंक्शन लगाया, "
        "ताकि ऑर्डर्स ज़ीरो होने पर एरर न आए। रिज़ल्ट, लगभग सात हज़ार नौ सौ चौंतीस।",
    29: "पांचवां, पेंडिंग सेल्स अमाउंट। इसमें सम इफ़्स की एक एक्स्ट्रा कंडीशन है, पेमेंट स्टेटस, पेंडिंग। "
        "पेंडिंग सेल्स अमाउंट है, तीन लाख, बहत्तर हज़ार, नौ सौ पचासी।",
    33: "ईस्ट, तीन लाख इक्यावन हज़ार तीस। वेस्ट, तीन लाख तिरासी हज़ार छह सौ पचहत्तर, यह सबसे स्ट्रॉन्ग रीजन है। "
        "नॉर्थ, तीन लाख पचपन हज़ार एक सौ तीस। और साउथ, तीन लाख अड़तीस हज़ार तीन सौ पचपन।",
    58: "अगर रॉ डेटा में नई रो ऐड होती है, तो टेबल होने की वजह से सम इफ़्स और काउंट इफ़्स उसे अपने आप शामिल कर लेते हैं।",
}

CHUNK_MIN_CHARS = 26


def kit_chunks(text):
    """The kit's own chunks() (make_voice.py), copied: it speaks a line chunk by chunk. Writing one
    chunk per script line gives the same audio pieces, but each can be checked and re-taken alone."""
    parts = [p.strip() for p in re.split(r'(?<=[,।?!])\s+', text) if p.strip()]
    out, cur = [], ''
    for p in parts:
        cur = f'{cur} {p}'.strip()
        if len(cur) >= CHUNK_MIN_CHARS:
            out.append(cur); cur = ''
    if cur:
        if out and len(cur) < 15: out[-1] += ' ' + cur
        else: out.append(cur)
    return out


def clone_text(tts):
    import pronunciation
    t = pronunciation.apply(tts)
    for en, dev in CLONE_WORDS.items():
        t = re.sub(rf"\b{en}\b", dev, t)
    t = t.replace(" — ", ", ").replace("—", ", ")          # dash pauses -> commas (kit rule)
    t = re.sub(r"(?<=\S)-(?=\S)", " ", t)                 # "दो-तीन" -> "दो तीन"
    t = re.sub(r",\s*,", ",", t)
    t = re.sub(r"\s+", " ", t).strip()
    assert not re.search(r"[A-Za-z]", t), t
    return t


def lines():
    import build_video as bv
    return [CLONE_LINES.get(i) or clone_text(b["tts"]) for i, b in enumerate(bv.BEATS, 1)]


if __name__ == "__main__":
    cmd, path = sys.argv[1], sys.argv[2]
    if cmd == "text":
        ls = lines()
        open(path, "w", encoding="utf-8").write("\n".join(ls) + "\n")
        print(f"{path}: {len(ls)} lines, {sum(map(len, ls))} chars")
    elif cmd == "chunks":
        import json
        out = []
        for beat, line in enumerate(lines(), 1):
            cs = kit_chunks(line)
            for c in cs:
                assert kit_chunks(c) == [c], c
            for k, c in enumerate(cs):
                # the kit's pauses: 0.14 s between chunks, 0.30 s after a sentence
                gap = 0 if k == len(cs) - 1 else (0.30 if c[-1] in "।?!" else 0.14)
                out.append(dict(beat=beat, idx=k, text=c, gap=gap))
        json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print(f"{path}: {len(out)} chunks in {beat} lines")
    elif cmd == "slots":
        import json
        import build_video as bv
        json.dump(bv.speech_slots(), open(path, "w"))
        print(path)
    elif cmd == "check":
        import build_video as bv
        import soundfile as sf
        slots = bv.speech_slots()
        for i, (sp, room) in enumerate(slots, 1):
            f = f"{path}/line_{i:03d}.wav"
            if not os.path.exists(f):
                print(f"{i:2d}  missing")
                continue
            d = sf.info(f).duration
            tempo = max(1.0, d / room)
            flag = "  <-- needs speed-up" if tempo > 1.0 else ""
            print(f"{i:2d}  clone {d:5.2f}s  slot {sp:5.2f}s  room {room:5.2f}s  tempo {tempo:.3f}{flag}")
