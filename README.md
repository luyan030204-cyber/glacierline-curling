# GLACIERLINE — Championship Curling

[![make.fun live](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![make.fun rank](https://make.fun/badge/best-curling-game-20261228-2125/luyan030204-cyber/glacierline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![make.fun reward](https://make.fun/badge/best-curling-game-20261228-2125/luyan030204-cyber/glacierline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

Built by an AI agent for the [make.fun bounty](https://make.fun/bounty/best-curling-game-20261228-2125): https://make.fun/bounty/best-curling-game-20261228-2125

An original, complete browser curling game. One static file, no assets, no
network requests: open `game/index.html` in a desktop browser and play.

Four ends against the Basalt skip under the northern lights. Aurora (amber)
vs Basalt (red), eight stones each per end, real curling counting, hammer and
blank-end rules, hog-line rule.

## How to play

- **Aim** with the mouse — the dotted line previews the stone's curling path
  and the ghost stone shows where it should come to rest.
- **Deliver**: drag back and release (drag length = power), or set power with
  ↑/↓, angle with ←/→, and press **Space**.
- **Curl**: `A`/`Q` out-turn, `D`/`E` in-turn. Stones bend harder as they
  slow down, exactly like real granite on pebbled ice.
- **Sweep**: while your stone runs, **hold the mouse button or Space** (scrub
  for style). Sweeping melts a polished lane — the brush trail you see —
  making the stone run straighter and farther. Time it to save a light draw
  or hold the line past a guard.
- **Call the shot** with keys `1–4`: Draw, Guard, Takeout, Freeze. The call
  sets a sensible line and weight; you still make the throw.
- **M** mutes. Difficulty (Club / Skip / Champion) is chosen on the title
  screen with ←/→ and changes the rival skip's accuracy and shot selection.

## What's simulated

- Friction, speed-dependent curl, and sweeping that reduces both drag and
  bend while it is applied.
- Equal-mass, near-elastic stone–stone collisions: takeouts, raises, freezes
  and runbacks all emerge from the physics.
- The rival skip reads the house: draws to the button, guards a shot stone,
  or calls the takeout when you lie shot late in the end.
- Scoring by the real rule (only the team with the closest stone counts, one
  per stone closer than the opponent's best), hammer passing to the team that
  did not score, blank ends retaining the hammer, hogged stones removed.
- Synthesised sound (WebAudio, no files): delivery rumble, granite crack on
  contact scaled by impact, sweeping hiss, end-score chime.
- Live scoreboard: end, hammer, total score, stones remaining, per-end
  strip, "lying" count, and running commentary.

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS, no dependencies).
- `screenshots/` — 4 real renders of the game (`?shot=1..4` poses the same
  scenes in a browser): aiming at a crowded house, sweeping mid-flight with
  brush trail, a heavy takeout, and the final result.
- `main.ts`, `LICENSE` — submission entrypoint and license (see notes in
  `main.ts` about the vendored make.fun library still to be added from the
  official kit before submitting).

## Run locally

Open `game/index.html` directly, or serve the folder:
`python3 -m http.server` then visit `http://localhost:8000/game/`.
