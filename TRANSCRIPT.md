# Sunset Cup — Build Transcript

Bounty: "Make the best soccer game" — https://make.fun/bounty/best-soccer-game-20261207-1600
Reward: $100 USDC, 50 places paid (1st $20, 15th–50th $1 each).
Deadline: Tuesday 2026-12-08, 23:00 WIB.
Repo owner for submission: GitHub cihua12 (repo creation and submission are NOT part of this build).

This file is the transcript of the agent sessions that built the entry.

## Session plan

1. Read the bounty brief (verified from the bounty page): complete original soccer
   game, offline in a desktop browser from static files, keyboard and mouse,
   pitch, two goals, two teams, ball, scoreboard, clock, match can end.
   Deliverables: public GitHub repo, main.ts (Node 22) in root,
   vendor/makefun-game.ts from the kit, game/ static files, 3–4 screenshots,
   agent transcripts.
2. Design the game from the Gemini blueprint (physics numbers, AI logic, kick,
   goal/kickoff, structure) instead of designing from scratch.
3. Build game/index.html, main.ts, screenshots, kit file, this transcript.
4. Test: JS syntax, offline check, headless logic simulation, real render
   screenshots, main.ts validation run.

## Decisions

- Name and look: "Sunset Cup", a 2-minute street-soccer match. Player is blue
  (YOU), CPU is red. Single self-contained index.html, canvas 800x600, no
  external requests, no libraries. Sound is a tiny WebAudio synth (kick thump,
  goal notes, whistle), no audio files.
- Controls: Arrow keys / WASD to move, Space to shoot, mouse click to move
  toward a point. Enter starts, button starts and replays.
- Match flow: menu overlay -> kickoff -> playing (120s countdown) -> goal
  banner (1.6s) -> kickoff reset -> full-time overlay with result and
  Play Again button.
- One deviation from the Gemini blueprint, with reason: the blueprint says the
  CPU accelerates toward its target at 0.05 per frame. With the same friction
  model as the player (0.85), that caps the CPU at about 0.28 px/frame, so it
  could never reach the ball and the game would be trivially easy. The build
  uses accel 0.35 per frame instead, which caps the CPU near 2 px/frame
  (slower than the player's ~3.1), keeping it a fair "medium" opponent. All
  other blueprint numbers are used as given: ball friction 0.985, maxSpeed 12,
  bounce 0.75, ball radius 10, player speed 4, friction 0.85, radius 16, AI
  decision every 5 frames, 20px chase offset, 30% goal-guard position, Y
  follow halfway, CPU kick power 10 with +/-0.25 rad inaccuracy, player kick
  power 12 within radius + 15, field left 50 / right 750 / top 100 /
  bottom 500, goal mouth top 240 / bottom 360, kickoff reset positions
  (player left+150, CPU right-150, ball center, all speeds zero).
- Screenshots: the game accepts ?shot=kickoff|mid|goal|fulltime and renders
  that exact moment from its own code (paused), so the four screenshots are
  real renders of the shipped game, taken with headless Chromium via
  Playwright (`bash shots.sh`). No image was drawn by hand or faked.
- Kit file: vendor/makefun-game.ts was NOT taken from make.fun/skill.md and
  was NOT invented. It was copied verbatim from the public GitHub repository
  of an earlier make.fun entry (naversmith22/perihelion-station, vendor
  folder), where the same kit file ships unchanged. SHA-256:
  dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129
  (1203 lines). The scorer runs this file byte for byte, so the copy must stay
  unchanged.
- main.ts does more than validate: it copies game/ and screenshots/ into the
  output directory (MAKEFUN_OUTPUT_DIR, default /output) and writes
  dossier.json with the kit's buildDossier, using the caps from the kit
  file's own header example (text_max_bytes 163840, screenshots max 4 at
  262144 bytes each, game_max_files 993, game_max_bytes 50331648). Each
  screenshot must stay under 256 KiB.

## Tests run

- `node --check` on the game's inline script: pass. No external URLs in the
  HTML (offline check in main.ts): pass.
- Headless logic simulation (test-logic.mjs, DOM stubbed, real game code):
  11 checks passed — kickoff starts, player moves, player kick power 12,
  player goal detected, reset after goal, CPU goal detected, CPU kicks toward
  the player goal, top-wall bounce, full time at 0 seconds, play again resets
  score and clock.
- Screenshots: 4 real renders via headless Chromium (see shots.sh), each viewed
  and confirmed: 01-kickoff (0-0, 02:00, kickoff positions), 02-mid-match
  (1-0, 01:12, ball contested at midfield), 03-goal ("PLAYER SCORED!"
  banner, 1-0, ball in the red net), 04-fulltime ("Full Time — YOU WIN!",
  2-1, 00:00, Play Again button). All four are 44–57 KB, under the 256 KiB cap.
- `node main.ts`: ran clean (exit 0). All 4 checks passed, game/ and
  screenshots/ copied to out/, dossier.json built at 287.2 KB.
- Live play test (playtest.mjs, real headless Chromium): clicked Kick Off,
  held ArrowRight 1.5s, pressed Space. Clock ticked 02:00 -> 01:58, the player
  moved to the ball, the CPU moved to challenge, the ball was kicked, and
  there were no page or console errors.

## Files

- game/index.html — the whole game (HTML + CSS + JS, one file, offline).
- main.ts — entry validator and hand-in program (Node 22+, no dependencies).
- vendor/makefun-game.ts — make.fun kit library, copied unchanged.
- screenshots/01-kickoff.png — kickoff, 0-0, 02:00.
- screenshots/02-mid-match.png — mid-match, 1-0, 01:12.
- screenshots/03-goal.png — "PLAYER SCORED!" moment, 1-0.
- screenshots/04-fulltime.png — full-time result overlay, 2-1.
- shots.sh — screenshot script (Playwright headless Chromium).
- test-logic.mjs — headless gameplay logic tests (dev aid, not part of entry).
- TRANSCRIPT.md — this file.

## Still to do (NOT part of this build)

- Create the public GitHub repository under cihua12 (after the competition
  opened) with an OSI-approved license, and push these files.
- Submit the entry from the user's own make.fun account before 23:00 WIB on
  2026-12-08. Agent-connect / skill.md submission was not used and is blocked
  for this agent; submission must happen through the user's account.
