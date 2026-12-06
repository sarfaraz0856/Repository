# Learn Vexa – MS Word Complete Course · Video 01 (Full)

**Microsoft Word Complete Basics for Beginners** — about 17:48, 1920×1080, 30 fps, -16 LUFS.

The video file `LearnVexa_MSWord_EP01_FULL.mp4` is in this folder.

## What's here

| File | Contents |
|---|---|
| `LearnVexa_MSWord_EP01_FULL.mp4` | Final video. No subtitles, as requested. |
| `youtube_chapters.txt` | YouTube chapters. Paste them into the description. |
| `voice_script_devanagari.txt` | Narration script, one line per beat. |
| `narration_hinglish_roman.txt` | The same script in roman Hinglish. |
| `voice_lines/` | Final voice-clone wav for each of the 170 beats. |
| `voice_qc_report.tsv` | QC for each line: speaker similarity and Whisper transcript. |
| `source/` | Remotion sources (`src2/`) and the voice/mix scripts. |

## Upload note

The narration uses the creator's own voice clone (Chatterbox Multilingual). When you upload, set the YouTube option **"Altered or synthetic content" = Yes**.

## Audio fix (v2)

The first version had two voice problems:

1. **Noise bursts.** About 25 voice-clone lines had bursts of "shhh" static noise (0.3–1.5 s). About 40 lines had a low hum in pauses or at the end of the line.
2. **Pumping.** Mouse-click and keyboard sounds were too loud, so the final limiter ducked the voice on every click.

What changed:

- The noise and hum were replaced with silence of the same length, so video timing is unchanged.
- Lines `i4` and `pp6` were regenerated with the same voice clone, because a word inside them had turned into noise.
- Voice and SFX are now limited separately and gently. Loudness is -16 LUFS, true peak -1.5 dBTP.

Scripts are in `source/audio_fix/`.

## v3: save as PDF with Save As

In the final project, the PDF is no longer made with File → Export → Create PDF. The video now shows:

1. File → Save As → Browse.
2. In *Save as type*, choose **PDF (\*.pdf)**.
3. *Optimize for*: Standard (good for both print and online).
4. Tick *Open file after publishing*.
5. Click Save. The PDF opens.

A card at the end explains the difference: the Word file (.docx) stays the same and is where you make edits; the PDF is a separate file for sharing and printing. To change the PDF, edit the .docx and use Save As → PDF again.

Six new or replaced voice lines (`pp11`, `pp11b`, `pp11c`, `pp11d`, `pp13`, `pp14`) were made with the same clone and cleaned the same way.

Only the part from 16:20 onward was re-rendered. The earlier footage is unchanged.
