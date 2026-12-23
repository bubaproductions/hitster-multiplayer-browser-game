import json,time,urllib.parse,urllib.request,re,unicodedata,os
def norm(s):
    s=unicodedata.normalize("NFKD",s.lower()); s="".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^0-9a-zא-ת]","",s)
def get(path,**q):
    u="https://itunes.apple.com/"+path+"?"+urllib.parse.urlencode(q)
    for i in range(40):
        try:
            with urllib.request.urlopen(u,timeout=40) as r: return json.load(r)["results"]
        except Exception: time.sleep(3+min(i,6))
    return []
def artists():
    out={}
    for line in open("israel.txt"):
        p=line.split(";"); out[p[1]]=(p[2],"he")
    for line in open("english.txt"):
        p=line.split(";"); out[p[1]]=(p[1],"en")
    return out
ids=json.load(open("ids.json")) if os.path.exists("ids.json") else {}
for a,(latin,l) in artists().items():
    if a in ids: continue
    found=[]
    for term in ([latin,a] if a!=latin else [a]):
        for r in get("search",term=term,country="IL",media="music",entity="musicArtist",limit=5):
            n=norm(r.get("artistName",""))
            if n in (norm(latin),norm(a)) or (n and (norm(latin) in n or norm(a) in n)): found.append(r["artistId"])
        time.sleep(2)
        if found: break
    ids[a]=found[:2]; json.dump(ids,open("ids.json","w"),ensure_ascii=False); print(a,found[:2],flush=True)
print("IDS DONE",flush=True)
cat=json.load(open("catalog.json")) if os.path.exists("catalog.json") else {}
keep=("trackId","artistId","artistName","trackName","collectionName","releaseDate","previewUrl")
todo=[i for v in ids.values() for i in v if str(i) not in cat]
for k in range(0,len(todo),3):
    chunk=todo[k:k+3]
    res=get("lookup",id=",".join(map(str,chunk)),entity="song",limit=200,country="IL")
    cur=None
    for r in res:
        if r.get("wrapperType")=="artist": cur=str(r["artistId"]); cat.setdefault(cur,[])
        elif r.get("previewUrl") and cur: cat[cur].append({x:r.get(x) for x in keep})
    json.dump(cat,open("catalog.json","w"),ensure_ascii=False); time.sleep(1.5)
print("DONE",len(cat))
