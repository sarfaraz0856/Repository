"""Compare clean.json transcripts with the script: char similarity + length ratio. usage: qcw.py clean.json tts.txt"""
import json, sys, re, difflib
c = json.load(open(sys.argv[1])); T = open(sys.argv[2]).read().split("\n")
norm = lambda s: re.sub(r"[\s,।.?!'\"\-:]", "", s.replace("़", "").replace("ँ", "ं"))
for k in sorted(c, key=int):
    a, b = norm(T[int(k) - 1]), norm(c[k]["text"]); r = difflib.SequenceMatcher(None, a, b).ratio(); lr = len(b) / max(1, len(a))
    flag = ("LOW " if r < 0.62 else "") + ("LONG " if lr > 1.2 else "") + ("SHORT " if lr < 0.8 else "") + ("JUNK " if c[k]["junk_db"] > -12 else "")
    if flag or "-v" in sys.argv: print(k, round(r, 2), round(lr, 2), c[k]["junk_db"], flag, "|", c[k]["text"])
