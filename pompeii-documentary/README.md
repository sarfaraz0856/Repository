# Pompeii 79 AD – Hindi documentary

A film for Itihaas Ke Saaye, made the same way as the Titanic, Chernobyl, Bhopal and Fukushima films. It has 3D animation (three.js), English captions, a synthesised score and Hindi narration in the cloned voice. It runs about 12 minutes: a cold open, the language demo and 14 chapters.

- [`script/Pompeii-Script-Hindi.md`](script/Pompeii-Script-Hindi.md): the Hindi narration and the shots for every chapter.
- After the cold open, an 11-second demo (`source/pm_dub.py`) shows how to switch the audio language: mouse clicks on a computer and taps on a phone, Settings > Audio track > language, with short narration in time with each click ([`preview/Pompeii-Language-Guide.jpg`](preview/Pompeii-Language-Guide.jpg)).
- [`youtube/`](youtube): the thumbnails (A, B, C), the Hindi and English subtitles (SRT), and the title, description, tags, pinned comment and upload settings. The videos are too large for the repo and are delivered separately.
- [`source/`](source): the shot code (`web/pomp*.js`, `web/lib/pmprops.js`, `web/lib/pompeii.js`; `web/lib/volume.js` is the shared volume renderer with the new `shScale` option). It also holds the render queue (`pm_queue.sh`, `pm_all.sh`), the narration pipeline (`pm_narr.sh`), the chapter cutter (`pm_cut.py`), the language guide (`pm_howto.py`), and the kit scripts (`pm_kit.py`, `pm_meta.py`, `pm_thumbs.py`).

To publish the dub, turn on auto-dubbing (YouTube Studio > Languages) or upload dubbed audio tracks; the "Audio track" menu only appears when the video has more than one.

## English and Arabic dubs

`source/dub/` builds the two extra audio tracks (WAV, 12:04, the same length as the film): the English lines (`source/pm_en.json`) and the vocalised Arabic lines (`source/dub/pm_ar_lines.py`) are spoken by Piper (en_US-ryan-high, ar_JO-kareem-medium), turned into the narrator's voice with FreeVC, and mixed over each chapter's score, starting where the Hindi lines start. Upload them in YouTube Studio > Languages as the English and Arabic audio tracks. `youtube/Pompeii-Subtitles-Arabic.srt` follows the Arabic dub's timing.
