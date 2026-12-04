"""Write title-description-tags.txt for the CIBIL video (chapters from src/cibil/timing.ts). usage: cibil_kit_text.py <out_file>
Titles and tags follow vidIQ keyword research (India): "cibil score kaise badhaye" ~31k searches/month, "cibil score check" ~78k,
"check cibil score free" ~40k (low competition), "cibil score increase" ~24k and rising, "cibil score improvement tips" ~26k."""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(f"{R}/src/cibil/timing.ts").read()
S = json.loads(re.search(r"SCENES[^=]*= (\[.*?\]);", s).group(1)); TOTAL = int(re.search(r"TOTAL = (\d+)", s).group(1))
NAMES = ["CIBIL score kaise badhaye: intro", "CIBIL score kya hota hai? (CIBIL, Experian, Equifax, CRIF)", "CIBIL score kitna hona chahiye? (NH / -1 ka matlab)",
         "CIBIL score loan ke liye kyun zaroori hai (EMI example)", "CIBIL score kaise calculate hota hai", "Factor 1: Payment history (DPD, loan settlement)",
         "Factor 2: Credit utilization (30% rule)", "Factor 3: Credit age aur credit mix", "Factor 4: Hard enquiry vs soft enquiry",
         "Free mein CIBIL score kaise check karein", "CIBIL score girne ke 6 kaaran", "CIBIL score badhane ke 7 tarike",
         "CIBIL score badhne mein kitna time lagta hai", "CIBIL report mein galti? Dispute kaise karein", "CIBIL score nahi hai? Aise shuru karein",
         "CIBIL score ke 5 myths", "Recap"]
mmss = lambda fr: f"{int(fr / 30 // 60)}:{int(fr / 30 % 60):02d}"
chap = "\n".join(f"{'0:00' if i == 0 else mmss(x['from'])} {n}" for i, (x, n) in enumerate(zip(S, NAMES)))
TAGS = ("cibil score kaise badhaye, cibil score, cibil score check, check cibil score free, cibil score increase, increase cibil score, "
        "cibil score improvement tips, cibil score tips, how to improve cibil score, how to increase cibil score, cibil score kaise check kare, "
        "cibil score free me kaise check kare, credit score kaise badhaye, cibil score kaise sudhare, cibil score kya hota hai, "
        "credit card cibil score, loan cibil score, cibil dispute, 750 cibil score, cibil score hindi")
assert len(TAGS) <= 500, len(TAGS)
txt = f"""==================================================
TITLES (Test & Compare ke liye 3 options)
==================================================
A (thumbnail A ke saath) - vidIQ title score 82:
CIBIL Score Kaise Badhaye? 7 Tarike + Free Score Check | Full Guide

B (thumbnail B ke saath) - vidIQ title score 72:
Loan Reject Kyun Hota Hai? CIBIL Score Kaise Badhaye (7 Tarike)

C (thumbnail C ke saath) - vidIQ title score 78:
750+ CIBIL Score Kaise Banaye? CIBIL Score Improvement Tips

Agar sirf ek title rakhna ho to A rakhiye: usme main keyword "cibil score kaise badhaye" sabse pehle hai.


==================================================
DESCRIPTION
==================================================
CIBIL score kaise badhaye? Is video mein maine CIBIL score increase karne ke 7 tarike, free mein CIBIL score check karne ka tarika, aur score girne ke 6 kaaran step by step samjhaye hain. Agar aapka loan ya credit card reject ho gaya hai, ya interest zyada lag raha hai, to ye video shuru se end tak dekhiye.

Video mein ye sab hai: CIBIL score kya hota hai, kitna hona chahiye, kaise calculate hota hai (payment history, credit utilization ka 30% rule, credit mix, hard aur soft enquiry), free CIBIL score check, CIBIL report mein galti ho to dispute kaise karein, aur jinka score bana hi nahi hai wo shuruaat kaise karein.

Maine ek home loan ke example se dikhaya hai ki sirf 1 percent interest ke farak se 20 saal mein kareeb 4.6 lakh rupaye zyada lag sakte hain. Aakhir mein 5 aise myths hain jin par bahut log bharosa karte hain.

Chapters
{chap}

Your Queries
cibil score kaise badhaye
cibil score kaise check kare free
cibil score increase kaise kare
cibil score improvement tips
how to improve cibil score
how to increase cibil score
cibil score kya hota hai
cibil score kitna hona chahiye
credit score kaise badhaye
cibil score kaise sudhare
750 cibil score kaise banaye
loan reject cibil score
credit card cibil score
cibil dispute kaise kare
loan settlement ke baad cibil score

Note: Score ke factors ke weightage approximate hain, bureau apna exact formula public nahi karte. Bank aur lender ke rules alag ho sakte hain. Ye video sirf jaankari ke liye hai, financial advice nahi hai.

Is video ki narration meri apni awaaz ke AI voice clone se banayi gayi hai.

Aapka score abhi kitna hai, comment mein bataiye, main reply karunga. Video helpful laga ho to like kijiye aur un doston ke saath share kijiye jinka loan atka hua hai. Aise hi aasaan videos ke liye Service Queries ko subscribe kar lijiye.

#cibilscore #creditscore #cibil


==================================================
TAGS ({len(TAGS)} characters)
==================================================
{TAGS}


==================================================
PINNED COMMENT (upload ke baad pin kijiye)
==================================================
Aapka CIBIL score abhi kitna hai? Neeche likhiye, aur score se judi koi problem ho to wo bhi bataiye, main reply karunga. Free mein score check karne ka tarika {mmss(S[9]['from'])} par hai, aur score badhane ke 7 tarike {mmss(S[11]['from'])} par.


==================================================
UPLOAD NOTES (ranking ke liye)
==================================================
- Video length: {mmss(TOTAL)}
- File ka naam upload se pehle mat badliye: cibil-score-kaise-badhaye.mp4 (isme main keyword hai).
- Title A, B, C aur thumbnail A, B, C ko YouTube Studio ke "Test & Compare" mein lagaiye.
- Subtitles: Hindi SRT ko "Hindi" mein, English SRT ko "English" mein, aur Hinglish SRT ko "Hindi (Latin)" mein upload kijiye. Isse video search mein zyada shabdon par dikhta hai.
- Altered or synthetic content: Yes (AI voice clone narration).
- Category: Education. Video language: Hindi.
- Playlist: credit card wali playlist mein daaliye, taaki dono videos ek doosre ko views dein.
- End screen: "Credit Card Kaise Kaam Karta Hai" wala video aur Subscribe button lagaiye.
- Cards: credit utilization wale chapter par credit card wale video ka card lagaiye.
"""
open(sys.argv[1], "w").write(txt)
print("ok", mmss(TOTAL), "tags", len(TAGS))
