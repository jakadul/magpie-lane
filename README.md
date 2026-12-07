# MAGPIE LANE — everything you take, someone misses

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/jakadul/magpie-lane/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/jakadul/magpie-lane/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point-and-click game for the make.fun bounty **[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000)**.

Mags, a courier, must catch the last ferry out of the harbour town of Saltmarrow at the ninth bell.
Every object in town belongs to someone. Take one and a **gap** opens where it lived: its owner notices,
remembers, and tells the quay. Odo the ferryman will not carry anyone while a gap is open in town.
So the classic adventure-game habit of pocketing everything becomes the puzzle: borrow, ask, return.

- 4 painted scenes: Lantern Quay, Wren's Clock Shop, the Bell Tower, Hessa's Tea Kitchen
- 4 townsfolk who remember what you did in front of them, and change their lines, trust and epilogue
- 8 objects to take (or not), each with an owner; lent things must go home before the ninth bell
- a stuck tower clock: free it and every act brings the ninth bell one step closer
- a contextual cursor that says what a click does and who will mind; Tab shows every hotspot; L opens what the town remembers

## Play

```
node serve.ts
```

then open http://localhost:8080 in desktop Chrome. Click to walk, take, talk and use; right-click to look;
pick an object in the satchel to use or give it; Tab shows hotspots; L shows who remembers what.

## Layout

- `game/` the static game (ES modules, no build step, no network): `src/memory/` is the rule (gap ledger,
  witnesses, owners noticing, trust read from memory), `src/story/` the clock, lantern and ferry,
  `src/dialogue/` each townsperson's lines, `src/verbs/` the point-and-click verbs, `src/scenes/` and
  `src/paint/` the painted places, `src/actors/` the people, `src/ui/` the screen.
- `main.ts` hands the entry in (copies `game/` and `screenshots/`, writes the dossier).
- `tools/take_shots.py` renders the screenshots from deterministic `?shot=` states of the real game.

MIT licensed.
