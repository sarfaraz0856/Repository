# Preferences (Excel YouTube videos)

- YouTube tags in the SEO package: keep the total tag text at about 410 characters (not the full 500 limit).
- Background music: keep it soft and steady (medium) but clearly audible: about 7 dB below the voice (music-only parts around -24 dB RMS; music volume ~1.25 with gentle sidechain ratio 1.4). It must not get louder during zoom in/out, card/screen changes or pauses; keep whoosh/transition sounds quiet.
- Do not burn subtitles into videos (full videos and Shorts). Give subtitles as separate .srt files.
- Use SEO-friendly file names for every delivered file (video, thumbnail, .srt, title/description/tags .txt): lowercase, hyphenated keywords (e.g. excel-marksheet-pass-fail-formula-hindi.mp4).
- Shorts: start each Short at #1 (it is a standalone video); add a short spoken intro about the topic and end with a call to watch the full video (link below).
- Shorts: show the thumbnail/intro card only for the first 1.3 seconds (fade out 1.0–1.3 s), then the real video screen (voice intro continues over the video).
- Give title, description and tags together in ONE .txt file (e.g. <seo-name>-title-description-tags.txt). Each zip contains everything: video, thumbnail, .srt and that one .txt.
- Brother-voice (F5) lines: avoid commas mid-phrase (they cause stalls); do not start a line with "तो" (F5 often repeats it: "तो तो"), start with "अब/और/फिर" instead; generate several takes and pick by ASR + internal pause check; always run timestamped ASR on the FINAL full video audio before delivering, to catch repeated words.
- Do NOT say in the video narration that we are using / making it in Microsoft 365 (no "Microsoft 365" mention in the voice).
- English dub zip: always include English subtitles (.srt in English) along with the dub WAV, thumbnail and text.
- Long (full) videos: the normal Hindi zip must include THREE subtitle files: -hindi.srt (Devanagari), -hinglish.srt (Roman Hindi) and -english.srt.
- Mouse cursor in videos must look like a real human is using it, never robotic straight lines: curved/arched paths, speed that starts slow, speeds up and slows down near the target, a small overshoot then correction, tiny idle drift/jitter while waiting, a short pause before each click, and click points slightly off-centre (not always the exact middle of a cell/button).
- No mouse-click / keyboard-typing sound effects ("kat kat" sounds) in videos: keep only voice + soft music (set the SFX track weight to 0).
- English narration in the brother's voice: generate it directly with the F5 Hindi model by writing the English words in Devanagari (e.g. "नाउ प्रेस कंट्रोल प्लस टी"), not Kokoro + Seed-VC conversion (that sounds robotic). Check takes with English ASR.
- All on-screen text in videos (cards, typed text, messages, labels) must be in English; only the narration is Hindi.
- Excel screen recreation must look like real Microsoft 365 Excel: proper title bar, tabs (File, Home, Insert...), ribbon groups with real-style colour icons and correct button labels (Segoe-style font).
