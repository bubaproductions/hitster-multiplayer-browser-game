# hitster-multiplayer-browser-game

A music timeline party game played on each player's phone, with Israeli and English-language hits.
One phone opens a room and runs the game; the others join by link or QR code (PeerJS, no game server).
Songs play as Apple's 30-second previews.

## Play

https://bubaproductions.github.io/hitster-multiplayer-browser-game/ (once GitHub Pages is enabled for `main`, `/`).

One person taps **Create a game** and shares the room link or QR code. That phone runs the game, so keep it open.

## Songs

762 Israeli and international songs (`src/songs.json`). Years are a mix of hand-entered values and Apple's release dates,
so a few may be wrong. To fix one, edit `src/israel.txt` or `src/english.txt` and rebuild.

## Rebuild

    npm install
    cd src
    python3 catalog.py   # downloads Apple's catalog; slow the first time
    python3 match.py     # writes songs.json
    python3 build.py     # writes ../index.html

`node test/e2e.js` runs a three-phone test (needs Playwright installed). `src/verify.py` is an older, unused checker.
