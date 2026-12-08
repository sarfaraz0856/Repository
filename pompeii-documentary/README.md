# Pompeii 79 AD – Hindi documentary

A film for Itihaas Ke Saaye, made the same way as the Titanic, Chernobyl, Bhopal and Fukushima films. It has 3D animation (three.js), English captions, a synthesised score and Hindi narration in the cloned voice. It runs 12:01: a cold open and 14 chapters.

- [`script/Pompeii-Script-Hindi.md`](script/Pompeii-Script-Hindi.md): the Hindi narration and the shots for every chapter. Chapter 1 opens with a short line that tells viewers how to switch language (Settings > Audio track). The on-screen "भाषा कैसे बदलें?" guide plays with it ([`preview/Pompeii-Language-Guide.jpg`](preview/Pompeii-Language-Guide.jpg)).
- [`youtube/`](youtube): the thumbnails (A, B, C), the Hindi and English subtitles (SRT), and the title, description, tags, pinned comment and upload settings. The videos are too large for the repo and are delivered separately.
- [`source/`](source): the shot code (`web/pomp*.js`, `web/lib/pmprops.js`, `web/lib/pompeii.js`; `web/lib/volume.js` is the shared volume renderer with the new `shScale` option). It also holds the render queue (`pm_queue.sh`, `pm_all.sh`), the narration pipeline (`pm_narr.sh`), the chapter cutter (`pm_cut.py`), the language guide (`pm_howto.py`), and the kit scripts (`pm_kit.py`, `pm_meta.py`, `pm_thumbs.py`).

To publish the dub, turn on auto-dubbing (YouTube Studio > Languages) or upload dubbed audio tracks; the "Audio track" menu only appears when the video has more than one.
