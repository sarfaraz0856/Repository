# Learn Vexa – MS Word Complete Course · Video 03 (Full)

**Cover Letter & Job Application in MS Word** — about 5:36, 1920×1080, 30 fps, -16 LUFS.

The video file `LearnVexa_MSWord_EP03_FULL.mp4` is in this folder.

## What the video covers

The video writes a one-page cover letter for **Priya Sharma** (the same person as in the resume video) in a simulated Word window, then turns it into a job application. It covers:

1. What a cover letter is, and the standard letter format (7 parts).
2. Blank document; margins left on Normal.
3. Name and contact details: bold, size 16, No Spacing style, bottom border for a letterhead look.
4. Date inserted with Insert → Date & Time (shortcut Alt+Shift+D).
5. The company's address, with Shift+Enter for a new line without extra space.
6. Subject line, bold and underlined (Ctrl+B, Ctrl+U).
7. Greeting.
8. Body in three short paragraphs: which post, your skills, resume attached and thank you.
9. Justify (Ctrl+J) and line spacing 1.15.
10. Closing, space for the signature, name, and Enclosure.
11. Spelling check with Review → Spelling & Grammar (F7).
12. Save as .docx, then Save As → PDF.
13. Reusing the letter for another company with Find and Replace (Ctrl+H, Replace All).
14. Job application format: "Respected Sir/Madam" and a numbered list of enclosures.
15. Tips, recap, and the next video (EP04: Tables – Time Table and Bill).

There are no subtitles. The mouse moves like a person's, with curved paths and small overshoots. The misspelt "oportunity" with a red underline is deliberate; it is the spell-check demo.

## What's here

| File | Contents |
|---|---|
| `LearnVexa_MSWord_EP03_FULL.mp4` | Final video. |
| `youtube_chapters.txt` | YouTube chapters. Paste them into the description. |
| `voice_script_devanagari.txt` | Narration script, one line per beat (63 beats). |
| `narration_hinglish_roman.txt` | The same script in roman Hinglish. |
| `voice_lines/` | Final voice-clone wav for each beat. |
| `voice_qc_report.tsv` | QC for each line: take used for each phrase, speaker similarity, length, number of noise pieces removed, and Whisper large-v3-turbo transcript. |
| `source/` | Remotion sources (`src3/`) and the voice, QC, assembly and mix scripts (`scripts/`). |

## Upload note

The narration uses the creator's own voice clone (Chatterbox Multilingual). When you upload, set the YouTube option **"Altered or synthetic content" = Yes**.

## How the voice was made

The model and settings are the same as in videos 01 and 02. The workflow is new, to stop the noise problems of video 02 at the source:

- **Each phrase is generated on its own** (`source/scripts/gen_chunks.py`). A line is split at commas and full stops into 131 phrases. In video 02 the clone added clicks, static or stray syllables where phrases join; now each phrase is a separate file, so that noise sits at the edge of a file where it can be removed.
- **Each phrase is transcribed** with Whisper large-v3-turbo, with word timings (`asr_chunks.py`).
- **Edges are trimmed to the words** (`asm.py`). Any sound before the first word or after the last word is dropped: 64 pieces in 33 lines. A low hum after the last word is also trimmed (1 line, `gr1`). Pauses between phrases are digital silence.
- **21 phrases were regenerated** with new seeds because a word was slurred or wrong, and the clearest take was chosen by transcript.
- **Two lines were reworded** so the clone could say them clearly: `ja2` ("लगभग" was slurred in every take) and `ja4` ("आईडी" is written "आई डी").
- `rc5` (the like, share, subscribe line) is the same sentence as in video 02 and reuses that clean file.

Checks on the 63 finished lines: transcript compared with the script by hand, a spectrogram of every line viewed by eye, a static scan (2 flags, both the final "फ़" sound of "साफ़" and "प्रूफ़", which is real speech), line loudness within 0.2 dB, speaker similarity 0.91 on average (lowest 0.83, on very short lines).

Whisper often spells English words (cover letter, PDF, Ctrl) in Latin letters, so its transcript does not match the Devanagari script letter for letter. Every line was compared by hand.

## Sound mix

Same soft design as video 02 v4 (`mix_v4.py`, `master4.sh`): keys and clicks are quiet (clicks about -24 dBFS, keys lower and turned down under the voice), no more than about 6 keys a second, no scroll sound, and the effects track is never limited. Loudness is -16 LUFS.

## Final check

The final file was checked after the last render:

- H.264 1920×1080 at 30 fps, 10,074 frames, AAC audio, 335.9 s (5:36). The whole file decodes without errors.
- Loudness -16.0 LUFS, loudness range 2.4 LU, peak -1.7 dB.
- No black or frozen stretches. Frames sampled every 4 s were viewed on contact sheets.
- Every voice line sits unchanged in the voice track (63 of 63 match the checked files).
- Each line was transcribed again from the final mix, with music and effects on, and compared with the clean-line transcript. One line (`bd2`) came back half-transcribed from a short cut; a wider cut of the same mix gave the full sentence, and voice level there is normal.
- Two labels in the Find and Replace step covered part of the company name. They were moved and the video was rendered again.

What remains: the clone keeps a slight accent on a few words (for example "एनक्लोज़र" can sound close to "एन्क्रोज़र", and "टैब" close to "टैप"). These are intelligible and were left as they are. All audio checks were done by transcript, spectrogram and measurement, not by ear, so one listen before upload is recommended.

To rebuild: `gen_chunks.py` → `asr_chunks.py` → `asm.py` → `final.sh` (timeline → SFX → mix → master), then render `src3` and mux.
