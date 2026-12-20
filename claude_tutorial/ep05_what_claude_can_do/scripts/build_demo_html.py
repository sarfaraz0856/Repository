"""Build graphics/scenes_ep05_demo.html: the "demo screen" edit of Episode 05.

Every job is shown being done in a recreated chat screen (cursor moves, the prompt is typed, the answer streams in),
instead of explainer cards. It reuses the base renderer of scenes_ep05.html (title card, outro, effects, timing helpers)
and adds demo_engine.js (the chat screen) + demo_data.js (what happens in each scene).
The screen is a recreation made for the tutorial and is labelled "DEMO" on screen; example data is illustrative.
Usage: python3 build_demo_html.py
"""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(HERE, '..', 'graphics')
src = open(os.path.join(G, 'scenes_ep05.html'), encoding='utf-8').read()
css = open(os.path.join(G, 'demo.css'), encoding='utf-8').read()
eng = open(os.path.join(G, 'demo_engine.js'), encoding='utf-8').read()
data = open(os.path.join(G, 'demo_data.js'), encoding='utf-8').read()

head, rest = src.split('</style>', 1)
head = head.replace('What can Claude do? (Learn Vexa, renderer)', 'What can Claude do? (Learn Vexa, demo-screen renderer)')
# keep only the intro title card and the outro from the card edit
intro = re.search(r'<section class="scene" data-scene="intro">.*?</section>', rest, re.S).group(0)
outro = re.search(r'<section class="scene" data-scene="outro">.*?</section>', rest, re.S).group(0)
intro = re.sub(r'\n  <div style="margin-top:40px;max-width:1560px">.*?</div>\n  <div class="row" style="margin-top:22px.*?</div>\n', '\n', intro, flags=re.S)
assert 'data-at="i2"' not in intro and 'data-at="i3"' not in intro
intro = intro.replace('data-at="i1"', 'data-at="i1" data-out="i2"')
pre = rest[:rest.index('<!-- ============ INTRO')] if '<!-- ============ INTRO' in rest else rest[:rest.index('<section')]
tail = rest[rest.index('<div id="vig">'):]
script_a, script_b = tail.split('</script>', 1)
# base-engine patches: no Ken Burns on app scenes, and a real fade for data-out
a = "const [dx,dy,ks]=KB[si%KB.length];"; assert a in script_a
script_a = script_a.replace(a, "const [dx,dy,ks]=el.dataset.still?[0,0,1]:KB[si%KB.length];")
a = "e.style.opacity=eo*(e.dataset.out?o/(o||1):1);"; assert a in script_a
script_a = script_a.replace(a, "e.style.opacity=eo*(e.dataset.out&&PH[e.dataset.out]?1-easeOut(clamp((t-S(e.dataset.out)+0.5)/0.4,0,1)):1);")
out = (head + css + '</style>' + pre + intro + '\n' + outro + '\n<div id="mouse"></div><div id="rip"></div>\n'
       + script_a + '\n' + data + '\n' + eng + '\n</script>' + script_b)
open(os.path.join(G, 'scenes_ep05_demo.html'), 'w', encoding='utf-8').write(out)
print('wrote scenes_ep05_demo.html', len(out))
