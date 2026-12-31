# Learn Vexa – MS Word Complete Course · Video 02 (Full)

**Professional Resume in MS Word, Step by Step** — about 8:29, 1920×1080, 30 fps, -16 LUFS.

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
| `voice_lines/` | Final cleaned voice-clone wav for each beat (v4). |
| `voice_qc_report.tsv` | QC for each line: final take, speaker similarity, length before and after cleanup, muted regions, and Whisper large-v3-turbo transcript. |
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

## Full QC (v3): voice glitches removed, dead air cut

The v2 fix only treated the typing sound effect. A full check of the picture and the sound found that the remaining irritating sounds came from the voice clone itself: at the joins between phrases it sometimes adds a click, a short burst of static, a buzzing tone, or a stray syllable. These sat in the pauses and at the ends of lines.

What was checked:

- **Picture:** contact sheets of the whole video, one frame every few seconds. No visual defects. The misspelt "Comunication" with a red underline is deliberate; it is the spell-check demo.
- **Words:** all 98 lines transcribed with Whisper large-v3-turbo and compared with the script.
- **Noise:** a spectrogram of every line, viewed by eye, plus an automatic scan for static bursts and clipping.
- **File:** resolution, frame rate, duration, loudness and peak.

What was found and fixed:

- **16 lines replaced.** Ten were switched to a cleaner existing take and six were regenerated with new seeds (`ph2`, `ed5`, `fh2`, `ph5`, `rc3`, `nm1`). These had a wrong or extra word, static, or clipping. The worst were in v2 at about 3:02 (`hl4`), 6:17 (`fh2`), 7:08 (`ph2`), 8:03 (`sv2`) and 9:15 (`rc3`).
- **About 55 lines cleaned.** Clicks, static and buzz in pauses and line endings were muted with short fades (`source/scripts/clean.py`, regions in `edits.json`). No speech was cut; the transcripts before and after match.
- **Dead air removed.** Silent stretches of 2–3.5 s inside and after lines were shortened to 0.5 s. The video was re-timed and re-rendered to the new voice, so it is now 8:28 instead of 9:36. The chapter times in `youtube_chapters.txt` are new.

Result after cleanup: the static and clipping scan flags 0 of 98 lines, line-to-line loudness varies by about 0.3 dB, and speaker similarity averages 0.91. The final mix is -16 LUFS.

Final file check (`source/scripts/finalqc.sh`): H.264 1920×1080 at 30 fps, 508.47 s, -15.8 LUFS, peak -1.6 dBFS, no clipped samples, no dropouts, no black or frozen frames, and the whole file decodes without errors. The limiter adds no measurable distortion to the voice.

What remains: the clone has a slight accent on a few words (for example "टैब" can sound close to "टैप"). These are intelligible and were left as they are.

To rebuild v3 from the takes: run `source/scripts/clean.py`, then `source/scripts/final3.sh` (timeline → SFX → mix → master), then render and mux.

## Final audit (v4): softer sound effects, 11 lines improved

A second full audit of v3, with the sound checked first.

What was checked:

- **Sound effects:** a spectrogram of the whole mix, viewed by eye, and the level of every key, click and whoosh measured on the effects track.
- **Words:** every one of the 98 lines cut out of the final mix, transcribed with Whisper large-v3-turbo and compared with the script and with the clean voice lines.
- **Cleanup:** every muted region compared with the word timings, to find any place where the cleanup removed speech.
- **Picture and file:** contact sheets of the whole video, resolution, frame rate, loudness, peak, decode, black and frozen frames.

What was found and fixed:

- **Sound effects were still too loud.** In v3 every key and click reached the limiter and came out at the same level (about -16.5 dBFS), so the "quieter under the voice" rule from v2 had no effect. In v4 (`source/scripts/mix_v4.py`, `master4.sh`) keys are about -35 dBFS under the voice and -27 dBFS in pauses, clicks about -26 and -22 dBFS, and the effects track is never limited.
- **Scroll sound removed.** A fast ratchet sound (16 ticks a second) played while the page scrolled at about 5:57–6:05.
- **One clipped word restored.** In `td1` the v3 cleanup removed the first sound of "ऊपर". The mute now covers only the noise in the pause.
- **10 lines replaced with clearer takes** (`t1`, `td3`, `tr3`, `tr4`, `tp5`, `fh7`, `ph2`, `hl3`, `dc2`, and `fc1`). Each had one slurred word in v3, for example "मिलते", "मत", "करते ही", "लिखिए", "भेजने", "क्लिक", "चौड़ाई", "ऊपर". Three new seeds were generated for each line and the clearest take was kept.
- **One line reworded.** In `fc1` the clone could not say "लगभग" clearly in any take, so the line is now "रिज़्यूमे तैयार हो चुका है। अब एक बार पूरा पेज चेक करते हैं।"

Result: 0 of 98 lines flagged by the static scan, line loudness varies by 0.2 dB, speaker similarity of the new lines is 0.88–0.93. The video was re-timed and re-rendered; it is 8:29 long and the chapter times in `youtube_chapters.txt` are updated.

Final file check: H.264 1920×1080 at 30 fps, 509.05 s, -15.8 LUFS, peak -1.7 dBFS, no black or frozen frames, and the whole file decodes without errors. The final limiter never engages (the mix peaks below its threshold).

What remains: `nm2` says "साफ़" with a soft final consonant, and a few English words keep a slight accent. These are intelligible and were left as they are. All audio checks were done by transcript, spectrogram and measurement, not by ear, so one listen before upload is still recommended.

To rebuild v4 from the takes: run `source/scripts/clean.py`, then `source/scripts/final4.sh`, then render and mux.
