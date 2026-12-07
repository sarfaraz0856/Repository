# Brother voice clone (Chatterbox Multilingual, Hindi)

Voice files (MP3/WAV) are not committed: never commit voice recordings.

- Source: 40 s Quran recitation recording (melodic, high pitch), so the clone sounds higher and more sing-song than normal speech.
- Reference: first 12 s of the recording (mono 24 kHz, highpass 70 Hz, loudnorm -20).
- Generator: `youtube-production-kit/voice-clone/gen_verified.py` (branch ccr-7d9641dd-7v86ah), same settings.
- Test result: all 3 lines transcribed correctly; speaker similarity to the full recording about 0.70.
- For a better clone: 20-30 s of normal speech in a quiet room.

## Surah Al-Ikhlas (Arabic)
- `gen_ar.py`: Arabic lines in the cloned voice (Chatterbox `language_id='ar'`); makes N takes per line and picks by Whisper (Arabic) text match + speaker similarity.
- Picked takes: ayah 1 take 4, ayah 2 take 0, ayah 3 take 7, ayah 4 take 3 (10 takes for ayat 1 and 3, 6 for 2 and 4).
- Speaker similarity of the picks: 0.86, 0.83, 0.81, 0.81 (Arabic matches the reference better than Hindi, about 0.70).
- Final file (not committed): 17.5 s, 0.8 s gap between ayat, -16 LUFS. Whisper reads all four ayat correctly.
- Read aloud as plain speech, not tajweed/melodic recitation.
