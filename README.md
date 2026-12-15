# Double Take — The Twinlight Gallery

![bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mietrea519-cyber/spot-the-difference-entry/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mietrea519-cyber/spot-the-difference-entry/reward.svg)

A spot-the-difference game built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261215-0400).

Six hand-drawn pictures hang in the Twinlight Gallery, each beside a twin
that is not quite true: a market sign repainted from PLUMS to PEARS, a cat
slipped off its crate, a lighthouse repainted at dusk, an owl gone from its
branch, tick turned to tock, a noodle shop suddenly selling dumplings.
Every scene is painted procedurally on canvas — no image files — and every
visit deals a fresh shuffle of the differences that can hide there.

## How to play

- Pick a picture in the gallery (click, or press 1–6). Difficulty rises
  from Gentle to Expert: more differences, subtler changes, shorter clocks.
- Click a difference in **either** picture to ring it in both. The counter
  up top always shows how many are left.
- Wrong clicks cost 5 seconds and break your streak; streaks earn bonus
  points. The hint lantern (H) pulses near one secret, then needs
  20 seconds to recharge.
- Keyboard play: arrow keys move an aiming ring, Enter guesses, H hints,
  L returns to the gallery, R restarts, M mutes the synthesized chimes.
- Finish a scene for a star rating; stars and best scores fill in on the
  gallery wall.

## Layout

- `game/` — the static game (open `game/index.html` from any static server;
  it plays offline with no network requests and no libraries).
  Source is split by job under `game/src/`: `scenes.js` and
  `scenes-more.js` paint the six pictures, `differences.js` catalogues
  every difference, `renderer.js` draws the gallery and HUD, and
  `input.js`, `scoring.js`, `hints.js`, `audio.js`, `progress.js` handle
  controls, points, the hint lantern, WebAudio chimes and star progress.
- `screenshots/` — four real renders of the game.
- `main.ts` + `vendor/makefun-game.ts` — hand the game in: copies `game/`
  and `screenshots/` to `/output` and writes `dossier.json`.
