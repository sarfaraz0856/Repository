# Learn Vexa – MS Word Complete Course · Video 02 (Full)

**Professional Resume in MS Word, Step by Step** — about 9:36, 1920×1080, 30 fps, -16 LUFS.

The video file `LearnVexa_MSWord_EP02_FULL.mp4` is in this folder.

## What the video covers

The video builds a one-page resume for **Priya Sharma**, a fictional B.Com graduate, in a simulated Word window. It covers:

1. What a resume is, and its structure.
2. Ready-made resume templates (File → New → More templates → Resumes and Cover Letters).
3. Page setup: Narrow margins and A4.
4. Name and contact details, using the No Spacing style.
5. A horizontal line made with a paragraph bottom border, plus the `---` + Enter tip.
6. Career objective, justified.
7. An education table (4×4), filled in with Tab.
8. Table Design styles.
9. Skills with custom ➢ bullets.
10. Training and experience.
11. Personal details in a table with no borders.
12. Declaration, with the signature line aligned right (Ctrl+R).
13. Section headings styled once and copied with Format Painter (double-click keeps it on).
14. Photo: insert it, set Wrap Text to Square, drag it to the top right, resize it, and add a picture border.
15. Final check: fix spelling from the right-click menu, then Print Preview (one page).
16. Save as .docx, then Save As → PDF.
17. Resume tips, recap, and the next video (EP03: Cover Letter & Job Application).

There are no subtitles, as requested. The mouse moves like a person's, with curved paths and small overshoots.

## What's here

| File | Contents |
|---|---|
| `LearnVexa_MSWord_EP02_FULL.mp4` | Final video. |
| `youtube_chapters.txt` | YouTube chapters. Paste them into the description. |
| `voice_script_devanagari.txt` | Narration script, one line per beat (98 beats). |
| `narration_hinglish_roman.txt` | The same script in roman Hinglish. |
| `voice_lines/` | Final voice-clone wav for each beat. |
| `voice_qc_report.tsv` | QC for each line: chosen take, speaker similarity, and Whisper transcript. |
| `source/` | Remotion sources (`src2/`) and the voice, QC, cleanup and mix scripts (`scripts/`). |

## Upload note

The narration uses the creator's own voice clone (Chatterbox Multilingual). When you upload, set the YouTube option **"Altered or synthetic content" = Yes**.

## How the voice was made

- Every line was generated twice, with different seeds. Each take was checked with a Whisper transcript and voice similarity, and the better take was kept.
- 16 lines were regenerated with new seeds. Three lines were reworded slightly so the clone could say them clearly:
  - `st3`: Career Objective, Education, Skills, Training.
  - `ps4`: A4 size.
  - `dc1`: Declaration.
- Noise in pauses and at the ends of lines was replaced with silence, so the length stayed the same. Low hum in pauses was gated.
- For 9 lines, this cleanup clipped speech, so the untouched take is used instead.
- Loudness is -16 LUFS, true peak -1.5 dBTP.

Whisper often spells English words (Word, table, PDF) differently from the script, so a transcript match below 0.8 does not always mean an error. Every flagged line was compared by hand.

## Audio fix (v2): crackle during fast typing

In the first version, the sped-up typing sections ("3x/4x Speed") had a crackling, irritating sound under the voice. The cause was the keyboard sound effect, not the voice: it played 20–37 bright clicks per second, which together sounded like static. It was most noticeable around 2:26, 3:25, 4:05, 4:36, 4:57, 5:25 and 5:55.

What changed (`source/scripts/mix_v2.py`):

- Typing clicks are limited to about 7 per second (at least 0.14 s apart).
- The clicks are quieter and low-passed at about 4.5 kHz, so they no longer hiss.
- The clicks are turned down further whenever the voice is speaking.
- The short "whoosh" at each new step is softer and duller.

The voice and the picture are unchanged. Only the audio was remixed and put back on the same video. Loudness is still -16 LUFS.
