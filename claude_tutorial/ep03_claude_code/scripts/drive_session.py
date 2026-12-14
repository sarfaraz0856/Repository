"""Drives a REAL interactive Claude Code session in tmux (shown in xterm, recorded with ffmpeg x11grab)
the way a person would: human-speed typing, pauses before answering prompts. Every step is logged with
a timestamp (marks.json) so the edit can cut waits and line up narration. Nothing on screen is faked.
Usage: python3 drive_session.py <marks.json>
"""
import json, random, re, subprocess, sys, time
T = "cc"; MARKS = []; OUT = sys.argv[1]
def mark(name, **kw):
    MARKS.append({"t": time.time(), "name": name, **kw}); json.dump(MARKS, open(OUT, "w"), indent=1)
def pane(): return subprocess.run(["tmux", "capture-pane", "-t", T, "-p"], capture_output=True, text=True).stdout
def key(*k): subprocess.run(["tmux", "send-keys", "-t", T, *k])
def type_(s, lo=0.045, hi=0.11):
    for ch in s:
        subprocess.run(["tmux", "send-keys", "-t", T, "-l", ch])
        time.sleep(random.uniform(lo, hi) * (1.8 if ch == " " else 1))
def wait_for(rx, timeout=120):
    t0 = time.time()
    while time.time() - t0 < timeout:
        if re.search(rx, pane(), re.S): return True
        time.sleep(0.4)
    mark("timeout", rx=rx); return False
BUSY = r"esc to interrupt|Esc to interrupt"
DIALOG = r"Do you want to|Would you like to proceed|❯ 1\. |Install this LSP plugin"
def answer_dialogs_until_idle(choice=None, timeout=420, think=2.6):
    """Wait until Claude is idle; approve each permission prompt like a person (read it, then press Enter)."""
    t0 = time.time(); idle = 0
    while time.time() - t0 < timeout:
        p = pane()
        if re.search(DIALOG, p):
            mark("dialog", text=re.findall(r"Do you want[^\n]*|Would you like[^\n]*", p)[:1])
            time.sleep(think)
            if choice and re.search(r"Would you like to proceed", p):
                choice(p)
            else:
                key("Enter")
            mark("approved"); time.sleep(1.2); idle = 0; continue
        if re.search(BUSY, p): idle = 0
        else: idle += 1
        if idle >= 6: return True
        time.sleep(0.5)
    mark("timeout_idle"); return False
def prompt(text, hold=10.0, **kw):
    """Type a prompt, approve dialogs, then HOLD on the finished answer (time for the viewer to read it)."""
    mark("type_start", text=text); type_(text); time.sleep(0.8); key("Enter"); mark("sent", text=text)
    time.sleep(2.0); answer_dialogs_until_idle(**kw); mark("idle", text=text); time.sleep(hold); mark("hold_end", text=text)
def shell(cmd, wait=2.5):
    mark("shell_type", text=cmd); type_(cmd); time.sleep(0.6); key("Enter"); time.sleep(wait); mark("shell_done", text=cmd)
def slash(cmd, wait):
    mark("slash", text=cmd); type_(cmd); time.sleep(1.4); key("Enter"); time.sleep(wait); mark("slash_done", text=cmd)

mark("start"); time.sleep(3.0)
# ---- shell: version + the demo project ----
shell("claude --version", 5.0); shell("ls", 4.0); shell("cat app.py", 9.0); shell("python3 app.py", 9.0)
shell("clear", 1.5)
# ---- first run: theme, security notes, trust ----
mark("ch4_claude"); type_("claude"); time.sleep(0.6); key("Enter")
if wait_for(r"Choose the text style", 40):
    mark("theme"); time.sleep(5.0); key("Down"); time.sleep(1.5); key("Enter")
if wait_for(r"Press Enter to continue", 30):
    mark("security_notes"); time.sleep(9.0); key("Enter")
for _ in range(4):   # any further onboarding screen (trust folder etc.)
    if wait_for(r"Yes, I trust this folder|for shortcuts|shift\+tab to cycle", 30):
        p = pane()
        if "Yes, I trust this folder" in p:
            mark("trust"); time.sleep(7.0); key("Down"); time.sleep(1.2); key("Enter"); time.sleep(3)
        if re.search(r"for shortcuts|shift\+tab to cycle", pane()): break
wait_for(r"for shortcuts|shift\+tab to cycle", 60); mark("welcome"); time.sleep(12.0)
# ---- questions ----
prompt("what does this project do?", hold=16)
mark("at_start"); type_("@sto"); time.sleep(2.5); mark("at_menu"); key("Tab"); time.sleep(1.0)
prompt(" explain this file in simple words", hold=14)
# ---- /init + view CLAUDE.md ----
mark("init_start"); type_("/init"); time.sleep(1.8); key("Enter"); mark("sent", text="/init"); time.sleep(2)
answer_dialogs_until_idle(think=4.0); mark("idle", text="/init"); time.sleep(12)
mark("bang_cat"); type_("!"); time.sleep(1.0); type_("cat CLAUDE.md"); time.sleep(0.6); key("Enter"); time.sleep(4)
answer_dialogs_until_idle(); mark("bang_cat_done"); time.sleep(10)
# ---- permission modes ----
mark("modes_start")
for i in range(6):
    key("BTab"); time.sleep(0.8)
    m = re.findall(r"(manual|plan|auto|accept edits)[a-z ]{0,8}on", pane())
    mark("mode", label=m[-1] if m else ""); time.sleep(5.0)
    if i >= 3 and re.search(r"manual mode on", pane()): break
for _ in range(6):
    if re.search(r"manual mode on", pane()): break
    key("BTab"); time.sleep(1.5)
mark("modes_end", manual=bool(re.search(r"manual mode on", pane()))); time.sleep(3)
# ---- real bug fix with approvals (manual mode) ----
prompt("python3 app.py crashes with a KeyError. Find the bug, fix it, then run the app to confirm it works.", hold=14, think=4.0)
answer_dialogs_until_idle()   # anything left over (e.g. a plugin suggestion)
# ---- plan mode feature ----
for _ in range(8):
    if re.search(r"plan mode on", pane()): break
    key("BTab"); time.sleep(1.8)
mark("plan_on", ok=bool(re.search(r"plan mode on", pane()))); time.sleep(3)
def choose_manual_edits(p):
    """In the plan-approval menu pick "Yes, manually approve edits" (so every edit is still shown to us)."""
    menu = p[p.rfind("Would you like to proceed?"):]
    lines = [l for l in menu.splitlines() if re.match(r"\s*(❯\s*)?\d\.", l)]
    mark("plan_options", options=[l.strip() for l in lines])
    idx = next((i for i, l in enumerate(lines) if re.search(r"manually approve", l, re.I)), 1)
    cur = next((i for i, l in enumerate(lines) if "❯" in l), 0)
    for _ in range(idx - cur): key("Down"); time.sleep(0.9)
    time.sleep(1.2); key("Enter")
prompt("add a way to mark a task as done from the command line, for example: python3 app.py done 2", hold=12, choice=choose_manual_edits, think=9.0)
mark("bang_run"); type_("!"); time.sleep(0.8); type_("python3 app.py done 2"); time.sleep(0.5); key("Enter"); time.sleep(3)
answer_dialogs_until_idle(); time.sleep(5)
type_("!"); time.sleep(0.8); type_("python3 app.py"); time.sleep(0.5); key("Enter"); time.sleep(3)
answer_dialogs_until_idle(); mark("bang_run_done"); time.sleep(6)
# ---- rewind menu (look, then leave without changing anything) ----
mark("rewind"); key("Escape"); time.sleep(0.25); key("Escape"); time.sleep(6)
key("Up"); time.sleep(1.8); key("Up"); time.sleep(1.8); key("Down"); time.sleep(4)
key("Escape"); time.sleep(1.5)
if not re.search(r"for shortcuts|shift\+tab to cycle", pane()): key("Escape"); time.sleep(1.5)
mark("rewind_done"); time.sleep(3)
# ---- git ----
prompt("initialize a git repository and commit all files with a descriptive message", hold=12, think=4.0)
prompt("show me the commit history", hold=10)
# ---- everyday commands ----
mark("help"); type_("/help"); time.sleep(1.4); key("Enter"); time.sleep(9); key("Escape"); time.sleep(2)
mark("model"); type_("/model"); time.sleep(1.4); key("Enter"); time.sleep(6); key("Right"); time.sleep(2.5); key("Left"); time.sleep(2.5); key("Escape"); time.sleep(2)
mark("context"); type_("/context"); time.sleep(1.4); key("Enter"); time.sleep(14); mark("context_done")
mark("clear"); type_("/clear"); time.sleep(1.2); key("Enter"); time.sleep(4)
mark("exit"); type_("/exit"); time.sleep(1.2); key("Enter"); time.sleep(5)
mark("end")
