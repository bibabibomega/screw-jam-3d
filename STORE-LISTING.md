# Store Listing — Google Play (US / English) — ASO version, free release, no ads

Last updated: 2026-12-01. The previous version of this file is kept word for word in the appendix at the bottom.

Rule: only describe what the build really does. Google Play can reject or remove apps for misleading metadata,
keyword stuffing, or other apps' names in the listing.

---

## 0. MUST DO before submitting (blockers)

1. **Rename the app. "SCREW JAM" is a registered US trademark** of Rollic Games (US Reg. No. 8209693, serial 99024148,
   registered 2026-04-14, class 9: downloadable mobile game software). Rollic's "Screw Jam" is one of the biggest games
   in this niche. Using "Screw Jam" in our title is likely to get a trademark complaint and the listing pulled.
   Other names in this niche that are also filed as trademarks: SCREW MASTER, SCREW PLAY, SCREWZZLE, SCREW OCEAN,
   "Screw Tap Jam™". Avoid all of them in the title, descriptions, screenshots and ads.
   - **Chosen by owner on 2026-12-01: Bolt Clack 3D: Screw Puzzle** (details in section 1). No app or trademark found under
     "Bolt Clack" in a web search on 2026-12-01. Before you commit, search the USPTO trademark database
     (tmsearch.uspto.gov) for "BOLT CLACK" yourself; this is not legal advice.
   - Done 2026-12-01: renamed in `index.html`, `manifest.webmanifest`, `capacitor.config.json` appName, package.json,
     README, the feature graphic and the privacy policy.
2. ~~Remove the ad buttons from the game.~~ **Done 2026-12-01.** `ADS_ENABLED = false` in `index.html`: "➕ Slot" and
   "➕ Add a Slot" (on the lose screen) are free, up to 5 slots, each counts as one help for stars. When hammers run out
   the game says how to earn more (3-win streak, Daily) instead of showing an ad. The AdMob code is still there but never
   runs; set `ADS_ENABLED = true` when you add real ads (and update this listing + Data safety the same day).
3. ~~Retake screenshots and the feature graphic.~~ **Done 2026-12-01 (second pass).** The first note here was wrong: the files in
   `store-assets/` still dated from 2026-11-11 with the old name and an "Ad" button. They are now regenerated:
   `store-assets/screenshot-1..6.png` (1080x1920) and `feature-graphic-1024x500.png`, new name, no "Ad" anywhere.
   Regenerate with `node tools/store-raw.js` (captures raw scenes with headless Chrome), then `py -3.13 tools/store-assets.py`
   (adds headlines, needs Pillow), then `node tools/feature-graphic.js`.
4. Rebuild the APK/AAB and push the web build (privacy policy) so the public pages show the new name.

---

## 1. App title (max 30)

**Bolt Clack 3D: Screw Puzzle** — 27 chars

Why: the title is the strongest ranking field on Google Play. "Screw puzzle" is the core search term of the niche,
"bolt" and "3D" are the next most used words in competitor titles (Screw Sort: Nuts Bolts Puzzle, Bolts Off: Screw 3D
Puzzle, Screw Sort Puzzle 3D...). "Clack" is our own brand word (the game already sells "enjoy the clack") so the name
is ownable and easy to remember.

Alternatives if you dislike it (check the trademark the same way):
- Nuts & Bolts: Screw Pin Puzzle — 30 chars. Most keywords, but generic: weak brand, many look-alike apps.
- Bolt Clack: Nuts & Bolts 3D — 27 chars.

Do not put "Free", "#1", "Best", emoji or ALL CAPS in the title (Play metadata policy).

## 2. Short description (max 80)

**Tap, unscrew & sort colorful bolts! A relaxing 3D screw puzzle. Plays offline.** — 78 chars

Alternative (more keywords, less emotion), 78 chars:
Unscrew bolts, drop plates & sort nuts and bolts. Offline 3D screw pin puzzle.

Why: Google indexes the short description. It repeats "unscrew", "bolts", "3D screw puzzle" and adds "offline",
one of the top modifiers people type for casual puzzles.

## 3. Full description (max 4000) — 1,612 chars

```
Love a satisfying screw puzzle? Bolt Clack 3D is a relaxing nuts and bolts game where every tap goes clack!

Tap to unscrew colorful bolts, watch wooden and metal plates swing and drop with real 3D physics, and sort every bolt into the box of the same color. Plan your moves, keep the spare slots free and clear the whole board. Easy to learn, surprisingly clever to master.

HOW TO PLAY
• Tap a bolt to unscrew it. A bolt under a plate can't be reached until the plate above is gone.
• Bolts that match the color box fly straight in. Other colors wait in a spare slot.
• Fill a box with 3 bolts to send it away and open the next box.
• Don't let the spare slots fill up or the board jams!
• Stuck? Use a Hint, smash a bolt with the Hammer, or open an extra slot.

FEATURES
• Satisfying 3D screw pin puzzle: plates hang on their last bolt, swing and fall with gravity.
• Endless levels, each checked to be solvable, from calm warm-ups to real brain teasers.
• Daily Challenge: a new hard nuts and bolts puzzle every day, with a daily streak.
• Earn 3 stars, build win streaks and replay any level to beat your best.
• Crisp clicky sounds and gentle haptics, an ASMR-style break for your mind.
• Play offline: no Wi-Fi needed, no account, no sign-up.
• No ads. Just the puzzle.
• Color-blind friendly: every bolt color also has its own shape.
• Soft pastel look that is easy on the eyes.

A great logic game for a coffee break, your commute or winding down before bed. If you enjoy color sort, pin pull or wood puzzle games, you will feel right at home.

Download Bolt Clack 3D: Screw Puzzle and start unscrewing!
```

Keyword coverage (each 2 to 4 times, natural sentences, no lists of bare keywords):
screw puzzle, nuts and bolts, bolt(s), unscrew, 3D, pin puzzle, sort, offline, relaxing, satisfying, brain teaser,
logic game, ASMR, wood puzzle, color sort, daily challenge.

When you add AdMob later: delete the line "No ads. Just the puzzle." and switch "Contains ads" to Yes on the same day.

## 4. Play Console settings

| Field | Value |
|---|---|
| App or game | Game |
| Category | **Puzzle** (where the whole niche ranks; "Casual" puts you against far larger games) |
| Tags (pick up to 5) | Puzzle, Logic, Brain games, Casual / Relaxing, Offline (pick what Play currently offers closest to these) |
| Free or paid | Free |
| Contains ads | **No** |
| In-app purchases | None |
| Data safety | No data collected, no data shared (true only while there is no AdMob/analytics) |
| Target audience | 13+ (avoid the under-13 Families program unless you want its stricter rules) |
| Content rating | Fill IARC honestly; expected Everyone |
| Default language | English (United States) — en-US |

Tip: Play "custom store listings" per country are free. Once live, the same English text can be reused for UK, Canada,
Australia (en-GB / en-AU) with "colour" spelling.

## 5. Graphics

**Icon (512x512).** Make it read at 48 px: one big bolt head (+ shape) on a single plate, bright yellow/orange on a
mint background, no text. The current icon idea is right; make the bolt bigger (about 60% of the icon) and the outline
thicker so it stands out next to the many brown wooden icons in search results.

**Feature graphic (1024x500).** Redo with the new name. Keep the phone mock-up, show the board without "Ad" buttons,
large title "BOLT CLACK 3D" plus "Screw Puzzle". Keep text inside the middle area (Play may crop edges).

**Screenshots (1080x1920; the first 3 matter most because they show in search).** Ready in `store-assets/`:
1. TAP & UNSCREW! — hint ring on the bolt to unscrew.
2. MATCH COLORS TO CLEAR! — bolt flying into the matching box.
3. DON'T GET JAMMED! — waiting slots filling up.
4. A NEW DAILY CHALLENGE — the Daily board with today's date.
5. EARN 3 STARS — the Level Complete screen with confetti and 3 stars.
6. ENDLESS PUZZLES, NO ADS — a late level. ("No ads" is true for this release only; change the caption and re-export if ads are added.)
Not shown on purpose: a "plate swinging past the edge" shot, because that moment is hard to capture honestly.

**Promo video (optional, high impact).** A 15 to 30 s portrait YouTube clip of real gameplay (unscrew, plate drop,
box clears) autoplays at the top of the listing; no fake gameplay.

## 6. What NOT to write (policy)

- No competitor names (Screw Jam, Screw Master, Screw Sort Puzzle 3D, Wood Nuts & Bolts...) anywhere, including
  "like Screw Jam". Use generic terms: "screw puzzle", "pin puzzle", "nuts and bolts game".
- No unverifiable claims: "#1", "best puzzle game", "IQ 120+", "100+ levels", "new levels every week".
- No keyword lists at the end of the description, no repeating a word more than about 5 times.

## 7. After launch (ASO is ongoing)

- Ask for a rating only after a win (Play In-App Review API): ratings and install velocity weigh heavily in ranking.
- Every 4 to 6 weeks, A/B test the icon and first screenshot with Play "Store listing experiments" (free).
- Watch Play Console > Statistics / Acquisition search terms to see what people really type, then adjust.
- Retention matters for ranking: difficulty currently loops (max 12 screws / 4 colors). Harder later levels will help.

---

## Appendix: original listing (before the 2026-12-01 ASO edit), kept unchanged

## Screw Jam 3D: Nuts & Bolts — Store Listing (US / English)

Written to match what the game actually does today. Do not add features to the listing that are not in the build
(Google Play can remove apps for misleading metadata). Update this file when you ship new features.

### App title (max 30) — 26 chars
Screw Jam 3D: Nuts & Bolts

### Short description (max 80) — 77 chars
Unscrew pins, drop metal plates and solve satisfying 3D nut and bolt puzzles!

Alternative (ASMR angle, 78 chars):
Tap, unscrew and match colorful bolts into boxes. Pure satisfying 3D puzzle fun!

### Full description
Looking for a satisfying brain teaser? Welcome to Screw Jam 3D: Nuts & Bolts, where logic meets relaxing, clicky mechanics!

Tap to unscrew colorful bolts, drop the tangled wooden and metal plates, and sort every bolt into the matching color box. Can you clear the whole board before your spare slots fill up?

HOW TO PLAY
• Tap a bolt to unscrew it. Bolts covered by a plate can't be reached until the plate above is gone.
• Bolts that match the box on top fly straight in. Every other color waits in a spare slot.
• Fill a box with 3 bolts to send it off and open the next one.
• Don't let the spare slots fill up, or the board jams!
• Stuck? Use a Hint, smash any bolt with the Hammer, or watch an optional ad to unlock an extra slot.

FEATURES
• Satisfying 3D physics: plates swing on their last bolt and fall with real gravity.
• Endless levels: every level is checked to be solvable, from relaxed warm-ups to real brain-burners.
• Daily Challenge: a new hard puzzle every day, plus a daily streak.
• Win streaks and 3-star ratings: replay any level to beat your best.
• Smooth, clicky sounds and gentle haptics.
• Works offline. No account, no sign-up.
• Color-blind friendly: every color has its own shape.
• Clean pastel look that is easy on the eyes.

Take a break, sharpen your mind and enjoy the clack. Download Screw Jam 3D: Nuts & Bolts and start unscrewing!

### Keywords to work into the text naturally (do not stuff)
screw jam, nuts and bolts, screw puzzle, unscrew, pin puzzle, sort puzzle, logic puzzle, brain teaser, asmr puzzle, offline puzzle

### Notes on the suggestions you pasted
- Kept: title, short-description approach, offline claim (the build now bundles Three.js, so it works without internet),
  haptics, satisfying-sound angle, screenshot headline ideas.
- Changed: the pasted text promised Drill, Shuffle and Extra Hole boosters, "100+ levels" and "new content added weekly".
  The build has Hint, Hammer and +1 Slot, plus stars, win streaks and a Daily Challenge, and levels are generated without a fixed count. The text above says only what exists.
- Now implemented from your list: win streak (every 3 wins = +1 Hammer) and Daily Challenge (+1 Hammer, daily streak).
- Still not features, so not in the listing: hearts/energy, push notifications, skins, treasure chests.
- Ad creative "Only people with IQ above 120 can solve this" is a risky claim. Google Ads and the Play policy on
  misleading ads can reject it. Prefer "Can you solve this?" style hooks.

### Screenshot headlines (ready-made in store-assets/screenshot-1..6.png, 1080x1920)
1. TAP & UNSCREW!  2. MATCH COLORS TO CLEAR!  3. DON'T GET JAMMED!  4. A NEW DAILY CHALLENGE  5. EARN 3 STARS  6. ENDLESS PUZZLES, NO ADS

### Before submitting to Google Play / App Store
- Replace the demo "Rewarded ad" countdown with a real ads SDK (AdMob) and use test ads while developing.
- Publish a privacy policy URL (required when the app shows ads or collects any identifier).
- Complete the Data safety form (Play) / App Privacy (Apple), content rating questionnaire, and target audience.
  Choose a general-audience rating, not "designed for children", unless you are ready for the stricter Families rules.
- Wrap the web build as a native app (for example Capacitor) and test on real low-end phones.
