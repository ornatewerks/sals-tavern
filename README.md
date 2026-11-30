# Sal's Tavern Website + Tavern Runner Game

Premium small-town tavern website and mobile-first browser game for Sal's Tavern in Hoosick Falls, NY.

Live site:
https://sals-tavern.vercel.app/

Live game:
https://sals-tavern.vercel.app/game.html

## What is in this repo

- `index.html` — current Sal's Tavern homepage.
- `game.html` — current Sal's Tavern Run game.
- `api/leaderboard.js` — Vercel leaderboard API endpoint.
- `api/submit-score.js` — Vercel score submission API endpoint.
- `manifest.webmanifest` — PWA manifest.
- `service-worker.js` — offline game cache.
- `public/assets/` — site assets.
- `docs/plans/fullscreen-ios-game-rebuild.md` — implementation plan for the next game upgrade.
- `docs/project/fullscreen-ios-game-project.md` — project tracker / execution checklist.

## Current game status

The current game is a mobile-first canvas runner, all in `game.html`:

- Tap to jump (hold for a higher jump), tap again in the air for a double jump, swipe down to slide.
- Hand-shaped obstacle and beer patterns that get harder with distance; speed is capped so there is always time to react on a phone.
- Four scenes that rotate as you run: Classic Street, Tavern Room, Kitchen Rush, Last Call.
- Combo meter, multipliers, close-call bonuses, power-ups, and three per-run missions.
- Pause button, auto-pause when the tab is hidden, optional sound.
- Local best score, plus leaderboard and score submission through the Vercel API routes (needs the KV env vars).
- PWA manifest and service worker.

All art is drawn in code on the canvas; the old sprite sheet in `public/assets/` is no longer used.
`game.html?debug` exposes `window.__salsCtl` for automated play-testing.
The previous version is kept at `backups/game-before-arcade-upgrade.html`.

## Pour & Slide (new game, in review)

`pour.html` is a second game: pour a pint at the tap, then slide it down the bar to a coaster.

- **Pour:** hold to pour. Where your thumb is sets the tilt (edge = tilted, middle = upright). Tilt keeps the foam down but the glass holds less, so you straighten as it fills. Letting go with the glass at least 80% full sends it after a short pause.
- **Slide:** flick the pint up the bar. Stop distance grows with flick speed; off the side or the far end is a smash.
- **Scoring:** up to 100 for the pour and 100 for the slide, multiplied by a streak of perfect serves, plus a speed bonus. Three strikes (smash, sent back, too slow) end the shift.
- **Artwork:** photoreal layers in `public/assets/optimized/pour-*-v1.webp` (tap scene, bar scene, empty glass on black, full pint, foam and beer textures). The beer, foam and stream are drawn in code between the photo layers; the glass highlights are added with a `screen` blend. Positions measured on the artwork are constants at the top of the script (`SC`, `GL`, `BAR`, `PINT`), so replacing an image means re-measuring those.
- **Leaderboard:** same API as the runner with `game=pour`, stored under separate `sals-pour:*` keys.
- **Testing:** add `?debug` for `window.__pour` hooks, `?debug&grid` to draw the bar's perspective grid.

## Around Town (3D free-roam, first slice, in review)

`town.html` is a third-person walk around one block of an invented, Hoosick Falls-style village. It is not a map of the real streets.

- **World:** Classic St and Main St crossing at Sal's corner, storefront rows, houses, a park with a gazebo, the river and a bridge. Built in code with three.js (`public/assets/vendor/three-0.170.module.min.js`, MIT). Storefronts are flat photo textures (`public/assets/optimized/town-f*-v1.webp`); Sal's sign uses the real logo and the back bar inside uses a crop of the real interior photo.
- **Play:** virtual joystick plus drag-to-look on phones, WASD plus mouse on desktop. One gold action button talks, opens doors, picks things up and drives.
- **Content:** eight townspeople outside, Sal and two regulars inside, three errands (Rosie's to-go order, Lou's cap, Tina's dog), ten gold coasters, and Hank's pickup to drive. Sal's is the only building you can enter; "Work the taps" opens `pour.html`.
- **Progress** is saved in `localStorage` under `salsTownV1`.
- **Testing:** `?debug` exposes `window.__town` (teleport, camera, state).

## Next upgrade direction

The next version should become a full-screen iOS-style tavern runner:

- Fullscreen canvas with HUD overlay.
- Home-screen/PWA app feel.
- Premium side-scroller movement with the player fixed left and hazards coming from the right.
- Tap-to-jump as the primary action, with swipe-down-to-slide for neon signs.
- Combos, multipliers, near-miss bonuses, and power-ups.
- Tavern-specific stages: Classic Street, Inside the Tavern, Kitchen Rush, Last Call.
- Real weekly leaderboard with Vercel KV/Redis.

Start with:

```bash
open docs/plans/fullscreen-ios-game-rebuild.md
open docs/project/fullscreen-ios-game-project.md
```

## Local development

From this folder:

```bash
python3 -m http.server 8765
```

Then open:

```text
http://127.0.0.1:8765/
http://127.0.0.1:8765/game.html
```

## Homepage images and fonts

The homepage loads resized AVIF/WebP photos from `public/assets/optimized/` and
self-hosted fonts from `public/assets/fonts/`. Both folders are served with a
one-year immutable cache (`vercel.json`), so never overwrite a file there —
add a new file name and update `index.html` instead.

The full-size originals (`sals-tavern-exterior-ai-hero.png`, `sals-interior-bar.jpg`)
stay in `public/assets/` as masters. Do not link them from a page: the hero PNG is 15 MB.

## Deploy

This repo is linked to Vercel. To deploy manually:

```bash
HOME=/Users/willkenneedy vercel deploy --prod --yes
```

## Notes

Do not hard-code fake ratings, fake reviews, or stale leaderboard data. Live business/social/review links should stay the source of truth unless a verified API integration is added.
