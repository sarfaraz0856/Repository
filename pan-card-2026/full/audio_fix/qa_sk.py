import re, difflib
def sk(t):
    t = re.sub(r"[^ऀ-ॿ]", "", t)
    t = re.sub(r"[़ँंः्ा-ौॢॣअ-औ]", "", t)
    for a, b in [("ख","क"),("घ","ग"),("छ","च"),("झ","ज"),("ठ","ट"),("ढ","ड"),("थ","त"),("ध","द"),("फ","प"),("भ","ब"),("श","स"),("ष","स"),("ण","न"),("व","ब"),("य","ज")]: t = t.replace(a, b)
    return t
def sim(a,b): return difflib.SequenceMatcher(None, sk(a), sk(b)).ratio()
