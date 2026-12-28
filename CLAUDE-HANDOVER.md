# Migrating TomatoTimers from Kimi Work to Claude — Handover Guide

Written 2026-12-28 for Andy's switch to Claude in January 2026. Two companion files are in the repo root:
- `CLAUDE.md` — **automatically read by Claude Code** at the start of every session in this folder. Holds the golden rules, site invariants, mirror ritual, and test setup.
- `AGENTS.md` — **the master brain** (2,980+ lines, unchanged in authority). Claude is instructed by `CLAUDE.md` to read it before working.

`CLAUDE-HANDOVER.md` (this file) is the bridge document: what you do to switch tools, what to paste into Claude's memory, and the technical map that doesn't fit cleanly in rules.

---

## 1. For Andy — how to switch (non-coder friendly)

1. **GitHub Desktop stays exactly the same.** Same repo, same `development → master` branch flow, same rule: nothing publishes until you commit + push. Claude only edits files.
2. **On the Mac (this machine):**
   - If you use **Claude Code**: install it, then open a session with the project folder set to `/Users/andyfebrianto/Documents/GitHub/andygiovanny.github.io` (in Claude Code, run it inside that folder). `CLAUDE.md` loads automatically — you don't even have to explain the project.
   - If you use **Claude Desktop (chat, not Code)**: it does NOT auto-read files or run terminal commands reliably for long multi-file batches. For repo work, Claude Code (or Claude Desktop with filesystem/code tools pointed at the repo folder) is the right choice. Your existing repo path stays identical.
3. **On the Windows PC:** Claude Code with the folder `C:\Users\andyg\Documents\GitHub\andygiovanny.github.io`. Note that **probe/test folders do NOT sync through GitHub** (see §6 below) — if you want probes on the PC, copy `workbench/_work` and `workbench/_work/shot/node_modules` (or reinstall playwright-core there) and `_backups` by hand (USB/Drive — not git).
4. **First prompt to give Claude** (paste once, then chat normally):
   > Read CLAUDE.md and AGENTS.md (Golden rules + Site conventions + the newest 20 Work log entries). Confirm you understand the branch rules, rule 7 (user data), rule 8 (plan + model + estimate before build), rule 11 (only build what I approve), and the AGENTS.md mirror sync. Then summarize where the project stands right now and what is waiting for me to merge.

5. **Model choice on Claude** (replaces Kimi's Light/Medium/Heavy):
   - **Light** (CSS tweaks, cache bumps, link swaps, translations port of existing patterns) → **Sonnet** (or Haiku for trivial bulk find-replace).
   - **Medium** (new features, multi-file ports, UI bug fixes, Workbench work) → **Sonnet**.
   - **Heavy** (repo/git mysteries, brand-new architecture, bugs that survive 2 fix attempts) → **Opus**.
   - Whatever the name, **the ritual doesn't change**: Claude states plan + model + time estimate and stops until you say go (AGENTS.md rule 8).

---

## 2. Copy-paste block for Claude's Memory (or Project Instructions)

Paste this into Claude's "Memory" / project instructions if your client has one. It is written in first person from Andy:

```
I am Andy — non-coder, design & content. Repo: andygiovanny.github.io (TomatoTimers.com), static vanilla-JS Pomodoro/timer site, no build step.
Work rules:
- NEVER run git commit/push/pull/merge/checkout on my behalf. I review in GitHub Desktop, commit + push to `development`, then merge development→master on github.com. Nothing goes live until I merge.
- NEVER suggest terminal commands or dev servers to me — run them yourself silently and report results in plain English.
- BEFORE any build: give plan + recommended model + time estimate, then STOP until I say "go". Only build exactly what I approved — no bonus features, no unrequested migrations, no "generosity" (rules 8 & 11 in AGENTS.md).
- English master pages first; NEVER touch id/ es/ pt/ vi/ translations without my explicit go (id is pilot).
- localStorage user data is untouchable (rule 7): never rename keys, never overwrite saved data on seed/update, seed only when key is null, additive fields only.
- Free-forever product rule: no freemium/paywall on features; revenue is ads (BuySellAds) + optional Supporter perks.
- Always read AGENTS.md before work and update its work log + sync the 3 mirror copies (verify md5) after every completed batch.
```

---

## 3. Current state on 2026-12-28 (end of Kimi era)

- **Branches:** `development` = commit `79522c8` ("h"), **committed and pushed to `origin/development`**, clean working tree at handover time (plus my three new doc files `CLAUDE.md`, `CLAUDE-HANDOVER.md`, and a one-line AGENTS.md log note — uncommitted, harmless). `master` = `15fedec`, **5 commits behind `development`** → **live site does not yet have the December release work** until Andy merges `development → master` on GitHub.
- **Latest shipped-on-development highlights (all tested green):**
  - Tasks: `/tasks/` deep task manager (smart lists, tags, search, sort, custom scrum Kanban columns, calendar dropdown with Tasks/Countdowns/Repeats layers, Apple-style repeating tasks, focus progress bars `spentMs`/`estTotalMs`). Shared store `tt_tasks_v1` unified across all 25 timers (custom-timer `byo_tasks` merged via one-time migration with backup + marker).
  - Task band standardized on main `index.html` spec (white `#FFFFFF` band, 1200px container, `Full Task` bridge button → `/tasks/`, Option B Apple-style ghost sound pill) on all 5 EN timers AND ported to all 20 translated timers.
  - i18n rollouts completed 2026-12-28: `/xx/reward/` (4 pages, engine `tt-rewards.js` localized via `STR` 62-key × 5 lang table), `/xx/tasks/` (4 pages, full UI/JS/FAQ localization), plus EN leak fixes (Batch A: Full Task pills, days-until JS links, home/ambience/timer links → in-language URLs) and Batch B (reward pin chip + localized `ttstatpins.js` strings on all 20 translated timer pages).
  - **Christmas auto-default RETIRED 2026-12-28:** `tt-custom-theme.js` v1.7 no longer auto-applies Christmas. New visitors default to light. Christmas preset still in the Seasonal dropdown group. Users who already got it keep it (rule 7).
  - Reward Yourself: `/reward/` subfolder + 4 translations, v3 card-pool UI with duck icons, master switch OFF by default, persistent dismissible `#ttr-pop` notifier on timer pages + Workbench, inline reward widgets (`reward-s` 5×1, `reward-m` 6×4 native blocks, editor opens as modal ON the board, zero `/reward/` links inside widgets).
  - Mascots: catalog 112 items across 16 series; 1-by-1 chase unlock engine (zero-start rule — no retroactive credit, streak points = 2 consecutive focus days = 1 point), supporter mascots live premium check, pin chip + mascot widgets.
  - Workbench: Route B board (11 cols × 96px pitch = **1044px** content width, clears ads from 1400px), live parting drag with soft settle (no iframe reload on drop), iOS-style picker sheet, Board Extras native blocks (duck, notes, next task, clock, stopwatch), YouTube playlist widgets, mascot unlock widgets, tasks S/M/L + kanban/calendar embeds, theme tier-1+2 dark fixes.
  - Supporter payments live (see §5), theme engine + View Transition cross-fade (no start flash).

---

## 4. Architecture & file map

### Pages & languages
- **11 translated folders per language × 4 languages** (`id`, `es`, `pt`, `vi`): `index.html`, `52-17/`, `20-20-20-rule/`, `flowtime/`, `custom-timer/`, `ambience/`, `days-until/`, `streaks/`, `stats/`, `reward/`, `tasks/`.
- **EN-only pages (no translations):** `workbench/`, `themes/`, `support/`, `spotify/` (widget-only — direct visits bounce to `/workbench/`), `youtube/` (widget-only, same bounce), `dino/`.
- Every translated page set has a 6-link hreflang cluster (`en`, 4 langs, `x-default`), per-language `<title>`/meta/canonical, `tt_lang` dropdown persistence, and `tt_lang` auto-redirect on EN pages — **EXCEPTION:** `/tasks/` EN has NO `tt_lang` redirect (see open items).

### Shared JS engines (`assets/js/`)
| File | Current cache ref / version | Purpose & keys |
|---|---|---|
| `tt-custom-theme.js` | `?v=1.7` (61 pages) | Custom theme studio engine + 1 built-in preset (`BUILTIN_PRESETS`, id `builtin:christmas`). LocalStorage: `tt_theme_custom_v1` (state `{themes, activeId}`), `tt_theme_v1` ('light'/'dark' base), `tt_mascot_preset_backup_v1` (mascots saved on preset activation, restored on exit). Limits: free = 1 custom theme (`FREE_LIMIT`), supporter unlimited (soft cap 12). `?v=1.7` boot migration removed. Uses native View Transitions for user-pick cross-fade (`document.startViewTransition`). `IS_STUDIO` = neutral chrome (themes page has own chrome applier). |
| `tt-mascot.js` | `?v=1.16` (registry v1.16, header says v1.9) | Animated WebP mascot replacement. Registry `TTMascot.availability()` (112 items), series lists. Key `tt_mascots_v1` per-page mascot assignments. Locked picks fall back to Default. |
| `tt-mascot-unlocks.js` | `?v=1.14` (engine v2.2) | 1-by-1 chase unlocks. State `tt_mascot_unlocks_v1` (`{v:2, mig:1, chase:{id,base,dayCredit}, acc:{}, seen:{}, last, dcDay, dchase}`) + `tt_mascot_pin_v1`. Zero-start: banked unlocks permanent, only active chase accrues, freeze on switch. Metrics read from `window.ttStats` all-time. |
| `tt-rewards.js` | `?v=1.6` (header v1.3) | Reward Yourself engine (`window.TTRewards`). Key `tt_rewards_v1` `{v:1, enabled, claims, history, pool:[{id,name,color,icon}], goal, pausedProgress, dismissedFor, notifiedFor}`. i18n via `TT_REWARDS_LANG` or path prefix `/xx/`. Provides `openEditor()` (full modal `#ttr-overlay`), `openClaim()` (shuffle modal), `#ttr-pop` notifier on `TT_TECHNIQUE` pages + workbench (never inside `tt-embed` iframes). |
| `ttstatpins.js` | `?v=2.14` (all 25 timer pages) | Pin chips into `#statsPins` on timer pages. Key `tt_stat_pins_v1` (`{pins:['focus:today','mascot:unlock','reward:goal',...]}`, cap 5 — fresh users full at 5 by default). Localizes via `<html lang>` (`L` + module `T`). Signature-guarded updates (no flicker). |
| `ttstats.js` | `?v=1.1` | Stats recorder (`window.ttStats`) — `tt_stats_v1` + live session key `tt_stats_live_v1` (probe stats via `ttStats.recordSession`, NOT fake shapes). |
| `tomato.js` | `?v=1.0` | Main pomodoro engine on `index.html`. |
| `tt-sync.js` | `?v=1.6` | Google sign-in + Firestore sync (`tt-sync` auto-syncs `tt_`/`byo_` keys except its BLOCK list — new keys with `tt_` prefix sync automatically). Account menu (incl. cancel subscription button via `fitMenu()` that avoids side ads). |
| `tt-supporter.js` | `?v=1.5` in `support/index.html` | Supporter checkout UI — redirect flow via backend `createCheckout`, handles `?checkout=return` / `?checkout=cancel`. Live config `window.TT_SUPPORTER_CFG` (live clientId, planId `P-6M541854TP081741CNMRFNPI`, `sandbox:false`). |
| `tt-events.js` | `?v=1.0` | `window.TTEvent` GA4 wrapper (validates/passes registered params). |

### Task / Timer contracts
- Main task manager IIFE is inline on each timer page (main `index.html` has task clock ownership `tt_task_clock_v1` so two Workbench timers don't double-drain an estimate; only main page has it).
- Task fields used by timer pages: `id,title,notes,subs,estMs,estTotalMs,spentMs,color,done,created`. `/tasks/` adds `due` ('YYYY-MM-DD'), `col`, `tags`, `flagged`, `urgent`, `cdId` (linked `tt_countdowns_v1` countdown id), `repeat`/`repeatDays`/`repeatMDay`/`repeatNextId`/`repeatPrevId`. `reconcileRepeats()` runs at top of `/tasks/` render so completions on timer pages spawn next repeat instances.
- `days-until` store `tt_countdowns_v1` (`{countdowns:[...]}` — seeding a real homepage in tests creates a `seed_welcome` pin).
- Workbench layout storage: `tt_workbench_boards_v1` (multi-board store — seed explicit empty boards store in tests, NOT bare localStorage.clear(), or the Example Board re-seeds). Also `tt_workbench_layout_v1` legacy.

### Monetization & backend (live)
- **Ads:** BuySellAds Optimize MA (managed Prebid+AdX, our own GAM account). Page script `cdn4.buysellads.net/pub/tomatotimers.js`. `ads.txt` updated 2026-12-23 to BSA official list (881 non-comment lines, `google.com, pub-3646589367309037, DIRECT` intact). Chaitanya (BSA account manager) handles enabling demand.
- **Supporter perks (never feature paywalls):** ad-free (adds `body.tt-premium` etc.), Workbench wider grid when ads absent, supporter-only mascots (live check while premium — lapse reverts mascot to Default; custom themes are NOT wiped on lapse), unlimited custom themes.
- **Backend (Firebase project `tomato-timers-70d74`, region `us-central1`, Node 22, gen-2 Cloud Functions):**
  - Functions in `functions/index.js`: `verifySupporter` (also captures APPROVED orders server-side — no capture = no charge), `createCheckout` (creates subscription $3/mo or orders $18/yr, $54 lifetime), `paypalWebhook` (signature-verified; GA4 Measurement Protocol `purchase` event for monthly sales/renewals with `ga-<saleId>` idempotency dedupe; `CANCELLED` is period-end aware), `cancelSupporter` (self-serve cancel, keeps premium till period end), `premiumSweep` (daily revoke).
  - Firestore: `entitlements/{uid}` (owner read, server-only write — separate from `users/` so "Delete synced data" never wipes paid status), `payments/{id}` (deny-all server ledger). Rules in `firestore.rules`.
  - Secrets in Firebase Secret Manager: `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET`, `PAYPAL_WEBHOOK_ID`, `GA_MP_SECRET`. `functions/.env` (local only) holds `PAYPAL_API=api-m` (live).
  - **Deploy note for Claude:** earlier logs mention "Kimi-managed node shim breaks firebase CLI child spawns — prefix PATH with daimon/runtime/tool-node/bin". **That is a KIMI-ONLY quirk.** With Claude's normal shell, standard `npx firebase-tools` / `firebase deploy --only functions,firestore:rules` should work directly — verify with Andy before running deploys (deploying backend IS a production change — ask Andy first, never deploy silently).
  - Loose ends on Supporter: Andy's own test entitlement from sandbox testing was cleared/re-granted during tests (check if a real $3 self-test is still desired — refund possible); optional translation of `/support/` (EN-only right now).

---

## 5. Mascot asset pipeline (repeated batch job — very repeatable)

Source zips arrive from Andy (4K PNG sequences, 48–50 frames per set; often contain macOS AppleDouble `._frame_*.png` siblings — ALWAYS ignore `._*`).
- **Locked-camera spec (mandatory since Japan batch):** union alpha bounding box across ALL real frames → ONE fixed crop/canvas (no per-frame recentering, no breathing; check first-frame ink center, `CENTER_SQUARE` only for genuinely off-center sets like Crane). Max dim 900px. Animated WebP q75/method 6, 42ms per source frame (≈24fps), infinite loop, 200px first-frame static thumb PNG in `assets/images/icons/thumbs/` (or thumb dir — check `workbench/_work/*_encode.py` scripts for exact paths).
- **Gotchas learned:** libwebp merges byte-identical consecutive frames into 84ms+ holds — validate via binary `ANMF` chunk duration sum == `N×42ms` and total loop duration (not just physical frame count). Some sets have 1:6 run-length holds (`museum-opening`) needing explicit per-frame durations. Verify lock-cam deviation from frame 1 (≤~2% normal; larger is OK only after a contact-strip visual check — duck crouching/popping or props like an umbrella are fine).
- All past encode scripts live in `workbench/_work/*_encode.py` (e.g. `camping_encode.py`, `architect_encode.py`) — **local-only**, use them as templates.
- Registry update checklist per batch: `tt-mascot.js` items + series list + cache bump; `tt-mascot-unlocks.js` tier map + fallback mirror + cache bump (stable id-hash schemes mean existing requirements never reshuffle; tiers: base/common/rare/epic/legendary/supporter); `themes/index.html` `SERIES_LABELS` chip; bump refs on 7 EN + 24 translation loader pages (now 31+ since reward/tasks pages also load mascot refs — verify with grep, and root index uses relative URL without leading slash); update probe counts in `mascot-unlocks-verify.js` / `mascot-v2` probes (probe maintenance is expected when catalog size changes).

---

## 6. Testing & verification infrastructure (local-only folders!)

**IMPORTANT — `.gitignore` ignores `_work/` and `_backups/`:**
- All test scripts, `node_modules` (playwright-core), screenshot harnesses, and mascot encode pipelines live in **`workbench/_work/`** and **`workbench/_work/shot/`** — they are **NOT in GitHub** and **do NOT follow you to a fresh clone or another machine**.
- Root `_work/` and `_backups/` are also local-only.
- The 3 AGENTS.md mirrors: root is tracked in git; the two copies inside `workbench/_work/` are local-only (still keep them synced by md5 — standing ritual).

**How to run tests (agent does this, never Andy):**
1. Start `python3 -m http.server 8765` at repo root (check port free first; stop server when finished).
2. `cd workbench/_work/shot && node <suite>.js` — uses `playwright-core` (present in `workbench/_work/shot/node_modules`). On this Mac WebKit executable path used by most scripts: `process.env.HOME + '/Library/Caches/ms-playwright/webkit-2388/pw_run.sh'` (some scripts use default `webkit.launch({headless:true})`).
3. BSA ad noise is expected locally (`localhost is NOT approved` console warning + blocked `doubleclick.net/favicon`/`ad-delivery.net` requests) — filter it in probes, never treat it as a product bug.

**Reusable green suites as of 2026-12-28 (run after touching the matching area):**
- `batchb-verify.js` (23) — reward/mascot/stats chip localization on translated timers + EN regression.
- `rewards_verify.js` (36) — reward widgets on Workbench + engine.
- `reward_v3_verify.js` (36) / `reward_page_verify.js` — `/reward/` page setup card, pool cards, claim shuffle, popup notifier.
- `reward-i18n-verify.js` (40) / `tasks-i18n-verify.js` (68) — translated reward & tasks pages + localized task engine.
- `xmas-preset-probe.js` (16) — rewritten 2026-12-28 for retired Christmas default (light default + preset manually selectable).
- `translation-verify.js <lang>` (40 each — 20-20-20 webp check is conditional because its native default is SVG) — theme/mascot/unlock engines on all translated pages.
- `mascot-unlocks-verify.js` (78) / `mascot-widget` / `native-verify.js` / `jank-probe.js` / `scroll-final.js` — unlock engine, Workbench native blocks & board jank regressions.
- `custom-theme-verify.js` (18) / `custom-theme-studio-verify.js` (32) / `studio-chrome-verify.js` / `vt-fade-verify.js` (18) — theme engine.
- `custom-timer-tasks-verify.js` (82) — custom-timer task merge + cross-page task band parity.
- `tasks-page-verify.js` (153) / `motion-verify.js` / `spent-bank-3timers-verify.js` — tasks page & motion/progress.

---

## 7. Workbench quick architecture notes (the most complex part of the site)

- **Board = `workbench/index.html`** — Route B: 11 columns, pitch 96px (col 84 + gutter 12), content **1044px**, half-rows 88px pitch (80px tile + 8px gap). Fixed width, never fluid. `clampToGrid()` heals out-of-bounds/overlapping saved layouts on load. Items `{id, kind, s, c, r, b}` in board store (`b` = binding; native blocks store JSON in `b`).
- **Widgets = iframes (`?embed=1`) OR native blocks** (`NATIVE` renderers for duck/note/next-task/clock/stopwatch/reward — zero page load cost). Native block rule (Andy's lesson): **emulate the subfolder inside the widget — never link out to open a page.**
- **Never `render()` after a drop/drag** — use `settleBoard()` (updates positions on existing DOM, iframes never reload). `render()` only for add/resize/remove where tile content changes.
- **Picker sheet:** closed sheet must have `visibility:hidden; pointer-events:none` (was the root cause of dead scroll + ghost widgets); preview cards have `::after` click-catcher above the preview iframe (clicks inside an iframe never bubble to parent); closeSheet blurs focus. Keep `jank-probe.js`, `scroll-final.js`, `picker-click-verify.js` green after any board edit.
- **Protocols:** board handles `tt-block-config` (persist `b` + reload iframe), `tt-open-tool`, `tt-open-settings` itself (top-page listener).
- **Dark theme:** unified key `tt_theme_v1`; never write a new theme key. Workbench dark vars match house dark palette.

---

## 8. Open items / backlog (decisions belong to Andy — do NOT execute without go)

1. **Publish the December release:** `development` (5 commits ahead) still needs Andy's merge into `master` on GitHub to go live. (Latest session docs — `CLAUDE.md`, `CLAUDE-HANDOVER.md` — sit uncommitted for Andy to commit alongside.)
2. **Merry Christmas chime is still the default notification sound** on timers (`merry-christmas.mp3`, chime index 7) and one-time overwrite marker `tt_xmas_chime_2026` already forced it onto existing users in December. Light theme is back but the chime is still Christmas — Andy may want a January pass to switch the default chime back (without touching user picks — ask how he wants it handled).
3. **Christmas mascot preset + promo banner:** Seasonal preset stays in dropdown (intentional). Top promo banner currently reads "New: Custom theme and unlock duck mascots by focusing! Click the mascot to start" — still valid.
4. **Translated TaskManager partial English strings:** on the 20 translated timer pages' embedded task lists, some TaskManager strings were still English as of last audit (e.g. `'Working on: <strong>'` in `id/index.html` while empty-state text is Indonesian). A single localized string-map pass could clean all 20 — needs Andy's go + `id` wording approval first.
5. **`/tasks/` has no `tt_lang` auto-redirect on EN:** intentional originally (Workbench pattern), means external links to `/tasks/` from translated users land in English unless they use the dropdown. Add the standard EN `tt_lang` redirect only if Andy wants it (and test `target="_self"` links).
6. **`/themes/`, `/support/`, `/workbench/` remain EN-only.** Their translated users click chip CTAs → `/themes/?tab=mascot` (English studio). Translations for these are big batches — quote model + estimate first.
7. **Workbench monetization:** board currently has NO ads (`11-col 1044px` board already clears 160px ad lanes from 1400px). Andy plans to monetize Workbench in future — remember route-b discussion (`ads from 1400` vs wider) and never cover live ads.
8. **Task clock ownership** only on main `index.html` (`tt_task_clock_v1`): mixing main-timer embeds with 52-17/flowtime embeds on one Workbench board doesn't cross-arbitrate estimate drain across different timer types (documented pre-existing limitation).

---

## 9. Standing "never again" lessons from Kimi's tenure (worth remembering)

- Left-over git merge markers once shipped in 17 files and froze every play button (`<<` parsed as JS). After ANY conflict resolution or big merge, grep repo for `<<<<<<<` (and advise Andy before he commits). Kimi once ran `git checkout development -- .` on master by Andy's explicit instruction to repair it — normally Claude NEVER touches git.
- Kimi's uncommitted changes were twice silently wiped by GitHub Desktop branch switches/discards before Andy committed. Tell Andy clearly at the end of a session to review & commit in GitHub Desktop so work isn't lost.
- Never claim a fix is verified because of a synthetic event dispatch — use real mouse/wheel/keyboard input in WebKit and eyeball the screenshot.
- Never test `p.fill()` to prove keyboard focus works — Playwright forces focus.
- Don't edit `_backups` or `workbench/_work` expecting git to protect them — back up before big rewrites with dated `_backups/<date-name>/` folders.
