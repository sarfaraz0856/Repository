TITANIC v2 – VOICE CLONE KIT  (वॉइस क्लोन किट)
==============================================
Is kit me documentary wali aawaz ke saaf samples hain: music nahi, effects nahi, sirf narration.

00-Reference-Voice/     Channel-Voice-Reference.wav (4 min 20 s). Yahi asli "voice identity" hai.
01-Hindi/               1 min, 3 min, 10 min samples + transcript, aur All-Lines-Clips (194 lines, 15 min, metadata.csv)
02-English … 05-Spanish 1 min aur 3 min samples + transcript, har dub language ke liye
06-Recipe-Same-Voice/   make_voice.py + SETTINGS.txt: bilkul wahi chain (Piper -> FreeVC -> EQ), naya text bolwane ke liye

A) Kisi voice-clone website/app par (ElevenLabs, etc.)
   - Instant / quick clone: 01-Hindi/Hindi-Voice-Sample-1min.wav ya 3min.wav upload karein. 3 min se zyada fayda nahi hota.
   - Professional clone / training (30 min tak lete hain): 10min.wav + All-Lines-Clips/wavs/ sab upload karein.
     Agar text maange to transcript .txt ya metadata.csv (file|text) use karein.
   - Doosri language ki aawaz chahiye to usi language ka sample upload karein (02…05).
   - Voice settings: thoda stable / low "style exaggeration", speed normal. Documentary tone: calm, deep, measured.

B) Doosre Claude Code session / computer par bilkul same aawaz (offline)
   1. Ye poora folder copy karein.
   2. pip install "piper-tts>=1.3" numpy scipy coqui-tts ; ffmpeg install hona chahiye.
   3. SETTINGS.txt me diye link se Piper model download karke 06-Recipe-Same-Voice/models/ me rakhein.
   4. python 06-Recipe-Same-Voice/make_voice.py hi "नमस्ते दोस्तों। | आज की कहानी टाइटैनिक की है।" out.wav
   Claude Code ko bas itna bolein: "Titanic-Voice-Clone-Kit ka README aur SETTINGS padhkar isi voice me narration banao."

Samples: WAV, 44.1 kHz, 16-bit, mono, about -18 LUFS, peak -1 dB.
