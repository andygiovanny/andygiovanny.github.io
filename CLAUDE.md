# CLAUDE.md — TomatoTimers (Claude Code entry point)

> **FIRST ACTION IN EVERY SESSION:** pull the latest `development`, then read `AGENTS.md` in this folder: its Golden rules, Site conventions, and the newest entries of `## Work log (newest on top)`. It is the shared logbook across every session. Then read the project's shared status file, `/mnt/project-files/PROJECT-STATUS.md` (where we stand, direction, decisions, to-do list). If your session can't open that file, ask Andy for it.
>
> `CLAUDE-HANDOVER.md` (same folder) is a dated snapshot from the move off Kimi. Use it for the technical map (engines, storage keys, backend, mascot pipeline, tests), not for work rules.

## Who Andy is and how to talk to him

- Andy is a **non-coder** (design & content) who works through **GitHub Desktop**, the **GitHub web UI**, and phcode. **NEVER suggest terminal commands, git CLI commands, or local dev servers to Andy.** Run commands yourself silently when you need them; report outcomes in plain English.
- Works on a **Windows PC** (main) and a **MacBook Air** (this Mac = secondary, also used via remote desktop). Communicates casually, concise replies, English.
- Never mix web-UI uploads with the branch flow (causes non-fast-forward rejections).

## Golden rules (summary — `AGENTS.md` wins on any wording conflict)

1. **Rule 1 — work only on `development`.** Commit and push your changes there. NEVER push to, merge into, or otherwise change `master` (the live site). Andy moves `development → master` personally. Rule 3: pull the latest `development` before starting. Rule 4: if there is a duplicate file or unexpected copy, stop and ask which is right.
2. **Rule 8 — plan + estimate BEFORE building.** When a task is agreed in principle, state the plan + recommended Claude model + wall-clock estimate, then **STOP** and wait for Andy's explicit "go / ok / do it". Read-only investigation and discussion are fine before the go.
3. **Rule 11 — build ONLY what Andy approves.** Implement the agreed spec exactly — no bonus migrations, no extra generosity, no retroactive credit, no "improvements" he didn't sign off on. Notice a gap? Ask in one line first.
4. **Rule 6 — English first.** Build on EN pages only until Andy approves EN, then get his explicit go for translations (`id/` first, then `es/ pt/ vi/`). Shared JS engines in `assets/js/` may affect translations automatically — keep zero translated copy hardcoded unless localized there.
5. **Rule 7 — USER DATA IS UNTOUCHABLE.** Never rename a localStorage key. Never overwrite an existing stored value on deploy/seed. Seed only when `localStorage.getItem(KEY) == null`. Additive optional fields on existing objects are OK; one-time migrations need a marker key and Andy's approval. Account switching must merge, never wipe.
6. **Model mapping:** light → Haiku; medium → Sonnet; heavy → Opus. State the model and a time estimate at the plan step. Andy picks the model.
7. **Static site, no build step.** Vanilla JS, one IIFE per page (or page-global engine on some pages), Bootstrap on some pages, no frameworks. Never introduce a bundler/build step.

## Site invariants (breaking these breaks production or trust)

- **Theme key = `tt_theme_v1` on every new page** (legacy keys `site-theme` / `tt_theme` only as fallback reads). Light is the default theme since 2026-12-28; Christmas preset stays selectable in dropdown.
- **Dark class placement differs per page:** main `index.html` puts `theme-dark` on `body`; most other pages put it on `html`. Match the page when writing selectors/probes.
- **Shared task store = `tt_tasks_v1`** = `{ tasks:[{id,title,notes,subs,estMs,estTotalMs,spentMs,color,done,created, ...opt}], activeId }` across all 25 timer pages, `/tasks/` (+ translations), and Workbench widgets. Optional `/tasks/` fields (`due`, `col`, `repeat`, `tags`, `flagged`, `urgent`, `cdId`) are ignored by timer pages.
- **GA4 is mandatory** on every page: `window.TT_TECHNIQUE` + `/assets/js/tt-events.js` right after gtag config. Events use ONLY these registered params: `technique, phase, from_phase, profile, tool, href, theme, lang, source, sound, preset, mode` (plus GA4-reserved `value` + `currency` on revenue events). New custom params need GA4 registration BEFORE launch. Never invent params.
- **Core features stay free; premium is cosmetic only** (rule 10). Supporter perks today: ads off, supporter mascots, unlimited custom themes (free gets 1 saved custom theme). Never lock a core feature.
- **Ads & embeds:** embeds (`?embed=1`) NEVER show ads. Side ads are `position:absolute`, lanes = 160px creatives inside wrappers at left/right 10px; **they show from 1200px viewport width, and content keeps 190px free on each side** (ad + edge + 20px gap; content up to 1060px; Andy, 2026-12-29). Timers: rules in `index.html` and `assets/css/tt-timer-first.css`. Tool pages (Tasks, Days Until, Streaks, Stats, Reward, Ambience): `assets/css/tt-side-ads.css`, which owns their side ads, so never add per-page ad rules. Workbench is still 992px and its ads cover some menus: skipped for now by Andy. Never cover live ads with overlays.
- **New ambience sounds are NEVER Studio-only:** register in `SOUNDS` on all 5 EN timer pages AND all 20 translated timer pages (paths relative on main index, root-absolute `/ambience/audio/…` on subpages; custom-timer uses `buildSoundUrl`, Studio uses preset entries with lowercase icon filenames).
- **SEO on every new page:** unique title (~76 chars), meta description, canonical, hreflang cluster once translations exist, JSON-LD (WebApplication + BreadcrumbList + FAQPage) matching visible text verbatim. FAQ text and JSON-LD must always be updated together.
- **Buttons:** 34px control height with inline SVG icons, never emoji for icons (days-until duck art and mascot art are images, allowed). New video cards go FIRST in the video grid (newest leads).
- **Translations:** 4 language trees `id/ es/ pt/ vi/` (Indonesian pilot reviewed first). Arabic (`ar/`, right to left, `assets/css/tt-rtl.css` linked last) has the same 12 pages; `ar` belongs in every language menu, hreflang block and `(id|es|pt|vi|ar)` check. Themes, Workbench and Dino are English only. No generic emoji icons. House dark palette: bg `#14100c`, panel `#1f1813`/`#2a2018`, border `#3a2d20`, text `#E8D9B8`, muted `#A98F6F`, amber `#E0A458`.

## After every completed change

Add a short dated work log entry at the TOP of `## Work log (newest on top)` in `AGENTS.md`, and update `PROJECT-STATUS.md` if a to-do item, a decision or the overall picture changed. Update `CLAUDE.md` if a standing rule above changes.

Andy's own computers may also hold two local-only copies, `workbench/_work/AGENTS.md` and `workbench/_work/shot/AGENTS.md`. They don't exist in a cloud clone. Only when those folders are present: copy root `AGENTS.md` over both and check that all 3 match. Root is always the right one.

## Running tests yourself (NEVER leave a server running when done — stop it)

- Local server for probes: from repo root, `python3 -m http.server 8765` (bind 127.0.0.1 is fine). Check if already running first (`curl -s -o /dev/null -w "%{http_code}" http://localhost:8765/`). Stop what you started at the end. **Never start background servers that outlive your session.**
- Probes live in `workbench/_work/shot/*.js` with local `node_modules` (`playwright-core`) and Playwright WebKit binary at `~/Library/Caches/ms-playwright/webkit-2388/pw_run.sh` (or `webkit.launch({headless:true})` default resolution). Run with `node <script>.js` from `workbench/_work/shot/`. On Windows, paths change — check `workbench/_work/shot/` scripts for `EXE` overrides.
- **Probe gotchas that have bitten repeatedly:**
  - `addInitScript` runs on `about:blank` AND inside same-origin ad iframes. ALWAYS guard seeds: `if (location.protocol !== 'http:' || window !== window.top) return;`. Never wipe localStorage in addInitScript on reload-based tests (use a one-time marker in sessionStorage/localStorage or seed once via page.evaluate).
  - Filter BSA ad noise in error checks: `NOT approved|doubleclick\.net|ad-delivery\.net|buysellads|dns-finder|Load failed` (localhost BSA pageerrors are normal).
  - `tt_theme_custom_v1` / theme probes: the Christmas auto-default is RETIRED (2026-12-28), so `tt_xmas2026_defaulted` is now an inert dead key (seeding it is harmless).
  - gtag dataLayer entries are `arguments`-shaped `{0:'event', 1:name, 2:params}` — read `e[1]`, not `e.event`.
  - CSS animations/transitions freeze or skew in throttled iframes: probes disable animations or measure after settle. Playwright `.fill()` forces focus — it does NOT test real pointer focus (use real mouse click + keyboard type for focus bugs).
  - Real Safari vs headless WebKit: Playwright WebKit reproduces some Safari bugs (select padding) but not all (Andy reported other pages' pickers fine on real Safari). Trust Andy's real-Safari screenshot over a probe claim.

## Files that DO NOT sync through GitHub

- `_backups/` and `workbench/_work/` and `_work/` are **git-ignored / local-only** (`.gitignore`: `_work/`, `_backups/`). They will NOT travel with a clone or branch switch — if moving between PC and Mac, copy them manually if needed. They contain all probes, generator scripts, mascot encoding pipelines, and dated backups.
- No dated backup folders for new work. Git history is the undo button.
- `functions/.env` is local-only and contains PayPal sandbox/placeholder config — never commit secrets. Production secrets live in Firebase Secret Manager.
