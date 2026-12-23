"""Match israel.txt / english.txt against catalog.json and write songs.json + report.txt"""
import json,re,unicodedata
def norm(s):
    s=unicodedata.normalize("NFKD",s.lower()); s="".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^0-9a-zא-ת]","",s)
def base(t):
    b=re.sub(r"\(.*?\)|\[.*?\]| - .*$|\bfeat\..*$|\bft\..*$","",t)
    return norm(b) or norm(t)
BAD=re.compile(r"karaoke|instrumental|tribute|made famous|cover|remix|\bmix\b|sped up|slowed|acoustic|a ?cappella|demo|reprise|קריוקי|רמיקס|אינסטרומנטלי|מחרוזת",re.I)
LIVE=re.compile(r"\blive\b|בהופעה|לייב|הופעה חיה",re.I)
ids=json.load(open("ids.json")); cat=json.load(open("catalog.json"))
songs=[]; report=[]; seen=set(); used=set()
for lang,fn in (("he","israel.txt"),("en","english.txt")):
    for line in open(fn,encoding="utf-8"):
        p=line.rstrip("\n").split(";")
        if len(p)<3: continue
        if lang=="he": year,artist,latin,title,alt=(p+[""])[:5]
        else: year,artist,title=p; latin,alt=artist,""
        key=(norm(artist),base(title))
        if key in seen: continue
        seen.add(key)
        tracks=[t for i in ids.get(artist,[]) for t in cat.get(str(i),[])]
        want={base(title),norm(title)}|({base(alt),norm(alt)} if alt else set())
        c=[]
        for t in tracks:
            name=t["trackName"]
            if base(name) not in want and norm(name) not in want: continue
            if BAD.search(name) or BAD.search(t["collectionName"] or ""): continue
            y=int((t["releaseDate"] or "9999")[:4])
            c.append((bool(LIVE.search(name+" "+(t["collectionName"] or ""))),y,len(name),t))
        if not c:
            report.append(f"MISS|{lang}|{year}|{artist}|{title}|catalog={len(tracks)}"); continue
        c.sort(key=lambda x:x[:3]); live,y,_,t=c[0]
        if t["trackId"] in used: continue
        used.add(t["trackId"])
        # Apple's date corrects Hebrew entries: it is earlier than the listed year, or a recent song
        if lang=="he" and (1965<=y<int(year) or (int(year)>=2008 and 2008<=y)): year=y
        if y<int(year): report.append(f"YEAR|{lang}|{year}|apple={y}|{artist}|{title}")
        if live: report.append(f"LIVE|{lang}|{year}|{artist}|{title}")
        songs.append(dict(i=t["trackId"],l=lang,y=int(year),a=artist,t=title,u=t["previewUrl"]))
json.dump(songs,open("songs.json","w",encoding="utf-8"),ensure_ascii=False,indent=0)
open("report.txt","w",encoding="utf-8").write("\n".join(report))
from collections import Counter
print(Counter(s["l"] for s in songs), Counter(r.split("|")[0] for r in report))
