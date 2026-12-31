# Smart Learning Hindi — standing notes for Claude

## Title / thumbnail / description / tags language
- Choose the language per element by what matches search best — don't default to one.
- Default to Hinglish (Roman Hindi + English mix, e.g. "Mobile Se YouTube Channel Kaise Banaye"), since viewers search that way.
- No year (2026 etc.) in titles, thumbnails, tags or on-screen text; keep videos evergreen. Use "Step by Step Process" / "Full Guide" instead.
- Use plain English where English terms are what people actually type (e.g. "AdSense", "Step by Step", "Full Guide", chapter names).
- Use Devanagari only if it clearly fits the topic's search better.
- Thumbnail text: short, big, Hinglish/English mix — whatever reads fastest.

## Upload kit
- Keep file names short and keyword-based (main search phrase only), e.g. `youtube-channel-kaise-banaye.mp4`, `...-A.png`, `...-hindi.srt`, `title-description-tags.txt`.
- Give 3 thumbnails (A/B/C) with matching titles for "Test & Compare", Hindi + Hinglish + English SRTs, chapters in the description.
- Do NOT put `voice-script.txt` or a `narration/` folder (per-line WAVs, all_lines.wav) in the kit or zip.
- Narration speaks respectfully (aap form: करें/देखें/बनाएँ, never करो/देखो/बनाओ).
- Descriptions should sound human: few or no emojis, no em dashes, first person.
- Outro: ask viewers to subscribe by channel name, "Service Queries" (सर्विस क्वेरीज़), in narration and on screen.

## Video style
- Narration: everyday spoken Hindi (not pure/formal Hindi), dense and brisk, respectful aap form.
- Numbers are spoken in English (थ्री हंड्रेड, सेवन फिफ्टी, थर्टी परसेंट); steps as फर्स्ट, सेकंड, थर्ड.
- All on-screen text in the video is English; no burned-in subtitles (SRTs go in the kit).
- Audio must be checked line by line before delivery (see voice-clone README, "Checked workflow"); fuller background music bed, -14 LUFS.

## Clone voice
- Narration uses the user's own clone voice: tools and steps are in `youtube-production-kit/voice-clone/` (README.md).
- The voice reference WAV is not in the repo; ask the user to upload `voice_reference.wav` in the chat.

## Rules
- Never commit voice recordings or MP3s.
- Analyses are delivered as an A4 PDF.
