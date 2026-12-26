# Embervale — Open World

A single-file, zero-asset open-world action RPG in pure Canvas + WebAudio.
Open `index.html` in any modern browser — no build step, no server, no network.

## The World
One seamless 170×125-tile vale with five distinct regions:
- **Embervale Grasslands** — flower meadows, emberbloom herbs, roaming boars
- **Pinewood Forest** — dense pines, wolves and cinder sprites
- **Mirror Lake** — shoreline, bridge and river, slimes fouling the water
- **Ember Village** — houses, plaza, quest-giving NPCs, safe respawn point
- **Sunken Ruins** — broken pillars, skeletons, powder imps and the Ruin Warden

## Systems
- **Day/night cycle** (~4 min): dawn, noon, dusk, starless night with player
  lantern glow, waypoint lights; monsters aggro from farther at night
- **Weather**: clear / rain (with lightning + thunder) / rolling fog banks
- **NPC quest chain (4 quests)**: kill wolves → gather emberbloom → clear lake
  slimes → slay the Ruin Warden. Objective tracker, gold arrow + distance,
  `!`/`?` markers, dialogue boxes, gold + XP rewards
- **Combat**: mouse-aimed 3-hit combo with hit-stop, dash (Shift), Ember
  energy meter and screen-clearing **Ember Nova** (Space), potions (Q)
- **Enemies with distinct AI**: wolves (pack chase), slimes, charging boars
  (telegraph → charge → rest), ranged cinder sprites, skeletons, exploding
  powder imps (fuse + AoE), golden **elites**, and the 3-phase **Ruin Warden**
  boss (fan / ring / spiral bullet patterns + summons)
- **Relic build system**: level up → choose 1 of 3 relics (10 total), several
  change how you play — piercing combo waves, Nova fire-ring, exploding dash
  afterimages, kill-stacking attack speed…
- **Loot & exploration**: 8 treasure chests, magnet gold coins, potion drops,
  discover-region XP, minimap (waypoints/chests/NPCs/elites/player)
- **Waypoints**: 4 fast-travel stones (E to travel to the next)
- **Auto-save**: level, relics, quests, chests, gold and position persist in
  `localStorage`; Continue from the title screen. Death respawns you in the
  village with progress kept.
- **Audio**: all SFX synthesized with WebAudio (swings, hits, Nova, thunder,
  quest jingles…), M to mute
- **Touch support**: virtual joystick, attack/Nova/dash/potion/interact
  buttons, auto-aim, tap-to-choose relics

## Controls
| Input | Action |
|---|---|
| WASD / Arrows | Move |
| Mouse + Click (hold) | Aim + 3-hit combo attack |
| Space / Right-click | Ember Nova (when meter is full) |
| Shift | Dash |
| E | Talk / open chest / use waypoint |
| Q | Drink potion |
| Esc / P | Pause |
| M | Mute |

## Tech notes
- Single HTML file (~55 KB), Canvas 2D at 1280×720, `requestAnimationFrame`
  with delta-time and dt clamp
- Procedural terrain via value noise (lake, forest density, ruins, paths
  carved between landmarks, bridge over the river)
- Code sections: world-gen → relics/quests → state/save → input → actions →
  update/AI → rendering/HUD → screens/main loop
