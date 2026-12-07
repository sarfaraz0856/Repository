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
