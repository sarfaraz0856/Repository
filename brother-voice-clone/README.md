# Brother voice clone (Chatterbox Multilingual, Hindi)

Voice files (MP3/WAV) are not committed: never commit voice recordings.

- Source: 40 s Quran recitation recording (melodic, high pitch), so the clone sounds higher and more sing-song than normal speech.
- Reference: first 12 s of the recording (mono 24 kHz, highpass 70 Hz, loudnorm -20).
- Generator: `youtube-production-kit/voice-clone/gen_verified.py` (branch ccr-7d9641dd-7v86ah), same settings.
- Test result: all 3 lines transcribed correctly; speaker similarity to the full recording about 0.70.
- For a better clone: 20-30 s of normal speech in a quiet room.
