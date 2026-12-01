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

## Sal's Tavern Run art (in review)

`game.html` now draws with rendered image layers instead of hand-drawn canvas shapes. The rules, controls and scoring are unchanged.

- Art lives in `public/assets/optimized/run-*-v1.webp`: two wall or street sections per stage (`street-a/b`, `tavern-a/b`, `kitchen-a/b`, `night-a/b`), two skies, three floors, the character atlas (`run-hero`: 8 run frames, jump, fall, slide, tumble) and the prop atlas (`run-props`: stool, keg, spill, neon sign, mug, power-ups, lamp post). Frame coordinates are the `HERO` and `PROPS` tables in `game.html`.
- The images were generated on Higgsfield with no lettering. The game writes "SAL'S TAVERN" on the blank shop sign, puts the real logo on the hanging sign, and letters the neon sign.
- The first stage's art loads before the Start button enables (six second cap); later stages load in the background. Until a stage's art arrives the old drawn scenery is used, so the game still works if an image fails.
- These files are served with a one-year immutable cache. If one changes, save it under a new name (`-v2`) and update the name in `game.html`.

Difficulty (second pass, in review): the run starts at 330 px/s and reaches top speed after about half a minute, and the gap between patterns keeps shrinking after that. New hazards move toward the player (the bar cat, rolling kegs, flying pizzas that come in low or high) and get a "!" marker at the screen edge before they arrive; stacked kegs need a held or double jump. Coming down on top of a keg, stool or stack is a bounce that scores and can be chained. The cat and pizza sprites are in `run-extra-v1.webp` (`EXTRA` table in `game.html`).

`play.html` is a small page that links to both games, for sending to people to test. The games' back link returns to it when opened from there (`?from=play`).

## Pour & Slide (new game, in review)

`pour.html` is a second game: pour a pint at the tap, then slide it down the bar to a coaster.

- **Pour:** hold to pour. Where your thumb is sets the tilt (edge = tilted, middle = upright). Tilt keeps the foam down but the glass holds less, so you straighten as it fills. Letting go with the glass at least 80% full sends it after a short pause.
- **Slide:** flick the pint up the bar. Stop distance grows with flick speed; off the side or the far end is a smash.
- **Scoring:** up to 100 for the pour and 100 for the slide, multiplied by a streak of perfect serves, plus a speed bonus. Three strikes (smash, sent back, too slow) end the shift.
- **Artwork:** photoreal layers in `public/assets/optimized/pour-*-v1.webp` (tap scene, bar scene, empty glass on black, full pint, foam and beer textures). The beer, foam and stream are drawn in code between the photo layers; the glass highlights are added with a `screen` blend. Positions measured on the artwork are constants at the top of the script (`SC`, `GL`, `BAR`, `PINT`), so replacing an image means re-measuring those.
- **Leaderboard:** same API as the runner with `game=pour`, stored under separate `sals-pour:*` keys.
- **Testing:** add `?debug` for `window.__pour` hooks, `?debug&grid` to draw the bar's perspective grid.

### Daily Shift (in review)

`pour.html` now has a second mode beside the endless one. "Today's shift" is six rounds: three pour-and-slide orders and three quick games (remember four orders, slice garnishes, stack beer crates), in an order and with details seeded from the date in New York, so everyone gets the same shift each day.

- Each round scores 0 to 100 and shows as 🍺 (88+), 🟨 (60+), 🟧 (35+) or 💥. Points are ten per score point plus 250 for a 🍺.
- The first finished shift of the day is saved on the device (`salsShift` in localStorage) with a day streak; later runs that day are practice. "Share my result" uses the phone's share sheet, or copies the text.
- There is no shared daily leaderboard yet. That needs the KV store connected, and a `sals-shift` board added to `api/submit-score.js` and `api/leaderboard.js`.
- Shift #1 is 1 December 2026 (`SHIFT_EPOCH`). The item art for the quick games is `pour-mini-v1.webp` (`MINI` table in `pour.html`).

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
