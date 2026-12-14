"""Writes the Episode 03 voice kit (script JSON/MD, line lists, SRT/ASS captions, add_my_voice.py, prompt) from timeline_ep03.json.
Usage: python3 make_kit_ep03.py <timeline.json> <kit_dir> <nparts> <video_seconds>
"""
import json, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__))
TL, KIT = sys.argv[1], sys.argv[2]; NPARTS = int(sys.argv[3]); VDUR = float(sys.argv[4])
os.makedirs(KIT, exist_ok=True)
tl = json.load(open(TL)); L = tl["timings"]; total = VDUR
NAME = "claude_code_ep03"
def mmss(t): return f"{int(t // 60)}:{t % 60:05.2f}"
def srt_t(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h:02d}:{m:02d}:{s:06.3f}".replace(".", ",")
def ass_t(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h}:{m:02d}:{s:05.2f}"

lines = []
for i, l in enumerate(L):
    nxt = L[i + 1]["start"] if i + 1 < len(L) else total - 0.3
    slot = round(nxt - l["start"] - 0.05, 2)
    lines.append({"n": i + 1, "id": l["id"], "chapter": l["chapter"], "start": l["start"], "end": round(l["start"] + slot, 2),
                  "slot_seconds": slot, "target_seconds": round(min(l["target"], slot), 2), "words": len(l["hinglish"].split()),
                  "hinglish": l["hinglish"], "devanagari": l["devanagari"], "english": l["english"]})
words = sum(x["words"] for x in lines)
json.dump({"title": f"Claude Code tutorial – Episode 03 ({mmss(total)[:-3]}) – voice-over script", "total_seconds": round(total, 3), "fps": 30,
           "how_to_use": "Make one audio clip per line, named <id>.wav. Each clip should last about target_seconds (natural pace, ~2.7 words/s) "
                         "and must fit slot_seconds; add_my_voice.py speeds a clip up by up to 20% if needed and places it at 'start'.",
           "lines": lines}, open(f"{KIT}/voiceover_script_ep03.json", "w"), ensure_ascii=False, indent=1)

# readable script
md = [f"# Voice-over script: Claude Code tutorial (Episode 03)\n",
      f"Video length **{mmss(total)}** ({total:.2f} s), {len(lines)} lines, ~{words} words. Speak continuously at a natural teaching pace (~2.7 words/second).\n",
      "**Rule:** each line starts at its *Start* time and must finish before the next line starts (*Slot*). Aim for the *Target* length. "
      "In the terminal chapters the screen shows a real Claude Code session, so the line must match what is happening on screen at that moment.\n",
      "Use the **Devanagari** text for a Hindi voice clone (best pronunciation), or **Hinglish** if your tool prefers Roman script. **English** = meaning / captions.\n"]
chap = None
for x in lines:
    if x["chapter"] != chap:
        chap = x["chapter"]; md.append(f"\n## {chap}\n")
    md.append(f"**{x['n']}. `{x['id']}`** · Start **{mmss(x['start'])}** · Target {x['target_seconds']:.1f}s · Slot {x['slot_seconds']:.1f}s · {x['words']} words  \n"
              f"🗣️ {x['hinglish']}  \nदेवनागरी: {x['devanagari']}  \n_EN: {x['english']}_\n")
open(f"{KIT}/VOICEOVER_SCRIPT_ep03.md", "w").write("\n".join(md))
for k in ("devanagari", "hinglish"):
    open(f"{KIT}/lines_{k}.txt", "w").write("".join(f"{x['id']}\t{x[k]}\n" for x in lines))

# captions
def srt(field):
    out = []
    for x in lines:
        e = min(x["end"], x["start"] + max(x["target_seconds"] + 1.2, 3.0))
        out.append(f"{x['n']}\n{srt_t(x['start'])} --> {srt_t(e)}\n{x[field]}\n")
    return "\n".join(out)
open(f"{KIT}/{NAME}.en.srt", "w").write(srt("english"))
open(f"{KIT}/{NAME}.hinglish.srt", "w").write(srt("hinglish"))
ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1920", "PlayResY: 1080", "WrapStyle: 0", "ScaledBorderAndShadow: yes", "",
       "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       "Style: Cap,Inter SemiBold,40,&H00FFFFFF,&H00FFFFFF,&H3A000000,&H3A000000,0,0,0,0,100,100,0,0,3,14,0,2,300,300,34,1", "",
       "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
for x in lines:
    e = min(x["end"], x["start"] + max(x["target_seconds"] + 1.2, 3.0))
    ass.append(f"Dialogue: 0,{ass_t(x['start'])},{ass_t(e)},Cap,,0,0,0,,{{\\fad(80,80)}}{x['english']}")
open(f"{KIT}/{NAME}.en.ass", "w").write("\n".join(ass) + "\n")

# add_my_voice.py (same engine as Episode 02, renamed)
src = open(f"{HERE}/../../ep02_how_claude_works/kit_long/add_my_voice.py").read()
src = (src.replace("How Claude Works (Episode 02)", "Claude Code tutorial (Episode 03)")
          .replace("how_claude_works_ep02_full_music_only.mp4", f"{NAME}_music_only.mp4")
          .replace("voiceover_script_ep02_full.json  ", "voiceover_script_ep03.json       ")
          .replace("voiceover_script_ep02_full.json", "voiceover_script_ep03.json")
          .replace("how_claude_works_ep02_full_final.mp4", f"{NAME}_final.mp4")
          .replace("how_claude_works_ep02_full.en.ass", f"{NAME}.en.ass"))
open(f"{KIT}/add_my_voice.py", "w").write(src); os.chmod(f"{KIT}/add_my_voice.py", 0o755)

# chapters (YouTube) from the first line of every chapter
chaps, seen = [], set()
for x in lines:
    base = re.sub(r" · check$", "", x["chapter"])
    if base not in seen: seen.add(base); chaps.append((0.0 if not chaps else x["start"], base))
json.dump(chaps, open(f"{KIT}/chapters.json", "w"))
ids = [x["id"] for x in lines]
spots = [(c[0], c[1]) for c in chaps if c[1] in ("06 First prompt & @ files", "10 Fix a real bug", "11 Plan mode")]
prompt = f"""# Task for Claude: add my cloned voice to the Claude Code tutorial (Episode 03, {mmss(total)[:-3]})

Paste this whole file into the chat or session where my voice clone is set up, and attach the files below.

## Files
| File | What it is |
|---|---|
| `part1.mp4` … `part{NPARTS}.mp4` + `join_list.txt` | The video (1920×1080, 30 fps, **{mmss(total)}**) in {NPARTS} parts: picture plus quiet background music/SFX, **no voice**. Join them first. |
| `voiceover_script_ep03.json` | The script: **{len(lines)} lines**, each with `id`, `start`, `slot_seconds`, `target_seconds`, and text in `devanagari`, `hinglish`, `english`. |
| `VOICEOVER_SCRIPT_ep03.md` | The same script, readable by a human, chapter by chapter. |
| `lines_devanagari.txt` / `lines_hinglish.txt` | One line per clip: `id<TAB>text`. |
| `add_my_voice.py` | Places the clips in sync, ducks the music, normalises loudness and exports the MP4 (Python 3 + FFmpeg). |
| `{NAME}.en.ass` / `.en.srt` / `.hinglish.srt` | Optional captions. |

## Steps
1. **Join the video parts** (lossless):
   ```bash
   ffmpeg -f concat -safe 0 -i join_list.txt -c copy {NAME}_music_only.mp4
   ```
2. **Generate my cloned voice for all {len(lines)} lines** from `lines_devanagari.txt`. One file per line, named by id (`{ids[0]}.wav`, `{ids[1]}.wav` … `{ids[-1]}.wav`), in a folder `voice/`.
   Delivery: friendly, confident teacher; continuous, natural narration; a **natural pace of about 2.7 words per second**, with no long pauses. Read English words such as Claude, prompt, Tab and Enter the way Indian developers say them.
3. **Timing:** each clip should last about `target_seconds` and must fit `slot_seconds`. `add_my_voice.py` speeds a clip up by up to 20% (or slows it by up to 6%) automatically. If a line still reports `OVERRUNS`, regenerate it a little faster.
4. **Build the final video:**
   ```bash
   python3 add_my_voice.py --video {NAME}_music_only.mp4 --script voiceover_script_ep03.json \\
       --voice voice --out {NAME}_final.mp4
   # optional, burns English captions (slower):  --captions {NAME}.en.ass
   ```
5. Check 3 spots: {", ".join(f"{int(t // 60)}:{int(t % 60):02d} ({c})" for t, c in spots)}. The voice should match what's on screen. Then give me the final MP4.

## Notes
- The terminal chapters show a **real, unedited Claude Code session** (only sped up while Claude works, or paused while you read). Each line is timed to the exact moment on screen, so keep every clip in its own slot; don't merge or reorder lines.
- The facts come from Anthropic's Claude Code docs. Don't add new claims.
"""
open(f"{KIT}/PROMPT_FOR_CLAUDE.md", "w").write(prompt)
print(f"kit: {len(lines)} lines, {words} words, total {mmss(total)}; chapters:")
for t, c in chaps: print(f"  {int(t // 60)}:{int(t % 60):02d} {c}")

# upload kit
ch = "\n".join(f"{int(t // 60)}:{int(t % 60):02d} {c}" for t, c in chaps)
up = f"""# Upload kit: Claude Code tutorial (Episode 03)

## Title (pick one)
1. Claude Code Tutorial in Hindi: Zero Se Poora Sikho (Real Session) | Claude AI Series Ep 03
2. Claude Code Kaise Use Karein? Install, Bug Fix, Plan Mode, Git: Complete Beginner Guide (Hindi)
3. Claude Code for Beginners (Hindi): AI Coding Agent Jo Aapka Code Khud Likhta Aur Fix Karta Hai

## Description
```
Claude Code ko zero se seekhiye, ek asli session ke saath! Is video mein aasan Hindi mein:
Claude Code kya hai, kya chahiye, install kaise karein, pehla prompt, @ se files mention karna,
/init aur CLAUDE.md, permission modes (Manual, Accept edits, Plan, Auto), agentic loop,
ek asli bug fix, Plan mode se naya feature, Rewind (Esc Esc), Git commit, aur zaroori commands
(/help, /model, /context, /clear, /exit), plus best practices aur cheat sheet.

Install:
Windows (PowerShell):  irm https://claude.ai/install.ps1 | iex
macOS / Linux / WSL:   curl -fsSL https://claude.ai/install.sh | bash

Chapters:
{ch}

Requirements: a Claude Pro, Max, Ultra, Team or Enterprise plan, or a Claude Console account.
Sources: Claude Code docs (code.claude.com/docs).
The terminal parts are a real Claude Code session on a small demo project (sped up while Claude works).

#ClaudeCode #ClaudeAI #Anthropic #AICoding #Hindi
```

## Tags
claude code, claude code tutorial, claude code hindi, claude ai hindi, ai coding agent, claude code install, claude code beginner, plan mode, claude.md, anthropic claude, ai se coding kaise kare

## Thumbnail
`thumbnail_ep03_1280x720.png`

## Pinned comment (optional)
```
Install command (Windows PowerShell): irm https://claude.ai/install.ps1 | iex
Mac/Linux: curl -fsSL https://claude.ai/install.sh | bash
Agle video mein: Claude Code in VS Code, Skills & MCP. Comment karo aap kya banana chahte ho!
```
"""
open(f"{KIT}/UPLOAD_KIT_ep03.md", "w").write(up)
