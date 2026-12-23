# hitster-multiplayer-browser-game

A music timeline party game played on each player's phone, with Israeli and English-language hits.
One phone opens a room and runs the game; the others join by link or QR code (PeerJS, no game server).
Songs play as Apple's 30-second previews.

## Status

Work in progress. The game code is in place and was tested with placeholder songs.
The real song database is not built yet: the artist IDs are collected (`src/ids.json`),
and the catalog download, song matching and release-year review remain.

## Layout

- `src/game.js`, `src/style.css`: the game
- `src/israel.txt`, `src/english.txt`: the song list (`year;artist;latin name;title` and `year;artist;title`)
- `src/catalog.py`: downloads each artist's catalog from the iTunes API (`catalog.json`)
- `src/verify.py`: an earlier, slower per-song checker
- `src/build.py`: bundles everything into `index.html`; needs `src/songs.json`, which nothing generates yet
- `test/e2e.js`: three-phone Playwright test (needs Playwright installed)
