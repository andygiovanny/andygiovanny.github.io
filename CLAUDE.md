# CLAUDE.md — TomatoTimers (Claude Code entry point)

> **FIRST ACTION IN EVERY SESSION:** read `AGENTS.md` in this folder — it is the shared brain across every session (2,980+ lines: golden rules 1–11, workflow, site conventions, Workbench architecture, and the full dated Work Log). Do not start work until you have read its Golden Rules, Site Conventions, and the newest ~30 entries of `## Work log (newest on top)` (near line 728 — entries are chronological-descending from there, older history continues below).
>
> Full migration background also lives in `CLAUDE-HANDOVER.md` (same folder) — read it on your first session.

## Who Andy is and how to talk to him

- Andy is a **non-coder** (design & content). He works through **GitHub Desktop**, the **GitHub web UI**, and phcode. **NEVER suggest terminal commands, git CLI commands, or local dev servers to Andy.** Run commands yourself silently when you need them; report outcomes in plain English.
- Works on a **Windows PC** (main) and a **MacBook Air** (this Mac = secondary, also used via remote desktop). Communicates casually, concise replies, English.
- Never mix web-UI uploads with the branch flow (causes non-fast-forward rejections).

## Golden rules (summary — `AGENTS.md` wins on any wording conflict)

1. **Never commit, push, pull, merge, or switch branches yourself.** Andy reviews every change in GitHub Desktop, commits to `development`, pushes `development`, and merges `development → master` on github.com. Only run `git checkout` / `commit` if Andy explicitly orders it in that exact message.
2. **Rule 8 — plan + estimate BEFORE building.** When a task is agreed in principle, state the plan + recommended Claude model + wall-clock estimate, then **STOP** and wait for Andy's explicit "go / ok / do it". Read-only investigation and discussion are fine before the go.
3. **Rule 11 — build ONLY what Andy approves.** Implement the agreed spec exactly — no bonus migrations, no extra generosity, no retroactive credit, no "improvements" he didn't sign off on. Notice a gap? Ask in one line first.
4. **Rule 6 — English first.** Build on EN pages only until Andy approves EN, then get his explicit go for translations (`id/` first, then `es/ pt/ vi/`). Shared JS engines in `assets/js/` may affect translations automatically — keep zero translated copy hardcoded unless localized there.
5. **Rule 7 — USER DATA IS UNTOUCHABLE.** Never rename a localStorage key. Never overwrite an existing stored value on deploy/seed. Seed only when `localStorage.getItem(KEY) == null`. Additive optional fields on existing objects are OK; one-time migrations need a marker key and Andy's approval. Account switching must merge, never wipe.
6. **Model mapping (AGENTS.md says LIGHT / Medium / Heavy):** LIGHT → Claude Sonnet (or Haiku for tiny mechanical swaps); Medium → Claude Sonnet; Heavy → Claude Opus. Suggest the tier at the plan step — Andy picks the model in his client. The old Kimi model-efficiency policy names are just tier labels now.
7. **Static site, no build step.** Vanilla JS, one IIFE per page (or page-global engine on some pages), Bootstrap on some pages, no frameworks. Never introduce a bundler/build step.

## Site invariants (breaking these breaks production or trust)

- **Theme key = `tt_theme_v1` on every new page** (legacy keys `site-theme` / `tt_theme` only as fallback reads). Light is the default theme since 2026-12-28; Christmas preset stays selectable in dropdown.
- **Dark class placement differs per page:** main `index.html` puts `theme-dark` on `body`; most other pages put it on `html`. Match the page when writing selectors/probes.
- **Shared task store = `tt_tasks_v1`** = `{ tasks:[{id,title,notes,subs,estMs,estTotalMs,spentMs,color,done,created, ...opt}], activeId }` across all 25 timer pages, `/tasks/` (+ translations), and Workbench widgets. Optional `/tasks/` fields (`due`, `col`, `repeat`, `tags`, `flagged`, `urgent`, `cdId`) are ignored by timer pages.
- **GA4 is mandatory** on every page: `window.TT_TECHNIQUE` + `/assets/js/tt-events.js` right after gtag config. Events use ONLY these registered params: `technique, phase, from_phase, profile, tool, href, theme, lang, source, sound, preset, mode` (plus GA4-reserved `value` + `currency` on revenue events). New custom params need GA4 registration BEFORE launch. Never invent params.
- **Free-forever rule:** all features free forever. Revenue = ads (BuySellAds managed Prebid+AdX in our own GAM account — do not suggest Mediavine/Ezoic etc. without a concrete performance complaint) + optional Supporter perks ($3/mo, $18/yr, $54 lifetime via PayPal) that never gate core features (ads-off, supporter mascots, unlimited custom themes — free gets 1 saved custom theme).
- **Ads & embeds:** embeds (`?embed=1`) NEVER show ads. Side ads are `position:absolute`, lanes = 160px creatives inside wrappers at left/right 10px; pages with homepage ad rules show them from **1400px** viewport width; timer content sits below the ads' vertical span. Never cover live ads with overlays.
- **New ambience sounds are NEVER Studio-only:** register in `SOUNDS` on all 5 EN timer pages AND all 20 translated timer pages (paths relative on main index, root-absolute `/ambience/audio/…` on subpages; custom-timer uses `buildSoundUrl`, Studio uses preset entries with lowercase icon filenames).
- **SEO on every new page:** unique title (~76 chars), meta description, canonical, hreflang cluster once translations exist, JSON-LD (WebApplication + BreadcrumbList + FAQPage) matching visible text verbatim. FAQ text and JSON-LD must always be updated together.
- **Buttons:** 34px control height with inline SVG icons, never emoji for icons (days-until duck art and mascot art are images, allowed). New video cards go FIRST in the video grid (newest leads).
- **Translations:** 4 language trees `id/ es/ pt/ vi/` (Indonesian pilot reviewed first). No generic emoji icons. House dark palette: bg `#14100c`, panel `#1f1813`/`#2a2018`, border `#3a2d20`, text `#E8D9B8`, muted `#A98F6F`, amber `#E0A458`.

## AGENTS.md mirror ritual (MANDATORY after editing AGENTS.md)

Three byte-identical copies exist so probes/worklogs stay synced:
`AGENTS.md` (root — canonical), `workbench/_work/AGENTS.md`, `workbench/_work/shot/AGENTS.md`.
After EVERY edit to root AGENTS.md: copy root → both mirrors, verify `md5 -q` of all 3 matches, and append a dated work-log entry at the TOP of `## Work log (newest on top)`. Also update `CLAUDE.md` here if a standing rule above changes.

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

## Backups & files that DO NOT sync through GitHub

- `_backups/` and `workbench/_work/` and `_work/` are **git-ignored / local-only** (`.gitignore`: `_work/`, `_backups/`). They will NOT travel with a clone or branch switch — if moving between PC and Mac, copy them manually if needed. They contain all probes, generator scripts, mascot encoding pipelines, and dated backups.
- Keep dated backups of big rewrites in `_backups/` BEFORE editing (house habit).
- `functions/.env` is local-only and contains PayPal sandbox/placeholder config — never commit secrets. Production secrets live in Firebase Secret Manager.
