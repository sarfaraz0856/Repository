# Wi-Fi aur Internet video – theme note (pichhle videos se alag)

- **Background:** Google Maps mein garam kaagaz (paper) tha, OTP mein dark graphite. Is baar **gehra samundar (deep ocean)** – navy se teal gradient, paani ki halki roshni (caustics), tairte particles.
- **Layout (creator ne UI video manga):** beech mein bada Phone jismein asli jaisi app screens chalti hain (Video app → Connection Details → Network Path map → Wi-Fi Settings), dono taraf samjhane wale cards, left mein Router se Phone tak radio waves.
- **Fonts:** Rajdhani (headings) + Hind (body) – pehle kabhi use nahi hue.
- **Rang:** aqua (#3EF0D8), coral (#FF7A59), peela (#FFD166) – navy par.
- **Intro:** ek Play click → poori duniya zoom out → samundar mein dive → wapas ghar ke Router tak (journey style).
- **Title card:** fibre cable mein light pulse daudta hai aur title likh deta hai.
- **Transitions:** paani mein dive / surface + light-streak wipe.
- **Music:** A minor, ~76 BPM, ambient electric piano + soft bass pulse + bell arpeggio. SFX: sonar ping, bubbles, data blips.
- **Full video structure:** journey format + "Speed Test Lab" + Myth vs Fact + ghar ke Wi-Fi tips checklist.

Saare naam illustrative hain. Kisi ISP / app / cable company se koi sambandh nahi.

## Update – creator ne style chuna
Ocean, Phone-UI aur PC-desktop sample dekhne ke baad creator ne kaha **"Google Lens ke jaise bana do"**:
halka (light) background, beech mein bada Phone, left mein chapter tag + heading + narration text, right mein glass cards
(`src/wifi/WifiLensSample.tsx`, sample `…-sample-lens-style-30sec.mp4`). Ye creator ki apni pasand hai, isliye upar wale "naya look" points ki jagah yahi chalega.
Phir bhi video Lens wale jaisa hu-ba-hu na lage, isliye: Phone ki screens alag (video app, connection details, network map, Wi-Fi settings),
music alag (A minor e-piano + bells), chapter structure alag (Speed Test Lab, Myth vs Fact, tips checklist) aur thumbnail style alag rahega.

**Sabse naya (creator ki pasand):** Lens wala layout, lekin beech mein Phone ki jagah **Laptop** (`src/wifi/WifiLensPCSample.tsx`, sample `…-sample-lens-style-laptop-30sec.mp4`) – Browser, Connection Details, Network map aur Wi-Fi Settings Laptop ki screen par mouse cursor ke saath chalte hain.

**Full-screen version (creator: "Full Screen mai dikhao"):** wahi light Laptop screens poore 1920×1080 frame mein (`WifiLensFullSample`), narration ka text neeche caption pill mein, screen ke upar glass call-outs, end mein title overlay.

## Full video (final)
- Composition `WifiFull` (`src/wifi/full/`), 1920×1080, 30 fps, lagbhag 13 minute, 14 chapters, 133 narration lines creator ki cloned aawaz mein (Hinglish).
- Look: full-screen light "Laptop screen" windows (title bar + chapter counter), Inter / Plus Jakarta Sans, blue / red / yellow / green accents; agla chapter right se slide hokar aata hai.
- **Video ke andar ka saara text English mein** (creator ka instruction); video mein **koi subtitle / caption strip nahi** (creator: "subtitle mat dena").
- Chapters: intro journey · Wi-Fi vs Internet · packets · IP address aur DNS · ghar ke andar (ONT, router) · radio waves 2.4 / 5 GHz · samundar ke neeche ki cables · data centers aur CDN · mobile data vs Wi-Fi · speed test lab · myth ya fact · Wi-Fi safety · tez Wi-Fi ke 6 tips · recap + like / share / subscribe.
- Music: A-minor e-piano + bells, halka, aawaz ke neeche ducked (creator ka approved quiet level), -14 LUFS.
- File: `wifi-internet-kaise-kaam-karta-hai-router-fiber-undersea-cable-poori-jankari-hindi.mp4`.
- Audio audit (creator: "audio mai kahi kahi problem hai"): har line large-v3-turbo speech recognition se dobara check; 17 lines dobara record (line ke beech badbadahat, "megabyte" ki jagah "megabit", DNS ka atakna, saaf na sunai dene wale shabd); vaakya ke beech ki lambi chuppi 0.4 second tak chhoti; har line ka volume barabar (ab ±1 dB); final mix line-by-line dobara check.

## Thumbnails (v3, final)
Is video ke asli screenshots (2x quality) se bane hain – koi AI image nahi. Bade outline wale Anton + Teko (Hindi) font,
haath se bane jaise red circle aur arrow. A = black/red, "Wi-Fi Full / No Internet" cards; B = navy patti + undersea
cable world map; C = white grid board + "100 ÷ 8 = 12.5 MB/s" card. Pichhle videos ke blue-gradient style se alag.
