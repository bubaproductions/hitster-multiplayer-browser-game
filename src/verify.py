import json,re,time,urllib.parse,urllib.request,unicodedata,sys,os
def norm(s):
    s=unicodedata.normalize("NFKD",s.lower()); s="".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^0-9a-zא-ת]","",s)
def base(t): return norm(re.sub(r"\(.*?\)|\[.*?\]| - .*$|feat\..*$","",t)) or norm(t)
BAD=re.compile(r"karaoke|instrumental|tribute|cover|remix|sped up|slowed|acoustic|מופע|קריוקי|רמיקס",re.I)
LIVE=re.compile(r"\blive\b|בהופעה|לייב",re.I)
def search(term):
    u="https://itunes.apple.com/search?"+urllib.parse.urlencode(dict(term=term,country="IL",media="music",entity="song",limit=30))
    for i in range(8):
        try:
            with urllib.request.urlopen(u,timeout=30) as r: return json.load(r)["results"]
        except Exception as e:
            time.sleep(20+10*i)
    return None
out=open("results.jsonl","a"); done=set()
if os.path.getsize("results.jsonl"): done={json.loads(l)["key"] for l in open("results.jsonl")}
for lang,fn in (("he","israel.txt"),("en","english.txt")):
    for line in open(fn):
        p=line.rstrip("\n").split(";")
        if lang=="he": year,artist,latin,title,alt=p
        else: year,artist,title=p; latin,alt=artist,""
        key=f"{artist}|{title}"
        if key in done: continue
        done.add(key)
        arts=[norm(artist),norm(latin)]; tits=[base(title)]+([base(alt)] if alt else [])
        best=None; earliest=None; near=[]
        for term in [f"{artist} {title}", f"{latin} {alt or title}"]:
            res=search(term); time.sleep(3.2)
            if res is None: near.append("ERR"); continue
            c=[]
            for r in res:
                ra=norm(r.get("artistName","")); rt=r.get("trackName","")
                if not r.get("previewUrl"): continue
                if not any(a and a in ra for a in arts): continue
                if base(rt) not in tits: near.append(rt); continue
                if BAD.search(rt+" "+r.get("collectionName","")) : continue
                y=int(r.get("releaseDate","9999")[:4])
                earliest=min(earliest or y,y)
                c.append((bool(LIVE.search(rt+" "+r.get("collectionName",""))),y,r))
            if c:
                c.sort(key=lambda x:(x[0],x[1])); best=c[0]; break
        rec=dict(key=key,lang=lang,year=int(year),artist=artist,title=title,found=bool(best),earliest=earliest,near=list(dict.fromkeys(near))[:5])
        if best: rec.update(id=best[2]["trackId"],url=best[2]["previewUrl"],ra=best[2]["artistName"],rt=best[2]["trackName"],live=best[0])
        out.write(json.dumps(rec,ensure_ascii=False)+"\n"); out.flush()
print("DONE")
