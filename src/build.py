import json,re,sys
S="../node_modules/"  # run "npm install" at the repository root first
rd=lambda p:open(p,encoding="utf-8").read()
safe=lambda js:js.replace("</script","<\\/script")
songs=json.load(open("songs.json"))
html=f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#14102b"><title>Family Hitster · היטסטר משפחתי</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><text y='26' font-size='26'>🎵</text></svg>">
<style>{rd("style.css")}</style></head><body><div id="app"></div>
<!-- PeerJS (MIT) and qrcode-generator (MIT) are bundled below -->
<script>{safe(rd(S+"peerjs/dist/peerjs.min.js"))}</script>
<script>{safe(rd(S+"qrcode-generator/dist/qrcode.js"))}</script>
<script>const SONGS={safe(json.dumps(songs,ensure_ascii=False,separators=(",",":")))};</script>
<script>{safe(rd("game.js"))}</script>
</body></html>"""
open("../index.html","w",encoding="utf-8").write(html)
print(len(songs),"songs,",len(html)//1024,"KB")
