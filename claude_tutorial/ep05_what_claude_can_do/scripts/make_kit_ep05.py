"""Writes the Ep05 (What can Claude do, Learn Vexa) kit from the final timings:
script JSON/MD, line lists, EN SRT/ASS + Hindi SRT, chapters, upload kit.
Usage: python3 make_kit_ep05.py <timings.json> <kit_dir> <nparts>"""
import json, os, sys
TL, KIT, NPARTS = sys.argv[1], sys.argv[2], int(sys.argv[3]); os.makedirs(KIT, exist_ok=True)
T = json.load(open(TL)); L = T['timings']; total = T['total']; NAME = 'what_claude_can_do_ep05'
def mmss(t): return f"{int(t // 60)}:{int(t % 60):02d}"
def srt_t(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h:02d}:{m:02d}:{s:06.3f}".replace('.', ',')
def ass_t(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h}:{m:02d}:{s:05.2f}"
lines = [{'n': i + 1, 'id': l['id'], 'chapter': l['chapter'], 'start': l['start'], 'end': l['end'], 'seconds': round(l['end'] - l['start'], 2),
          'devanagari': l['dev'], 'english': l['en']} for i, l in enumerate(L)]
json.dump({'title': f'What can Claude do – Ep05 ({mmss(total)}) – narration script (voice already generated)', 'total_seconds': total, 'fps': 30, 'lines': lines},
          open(f'{KIT}/narration_script_ep05.json', 'w'), ensure_ascii=False, indent=1)
md = [f'# Narration script: What can Claude AI do? (Ep05, Learn Vexa)\n', f'Video length **{mmss(total)}**, {len(lines)} lines. Voice: cloned voice (Chatterbox Multilingual, kit settings), 1.08× pace.\n']
chap = None
for x in lines:
    if x['chapter'] != chap: chap = x['chapter']; md.append(f'\n## {chap}\n')
    md.append(f"**{x['n']}. `{x['id']}`** · {mmss(x['start'])} · {x['seconds']:.1f}s  \nदेवनागरी: {x['devanagari']}  \n_EN: {x['english']}_\n")
open(f'{KIT}/NARRATION_SCRIPT_ep05.md', 'w').write('\n'.join(md))
for k in ('devanagari', 'english'): open(f'{KIT}/lines_{k}.txt', 'w').write(''.join(f"{x['id']}\t{x[k]}\n" for x in lines))
def srt(field): return '\n'.join(f"{x['n']}\n{srt_t(x['start'])} --> {srt_t(x['end'] + 0.3)}\n{x[field]}\n" for x in lines)
open(f'{KIT}/{NAME}.en.srt', 'w').write(srt('english')); open(f'{KIT}/{NAME}.hi.srt', 'w').write(srt('devanagari'))
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1920', 'PlayResY: 1080', 'WrapStyle: 0', 'ScaledBorderAndShadow: yes', '', '[V4+ Styles]',
       'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
       'Style: Cap,Inter SemiBold,40,&H001B1E1F,&H001B1E1F,&HE6FFFFFF,&HE6FFFFFF,0,0,0,0,100,100,0,0,3,14,0,2,300,300,34,1', '', '[Events]',
       'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
ass += [f"Dialogue: 0,{ass_t(x['start'])},{ass_t(x['end'] + 0.3)},Cap,,0,0,0,,{{\\fad(80,80)}}{x['english']}" for x in lines]
open(f'{KIT}/{NAME}.en.ass', 'w').write('\n'.join(ass) + '\n')
chaps = [(0.0 if i == 0 else s['start'], s['chapter']) for i, s in enumerate(T['scenes'])]
json.dump(chaps, open(f'{KIT}/chapters.json', 'w'))
ch = '\n'.join(f'{mmss(t)} {c}' for t, c in chaps)
open(f'{KIT}/join_list.txt', 'w').write(''.join(f"file 'part{i}.mp4'\n" for i in range(1, NPARTS + 1)))
up = f"""# Upload kit: What can Claude AI do? (Ep05) – Learn Vexa channel

Length **{mmss(total)}** · 1920×1080 · 30 fps · Hindi narration (your cloned voice) · English on-screen text

## Title (pick one)
1. Claude AI Se Kya Kya Kaam Kar Sakte Hain? 12 Real Uses with Examples | Hindi Guide
2. Claude AI Ke 12 Zabardast Use: Email, Excel, Coding, Apps, Research | Learn Vexa
3. What Can Claude AI Do? (Hindi) Writing, PDF, Photos, Excel, Coding, Artifacts, Research

## Description
```
Claude AI sirf chatbot nahi hai. Is video mein 12 real kaam, aasan Hindi mein aur har ek ke saath example:
likhna (email, resume), lambe document samajhna, padhai, translation, photo aur screenshot padhna,
Excel aur data analysis, coding, bina coding ke app banana (Artifacts), web research, Projects,
Connectors aur agents, business aur roz ke kaam. Last mein 3 zaroori savdhaniyan.

Chapters:
{ch}

Sources: Anthropic's public documentation and Claude help pages. Some features depend on your plan and settings.
Examples marked "illustrative" are examples, not real outputs.
Narration is my own voice, generated with an AI voice clone (mark "Altered or synthetic content: Yes" on upload).

#ClaudeAI #Anthropic #AI #Hindi #LearnVexa
```

## Tags
claude ai, claude ai hindi, claude ai uses, claude ai se kya kya kar sakte hain, what can claude do, claude ai tutorial hindi, claude artifacts, claude excel, claude coding, claude research, ai tools hindi, learn vexa

## Thumbnail
`thumbnail_ep05_1280x720.png`

## Upload settings
- Altered or synthetic content: **Yes** (AI-generated voice).
- Captions: upload `{NAME}.en.srt` (English) and/or `{NAME}.hi.srt` (Hindi).
- Join the parts first: `ffmpeg -f concat -safe 0 -i join_list.txt -c copy {NAME}.mp4`
"""
open(f'{KIT}/UPLOAD_KIT_ep05.md', 'w').write(up)
print(f'kit: {len(lines)} lines, {mmss(total)}'); print(ch)
