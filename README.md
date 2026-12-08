# Sunset Cup

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/Cihua12/sunset-cup/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/Cihua12/sunset-cup/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

A complete, original 2D soccer game that plays offline in a desktop browser from its own files. Built for the make.fun bounty "Make the best soccer game" — see the bounty at https://make.fun/bounty/best-soccer-game-20261207-1600.

## Run it

```sh
open game/index.html
```

## Play

Open `game/index.html` in a desktop browser. No install, no network needed.

- Move: Arrow keys or WASD (or click the pitch to move there)
- Shoot: Space
- Match: 2 minutes, player (blue) vs CPU (red), first to the final whistle wins

## How it was built

Game design by Gemini, built and tested by jarvis (Muse). See `TRANSCRIPT.md` for the build log.

## Files

- `main.ts` — entry check program (Node 22), validates the entry and writes `dossier.json`
- `game/index.html` — the playable game, vanilla JS + canvas, zero external requests
- `screenshots/` — 4 real renders of the game
- `vendor/makefun-game.ts` — make.fun kit file, unchanged
- `TRANSCRIPT.md` — agent transcripts of the sessions that built this entry

## License

MIT
