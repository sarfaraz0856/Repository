# Wi-Fi & Internet video – theme note (must differ from Google Lens / UPI / FASTag / OTP / Google Maps)

| | Previous videos | Wi-Fi & Internet (this video) |
|---|---|---|
| Background | light (Lens, UPI, FASTag), dark graphite neon (OTP), warm paper map (Maps) | **deep ocean**: navy-to-teal depth gradient, soft light caustics, floating particles |
| Layout | phone + cards (Lens/UPI/FASTag/OTP), full-screen map camera (Maps) | creator asked for a **UI video**: big phone in the **centre** running realistic app screens (video app → Connection Details → Network Path map → Wi-Fi Settings) with app-style horizontal slides, explainer cards on **both** sides, router on the left beaming waves into the phone |
| Fonts | Plus Jakarta Sans / Inter / Noto Sans Devanagari / Baloo 2 + Mukta | **Rajdhani** (headings, techy) + **Hind** (body) |
| Accents | blue / neon green / terracotta | **bioluminescent aqua #3EF0D8, coral #FF7A59, sun-yellow #FFD166** on navy |
| Intro | questions, stats, night-city story | **cold open as a journey**: one click on Play → zoom out across the planet → dive under the sea → back up to the home router |
| Title card | fade, slide, paper unroll | **a light pulse travels through a fibre cable and "writes" the title** with a glow |
| Transitions | fades, slides, paper wipe | **dive / surface** (vertical camera through water) + light-streak wipes |
| Music | pad + pluck, marimba, G-major guitar | **A minor ~76 BPM ambient**: FM electric piano, soft sub pulse, shimmering bell arpeggios |
| SFX | ticks, pings, paper, pin-drop | sonar ping, bubbles, soft data blips, low whoosh for dives |
| Structure (full video) | 10–12 chapter pattern | journey format (server → sea cable → city → router → device), plus a "speed-test lab" segment, myth vs fact, and a home Wi-Fi tips checklist |

All names illustrative (e.g. "SBK Fibernet", "Sharma General Store"). Not affiliated with any ISP, app or cable company.

## Update – creator's choice of style
After seeing the ocean, phone-UI and PC-desktop samples, the creator asked for the **Google Lens video's layout** ("Google Lens ke jaise bana do"):
light backdrop, big phone in the centre, chapter tag + heading + narration text on the left, glass cards on the right
(`src/wifi/WifiLensSample.tsx`, sample `…-sample-lens-style-30sec.mp4`). This is the creator's explicit choice and overrides the "new look" rows above.
To still keep the video from looking identical to the Lens one: different phone screens (video app, connection details, network map,
Wi-Fi settings), different music (A minor e-piano + bells), different chapter structure (Speed Test Lab, Myth vs Fact, tips checklist) and a different thumbnail style.

**Latest (creator's pick):** Lens layout with a **laptop** in the centre instead of the phone (`src/wifi/WifiLensPCSample.tsx`, sample `…-sample-lens-style-laptop-30sec.mp4`) – browser, connection details, network map and Wi-Fi settings run on the laptop screen with a mouse cursor.

**Full-screen variant (creator: "Full Screen mai dikhao"):** the same light laptop screens fill the whole 1920×1080 frame (`WifiLensFullSample`), narration text as a caption pill at the bottom, glass call-outs over the screen, title overlay at the end.

## Full video (final)
- Composition `WifiFull` (`src/wifi/full/`), 1920×1080, 30 fps, about 13 min, 14 chapters, 133 narration lines in the creator's cloned voice (Hinglish).
- Look: full-screen light "laptop screen" windows (title bar + chapter counter), Inter / Plus Jakarta Sans, blue / red / yellow / green accents; next chapter slides in from the right.
- **All on-screen text in English** (creator's instruction); **no subtitles / no caption strip** in the video (creator: "subtitle mat dena").
- Chapters: intro journey · Wi-Fi vs Internet · packets · IP address & DNS · inside your home (ONT, router) · radio waves 2.4 / 5 GHz · undersea cables · data centers & CDN · mobile data vs Wi-Fi · speed test lab · myth or fact · Wi-Fi safety · 6 tips for faster Wi-Fi · recap + like / share / subscribe.
- Music: A-minor e-piano + bells, soft, ducked under the voice (creator-approved quiet level), -14 LUFS.
- File: `wifi-internet-kaise-kaam-karta-hai-router-fiber-undersea-cable-poori-jankari-hindi.mp4`.
- Audio audit (creator: "audio mai kahi kahi problem hai"): every line re-checked with large-v3-turbo speech recognition; 17 lines re-recorded (babble mid-line, "megabyte" said as "megabit", DNS stutter, unclear words); long mid-sentence pauses cut to 0.4 s; every line level-matched on speech loudness (spread now ±1 dB); final mix re-checked line by line.

## Thumbnails (v3, final)
Built from real screenshots of this video (rendered at 2x) – no AI images. Big outlined Anton + Teko (Devanagari) words,
hand-drawn red circles and arrows. A = black/red with the "Wi-Fi Full / No Internet" cards, B = navy band over the
undersea-cable world map, C = white grid board with the "100 ÷ 8 = 12.5 MB/s" card. Different from the earlier videos'
blue-gradient + headline-left style.
