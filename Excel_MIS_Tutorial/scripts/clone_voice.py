#!/usr/bin/env python3
"""
Narration in the channel owner's own cloned voice (their Voice Clone Kit).

The kit (kept outside the repository, it holds a recording of their voice):
  voice_reference.wav  14 s clean clip of the owner's voice
  make_voice.py        Chatterbox Multilingual (Resemble AI, MIT), exact settings
The kit's script is run unchanged; this file only prepares its input and checks
its output.

  python3 scripts/clone_voice.py text  KIT/script.txt   one Devanagari line per beat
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


# Lines the cloned voice garbled in the first pass (checked with whisper). Kokoro needed English
# numbers ("थ्री लाख ..."); Chatterbox reads Hindi numbers cleanly, as line 25 showed.
CLONE_LINES = {
    14: "क्रिएट टेबल बॉक्स में रेंज अपने आप आ गई, ए दो से आई एक सौ बयासी तक। ध्यान रखिए, "
        "माई टेबल हैज़ हेडर्स टिक होना चाहिए। फिर ओके दबाइए।",
    28: "चौथा, एवरेज सेल्स पर ऑर्डर। टोटल सेल्स को टोटल ऑर्डर्स से डिवाइड किया, और इफ़ एरर में लपेट दिया, "
        "ताकि कभी ऑर्डर्स ज़ीरो हों, तो एरर न आए। जवाब, लगभग सात हज़ार नौ सौ चौंतीस।",
    29: "पांचवां, पेंडिंग सेल्स अमाउंट। इसमें सम इफ़्स की एक एक्स्ट्रा कंडीशन है, पेमेंट स्टेटस, पेंडिंग। "
        "पेंडिंग सेल्स अमाउंट है, तीन लाख, बहत्तर हज़ार, नौ सौ पचासी।",
    33: "ईस्ट, तीन लाख इक्यावन हज़ार तीस। वेस्ट, तीन लाख तिरासी हज़ार छह सौ पचहत्तर, यह सबसे स्ट्रॉन्ग रीजन है। "
        "नॉर्थ, तीन लाख पचपन हज़ार एक सौ तीस। और साउथ, तीन लाख अड़तीस हज़ार तीन सौ पचपन।",
}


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
