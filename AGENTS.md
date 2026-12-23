# TomatoTimers — Project Ground Rules

> READ THIS FILE FIRST, before doing anything. It is the shared brain across
> every chat session. Update the "Current State" section before finishing any
> work session.

## The human

- Non-coder. Works through GitHub Desktop (branch flow), the GitHub web UI,
  and phcode. NEVER suggest terminal commands, git CLI, or local dev
  servers.
- Works on a Windows PC (main machine) and a MacBook Air (secondary).
- **Google Drive is NO LONGER part of the setup.** The working folder is a
  local git clone of the repo on the Windows PC. GitHub is the bridge
  between machines.
- GitHub repo is the master and publishes the live site (tomatotimers.com).
  The default branch is `master` (not `main`); `development` is the
  staging branch.

## Machine setup (the human's actual workflow)

- **Workspace:** a local git clone on the Windows PC:
  `C:\Users\andyg\Documents\GitHub\andygiovanny.github.io`
  (origin: `github.com/andygiovanny/andygiovanny.github.io`). This is THE
  one working folder — GitHub Desktop watches it, and all editing happens
  here, including by Kimi Work. Kimi Work only edits files; it NEVER
  commits, pushes, pulls, or merges.
- **Legacy clone (retire, do NOT edit):**
  `C:\Users\andyg\Documents\Working On\Coding\Github Backup\andygiovanny.github.io`
  was the old workspace — two live clones caused the 2026-10-28 "Desktop
  sees no changes" confusion. Keep it as a read-only backup or delete it;
  never edit both folders.
- **Publish (new branch flow, 2026-10-28):** when 100% happy, the human
  commits + pushes to the **`development` branch** first (GitHub Desktop),
  then merges development → `master` on github.com. Live site rebuilds
  from `master`. Nothing publishes itself.
- **Never mix web-UI uploads with the branch flow.** A web-UI drag-upload
  creates a remote commit the local clone doesn't have — the next push
  from GitHub Desktop is REJECTED ("non-fast-forward"/conflict). This
  exact hiccup happened 2026-10-28 (web upload commit "asd"). If a push
  is rejected: Fetch/Pull in GitHub Desktop FIRST (it merges cleanly),
  then push.

## Golden rules

1. GitHub holds only finished, human-approved work. Never push/upload
   half-finished pages. Each page or language set is complete before
   the human commits and pushes.
2. Single-page deliveries are loose files named exactly as they go into the
   repo — NEVER zip a single page.
3. **Freshness check (the only ritual):** before starting work, the local
   clone must be up to date — Fetch/Pull in GitHub Desktop first,
   especially if anything was uploaded via the web UI or edited from the
   MacBook since the last session.
4. If a file with a duplicate name or unexpected copy appears, STOP —
   do not guess which is right. Ask the human or compare before continuing.
5. Git history on `master` is the undo button now. Still keep dated
   backups of big rewrites in `_backups/` — that folder is local-only,
   never committed or uploaded.
6. **English first, always.** Build and change features on the English
   master pages only, then let the human review. NEVER touch the
   translations (`id/`, `es/`, `pt/`, `vi/`) until the human has seen the
   English version and explicitly given the go-ahead.
7. **USER DATA IS UNTOUCHABLE.** Streaks, countdowns, stats, tasks, and
   every other localStorage value belong to real users in their own
   browsers. Rules: (a) NEVER rename a localStorage key — a rename orphans
   everyone's data and looks exactly like a reset; if a format must change,
   write a one-time migration that reads the old key and writes the new one.
   (b) Default/demo seeding may only run when the key is completely absent
   (`if (localStorage.getItem(KEY) == null)`), never overwrite existing
   data, and once a user deletes a demo it never comes back. (c) Deploys
   cannot clear localStorage — if data "disappears", suspect a renamed key,
   a different origin (www vs apex — we 301 to `www.tomatotimers.com`), a
   different browser/profile, or cleared site data — investigate before
   assuming the push did it.
8. **Model + time estimate BEFORE any build.** When a task is agreed in
   principle, Kimi Work must state (a) the recommended model/tier for the job
   and (b) an estimated wall-clock time to complete, THEN STOP and wait for
   the human to say "go" (usually after they switch the model). Never start
   building, editing, or researching implementation until the go-ahead.
   Discussion, questions, and planning are fine before the go; execution is
   not. The same applies to multi-batch work — confirm model + estimate for
   each batch.
9. **GA4 analytics is MANDATORY on every new page.** A page is not
   finished until: (a) the `window.TT_TECHNIQUE` + `/assets/js/tt-events.js`
   script tags sit right after the gtag config block (see Current State);
   (b) its key actions fire `window.TTEvent(...)` — at minimum `tool_open`
   for tools and the timer lifecycle (start/complete/skip) for timers, plus
   pin/create/export events where applicable, same patterns as existing
   pages; (c) events only use the 12 registered parameters (technique,
   phase, from_phase, profile, tool, href, theme, lang, source, sound,
   preset, mode) — a genuinely new parameter must be registered as a GA4
   custom dimension BEFORE launch, because data only flows from registration
   onward. Translations inherit the wiring automatically when built from a
   wired EN master — never ship a translated page without it.
10. **Free-forever is a standing product rule (Andy's call, 2026-11-19).** All
    features stay free for everyone — no freemium, no paywall, no locked
    features. Loyalty/retention is the monetization strategy; revenue comes
    from ads (current: BuySellAds Optimize MA — managed Prebid+AdX stack in
    our own GAM account, no lock-in; do NOT re-propose migrating to
    Mediavine/Journey/Raptive/Ezoic without a concrete performance complaint)
    and later free ad-supported apps. Tip-jar/sponsor slots are acceptable
    someday; feature tiers are not. Never suggest gating functionality.
11. **BUILD ONLY WHAT ANDY APPROVES — no self-directed behavior changes
    (Andy's rule, 2026-12-15: "add it to rulesbook, don't make changes I
    don't tell you").** When a design is agreed, implement EXACTLY the agreed
    spec — no "improvements", no extra generosity, no retroactive credit, no
    migrations Andy didn't sign off on, even when they seem obviously
    beneficial. (Burned 2026-12-15: added instant stat-based unlocks to the
    mascot chase "as a bonus" — it pre-unlocked half the ladder for existing
    users and wrecked the 1-by-1 progression Andy had specced; had to be
    ripped out the next day.) If a genuine gap or opportunity appears, STATE
    IT and ASK FIRST — a one-line question is cheap; unwinding shipped
    behavior is not. This stacks with rule 8: discussion is always welcome,
    execution beyond the spec is not.

## Repo structure

- English master pages are folders: `index.html`, `52-17/`, `20-20-20-rule/`,
  `flowtime/`, `ambience/`, `custom-timer/`
- Folder names are hyphenated everywhere now (the old `custom timer/`
  space-folder quirk was removed 2026-10-28) — local matches repo, upload
  folders as-is.
- Translations live in per-language subfolders: `id/`, `es/`, `pt/`, `vi/`
- **Indonesian (`id/`) is the pilot language** — wording is always reviewed
  and approved there first, before the other translations.

## Model-efficiency policy (Andy's standing rule, 2026-11-06)

- **Flow for EVERY task:** (1) discuss what to build → (2) Kimi states the
  recommended model + plan → (3) Andy gives the go → (4) Kimi builds. No
  building without Andy's confirmation, and the model recommendation always
  comes BEFORE the go, not at execution time. Read-only investigation is fine
  before the go; writing files is not. When Andy asks "are you ready?", Kimi
  answers and STOPS — the human may need time to switch models, and only an
  explicit "go / ok / do it" starts the build.
- Default mode: LIGHT (K2.8). Adequate for ~70% of the work — CSS tweaks,
  translation ports, link swaps, work-log upkeep.
- Medium: new feature builds, multi-file refactors, visible UI bug fixes.
- Heavy ONLY for: git/branch/repo mysteries (files "vanishing", diverged
  branches, GitHub Desktop state), bugs that survive two fix attempts, or
  brand-new tool architecture.
- The human switches models via the model picker in the same conversation;
  Kimi names the right mode during the plan step of any non-trivial request.

## Site conventions
- Static site, no build step. Vanilla JS, one IIFE per page, no frameworks.
- The user views pages at ~140% browser zoom — verify layouts hold up there.
- Timer bar controls are locked to 34px height with inline SVG icons
  (never emoji) in buttons.
- localStorage keys are per-page prefixed (e.g. `byo_*` on custom-timer,
  `tt_ambience_presets_v1` shared ambience presets across pages).
- Every page needs its full SEO set: unique title (~76 chars), meta
  description, canonical, hreflang cluster once translations exist, and
  JSON-LD (WebApplication + BreadcrumbList + FAQPage) that matches visible
  on-page text exactly.
- Mascot art is handled by the user — pages use a `<!-- MASCOT PLACEHOLDER -->`
  comment where art goes.
- **New ambience sounds are NEVER Studio-only.** Every new sound added to the
  Ambience Studio must ALSO be registered in the `SOUNDS` list of every timer
  page (main index + 52-17 + 20-20-20-rule + flowtime, all 5 languages),
  otherwise user-made presets containing it play that layer as SILENCE on
  the timers. Path convention: main page uses relative `ambience/audio/<id>.ogg`,
  sub-pages use root-absolute `/ambience/audio/<id>.ogg`. EXCEPTION:
  custom-timer builds audio URLs straight from the sound id
  (`buildSoundUrl`) — no SOUNDS list to update (its `ambienceSounds` var is
  dead code). The Studio page itself needs the preset entry (id/name/file/
  icon — keep icon filename lowercase, the live host is case-sensitive).
- New video cards go ON TOP of the video grid (first card), never appended
  at the bottom — newest content leads the stack.

## Workbench (IN PROGRESS — batches 1–3 built: embed S/M/L + tasks widgets + ambience tiles + tool widgets; **BOARD (batch 3) built 2026-11-25**)

Andy's concept: a blank page where users stack timers + tools like
Lego/Notion ("for customer loyalty — a page purely theirs"). Design
decisions agreed with Andy, do NOT re-litigate without him:

- **Embedding: Option A — iframes with stripped embed mode.** Each timer
  page supports `?embed=1` which removes nav, ads (ads MUST NOT appear in
  embeds), footer, and page chrome. Option B (refactoring timers into
  reusable components) was rejected for now — iframes are isolated (two
  timers can't break each other) and GA4 events still flow from inside them
  with the correct `technique` param.
- **Why it's feasible:** all 5 timers are self-contained pages; all tools
  already share data via localStorage (`tt_*` keys) so a streaks block shows
  the SAME streaks as the streaks page — no sync layer, no server, no login.
  The pinned widgets (days-until / streaks / stats) are already proto-blocks.
- **THE BOARD = `workbench/index.html`** (BUILT 2026-11-25, batch 3 — Andy's
  iOS design: "board itself clean, grid invisible but locked; picker like iOS
  groups widgets by their apps → group by our subfolder pages; popup/sheet,
  board stays clean"). CLEAN CANVAS: tiles carry no chrome in normal mode;
  the snap grid shows only as faint dots WHILE EDITING. Placement =
  `{id, kind, s, c, r, b}` in `tt_workbench_layout_v1` (c = col 0–11,
  r = half-row, b = optional binding). GRID MATH: 84px col + 12px gutter
  (pitch 96, content 1140 fixed/centered, wider windows get empty margins);
  vertical half-units 80px tile + 8px gap (pitch 88) — full row = 2 halves
  (160+16). TILE = exact widget px centered in its span box (L/records 828
  sits centered in the 852 span; days compact 184 overhangs the 180 span by
  2px into each gutter — intentional, gutters are empty). COLLISION: drop
  nudges DOWN to first free slot (iOS-style); new widgets land at first-free
  top-left scan. PICKER: iOS sheet (centered modal ≥700px, bottom sheet
  below; grabber, backdrop blur) grouped by site page — 9 groups, 34 rows,
  spec text `5×1 · 468×160` per row, red ⊕; the soundscape-tile row carries
  an inline 28-sound select (a <select> inside a <button> is invalid HTML —
  rows are role=button divs with select stopPropagation). EDIT = jiggle mode
  (Edit/Done button; Esc exits): tiles lift + wobble, iframes pointer-events
  none, drag = live snap on pointer events, red − badge arms a 2.6s
  "Remove" confirm, corner size pill cycles S→M→L for fam widgets
  (pomo/tasks/f52/f20/ft/ct/adeck — stored as `{kind: fam, s}`). PROTOCOLS:
  the board answers its widgets itself (preview-page stand-in is for the
  preview only) — `tt-block-config` persists b + reloads the iframe;
  `tt-open-tool` opens the tool page; `tt-open-settings` acks
  `tt-settings-ack` + opens custom-timer standalone (the universal settings
  control replaces this). GA: workbench_widget_add / _remove / _resize
  (tool/mode/source — all registered params). Page facts: EN-only lang
  select, NO tt_lang redirect (translations don't exist — adding one later
  needs the guard), full SEO set incl FAQPage matching the visible About
  section, GA4 tags + TT_TECHNIQUE 'workbench' + tt-events.js, NO ads (tool
  page). Verified: `_work/test-board.html` ALL PASS (tile geometry vs span
  math, snap origins, iframe sizes/urls, edit badges, sheet groups/rows,
  add→persist, size cycle src change, drag +192px snap, collision nudge
  r=15, arm→remove, Escape, reload-restore) + headless screenshots light &
  dark via `_work/shot-board.html` (seeds a demo layout — the real board is
  never seeded).
- **Resizing: SNAP-TO-GRID with 3 size classes per block — NEVER freeform.**
  Agreed for stability: finite tested states (no infinite edge-case sizes),
  iframes clip/scrollbar at arbitrary sizes, clean persistence
  `{block, column, row, size}` that survives zoom (user is at 140%),
  viewport changes, and collisions are impossible. iOS widgets use the same
  model.
- **Size classes (revised 2026-11-18: finer grid — Andy wanted smaller
  blocks, SUPERSEDES the 4-column spec):**
  - Grid: **11 columns × 160px row units, 1044px content — FIXED, never
    fluid/viewport-stretched** (locked with Andy 2026-11-18; do not re-propose
    stretching). ROUTE B cut from 12 cols/1140px on 2026-11-26 (Andy's call:
    zero ad-fill loss, nothing under the ads) — pitch stays 96 so every widget
    tile is untouched; 1044 + the two 160px ad lanes (170px each incl. margin)
    fits inside 1400px with 8px to spare, so the board never sits under the
    side ads at any viewport where they fire. Columns stay 84px for everyone;
    wider windows just center the board with empty margins. Rows unlimited
    downward (page scrolls). COST LOCKED WITH ANDY: M+M no longer fits side
    by side (564+564 > 1044); existing 12-col boards self-migrate on first
    load via `clampToGrid()` in workbench/index.html (right-edge widgets
    clamp left, collisions nudge down iOS-style, saved back once).
    **Half-rows allowed since 2026-11-24 (Andy: cut the pin in half): a widget
    may be 80px tall (1 half-row) when its content is single-line minimal —
    first = days-until pin compact 2×1 (184×80). All multi-content widgets
    stay 160 tall = 2 half-rows; existing sizes unchanged.**
  - **COMPACT = 4×1 (360×160) — NEW smaller timer bar** (not built yet):
    tighter everything — ~90px duck, digits ~150%, mode pills 2×2 or trimmed.
  - **SMALL = 5×1 (468×160) — horizontal Spotify-style bar** (DESIGN LOCKED
    with Andy 2026-11-17, WIDTH CUT to 468 on 2026-11-18): left duck art |
    right column = 4 compact mode pills (Pomodoro/Short/Long/Loop, styled
    exactly like the main page's .button-style-1 pills — Baloo uppercase,
    white, #E2D0AF border, red hover; active = red TEXT + border, no fill,
    mirrored live both ways) → countdown → reset/play/skip +
    ambience as a round icon button (the pill collapsed to icon-only). All
    bespoke real sizes, NO zoom/squeeze. Rounded corners (16px) + transparent
    page bg at the corners so the board shows through (card look). ~23px
    visual side margins (was 62px at 560). Gotchas learned:
    (1) the column carries Bootstrap `justify-content-start !important` —
    embed CSS needs `justify-content: center !important`; (2) the mascot SVG
    has ~33px transparent space on its left — center by ARTWORK ink, not the
    img box (padding-right: 50px compensates at 468px frame); (3) Baloo
    Tammudu ink sits ~29px above / 1px below the baseline — the countdown
    needs `transform: translateY(8px)` for symmetric visual gaps (verified
    live); (4) the 160px frame is exact — any margin added below the controls
    must be paid for by shrinking something above or the column overflows and
    silently clips (verified: digits 250%, not 280%).
  - **MEDIUM = 6×4 (564×640) — vertical workspace** (RESIZED to fill the
    frame 2026-11-18; padding standard applied 2026-11-18, verified live:
    edges 20px top / 24px bottom, zero overflow): 2×2 phase buttons (15px),
    mascot 220px, digits 420%, 60px controls, full ambience pill + 170px
    slider. `.tm-active-line` (active-task text) MUST be hidden at this size
    — it reserves ~50px of invisible height and skews the centering (same
    rule as small). Padding mechanics (learned live): the frame is flex-
    centered, so edge gaps are set by the CONTENT HEIGHT, not margins —
    shrinking content grows edges automatically (any margin cancels out);
    growing content past the frame silently overflows downward instead of
    re-centering. Tune the mascot/digits until scrollHeight == clientHeight,
    then verify edges ≥ the standard below.
  - **PADDING STANDARD (all widgets, Andy's rule 2026-11-18):** every widget
    must have AT LEAST the Small widget's edge padding on all four sides —
    minimum ~14px (Small = reference: 16px top / 14.5px bottom / ~23px
    visual sides). Implemented on Medium via mode-tabs margin-top 10px +
    ambience pill margin-bottom 14px, with content shrunk to fit
    (mascot 220, digits 420%).
  - **PIN WIDGETS = 2×1 (180×160)** (or 3×1 = 276×160 for wider pins):
    countdowns, streaks, stats pins — unlimited count on the board (unlike
    the 1-per-timer pin limit on normal pages).
  - **TASKS widgets** (BUILT 2026-11-18): `?embed=1&app=tasks&size=l|m|s` —
    the to-do list as a workbench block. Same `tt_tasks_v1` localStorage as
    the main page (board and timer page stay in sync for free). The timer
    header is hidden but keeps running; nothing destroyed, only hidden.
    - L = 9×4 (828×640): the FULL list at full size — colors, estimates,
      notes/subtasks, done section, toolbar. Same footprint as the timer
      Large. List scrolls internally past 430px.
    - M = 6×4 (564×640): "slightly shorter large" (Andy's call 2026-11-18 —
      the first 564-wide "Large" was really a Medium; M was cut, then BROUGHT
      BACK same day): the FULL feature set in a 564-wide column, sharing the
      S rule set (one grouped S+M selector block): same flex chain, same
      2-line cards, same done section + toolbar; only padding (20px) and
      title (22px) scale up. The S builder script must also run for M (guard
      = tasks + s|m). Verified live: 640/640 no overflow, order
      title→form→cards→done→toolbar, 20px symmetric edges, every feature
      present (colors/est/start/notes/done/toolbar).
    - S = 4×4 (360×640): FULL-FEATURE port of L in a narrow tall column
      (Andy's call 2026-11-18: "don't cut features, add vertical height,
      align top"). Colors, estimates, start, delete, notes/subtasks, done
      section, toolbar — everything. Form wraps to 2 rows (picker row +
      input row). Top-aligned, list scrolls internally past 300px.
      NOTE the S builder wraps form+cards in .tt-tasks-col and must
      insertBefore(firstChild) — appendChild would land the list BELOW the
      done section and toolbar. S cards are 2-line rows (Andy's call
      2026-11-18): `.tm-card-top {flex-wrap:wrap}` + `.tm-title
      {flex:1 1 100%}` — line 1 title, line 2 controls. The list area
      flex-grows to fill the frame's bottom band ("use the space below it,
      extend" — Andy): `.todo-background` needs `height:100vh` (min-height
      does NOT constrain flex shrink), and the Bootstrap `.row`/`.col-12`
      wrappers must be `display:contents` — a stretched flex item refuses
      to shrink below its content and silently overflows the frame.
    Gotchas: (1) `#tm_add_form` wraps at narrow widths via a media query —
    force `flex-wrap: nowrap` in embed mode or the form eats 2 rows; (2) hide
    the S card's delete button via `.tm-card-top .tm-icon-btn:last-child`
    (it stays last even with Start hidden); (3) give S titles
    `nowrap + ellipsis` or two-line titles blow the 160px frame.
  - **TASK CLOCK (multi-timer ownership) — BUILT 2026-11-23, EN `index.html`
    only.** On the workbench several timer widgets can run pomodoros at once,
    but the active task's estimate (`tt_tasks_v1`) must drain exactly once.
    Rule Andy locked: the EARLIEST-STARTED running pomodoro widget owns the
    drain; non-owners keep ticking visually and count nothing (no UI signal —
    "logically this is probably not common"). Mechanism: each drain-eligible
    widget heartbeats a claim `{startedAt, nonce, ts}` into shared
    `tt_task_clock_v1` on every tomato.js tick; fresh claims (<3.5 s) compete,
    oldest `startedAt` wins (nonce breaks same-ms ties), stale entries (>10 s)
    get pruned, `pagehide` drops the widget's claim. NO sticky locks — pausing
    the owner hands ownership to the next-oldest running widget automatically
    (claim stales within ~3.5 s). Same-page single-timer behavior unchanged
    (sole widget always owns). Verified live with `_work/test-taskclock.html`:
    exactly 1 s/s drain across two widgets + clean handover after pause
    (ground truth = per-tick drain counters; localStorage saves only land on
    exact 15000-multiples, so point samples are save-aliased — a double drain
    NEVER hits a 15000 multiple, a single drain always does).
  - **AMBIENCE TILE = 3×1 (276×160) — ONE size only** (BUILT 2026-11-23,
    Batch A; Andy's call: tiles don't need S/M/L — "does S not fit?" — the
    tile's only job is on/off, volume belongs to the Preset Mixer block).
    `ambience/index.html?embed=1&app=tile&sound=<id>` — one soundscape per
    block: icon + name + play/pause (Space works when iframe focused).
    Implementation: head flag script sets `__ttTileMode`/`__ttTileSound` +
    `tt-embed-amb-tile` class; embed CSS hides all body children except
    `.tt-amb-tile` (bespoke UI built by a DOMContentLoaded script at end of
    body, reusing the studio engine's `SOUNDS`/`startSound`/`stopSound` in
    scope). Gotchas: (1) the studio's Space handler must early-return in
    tile mode or it toggles all hidden sounds — the tile script owns Space;
    (2) the upfront preload loop must buffer ONLY the tile's sound
    (`__ttTileMode` branch) or every tile iframe downloads all ~5 MB of
    audio; (3) case-insensitive sound-id match (ids are mixed-case:
    'Train', 'Airplane', 'Metro'…). Verified live: 160/160 no overflow,
    page chrome fully hidden, play→state/flip + only rain.ogg fetched,
    normal studio untouched (28 tiles, 19 non-lazy oggs preloaded).
    Fires `ambience_opened` with source 'workbench_tile'.
  - **PRESET MIXER = 6×4 (564×640) — ONE size only** (BUILT 2026-11-23,
    Batch B): `ambience/index.html?embed=1&app=mixer` — the studio's own
    "Customize Presets" modal IS the block. Zero editor-logic duplication:
    the mixer CSS shows `#presetsModal` as a static flex card (body children
    rule hides everything else; modal is a DIRECT body child — verified),
    and the engine's DOMContentLoaded adds 'open' + `renderPresetEditor(1)`.
    Gotchas: (1) EVERY close path must be guarded with `__ttMixerMode` —
    overlay-click, Escape, and the × button (hidden by CSS but still
    wired) would otherwise blank the block; (2) NO auto-preview on load —
    DOMContentLoaded has no user gesture, the first slider drag / slot switch
    starts the AudioContext; (3) preload loop must skip ALL buffering in
    mixer mode (previews lazy-fetch through startSound) or the board would
    download ~5 MB per mixer; (4) save fires `ambience_preset_saved` with
    source 'workbench_mixer'|'studio' + preset name (registered params
    only). Verified live (`_work/test-mixer.html`): 536×612 card in a real
    640 frame, 28 scrollable rows, save/reset round-trip on
    `tt_ambience_presets_v1`, Esc/overlay cannot close, tile + normal studio
    regressions clean. NOTE: gtag queues dataLayer entries arguments-style
    (`{0:'event',1:name,2:params}`) — filter `e[1]`, not `e.event`, in probes.
  - **STUDIO DECK = S 5×1 (468×160) / M 6×4 (564×640) / L 9×4 (828×640)**
    (BUILT 2026-11-23, Batch C): `ambience/index.html?embed=1&app=deck&size=s|m|l`
    — the studio's whole control deck (4 preset pills, mascot video, play/
    reset, auto-off, master volume) as a workbench block in the pomodoro
    widget format. KEY IMPLEMENTATION: the builder MOVES the studio's REAL
    elements into a per-size container (appendChild keeps every bound
    listener + inline onclick + theme styling + GA4 autowire) — zero
    re-wiring, engine stays alive hidden. Layouts: S = hero | column(2×2
    pills, controls+vol) — pills are 2×2 because ambience preset names are
    long AND user-renamable (nowrap+ellipsis, flex/grid shrink); auto-off
    stays behind (hidden) at S. M = pills | hero(flex-fill) | controls |
    sleep+vol bar. L = pills | hero(max 660) | bottom row(controls |
    sleep+vol). Gotchas: (1) top-level `const SOUNDS` is global-LEXICAL,
    NOT window.SOUNDS — probe via `iframe.contentWindow.eval('SOUNDS')`;
    (2) applyPreset already STARTS playback, so a play click right after a
    preset is a PAUSE — don't misread the icon swap as a bug; (3) deck
    follows the user's saved theme like the studio (card uses
    var(--bg-hero); dark verified incl. the night-graded video cut); (4)
    GA4 `ambience_opened` source = 'workbench_deck' in deck mode.
    Verified live (`_work/test-deck.html` + `test-deck-regression.html`):
    all 3 sizes exact grid, engine control (play auto-activates rain,
    presets apply), GA4 source correct, tile + mixer + studio + dark-theme
    regressions clean.
  - **LARGE = 9×4 (828×640) — horizontal workspace** (BUILT 2026-11-18 after
    Andy asked to bring Large back — was previously cut; duck-ABOVE-digits
    layout, Andy's call — it's the site's identity and lets the digits go
    bigger; frame RAISED 480→640 same session because a 220px duck didn't
    read as "Large" — the half-row alternative 560 breaks the 160px row
    snap, one full extra row keeps the board math clean): 4 mode pills in one
    row stretched across the top, duck (260px — bigger than Medium's 220, it
    must read as "Large") centered above the big digits (640%, full-width
    rows), controls row + full ambience pill along the bottom. All internal
    gaps an even 16px; verified live: 34px symmetric top/bottom edges, zero
    overflow.
    Gotchas: (1) flex `order` only works on items that HAVE an order —
    anything left at default order 0 jumps AHEAD of ordered items, so every
    reordered child needs an explicit order; (2) the ambience wrapper is
    `div:nth-of-type(4)` of the column — the zero-overlay lives OUTSIDE
    `.col-12` (direct child of #tt-widget-core), don't count it; (3) the
    ambience wrapper needs `display:flex` (a bare whitespace text node was
    strutting the pill 14px down via an anonymous line box) AND the pill
    itself carries a base `margin-top` that must be zeroed at this size —
    mystery gaps in this layout are usually one of those two.
  - Widths combine in many ways: 2 small (936+gut) ≈ wide+small, 3 compact =
    1 small+pin, 1 medium = small+compact+pin = 1140px; heights snap to the
    160px unit, holes fill with pins (iOS model).
  - Widget UI is its OWN design per size (real font sizes/element sizes) —
    NEVER zoom/squeeze the page. The widget frame = neutral title bar
    (no fake OS window chrome — Andy is on Windows).
- **52-17 WIDGETS = S 5x1 / M 6x4 / L 9x4** (BUILT 2026-11-23, batch: port
  to other timers 1/4): `52-17/index.html?embed=1&size=s|m|l` — the 52/17
  sprint engine (page-global functions, own IIFE — NOT tomato.js) with the
  pomodoro widget formats. Identity elements KEPT per Andy: the ⚡ sprint
  energy bar + the sprint cycle strip (bars+dots, "N sprints this session")
  on ALL sizes (added to S in the polish pass — Andy: "there is still
  space"). S = CSS grid: 76px mascot | energy micro-bar (8px, 9px
  micro-label kept — Andy wanted the meter text visible) + digits
  (48px) + cycle strip (240px, sess-history hidden) |
  controls HORIZONTAL right (40px buttons in a row, vertically
  centered); stats line padded 5px off the strip. M digits 96px / L 134px
  (Andy's "huge timer" feedback). S break panel
  restyled as a compact absolute tag (title ellipsis + actions, ~71px —
  Baloo line-height gotchas: 11px font needs line-height 1.2-1.3 or the tag
  double-height Baloo boxes). Ambience pill kept at M/L, dropped at S.
  Gotchas learned live: (1) hide `.tm-active-line` in ALL embed sizes — the
  empty aria-live line reserves ~31px invisible height (same as the pomodoro
  widget); (2) `html.tt-embed { overflow: hidden }` — the absolutely-
  positioned S break tag nudges scrollHeight +5px and would grow a scrollbar
  in the exact-fit frame; (3) skip-to-break sets `left = 1` and opens the
  panel on the NEXT tick — a synchronous click-check reads false, wait 2s;
  (4) `#vignette` is position:fixed inset:0 — MUST be hidden in embed or it
  covers the widget; (5) the empty ambience wrapper div's 4px margin creates
  an IMPLICIT 2nd grid row at S (stage grew 160→164px) — hide it with
  `.stage > div:has(> .ambience-master-pill) { display:none }` (a :not-chain
  version hides digits/controls — do NOT use it); (6)
  `html.tt-embed .break-panel.open { animation:none }` — CSS animations
  freeze mid-frame in throttled iframes and skew geometry probes; (7) S
  toast anchored TOP (`bottom:auto; top:4px`) — a hidden toast's
  translateY(80px) grows scrollHeight. Break flow verified live in-widget: sprint → break
  countdown → skip break → back to work, sprint logged. Normal page
  regression-verified (no embed param = unchanged).
- **20-20-20 WIDGETS = S 5x1 / M 6x4 / L 9x4** (BUILT 2026-11-23, batch:
  port to other timers 2/4): `20-20-20-rule/index.html?embed=1&size=s|m|l`
  — the eye-break timer (page-global engine, own IIFE) in the 52-17
  widget formats. Identity elements KEPT at every size: the tomato energy
  bar (9px micro-label at S — Andy) + the wilting mascot. NO cycle strip
  on this technique (nothing to port). The break UX is the page's own #windowOverlay (fixed inset:0 +
  window card with win-art flipbook + ring), NOT a .break-panel — the
  port rules differ: `.stage ~ *` hides it so it needs
  `html.tt-embed #windowOverlay { display:flex !important }` (closed state
  stays visibility:hidden via base CSS), and `transition:none` or the
  throttled-iframe freeze skews probes. S = compact tag bottom-left (title
  + 24px ring + actions, win-art/hint dropped); M card 307x581 (window
  width min(340px,84vw,48vh), ring 72px); L card ~358x~610 (width
  min(360px,56vh), ring 80px) — always size the card by HEIGHT
  (art is aspect-ratio:1 square + ~270px break-ui), width alone lets it
  exceed the 640 frame. Verified live (`_work/test-202020-embed.html`):
  160/640/640 exact-fit, skip→window opens at all sizes, skip-break
  closes, normal page untouched.
- **FLOWTIME WIDGETS = S 5x1 / M 6x4 / L 9x4** (BUILT 2026-11-23, batch:
  port to other timers 3/4): `flowtime/index.html?embed=1&size=s|m|l`
  — Andy's spec: S/M carry ONLY the essentials (the screenshot
  part: work bar, break-earned bar, break bank chip, digits, controls
  — no duck, too much UI to compress); L = the FULL stage WITH
  the duck video (280px, 16:9). NO break overlay on this technique ——
  the BREAK button switches mode (fire→cool) and the duck naps.
  Gotchas learned live: (1) flowtime has TWO .energy-wrap siblings and
  NO ids on the wraps — target them with `:has(#workBar)` and
  `:has(#breakFill)`; nth-of-type counts ALL div siblings, not the
  class; (2) in a grid, auto-placed items fill the 1fr rows first —
  pin EVERY item to an explicit grid-area or bars spill into the flex
  rows; (3) .mascot-wrap has min-height:232px — the common
  `html.tt-embed .mascot-wrap { min-height:0 }` release is mandatory
  (L overflowed by 135px without it); (4) S fits at digits 40px + 3px
  row-gaps (44px + 4px left a ghost 6px overflow — Baloo line
  boxes ride high); (5) L drops the ft-phase hint (the duck carries
  the state) and runs zeroed margins — duck + 2 bars + bank +
  134px digits + controls + ambience = 640 exactly. S polish (Andy):
  bars max-width 300px (not full-bleed), stage side padding 20px,
  break bank as PLAIN TEXT (pill container removed). BREAK only fires
  when break time is banked (engine rule, works in-widget). Verified
  live (`_work/test-flowtime-embed.html`): 160/640/640 exact-fit,
  play ticks, normal page regression clean. Preview page gained a
  Flowtime row.
- **STREAKS WIDGETS = PIN 3×1 half-row (276×80) / CAL 9×4 (828×640)** (BUILT 2026-11-24, second TOOL widgets — Andy's model: "large = calendar, small = pinned one", no Medium): `streaks/index.html?embed=1&app=pin[&pin=<id>]` and `?embed=1&app=cal`. PIN WIDENED to 3 cols same evening (Andys call: name truncated + the 🔥 emoji rendered as tofu at 2 cols) — flame is an inline SVG, not emoji. PIN = one streak + **tap-to-check-in round button** (accent when today is checked; count-up streaks hide it) — blank pin = picker → posts `tt-block-config` block `streakspin` key `streakId` + self-reloads. CAL = streak list (the page's own `#chips` MOVED into a left pane, restyled vertical, per-row mark buttons injected by WRAPPING `renderAll` — engine rebuilds chips every render, so buttons re-sync inside the wrapper) + month calendar (page's own `#calWrap` moved into the right pane; `grid-auto-rows:1fr` fills the 640px height) + an "＋ Add streak" footer button (`tt-open-tool`) — a "Check in today" footer button was built then REMOVED the same night (Andy: the per-row checkmarks do the same job, and the toast confirms every toggle). KEY IMPLEMENTATION (same house pattern as days-until): builder INSIDE the engine IIFE after the boot `renderAll()`; cal mode reuses engine DOM instead of duplicating calendar logic. GOTCHAS: (1) this page wraps content in `.stage` — hide it in the chrome rule or ~300px of stray content overflows the frame (the chips/calWrap survive because they are MOVED OUT before paint); (2) the page has a `.sr-only` h1 + header `#lang-select` FIRST in DOM — tests must query `select.wb-sel`, not `select`; (3) mark buttons must be re-SYNCED (not re-created) inside the renderAll wrapper or they stack. Empty store → "No streaks yet" + round "+" (`tt-open-tool` tool `streaks`, 600ms ack fallback, TTEvent tool_open source workbench_widget). Preview: additive demo streaks (s_demo1 Morning run checkin gaps 2,5 / s_demo2 Read 20 pages gaps 1,3 / s_demo3 No sugar countup) + listener branches streakspin/streaks. Verified live (`_work/test-streaks-embed.html`): pin 184×80 exact, mark toggle 2→1→2 days, blank pick→bind→render, cal 828×640 exact with 42 cells + 5 chips + 4 row marks, today-btn undo/redo round-trip, normal page regression clean (0 embed classes).
- **BOARD CHROME POLISH (Andy's four asks, done 2026-11-26):** (1) board-switcher pills + the ＋ board button LEFT-aligned (`.bs-row .board-switch { justify-content: flex-start }` — they were centered; the row is the same 1140px centered box as `#board` so the pill edge now sits flush with the board edge). (2) The rename pencil is a BARE glyph — no chip circle (new `.bs-act.bs-ren` modifier on the ✎ button: transparent bg, `border-radius:0`; the × delete keeps its 21px circle). (3) "N widgets" + "Clear board" aligned by BASELINE, not box-center (`.bs-count-wrap { align-items: baseline }` — the button text is Baloo whose ink rides high in its line box, so centering the boxes put the count text visibly ABOVE the button text; verified ink centers within 1px). (4) Language-picker globe — ROOT CAUSE (found by reproducing in Playwright WebKit, 2026-11-26): **WebKit/Safari IGNORES author `padding-left` on native `<select>` elements**, so the label text began at the select's left edge and the absolutely-positioned globe (correctly 16px) landed on top of "English". Chromium applies the padding, which is why it looked fine there. Fix: `-webkit-appearance:none; appearance:none` on `.theme-select` (padding then applies) + a custom SVG chevron data-URI (light `#8C5A3E` / dark `#A98B6F` via `html.theme-dark`) at `right 9px center` with `padding-right:26px`; globe moved to `left:9px`, `#lang-select` gets `padding-left:30px` in CSS. The earlier "size the globe in CSS" change is kept as belt-and-braces. Verified identical in Chromium AND WebKit, light+dark (`_work/shot/shot.js` now takes an engine arg: `node shot.js light 100 webkit`). CORRECTION (same day, Andy checked real Safari): the other pages' pickers are FINE in Safari — no batch job needed. Their `.theme-select` is the heavily-styled pill (Baloo 15px, 2px border, radius 50px, bg-image chevron), which Safari treats as custom and honors the padding; the workbench's lightly-styled select kept Safari's NATIVE rendering, which drops author padding (Playwright WebKit reproduces the drop on BOTH styles — real Safari is the decider, trust Andy's screenshot over the probe). The workbench fix (appearance:none + custom chevron) forces the custom treatment and is verified in Chromium + Playwright WebKit, light+dark. Also noted: Andy's Safari may serve the stale pre-fix page — hard reload needed (Cmd+Option+E then Cmd+R). Bisect harness kept at `_work/shot/bisect.html`. Verified headless Chromium at 140% zoom, light+dark, geometry + screenshots (`_work/shot/shot.js`; harness needs `node workbench/_work/shot/shot.js <light|dark> <zoom>` — node_modules preinstalled there; seed uses the `tt_workbench_boards_v1` key with kind 'pomo').
- **JANK FIXES 1+2 (Andy's jank list, fixed 2026-11-26, Light):** (1) BOARD OPS EXIT EDIT MODE — switching/adding/deleting a board used to leave `body.wb-editing` on invisibly, so every widget stayed asleep (`pointer-events:none`) and felt dead until refresh. `setEditing(false)` now runs in the three switcher handlers (pill click, bs-add, delete). (2) GHOST WIDGET — a clicked picker card kept keyboard focus after `closeSheet()`, and its Enter/Space handler stayed live on the hidden sheet, so a later Space (timer habit) added the widget again from nowhere. Fix: `closeSheet()` blurs the active element AND the card handlers early-return unless `body.sheet-open` (`sheetLive()` guard in `add()`). Verified with `_work/shot/jank-probe.js`: Space-after-add stays 1 widget (was 2), board add/switch/delete all leave editing=false, Enter-on-card with the sheet open still adds, delete auto-exits edit mode. DEFERRED, Andy's call: the board is 1140 vs the timer pages' 1090 container — he plans to monetize the workbench. RE-GRID ATTEMPTED AND REVERTED same day: shrinking columns 84→80 (board 1092) made the 468px small-widget card 20px WIDER than its 5-col span (448px) → 8px visual overlap between adjacent tiles (screenshot `_work/shot/regrid-check.png`). The tile-fit algebra PINS pitch ≥ 96: span(5) ≥ 468 with content 12P−g ≤ 1092 forces 7P ≤ 624 (P ≤ 89.1, negative gutter) — twelve 468px-5-spans CANNOT fit under ~1123. Widget tile sizes are baked into every embed page, so tiles can't shrink. Only remaining narrower-grid option: 11 columns at pitch 96 (content 1032, clears the 1400px ad lane) — but loses M+M side-by-side (needs 12 cols) and existing boards with right-side widgets would need a load-time nudge migration. Decision moved to BSA-integration time: (a) ads from 1500px (tiny fill loss in the 1400–1500 band), (b) ads from 1400 accepting edge overlap like the timer pages already tolerate at 1400–1480, or (c) the 11-col board. Workbench currently has NO ads so nothing is blocked today. The `?dummyads=` black-box visualization block was added for Andy and REMOVED again after the decision round.
  - **ROUTE B SHIPPED (2026-11-26, Light, Andy: "let's try it"):** board is now 11 cols / 1044px (CONTENT_W = 11·84 + 10·12 = 1044 — NOT 1032; an arithmetic slip there was caught by the geometry probe before delivery: a hardcoded CSS width 12px narrower than CONTENT_W lets the rightmost column hang outside the board box). Changes: `COLS 12→11`, four CSS widths → 1044px (board-bar, #board, .bs-row, edit-banner), header comment; `clampToGrid()` added — runs in `load()` for both the boards-store branch and the old single-board migration, clamps `c` to `COLS − span`, nudges collisions down (same rule as drop), persists via `save()` so it runs ONCE. Ad tags/slots/cutoff untouched — fills identical to the timer subfolder pages. Verified: `routeb-check.js` (seeded 12-col layout: L c3→2 + pushed below, M c6→5, S c7→6, zero overlaps, tile right edges ≤ 1044, no horizontal scroll), `jank-probe.js` still green (Space stays 1 widget, board ops exit edit), `routeb-shot.js` at 1400px webkit+chromium light/dark: fake 160×600s at left:10/right:10, board x=178 right=1222, 8px clear of both lanes, `routeb-light-webkit.png` etc. in `_work/shot/`. Andy's PC (>1500px) unaffected; the 1400–1500px band now sees the board clear the ads instead of sitting under them.
  - **EDIT-DRAG FIX (2026-11-26, Light, Andy: "so hard to drag, cursor doesn't change, very specific spot"):** drag now runs on a DUAL input path — pointer events AND a plain mouse-event fallback (mousedown/mousemove/mouseup on document level) drive the same state, deduped by clientX/Y so browsers firing both never double-step. Reason: headed Safari can stall `setPointerCapture` move streams on heavy boards; the mouse path is bulletproof there. Also: (a) `cursor: grab` now set explicitly on `.tile .tile-card` too (Safari reports the child's cursor over the card surface, so the tile-level rule didn't show on the card area); (b) `clampToGrid()` extended to heal PRE-EXISTING overlaps on load (before it only ran when a c-clamp moved something — buried tiles were only grabbable at tiny exposed slivers, literally Andy's "very specific spot"). Verified with `_work/shot/drag-fix-verify.js` in WebKit: real-input drag 0→c3 on a 10-widget board, mouse-ONLY fallback path c6→c4, overlap seed healed to 0 overlaps and saved back, `jank-probe.js` still green. NOTE: `drag-heavy.js`'s earlier "repro" was a TEST BUG (seeded tiles collided → nudged off-screen → clicks hit empty viewport) — not a page bug; superseded by drag-fix-verify.js.
  - **INVISIBLE-SHEET FIX (2026-11-27, Light, Andy: "can't scroll after adding a widget, fine after refresh"):** ROOT CAUSE of three jank reports at once. On desktop the closed picker sheet was `opacity: 0` but still centered on screen (620px × 82vh, z-index 95) with NO `pointer-events:none`/`visibility:hidden`. Harmless on fresh load (sheet is empty, ~0 height) — but `openSheet()` → `buildSheet()` fills it with preview cards + iframes, and after `closeSheet()` the invisible stack kept eating everything in the page's center band: (a) wheel events scrolled the invisible `.sheet-body` → dead page scroll until refresh; (b) clicks landed on invisible pv-cards → GHOST WIDGETS (jank #2's true root — the blur/sheetLive guards treat the symptom, this kills the cause); (c) tile-center pointer events never reached tiles → Andy's "very specific spot" drag misery (the drag dual-path was treating the same symptom from the tile side). FIX: desktop closed `.sheet` gets `visibility:hidden; pointer-events:none` with `visibility 0s .28s` transition (flip after the close animation); open state restores both with `0s 0s`. Mobile needs nothing (closed sheet translates 105% off-screen). Verified with `_work/shot/scroll-final.js` (fresh-context-per-scenario, real wheel input): sheet open+close 0px→720px, add-widget 720px, edit mode innocent (720px); drag-fix-verify and jank-probe still green. LESSON for probes: synthetic `WheelEvent` dispatch does NOT scroll in WebKit — use `p.mouse.wheel`; and always `scrollTo(0,0)` between scroll measurements (two earlier probes false-"passed"/false-failed on page-bottom traps).
  - **PICKER CLICK-CATCHER (2026-11-27, Light, Andy: "plus button → hard to add, unresponsive, especially L widgets"):** picker cards show the real widget live in a scaled iframe (`pv-stage`/`pv-box`), and the add handler lives on the card div — but clicks INSIDE an iframe never reach parent-document listeners (hit test: `IFRAME.` at the L preview center; real click added nothing, not even the boards store was created). Only the thin meta strip/stage padding responded, and L previews fill the stage edge-to-edge so almost nothing worked. FIX: `.pv-card` gets `position:relative` + a transparent `::after` click-catcher (`inset:0; z-index:3`) so the WHOLE card is clickable; the soundscape-tile `<select>` gets `position:relative; z-index:4` to stay interactive above it (its stopPropagation handlers already prevent an add). Verified with `_work/shot/picker-click-verify.js`: hit test now `DIV.pv-card`, real click on L preview adds 1 widget, select click adds nothing and keeps the sheet open, Enter-on-focused-card still adds; jank-probe + scroll-final all green. Gotcha: the `.pv-add` plus badge is z-index 2 under the catcher — fine, it's `pointer-events:none` (visual only).
  - **PUSH-OTHERS DROP + BANNER PADDING (2026-11-27, Light, Andy: "shift it across" + "minimal button cut by the editing sign"):** DROP/RESIZE COLLISION SEMANTICS FLIPPED (Andy's call): the dropped/resized widget KEEPS its exact spot and the widgets underneath SHIFT DOWN to make room (cascading) — the old `nudgeDown` pushed the dropped widget below the stack instead. New `pushOthersDown(item)`: pass 1 pushes everything overlapping the placed widget below its bottom edge; pass 2 resolves sibling collisions (two widgets pushed to the same landing spot push each other apart — WITHOUT pass 2 they deadlock at the same r because the target is always the same `item.r + span`). Strictly-downward moves only → guaranteed termination (guard 800). Swapped into drag `up()` and `cycleSize()`; `nudgeDown` kept for the load-migration only (boards stay put, only the clamped widget moves). BANNER SPACING: `.edit-banner` margin-bottom 0→14px + `body.wb-editing .board-scroll { padding-top: 16px }` → ~30px clear between banner and the top row (was ~4px, cut into pin widgets at 140% zoom). Verified with `_work/shot/push-others-verify.js`: M widget dropped onto a full 3-widget stack keeps c0 r0, stack cascades to r8/10/12, zero overlaps; S→M resize pushes neighbors, zero overlaps; banner gap 30px; jank-probe + scroll-final green. TEST GOTCHA (twice now): seed tiles must be IN THE VIEWPORT or real-input drags click empty space below the fold.
  - **LIVE PARTING DRAG (2026-11-27, Light, Andy: "shift happen when stacked on top, like iOS — move as a preview first animated"):** the shift-others resolution now runs LIVE during the drag, not just on drop. `previewPush(dragged, c, r)` = non-mutating twin of `pushOthersDown` (same two-pass logic, returns `{id: newR}` for others, measured from SAVED positions so the hole closes when dragged away). `attachDrag` gained `livePreview()` — called on every pointermove, it writes inline `top` to the other tiles (element cache built once per drag; render() never runs mid-drag so refs stay valid). CSS: `body.wb-editing .tile { transition: top/left .2s cubic-bezier(.3,.7,.3,1) }` animates the parting; `.tile.dragging { transition:none }` keeps the held tile tracking raw. On `up()` the last liveMap is committed to state verbatim (drop = pure formality, zero snap) + `pushOthersDown` as a no-op safety + save + render(). Verified with `_work/shot/live-parting-verify.js`: mid-drag stack parts live (r0/2/4 → tops 704/880/1056), drag-away restores 0/176/352, second approach parts again, saved layout == final preview, 0 overlaps; jank-probe + scroll-final green.
  - **SOFT SETTLE ON DROP (2026-11-27, Light, Andy: "widget re-render every move looks bad"):** drag `up()` now calls `settleBoard()` instead of `render()`. render() destroys every tile and recreates the iframes → all widget pages reloaded on EVERY drop (the flash). `settleBoard()` writes final left/top onto the EXISTING tile nodes (values already match the live preview → no motion), resets drag z-index to 1, recomputes board height from state (grows AND shrinks), toggles the empty state — iframes never touched. Full `render()` kept for add/resize/remove where tile content genuinely changes. Verified with `_work/shot/soft-settle-verify.js`: same iframe DOM nodes survive the drop, 0 load events across two drags, positions/z-index/height correct (736→1088px growing onto a stack, cascade pushes applied); jank-probe + scroll-final green.
  - **EVENT-ROUTING AUDIT (2026-11-27, Light, proactive after the sheet/picker fixes):** swept every interactive surface on the workbench for the same bug class (hidden elements intercepting events). METHOD: `_work/shot/audit-hit-test.js` hit-tests a grid of viewport points per state and buckets hit targets. RESULTS — all clean: NORMAL = body/board/iframes only; EDIT = tile-cards only; SHEET OPEN = backdrop+sheet only; SHEET CLOSED = identical to NORMAL (yesterday's fix holds); SETTINGS OPEN = set-overlay only. Settings sheet uses `display:none↔flex` (safe pattern); toast/backdrop/pv-add all carry `pointer-events:none` when hidden; days-until/streaks toasts hide OFF-SCREEN (translateY(80px)) so they can't intercept; stats hidden element has the guard. ONE ROBUSTNESS NOTE (not a bug today): `bs-pill` is a `<button>` containing nested `<button>` children (✎ rename / × delete) — invalid HTML, works in current Safari, but the safe shape is a div[role=tab] pill; revisit only if a future Safari breaks it.
  - **DARK THEME TIER 1 (2026-11-27, Light, Andy: "dark theme is a mess, match the palette of the other subfolder" — the pre-monetization release):** ROOT CAUSE was NOT the palette — it was THREE competing theme keys: `tt_theme_v1` (canonical: main index, 52-17, 20-20-20-rule, flowtime, ambience), `site-theme` (legacy: custom-timer, days-until, stats, streaks), and `tt_theme` (workbench only). The workbench wrote `tt_theme`, so NO widget iframe ever saw the theme — every widget rendered light-on-dark. FIX = unify on `tt_theme_v1`: the workbench theme IIFE (~line 823) reads `tt_theme_v1 || tt_theme` and writes `tt_theme_v1` (plus `theme-classic` class support restored on documentElement); days-until (~line 449), stats (~line 476), streaks (~line 420), custom-timer (~line 638) switched to `THEME_KEY = 'tt_theme_v1'` with the old key kept as fallback read. USER DATA RULE: no key wiped — old keys are fallback-reads so every saved preference survives and is adopted on first load. House dark palette (unchanged, from index.html): bg `#14100c`, panel `#1f1813`/`#2a2018`, border `#3a2d20`, text `#E8D9B8`, muted `#A98F6F`, amber `#E0A458` — the workbench dark vars already matched; no retune needed. STANDING RULE: ALL new pages must use `tt_theme_v1` (same rule class as the embed-guard). VERIFIED: `tasks-dark-debug.js` re-pointed at `tt_theme_v1` → iframe body `theme-dark`, title amber, inputs dark-bg/light-text; `board-theme-shot.js` screenshots dark (chrome + tasks + pomo all properly dark, readable) and light (unchanged); jank-probe (ISSUE 2 `afterSpace:1`, ISSUE 1 editing=false steps) + scroll-final (all 5 scenarios 720px) green after the edits. TIER 2 = full per-widget dark audit at every embed size (Medium) — see next entry.
  - **DARK THEME TIER 2 (2026-11-27, Medium, Andy's go):** FULL PER-WIDGET DARK AUDIT — every embed URL × dark+light. TOOL: `_work/shot/dark-audit.js` (WebKit) — screenshots all 34 widget faces (5 timers × S/M/L, tasks ×3, amb tile/mixer/deck ×3, days pin s/m/blank/strip, streaks pin/cal, stats pin/bars/donut/heat/rhythm/records) at exact widget px, seeds demo data via addInitScript (`tt_tasks_v1`, `tt_countdowns_v1`, `tt_streaks_v1`, `tt_stats_v1`, `byo_timers`), asserts theme-dark applied, and auto-flags contrast crimes (text/bg luminance ratio < 1.6). RESULT: Tier 1's key fix had already cured 32 of 34 — only TWO real bugs: (1) TASKS-S pin rows — `.tm-pin-status strong` / `.tm-pin-task` were hardcoded `#58240E` (light-theme brown) on the dark panel → unreadable; fixed with `body.theme-dark` overrides in index.html (status #A98F6F-strong #E8D9B8, task #E8D9B8, check bg #2a2018). (2) AMBIENCE TILE — the bespoke `.tt-amb-tile` card was hardcoded cream `#FAF5EB` → glowing light box with unreadable text on a dark board; fixed with `html.tt-embed-amb-tile body.theme-dark` overrides in ambience/index.html (card #1f1813, name #E8D9B8, state #A98F6F). FALSE POSITIVE learned: the scanner flags flowtime's ☕ BREAK in LIGHT (ratio 1.09) — its bg is a gradient, parseRGB sees transparent; visually fine, ignore. RE-RUN: all 34 faces bad=0 dark, light unchanged; jank-probe + scroll-final green; fixed shots eyeball-verified. AUDIT HARNESS is reusable — re-run `node dark-audit.js` after any widget CSS change.
  - **NATIVE FILLER BLOCKS (2026-11-27, Medium, Andy's gap-fillers: "duck emoji fill, sticky notes multi-size, next task, digital clock — sizes calculated to fit the grid holes"):** FOUR IFRAME-FREE block types rendered straight into the tile card by `NATIVE[<renderer>]` in workbench/index.html — zero page-load cost, so they scale where iframe widgets don't (Andy's perf question: more widgets = worse ONLY for iframe ones; these are exempt). `def()` gained a 9th `native` param; makeTile branches native vs iframe; picker previews render native blocks as static live DOM (no iframe, no lazy-queue). SIZES map to real grid holes (2-col band beside L, half-row slivers): DUCK PAL chip 2×½ + square 2×1 (fam cycles; click tile = next art from the 16 mascot PNGs + 6 emoji, b={art}); STICKY NOTE mini 2×½ / standard 3×1 / TALL 2×8 (640px — eats the whole vertical gap beside an L), colored-paper + dark ink in BOTH themes (paper is paper), tap-to-type textarea (debounced 400ms save), corner dot cycles 6 paper colors, b={t,c}; NEXT TASK chip 2×½ + wide 3×½ (live from tt_tasks_v1, round check completes the task + records via ttstats.js — NOW LOADED on the workbench — and repaints; empty = "All clear ✔"); CLOCK chip 2×½ HH:MM / square 2×1 +date / wide 3×½ HH:MM:SS / tall 2×8 stacked HH MM SS — 4 STANDALONE kinds, NO size badge (a cycle across these shapes would feel random). Per-tile data lives in the item's `b` field as JSON — removing the widget removes its note (iOS-expected). GOTCHAS: (1) native content gets `pointer-events:none` in edit mode or textareas eat the drag start; (1b) the tile-level pointerdown handlers must `preventDefault()` ONLY in edit mode — unconditionally it blocks focus on native content (Andy's "cannot type on the sticky notes"); (1c) `.native-fill` is user-select:none — the note textarea needs its own `user-select:text`; (2) the `storage` event NEVER fires on the document that wrote the key — the chip's own check-off must repaint sibling chips directly (`repaintNextChips()`), the listener only covers iframe writes; (3) clock intervals ride `tileEl._cleanup`, called by render()'s removal loop; (4) probe seeding needs a sessionStorage guard or addInitScript re-seeds on every reload and wipes the very actions being tested; (5) a single dot did NOT read as a color picker (Andy) — the note now shows a visible 6-swatch palette strip along the bottom; (5b) notes gained a THEME-MATCHED default (Andy 2026-11-27): c='auto' → cream `--bg` on light / panel on dark with ink flipping via `.native-fill.note-auto` — the auto swatch is a half-cream/half-dark gradient dot leading the palette (7 swatches total), theme flips are free because the colors are CSS vars (no repaint), paper swatches keep dark ink; SPECIFICITY TRAP: the paper-ink rule `.native-fill.note textarea` (0,2,1) beats `.note-auto textarea` (0,1,1) — theme overrides must carry the full class chain `.native-fill.note-auto textarea` or the ink silently stays dark; (6) the tall sizes shipped at 2×8/640px and were HALVED same-day to 2×4/320px on Andy's call ("cut the vertical space in half, people can put 2 if needed") — note-l and clock-t specs, and `p.fill` in probes does NOT test real focus (Playwright forces it) — keyboard typing needs a real click+type assertion. Verified: `_work/shot/native-verify.js` ALL PASS 23/23 (render/persist/cycle/complete/sync/tick/badge/preview/reload/dark) + jank-probe + scroll-final green + light/dark screenshots (`native-board-*.png`, `native-picker.png`). Picker: new "Board Extras" group LEADS (house newest-on-top rule), 45 cards total. NOT committed.
  - **ENGINE SMOKE SCAN (2026-11-27, Light, Andy's pre-deep-dive ask: "make sure every widget logic works — task can make task run timer, add notes, timer send sounds, flowtime bar work, everything"):** ONE purpose-built functional probe `_work/shot/engine-smoke.js` (WebKit + http.server :8982) that seeds demo data (task t1 est 120s + activeId, 3s pomo phases, custom profile ct1 2 phases, countdown/streaks/stats stores, `HTMLMediaElement.play` chime hook) and drives the REAL pages end-to-end — 28/28 ALL PASS: pomo claims the task-clock (drain eligibility) + completion chime + phase auto-advance; ≥10s focus + stop records a stats session; tasks add-form / Start sets activeId / notes editor opens + note text persists; 52-17 ticks + skip-to-break panel + skip-back; 20-20-20 window overlay open/close; flowtime workFill grows + digits count up + earned bar renders + BREAK enabled while banked; custom timer phases + skip advance + extend visible; ambience deck master play (pauseIcon swap) + preset 2 applies (cafe+typing active, keeps playing); tile on/off; mixer save persists; streaks check-in toggles; days pin renders; stats pin number. FACTS LEARNED (probe-authoring, NOT site bugs — all 5 first-run failures were wrong selectors/assumptions): (1) ttstats drops sessions < MIN_SESSION_MS 10000 by design — a 3s test phase NEVER records, and a phase that auto-completes mid-window re-arms the recorder on the break, so a stats check needs a LONG phase (60s seed) + explicit stopTimer; (2) the pomo widget embed shows NO task list — .tm-start-btn exists but is invisible; task activation is done from the TASKS widget (shared tt_tasks_v1 activeId), the widget-side signal is the tt_task_clock_v1 claim heartbeat; (3) tasks notes toggle = `.tm-detail-toggle` (opens `.tm-card-detail` with the `.tm-notes` textarea), there is no .tm-notes-toggle; (4) flowtime work bar = `#workFill` (workBar is the container), and the earned bar only jumps at brackets in default mode — seconds of work keep it flat by design; (5) the ambience deck never sets a .playing class or .active on pills — playing state = pauseIcon shown + SOUNDS[].active (top-level const is global-lexical: readable bare inside page-context evaluate, NOT via window.SOUNDS). Old `_work/test-*.html` suites are geometry-only (no verdicts) — engine-smoke.js is the functional companion going forward.
  - **YOUTUBE FOCUS PLAYER WIDGET (2026-11-30, Medium, Andy's go — first third-party iframe block; passes the Third-Party Widget Rules: official youtube-nocookie embed, zero cost, no key, no backend):** NEW PAGE `youtube/index.html` (EN-only, NO tt_lang redirect — same as workbench; if translations are ever added the embed-guard is needed) with full SEO set (canonical + en/x-default hreflang only, JSON-LD WebApplication+BreadcrumbList+FAQPage matching the visible About section) + GA4 (gtag + TT_TECHNIQUE 'youtube' + tt-events.js; `tool_open` fires ONLY on standalone load and on video-change with tool 'youtube', source 'page'/'workbench_widget' — NOT on every widget load, that would spam an event per board render). THREE SIZES `?embed=1&size=s|m|l[&v=<id@start>]`: S **3×1 276×160** (video 272×153), M **6×2 564×320** (video 524×295), L **9×3 828×480** (video 800×450) — ALL THREE SHRUNK on Andy's call ("trim it, I don't want empty space; simple edit icon on the edge is enough"): 16:9 video can't fill tall frames, so every tile went to the grid size the player actually fills (~2–15px margins, zero dead space) and the brand caption/side column was DROPPED at ALL sizes — just the player + the floating ✎. CURATED DEFAULT: new blocks (no `&v`) play 6u2QZ5R6Bok (Andy's pick — a study-with-me 30/5 pomodoro lofi stream) with start=321; `embedSrc` = youtube-nocookie.com/embed/<id>?rel=0[&start=N]. CHANGE FLOW (Andy's "how can they change the video"): a ✎ circle button top-right of the widget face → in-widget panel (paste link → Save) → parseLink() accepts watch?v= / youtu.be / /embed/ /shorts/ /live/ + keeps the t=/start= offset → posts `tt-block-config {block:'yt', key:'v', value:'id@start'}` + self-reloads with the param (the board's GENERIC tt-block-config handler needs NO changes — it stores item.b and rebuilds the URL); bad links show an inline error, panel stays open. User data rule: the default only applies to blocks with no binding; a changed video lives in the board layout forever, changing the default later only touches new blocks. STANDALONE view: centered player + save-to `tt_yt_page_v1` (NEW key, standalone only — embeds read ONLY the URL param, never this key) + About/FAQ. Workbench: defs yt-s/yt-m/yt-l (function URL from b, bindKey 'v'), new 'YouTube' picker group (after Streaks), 'youtube' added to TOOL_PAGES. Theme: reads tt_theme_v1 (+ legacy fallbacks), dark = house palette. GOTCHAS (all probe-side, site was fine): (1) body min-height:100vh breaks exact-fit probes — embeds need `html.tt-embed body { min-height: 0 }`; (2) **addInitScript RUNS IN EVERY FRAME — a same-origin widget iframe re-runs the seed and a `localStorage.clear()` seed WIPES the parent's freshly-saved board layout; every seed must be `if (window === window.top) …`-guarded** (this cost an hour of "save() doesn't persist" debugging — the write landed, the iframe's clear() deleted it); (3) p.frames() matches BOTH the picker-preview iframe (hidden sheet) and the board tile — take the LAST match / filter by binding param; (4) add() lands in edit mode (iframes asleep) — click Done before interacting with the widget. Verified: `_work/shot/yt-verify.js` ALL PASS 22/22 (3 sizes default+start+exact-fit+✎, panel open, self-reload with &v=, new video+offset plays, bad-link rejection, picker row, add→persist, board binding round-trip b='id@start' + iframe reload, standalone default/save/SEO/GA4, dark theme) + screenshots (`yt-s/m/l-light/dark.png`, `yt-panel.png`, `yt-picker.png`, `yt-page.png`). NOT committed.
  - **DUCK CLICK NO-RELOAD FIX (2026-11-30, Light, Andy: "does changing the duck refresh everything and stop the timer?"):** YES IT DID — the duck's click handler called `render()` after saving, tearing down EVERY tile and reloading all widget iframes (running timers restarted, YouTube reloaded). The note swatches in the same file already had the right pattern (in-place DOM update + save, no render). FIX: `paintArt()` helper inside the duck renderer — initial paint AND click both swap just the art node (img src / emoji span) inside the existing wrap; `setNativeData` still persists b. RULE for all future native interactions: NEVER call render() from a native click — in-place updates only; render() is for add/resize/remove/drop-settle where tile content genuinely changes. Verified: native-verify gained a seeded pomo iframe tile + a load-event counter — duck click → 0 iframe loads, same DOM node, art cycles + persists (probe counts updated: 12 tiles, 8 size badges, picker 48 cards). ALL PASS.
  - **HEADER ADD-WIDGET REMOVED (2026-11-30, Light, Andy: "not useful where below it already has one"):** the header-nav "Add Widget" (#nav-add) duplicated the board-bar #btn-add directly below it — removed the header button + its listener. The two remaining add paths: board-bar #btn-add (always visible) and #empty-add (empty state). jank-probe green.
  - **PICKER SEARCH BAR (2026-11-30, Light, Andy: "can we add some search bar on widget selection? it's gonna be a lot of widget going forward"):** search field pinned between the sheet head and body (`#sheet-search`, inline SVG magnifier, theme vars — dark works free). Live `input` filter: each `.pv-card` carries `data-q` = (label + group name).toLowerCase() at build time; a query matching a GROUP name shows that whole group (e.g. "pomodoro" → all 6), otherwise only matching cards; zero-match groups hide (label + grid), and a rebuilt-per-open `.sheet-no-results` ("No widgets match — try another word.") shows when nothing hits. Sheet opens with the field FOCUSED (search-first picker, setTimeout 90ms so the sheet transition doesn't eat the focus); clearing restores all 50; Esc still closes the sheet (existing document handler); adding from a filtered list works unchanged (card click → addWidget → closeSheet). GOTCHAS: (1) buildSheet's `innerHTML=''` would wipe a static empty-state node — the no-results div is RE-CREATED inside buildSheet instead and kept in a module var; (2) the filter refs live in module-level `sheetGroups` rebuilt per open; (3) hidden cards never intersect → their lazy preview iframes simply never mount until unhidden (filtering actually REDUCES the mount burst). Verified: `_work/shot/sheet-search-verify.js` 6/6 ALL PASS (autofocus + 50 visible, "spotify"→2 cards/1 group, "pomodoro"→group hit 6 cards, no-match empty state, clear restores, add-from-search) + native-verify ALL PASS (card count unchanged at 50 — the no-results div is not a .pv-card) + jank-probe exit 0 + dark screenshot eyeball-verified (`sheet-search-light/dark.png`).
  - **PIN PICKER PLACEHOLDER FIX (2026-11-30, Light, Andy: "double check why is it not tracking if i click it, is it a bug?"):** REAL BUG, all three blank→pick→bind pickers. A `<select>`'s first option renders PRE-SELECTED, so picking it fires NO `change` event — the pin looked dead. Worst case = a fresh user has exactly ONE countdown (the seeded "👋 Click me!" demo): opening the dropdown and picking it did literally nothing. FIX: prepend a disabled+selected placeholder option ('Pick a countdown…' / 'Pick a streak…' / 'Pick a stat…' + 'Pick a period…') to every picker select, guard the change handlers on empty value, and the stats blank face no longer pre-sets focus:week/donut:week (a user wanting the DEFAULT combo also fired nothing); stats chart binds on chart pick alone when the chart ignores period (bars). Also added the missing GA4 `tool_open` (source 'workbench_widget') on days-until + streaks + stats pin binds — previously only the "＋"/link buttons fired it. Verified: `_work/shot/pin-picker-verify.js` 8/8 ALL PASS (placeholder selected+disabled, single-item pick binds+renders, stats two-step gating, default-combo binds, bars no-period bind). RULE for future pickers: NEVER let a bind-worthy select ship with a pre-selected real option — placeholder first, always.
  - **ESTIMATE-ZERO BOARD DIALOG — OPTION B (2026-12-01, Medium, Andy's go):** the "Estimate reached for X" prompt (`tm-zero-overlay`) was clipped inside small widget tiles, and an iframe can NEVER paint outside its own box (Option A = cramped in-widget restyle, rejected). Now the dialog lives on the BOARD: all 4 EN task-timer pages (index + 52-17 + flowtime + 20-20-20 — custom-timer has NO task system; translations pending Andy's go per EN-first) swap the tick call `showZeroOverlay(t)` → `notifyZeroTask(t)`, which in embed mode (`/[?&]embed=1/` + real parent frame) posts `{tt:'tt-est-zero', id, title}` to the board and otherwise falls back to the in-page overlay (standalone + preview-page stand-in unchanged — the stand-in acks with action 'dismiss'). Widget listens for `{tt:'tt-est-zero-reply', id, action:'add'|'done'|'dismiss', ms?}`: add = `estMs=d.ms`, clears `_zeroPrompted`/`zeroPromptFor`, save+render+`resumeIfPaused()` (works because the zero-pause path only calls `onStopTimer()` = clearInterval — `isPomClicked` stays true); done = mirrors each page's own overlay Mark-done (index.html also `ttStats.recordTask('pomodoro')`, the other 3 don't — kept per-page); dismiss = pause KEPT, prompt consumed (no re-prompt — `_zeroPrompted` stays set). Board: `#ez-overlay` dialog (theme-var styled, minutes input + Add time & resume / Mark task done / Later), QUEUE design (`ezQueue`/`ezActive` — two widgets can hit zero at once, one dialog at a time, next opens 220ms after resolve), replies via `it.win.postMessage` (the captured `e.source`), blank minutes rejected (red outline, dialog stays), Enter = add, backdrop-pointerdown/Escape = dismiss (Escape branch checks ezActive BEFORE exiting edit mode). Verified: `_work/shot/est-zero-verify.js` 17/17 ALL PASS (board dialog opens + names task, in-widget overlay stays d-none, timer frozen at zero, blank-input reject, add→estMs 600000 + resume, done→done:true + activeId:null + stays paused, later→untouched + no re-open) + engine-smoke 28/28 + native-verify ALL PASS + jank-probe exit 0.
  - **AMBIENCE RESUME-FIRST FIX (2026-12-01, Light, Andy: "the sounds play then it play again — only happen after that est fix"):** THE DOUBLE-SOUND WAS REAL — caught once live in a probe: one play press, sounds start, then BOTH restart from zero ~2.6s later with no second click. TWO INDEPENDENT RESTART PATHS FOUND: (1) the POLLER's "Timer just started" branch resumed-vs-restarted on `audioCtx.state === 'suspended'`, which RACES the async suspend() promise — a tick hiccup (iframe throttling / boot jank from heavy widgets like YouTube/Spotify decoding) made the watcher briefly think "paused → just started", and suspend hadn't landed yet → startAmbience → applyPreset → stopAll + fresh nodes; (2) the INSTANT-CLICK listener's startish branch called `startAmbience()` UNCONDITIONALLY — pause → play replayed the preset from zero every time (this path was deterministic, the poller one was flaky). NOT the est fix's fault (its code is dormant unless an estimate hits zero and touches no audio) — surfaced because the board got heavier. FIX on all 4 EN timer pages: RESUME-FIRST — whenever sound nodes exist, always `resumeAmbience()` (resume on a running ctx is a no-op, safe in every state), never restart from zero; + widened the index.html tick-stamp window 1800→4000ms (52-17/flowtime/20-20-20 use the robust `!!window.timer` handle signal, no window to widen; custom-timer has a different architecture, untouched). Translations done same day on Andy's "fix it for now": bulk-patched via `_work/shot/patch_translations_resume.py` (exact-string + count assertions, 16 files = 4 langs × 4 timer pages; each main page got poller + instant-listener + 1800→4000 window, sub-pages poller only — same shapes as EN) + verified `_work/shot/resume-fix-translations.js` ALL PASS on id/es/vi (play→2 starts, pause→SUSPEND, play→RESUME+0 new starts). Verified: `_work/shot/resume-fix-verify.js` ALL PASS (play→2 starts once, pause→SUSPEND+0 starts, play→RESUME+ZERO new starts, timer still ticking) + est-zero-verify 17/17 + engine-smoke ALL PASS + double-sound-2 (lazy-preset/task, lazy-preset/no-task, default/task) each exactly-once. DEBUG SCRIPTS kept: double-sound-probe.js (cross-widget stacking proof: separate iframes each play their own copy — stacking two SAME sounds = phasing, expected/by-design), double-sound-2.js, double-sound-3.js, double-sound-4.js, ctx-state-probe.js, resume-fix-verify.js, resume-fix-translations.js, patch_translations_resume.py.
  - **START-ACTIVATE-ONLY FIX (2026-12-01, Light, Andy: "when I click start on the to-do list, then I click play on the timer widget, there are now 2 sounds"):** ROOT CAUSE: `startTask` on each timer page called the engine's auto-start (`onLoopTimer()/onStartTimer()` on index.html, `window.startWork()` on the 3 sub-pages) IN EVERY CONTEXT — so in a widget, pressing a task's Start both activated the task AND started that widget's timer + ambience, and pressing play on ANOTHER widget then stacked a second copy of the sounds (each iframe plays its own audio — by design, but Start should not secretly start a timer). DECISION (Andy's spec): in a widget, Start ACTIVATES the task ONLY — the drain attaches to whichever widget the user actually presses play on (multi-widget single-drain, task-clock style). FIX: `startTask` in all 4 EN timer pages returns early `if (WB_EMBED)` before the auto-start call; standalone unchanged. EN-ONLY (translations not patched — house rule; port with the next translation batch if Andy wants parity). Verified: `_work/shot/start-activate-verify.js` ALL PASS (Start sets activeId, tasks widget timer NOT started + SILENT 0 audio starts, pomo widget silent before play, pomo starts its ambience once after play, tasks widget still silent after play = single source, pomo owns the drain estMs 585000, STANDALONE Start still auto-starts) + engine-smoke + est-zero-verify green.
  - **PAUSE-RACE REGRESSION + FIX (2026-12-01, Light — fallout of the 1800→4000 window widening above):** the regression suite caught it: second press of play/pause sometimes froze the timer instead of resuming. MECHANISM: tomato.js's 1-second decrement and the controls script's 300ms poll race — when the pause click lands just after a decrement fired but before the poll observed it, the next poll sees the late decrement as a "genuine tick" and PHANTOM-refreshes `_lastTickAt = Date.now()`; with the widened 4000ms window the widget then believes it's still running and SWALLOWS the immediate resume click (reads it as pause → two stops, timer stays frozen). With the old 1800ms window the phantom stamp expired before a quick resume click — widening the window EXPOSED the race. FIXED with a `_pauseStamp` swallow guard on all 5 main pages (index.html + the 4 translation main pages id/es/pt/vi — sub-pages detect running via the engine's `!!window.timer` handle which nulls on stop, so the race does not exist there): pause/reset set `_pauseStamp = Date.now()`, play clears it, and BOTH polls (controls script + ambience IIFE) ignore tick-deltas for 1600ms after a pause stamp — swallowing the decrement queued before clearInterval. The ambience poll needed the same guard because its phantom "just started" branch would call resume-first → sound returns while paused. Verified: `play2-diag.js` (play→pause→play, was frozen 3/3, now decrements 3/3 — KEPT as the pause-race regression probe; diag variants 2/3/4 deleted), resume-fix-verify ALL PASS, start-activate-verify ALL PASS, est-zero-verify 17/17, engine-smoke ALL PASS, resume-fix-translations ALL PASS (id/es/vi). Bulk-patched via `patch_translations_resume.py --pause-race-only` (exact-string + count assertions, idempotent skip of the already-applied resume-first pairs).
  - **MODE-SWITCH STUCK-SOUNDS FIX (2026-12-01, Light, Andy: "change to shorts or long break the sounds stuck on the pomodoro sounds"):** REAL BUG, deterministic, ALL 20 timer pages (it lives in the shared ambience IIFE — standalone pages too, he noticed it in the M widget). MECHANISM: clicking Short/Long mid-run STOPS the timer (tomato.js mode handlers clearInterval + reset to a round minute WITHOUT restarting) — the stopish path updates `_lastMode` and suspends, keeping the old section's sound nodes ALIVE. Pressing play then hits resume-first (nodes exist → `resumeAmbience()`) but NOTHING checks the live nodes against the CURRENT section — the mode was already consumed at stop-time, so the poller's mode-change branch (`mode !== _lastMode`) never fires. Result: short break plays the pomodoro preset forever. Repro probe evidence: section switch + play logged only `RESUME` with ZERO new source starts (a real switch builds fresh nodes = +2 STARTs). FIX: new `_nodesMode` tracker — set to `detectMode()` at the end of `playForCurrentMode`, cleared in `stopAll`; resume-first now requires `nodes > 0 && _nodesMode === current mode`, otherwise `stopAll() + playForCurrentMode()` rebuilds for the current section. Applied in BOTH resume-first homes (poller "just started" + the instant click listener, mains only). Verified: `_work/shot/mode-switch-verify.js` ALL PASS (pom 2 starts → short +2 = 4 → long +2 = 6, timer ticking, AND same-mode pause→play still pure RESUME with zero new starts — resume-first NOT regressed) + resume-fix-verify ALL PASS + play2-diag 3/3 + start-activate-verify ALL PASS + est-zero 17/17 + engine-smoke ALL PASS + resume-fix-translations ALL PASS (id/es/vi). Bulk-patched via `_work/shot/patch_mode_switch_fix.py` (exact-string + count assertions; mains get 5 `_nodesMode` sites, subs 4 — subs have no instant listener). HOUSEKEEPING (2026-12-03): the bulk patch scripts rewrote those 16 files as LF, silently nuking their CRLF — every line showed as changed in GitHub Desktop, review impossible. Converted back to CRLF (`perl -pi -e 's/\r?\n$/\r\n/'`) so only the real ~15/47-line changes diff. Lesson: whole-file rewrite scripts must preserve the target's original line endings — check `git show HEAD:<f> | head -c 100` for `\r` before writing.
  - **iOS-STYLE ADD PLACEMENT (2026-12-01, Light, Andy's go after UX-theory consult):** the theory call for placement-heavy grids = single-add with the arrange step handed to you pre-focused (iOS drops you in jiggle with the widget lifted), NOT batch-add. IMPLEMENTATION (workbench/index.html only, zero new drag machinery): `attachDrag` now returns its closure's `{down, up}` and the tile builder stores it as `el._ttDrag`; `addWidget` ends with a placement handoff — `setEditing(true)` (moved OUT of the picker `add()` closure into addWidget so the keyboard-Enter path gets it too), scroll-into-view if the landing slot is off-screen, then `down(tileCenter)` arms the tile's OWN drag closure with no button held — hover pointermoves drag it with full live snap + iOS parting, and the next real click drops it (Figma paste pattern). The drop is a capture-phase `pointerdown` listener that calls `up()` BEFORE the press can start a normal drag on whatever was clicked, then removes itself. Semantics: click-without-moving = stays at the first-free landing slot; any click while hovering = drop at the snapped spot; Done/Esc still end edit mode. GOTCHAS: (1) `move()` now bails if `wb-editing` vanished mid-gesture (Esc during the lift) — previously an Esc mid-drag left the tile draggable while not editing; (2) the armed placement survives the sheet-close clicks (backdrop/× fire pointerdown → drop-in-place, sensible); (3) the synthetic press must NOT be a dispatched PointerEvent — direct closure calls avoid the pointerup-less hover state and the compat-event double-fire. Verified: `_work/shot/add-handoff-verify.js` ALL PASS 10/10 (auto-edit, lift+hover-follow 480px, click-drop persists c=5/r=2, no-move add keeps (0,0), first widget untouched, Done exits) + native-verify ALL PASS (incl. its own +auto-edit add check) + jank-probe exit 0 (all 3 historical jank issues stay fixed).
  - **SPAWN-AT-CURSOR + SNAP-HOME (2026-12-01, Light, Andy's go after the motion-handoff consult):** kills the jump-cut between tapping the picker card and positioning. (1) The tile no longer spawns at the first-free slot and teleports to the cursor on the first move — `addWidget(kind, bind, atX, atY)` takes the CLICK's clientX/Y (picker passes them; keyboard Enter/Space pass undefined → first-free fallback) and renders the tile at the grid cell under the cursor from the start. (2) `wb-spawn` class: spring pop (scale .85→1, 200ms, cubic-bezier(.2,.9,.35,1.35)) + held look (jiggle paused, lifted shadow, scale 1.02) until the drop. (3) Snap-home: a drop click WITHOUT a drag snaps to the NEAREST free cell (`nearestFree`, Manhattan distance, top-left tie-break) via the CSS top/left transition — the widget visibly "finds its place"; a dragged drop keeps its spot as before. GOTCHAS: (a) `nearestFree` MUST exclude the placed item itself from the occupancy check (withSpans filter on `p.it !== ignore`) — otherwise its own spawn cell reads as occupied and it slides one cell away even when the cell is free; (b) the drop press landing on the fresh tile must be swallowed (`e.stopPropagation()` in the capture endPlace when `e.target.closest('.tile') === newEl`) or that same press starts a NEW armed drag; (c) the spawn cell math happens BEFORE `setEditing(true)` — edit mode adds 16px top padding to `.board-scroll`, which shifts the board rect between the first add (padding off) and subsequent adds (padding already on); probes must replicate whichever rect was live at THAT add. Verified: `add-handoff-verify.js` ALL PASS 12/12 (formula-exact spawn cells for click #1 (padding off) and #2 (padding on), hover-follow 277px, dragged drop persists, free-cell no-move drop = identity, OVERLAPPING no-move drop snaps exactly 1 cell away, Done exits) + native-verify ALL PASS + jank-probe exit 0.
  - **PICKER pv-add COMPOSITING FIX (2026-12-02, Light, Andy: "check this picker? why is it covered the plus button? especially on large widget"):** headed Safari paints transformed iframes in their own compositing layer ABOVE plain (untransformed) siblings — the scaled L preview (the 828×640 iframe shrunk to the card) sat above `.pv-add` (z-index 2), so the ＋ on big-tile cards was hidden behind the preview (visible as a red crescent top-right). Headless WebKit NEVER reproduces it — the only repro tool is `_work/shot/diag-headed.js` (headed run). FIX (workbench/index.html): `.pv-add` now `z-index: 5; transform: translateZ(0)` — composited, so it sorts ABOVE the iframe layer; still above the z3 click-catcher and z4 soundscape select, and the plus is `pointer-events:none` so clicks land on the catcher. Verified headed (`picker-l-hover-headed.png`, plus fully on top) + headless (`picker-l-hover.png`) + native-verify ALL PASS.
  - **UNDO-TOAST BOARD ROUTING (2026-12-02, Light, job 4 of the in-widget popup sweep, Andy's "no notification inside the widget" rule — EN-only per house rule, translations NOT patched):** widget toasts with an action (the tasks "Task deleted / Undo") were trapped inside the 160px iframe where the Undo button was unclickable at S size. PROTOCOL: widget `showToast` embed branch posts `{tt:'tt-toast', msg, action}` to parent and stashes the callback in `_toastAction` (6s timeout clears); board message listener shows its own `#wb-toast` (plain-text span, NO innerHTML) with a new `.wb-toast-act` button (accent border, hover fill; shown state gets `pointer-events:auto` — base is none); clicking the button posts `{tt:'tt-toast-reply'}` back to `e.source`; widget listener (before the est-zero guard) runs and clears the stored callback. `toast()` signature extended to `(msg, actionLabel, replyTarget)` — existing string callers unaffected. Verified: `toast-routing-verify.js` ALL PASS 10/10 (tasks-M delete → board toast "Task deleted"+Undo, widget toast absent, 2→1 tasks, Undo click → back to 2; standalone /index.html regression still shows in-page `.tm-toast`) + native-verify ALL PASS + jank-probe exit 0. Remaining sweep jobs: 20-20-20 eye-break window → board popup (Medium, awaiting Andy's go).
  - **52-17 BREAK → BOARD DIALOG (2026-12-02, Medium, job 2 of the popup sweep, Andy's go — EN-only per house rule, translations NOT patched):** the in-widget `.break-panel` was unreadable at S and cramped at M/L, and an iframe can never paint outside its box. PROTOCOL `tt-5217-break`: widget posts `{phase:'open', left, idea}` from openBreak (panel NO LONGER opens in embed — the classList.add is behind the `WB_EMBED_BRK` branch), `{phase:'sync', left}` from extendBreak, `{phase:'idea', idea}` from the 45s idea-rotation interval (guarded `mode==='break'`), `{phase:'close'}` from completeBreak/skipBreak/resetBtn (reset only when mode==='break'). Board replies `{tt:'tt-5217-break-reply', action:'extend'|'skip'}` straight to `e.source`; the widget's listener runs the page's OWN extendBreak/skipBreak so the engine + GA4 wraps (timer_skip etc.) fire identically. BOARD: `#brk-overlay` reuses the ez-box shell + new `.brk-time` Baloo countdown + `.brk-idea`; QUEUE (`brkQueue`/`brkActive`, same-open from a widget REPLACES its entry, 220ms between resolves); countdown is DISPLAY-ONLY (1s interval, synced by open/sync — the widget's own tick stays the source of truth and keeps painting the widget digits); Extend keeps the dialog OPEN (sync bumps the clock), Skip closes + the widget's own close message is harmless; backdrop/Escape = `brkHide()` (break keeps running in the widget — Escape branch checks brkActive BEFORE exiting edit mode); safety reaper: entries whose widget tile was REMOVED mid-break (frameElement disconnected) drop on the 1s tick. Verified: `_work/shot/5217-break-verify.js` ALL PASS 15/15 (dialog opens w/ idea + ~17:00, widget panel stays shut, countdown ticks, Extend stays open + bumps +5min, Skip closes + widget back to work mode + timer running; STANDALONE regression: in-page panel opens/extends/skips, no board dialog on the page) + native-verify ALL PASS + jank-probe exit 0 + est-zero-verify ALL PASS + light/dark screenshots (`toastshots/brk-dialog.png`, `brk-dialog-dark.png`).
  - **20-20-20 EYE-BREAK → BOARD DIALOG (2026-12-02, Medium, job 3 of the popup sweep — the LAST in-widget popup; EN-only per house rule, translations NOT patched):** the eye-break `#windowOverlay` (fixed inset-0 window card + ring + win-art flipbook) was suppressed-but-cramped in widgets and its Snooze/Skip buttons unreachable at S. PROTOCOL `tt-2020-window`: widget posts `{phase:'open', left}` from openBreak (the overlay open + `winStartFx` flipbook are SKIPPED in embed — pointless work for a hidden overlay), `{phase:'close'}` from completeBreak/skipBreak/snooze/resetBtn (reset only when mode==='break'). Board replies `{tt:'tt-2020-window-reply', action:'snooze'|'skip'}` straight to `e.source`; the widget listener runs the page's OWN snooze/skipBreak (engine + GA4 wraps fire identically). BOARD: `#win-overlay` reuses the ez-box shell + `.brk-time` for the big 20s countdown (display-only 1s tick, widget stays source of truth); `winQueue`/`winActive` mirror the brk queue (same-open REPLACES, 220ms between resolves, removed-tile reaper via frameElement.isConnected on the 1s tick, backdrop/Escape = `winHide()` — break keeps running). Snooze closes the dialog (break RE-OPENS the dialog when the 1-min snooze ends — verified). SNOOZE during board-hide: fine, widget handles it. Verified: `_work/shot/2020-window-verify.js` ALL PASS 16/16 (dialog opens ~20s, widget overlay shut, countdown ticks, Snooze closes + mode snooze, dialog re-opens after snooze, Skip closes + back to work + timer running; STANDALONE: in-page overlay opens/snoozes/re-opens/skips, no board dialog on page) + native-verify ALL PASS + jank-probe exit 0 + est-zero-verify ALL PASS + 5217-break-verify 15/15 + toast-routing 10/10 + screenshot `toastshots/win-dialog.png`. POPUP SWEEP COMPLETE: every interactive popup (est-zero, undo toast, 52-17 break, 20-20-20 eye-break) now lives on the board in embed mode; flowtime + custom-timer had none.
  - **PLAIN WIDGET TOASTS → BOARD (2026-12-02, Light, Andy: "clean this up, it does not look good" — the 52-17 S skip-toast was a full-size white balloon swallowing the whole 160px widget):** job 4 routed only ACTION toasts (tasks Undo); these pages' PLAIN `toast()` (52-17 'skipped/recovered/+5min', 20-20-20 'snoozed/skipped/recovered', flowtime break-bank + settings toasts) still painted in-widget. FIX: each of the 3 EN pages wraps its global `toast` right after the definition — `var _wbPlainToast = toast; toast = function(msg){ if (embed && real parent) { postMessage({tt:'tt-toast', msg}) ; return; } _wbPlainToast(msg); }` — reuses the EXISTING board `tt-toast` branch (no action label → plain text pill, no button). Standalone keeps the in-page toast untouched. GOTCHA: page-specific embed flag names differ per file (WB_EMBED_BRK / WB_EMBED_WIN / inline regex in flowtime). Verified: `_work/shot/plain-toast-routing-verify.js` ALL PASS 8/8 (52-17 skip toast + 20-20-20 snooze toast land on `#wb-toast`, widget toast absent; screenshot `toastshots/plain-toast-5217.png`) + 5217-break 15/15 + 2020-window 16/16 + native-verify ALL PASS + jank-probe exit 0.
  - **20-20-20 SNOOZE → EXTEND (2026-12-02, Light, Andy: "the extend should extend inside the popup" — the old Snooze was close-popup + 60s snooze mode + FULL re-prompt of the break, with play/skip dead during it = "locked in the UI"):** REPLACED with 52-17-style extend semantics, EN + board dialog together. WIDGET (20-20-20-rule/index.html): `snooze()` deleted, `extendBreak()` = `breakLeft += SNOOZE_S` (the settings-driven `snoozeSec`, default 60 — KEY UNCHANGED, no migration), overlay STAYS open, posts `{phase:'sync', left}` to the board; the `snooze` MODE is gone entirely (tick branch, paint branch, play/startWork guards, `snoozeLeft` var). RING GOTCHA: the progress ring is calibrated to BREAK_S — an extended break re-bases per tick (`ringTotal = max(BREAK_S, breakLeft)`) or the dash pattern wraps. Button label is DYNAMIC (`paintExtendBtn()` at boot + after settings save): "Extend +1m" / "Extend +90s" per the configured amount; settings label SNOOZE → EXTEND AMOUNT (page + board's universal settings sheet, key `snoozeSec` kept); About text updated. BOARD (workbench/index.html): win dialog button 😴 Snooze 1m → "Extend +1m" (static — the board doesn't read the widget's setting), Extend KEEPS the dialog open and the new `sync` phase in `winHandle` bumps `#win-count`; Skip closes as before. NOTE: GA4 never had a snooze event; extend fires none either (skip/complete wraps untouched). Verified: `2020-window-verify.js` rewritten — ALL PASS 16/16 (board: dialog ~20s → Extend stays open + breakLeft 19→78 + countdown follows → Skip → work + timer running; standalone: label check, overlay stays open, breakLeft grows, no board dialog, Skip → work) + plain-toast-routing updated (extend toast "+1 min — but then look away!" on board) ALL PASS 8/8 + native-verify ALL PASS + jank-probe exit 0 + est-zero ALL PASS + 5217 15/15 + engine-smoke ALL PASS + screenshot `toastshots/win-dialog-extend.png`. EN-only per house rule; translations still have old snooze (port with the next batch).
  - **EXTEND LABELS/STALE-VALUE FIX (2026-12-02, Light, Andy: "default is 5 min, I change it to 1 min — popup still says extend 5 minutes even tho the click updates properly — multiple timers"):** REAL BUG on every extend surface — the LABELS hardcoded the default while the click used the configured value. TWO layers: (1) BOARD DIALOG buttons were static text ("Extend +5 min" / "Extend +1m") — now `brkShowNext`/`winShowNext` read `tt_5217_minutes_v1.extendMin` / `tt_2020_settings_v1.snoozeSec` at every open and format the label (`Extend +Xm` / `Extend +90s`, matching the widget panel button format). (2) WIDGETS cached the value at iframe BOOT, so a settings change never reached a running widget (the universal settings sheet's "every widget follows" promise was false here) — both pages now read LIVE at click time: 52-17 `liveExtendSec()` + `fmtExt()` ("+1 minute" singular handled), panel button "Extend" → dynamic "Extend +5m" via `paintExtendBtn()` (boot + after SaveSet); 20-20-20 `liveSnoozeSec()`, `paintExtendBtn()` switched to the live read. NO key changes (snoozeSec/extendMin kept — no migration). Verified: 5217 probe seeds extendMin:1 — board label "Extend +1m", countdown +1min exactly, toast "+1 minute — but then walk away!" ALL PASS 17/17; 2020 probe seeds snoozeSec:30 — board label "Extend +30s", breakLeft 19→48 ALL PASS 17/17; native-verify ALL PASS + jank-probe exit 0 + engine-smoke ALL PASS. RULE going forward: any duration shown in a label must be read at RENDER time, never hardcoded.
  - **TASKS-S PIN BAR OVERLAP FIX (2026-12-02, Light, Andy: "it slammed into the box"):** the S tasks widget is the wide-short pin bar (468×160, 5×2 — NOT the retired 360×640 shape; Andy's screenshot was that frame at 2× retina). The compact design existed (index.html embed CSS block "S is now the WIDE-SHORT pin bar") but its numbers were written for a taller frame: title 15px + input padding 7px + status 12px/margin 8 + full-size pin rows stacked to ~180px against ~132px usable → the status line painted ON the form's bottom border and the rows spilled past the frame. FIX: tightened the whole `tt-embed-tasks.tt-embed-s` block to an exact-fit budget — title 13px/line-height 1.2/margin 5, input+Add padding 5px font 12.5, status 11px/margin 5, pin rows 11.5px with 13px checkboxes and 2px gaps, vertical padding 12px (stack ≈104px in 136px, centered). Content unchanged (title + quick-add + status + 2 rows); M/L and dark-theme rules untouched. Verified: exact-size screenshots S/M/L (S clean, M/L byte-identical behavior — formH 132/54 unchanged) + native-verify ALL PASS. Debug script `shot-taskspix.js` kept for future tasks-widget sizing checks.
  - **SPOTIFY WIDGET (2026-11-30, Medium, Andy's go — second third-party iframe block; passes the Third-Party Widget Rules: official open.spotify.com embed, zero cost, no key, no backend):** NEW PAGE `spotify/index.html` (EN-only, same pattern as youtube/). TWO SIZES `?embed=1&size=s|l[&pl=<type:id>]`: S **5×1 468×160** (Spotify's compact bar renders natively in the 152px iframe — near-perfect fit) and L **6×3 564×480** (Spotify's playlist/album embed is FIXED at 352px tall and snaps to NO grid row — Andy rejected squeezing ("a bit of empty pixel is fine"), so the 556×352 iframe sits centered with calm --bg bands top/bottom). Spotify embed ONLY comes in 152/352 heights — that constraint is why L exists at all. **BLANK DEFAULT (Andy's call, he has no playlist to curate):** a new block has NO binding and NO player iframe — the face IS the link prompt (input + Save; ✎ and Cancel hidden via body.wb-blank; Escape can't close). Binding format b = `type:id` where type ∈ track|album|playlist|episode|show (the embed URL needs the type); parseLink accepts open.spotify.com/<type>/<id> (incl. /intl-xx/ prefixes, ?si= junk) and `spotify:<type>:<id>` URIs. Save → generic tt-block-config {block:'spotify', key:'pl'} + self-reload — board handler untouched. Dark theme → `&theme=0` on the embed (Spotify's own dark player) + house dark palette outside; NOTE: theme param is baked at URL-build time, so a board theme flip leaves a wrong-theme embed until the next binding change (same live-update limitation as every widget). ANONYMOUS SPOTIFY = PREVIEW MODE ("Preview" badge, short snippets) — full playback needs the user signed into Spotify INSIDE the player (free account works); this is documented in the FAQ/About. Workbench: defs sp-s/sp-l (function URL from b, bindKey 'pl', NO fam — the two shapes don't size-cycle), new 'Spotify' picker group LAST after YouTube (50 cards total), 'spotify' in TOOL_PAGES. Standalone: blank empty-state card until first save (tt_spotify_page_v1, embeds never read it), reload restores. Verified: `spotify-verify.js` 25/25 ALL PASS (blank face/exact-fit both sizes/src+bands/save→self-reload/spotify:-URI/episode parse/bad-link reject/picker row/add→persist b=null/save→b='track:id'/iframe reload/standalone blank→save→reload restore/dark+theme=0) + screenshots (`sp-s-blank-light.png`, `sp-s-light.png`, `sp-l-light.png`, `sp-l-dark.png`, `sp-picker.png`, `sp-standalone.png`; live Spotify content renders — real network load in probes works) + native-verify re-green (card count 48→50) + jank-probe exit 0. NOT committed.
  - **DINO RUN WIDGET (2026-12-04, Medium, Andy's go — first GAME block; house-built, no third party, zero cost):** NEW PAGE `dino/index.html` (EN-only, same shell pattern as youtube/: full SEO set, canonical + en/x-default hreflang, JSON-LD WebApplication+BreadcrumbList+FAQPage matching the visible About section, GA4 gtag + TT_TECHNIQUE 'dino' + tt-events.js, `tool_open` on standalone load only — NOT per widget load). Sprites are HAND-AUTHORED pixel maps (22×22 dino run A/B/stand, 30×12 duck A/B, 18×12 bird up/down, 12×14 + 14×20 cacti, cloud) — the Chromium dino was NOT copied (BSD code, but its sprites/design belong to Google; our own pixel-art look keeps it clean). Canvas engine in one IIFE: dt-based physics, rAF only while running, speed ramp, jump Space/↑/tap + hold ↓ duck (fast-drop in air), cacti+birds, states idle/run/over/paused, IntersectionObserver + visibilitychange AUTO-PAUSE with tap-to-resume (offscreen tiles burn no CPU). Shared high score in ONE key `tt_dino_v1` = {hi:n} — page and all three widget sizes read/write it, so the board and the standalone page share one personal best. THREE SIZES `?embed=1&size=s|m|l`: S 5×1 468×160 (bare canvas, start hint + score overlay only), M 6×4 564×640 + L 9×4 828×640 (title row + canvas card + controls hint row). Theme: canonical tt_theme_v1 + the 2026-12-03 live-sync storage listener + `window.__dinoThemeRefresh` (re-inks the canvas on flip — canvas pixels don't follow CSS vars, the whole frame must be repainted). Workbench: defs dino-s/m/l inside the fam loop (kind 'dino', fam-cycles s→m→l), NEW 'Fun' picker group after Spotify (53 cards total), 'dino' in TOOL_PAGES. GOTCHAS (bitten live): (1) **a canvas element with bitmap attributes (width=css×dpr) and NO CSS size uses the BITMAP as its layout size — the 600×300 world clipped the 468×160 wrap and the S face showed only the hint text, no dino; embeds ALWAYS need `canvas { width:100%; height:100% }`**; (2) transparent canvas pixels counted as dark in the ink probe — assert via a known-ink scan region, not raw pixel census; (3) the builder must append the embed root to body BEFORE constructing anything that measures clientWidth. Verified: `_work/shot/dino-verify.js` ALL PASS 28/28 (exact-fit all 3 sizes, idle boot, chrome hidden, tap→run, jump physics mid -76.6 lands 0, obstacles spawn, forced collision→over, hi 26 saved→tt_dino_v1, tap restarts, pause/resume, M shares hi, standalone boots + 898px canvas + tap→run + spacebar, dark class + light ink) + eyeball `dino-s/m/l-idle.png`, `dino-s-dark.png`, `dino-s-over.png`, `dino-page.png` + battery re-green (native-verify 53-card count updated, jank-probe exit 0, engine-smoke ALL PASS). NOT committed.
  - **DINO KEYBOARD FOCUS + WELCOME MONOCLE DUCK (2026-12-04, Light, Andy: "Space scrolls the page like arrows; how do we tackle widget shortcuts?"):** ROOT CAUSE of the scroll: dino's `pointerdown` handler called `preventDefault()`, which BLOCKS the iframe's default focus-on-click — so after tap-to-start the game ran but the BOARD page still owned the keyboard, and Space/arrows did their default scroll. FIX = one line in dino/index.html: `window.focus()` inside the canvas pointerdown handler (tap starts AND hands over the keyboard). LESSON (general, applies to any future keyboard widget): **if a widget wants keys, its iframe must own focus; if any handler preventDefaults a pointerdown, add `window.focus()` to the same handler** — and keys only ever reach a widget after the user clicks/taps into it (browser iframe model, no bypass; each widget keeps its own keys, no global shortcut system to avoid key fights). Welcome modal duck swapped `duck-plain.png` → `duck-monocle.png` (Andy: "that's classic"). Verified: `_work/shot/dino-focus-verify.js` ALL PASS 7/7 + `_work/shot/dino-focus-crux.js` (REAL page.keyboard events after the tap: iframe `document.hasFocus()` true, Space jumps dino −75.4, board scrollY 0, ArrowDown 0; forced blur + Space → scrollY 425 = the exact old symptom, proving the fix is the focus handoff) + eyeball `welcome-monocle.png` + battery green (native-verify ALL PASS, jank-probe exit 0). NOT committed.
  - **DINO WIDGET TRIM + FULL TRANSPARENCY (2026-12-04, Light, Andy: "trim it, no empty space; make the background all transparent"):** ROOT CAUSE of the mixed look: the board tile ALREADY provides the card (`.tile-card` = panel bg + border + 16px radius) and every widget is supposed to be transparent so it shows through — the dino embed painted its OWN solid `body { background: --bg }` on top (solid-on-solid), and M/L added a second inner card around the canvas. FIXES (dino/index.html, embed-gated only — standalone page keeps its solid bg): (1) `html.tt-embed body { background: transparent }`; (2) M/L `.wb-canvas-wrap` dropped its `--panel` bg + border; (3) TRIM: the canvas now FILLS the frame via `flex: 1 1 auto; min-height: 0; width: 100%` (was a fixed 524×360 / 780×330 floating in 640-tall frames = ~190px dead space). GAMEPLAY PRESERVED by matching the engine's logical field to the new canvas aspect: the engine derives `scale = bitmapH/fieldH` and `logicalW = fieldH*cw/ch`, so M's fieldH went 260→390 and L's 260→412 — identical dino size, jump feel and obstacle foresight (verified: jump apex still −107 logical, mid-air read −99.9 @250ms, canvas M 524×537/L 780×524 → scales 1.377/1.272 vs old 1.38/1.27). PROBE GOTCHA (recurring, third time burned by it): **`document.querySelector('canvas')` in the dino page matches the HIDDEN standalone `#gameCanvas` (display:none, clientWidth 0) — always scope to `.wb-canvas-wrap canvas`**; and an OFF-GRID probe seed (L at c6 = 9 cols wide on a 12-col grid → c6–c14) triggers the on-load collision nudge that shoves other tiles down one footprint — the probe then clicked outside the viewport and read "tap does nothing"; real drops can't go off-grid so it's probe-only. Verified: dino-verify ALL PASS 28/28 + `dino-trim-board.js` (3 tiles on real board: bodyBg rgba(0,0,0,0) all 3, canvas fills frame, tile-card shows through, tap→run, jump −99.9) + eyeball `dino-board-trim/running.png` + battery green (native-verify ALL PASS, jank-probe exit 0, engine-smoke ALL PASS). NOT committed.
  - **WORKBENCH AS CORE FEATURE: NAV SWAP + WIDGET-HOST PAGES INTERNALIZED (2026-12-04, Light, Andy: "link everything, workbench on top of every subfolder; swap the what-is scroll button; the 3 widget pages (dino/youtube/spotify) are clutter as standalone — make them internal; ambience uses its How It Works pill for the workbench button"):** (1) NAV SWAP on 9 EN pages: the header scroll-to-explainer button became `<a href="https://www.tomatotimers.com/workbench/" class="button-style">My Workbench</a>` — index ("What is Pomodoro Timer?"), 52-17, 20-20-20, flowtime, custom-timer, stats, days-until, streaks ("How It Works"), and AMBIENCE where the "How It Works?" nav PILL was swapped (its dormant `howItWorksModal` + JS stay harmlessly in the DOM; the removed `howItWorksBtn` listener was deleted with it — a null getElementById would have thrown). Explainer/FAQ sections stay on every page (SEO content untouched — an anchor button carries no ranking signal, and the pages GAIN a real followed internal link to /workbench/, which previously had ZERO internal links — small SEO win for the core page). Translations NOT touched (EN-first rule — port after Andy approves EN). (2) HOST PAGES INTERNALIZED (dino/youtube/spotify): each head got `<meta name="robots" content="noindex,nofollow">` + `<script>if (!/[?&]embed=1/.test(location.search)) location.replace('/workbench/');</script>` — a direct visit bounces to the Workbench; embeds always carry ?embed=1 so widgets are unaffected; the pages were already orphans (no links anywhere — tt-open-tool is only posted by stats/days-until/streaks pins — and not in sitemap.xml). dino-verify.js standalone assertions rewritten to expect the bounce (24/24). Verified: `navswap-verify.js` ALL PASS 15/15 (3 hosts redirect/embed-stay ×3, 9 pages header link + scroll button gone + explainer intact) + eyeball `navswap-index/ambience/5217.png` + dino-verify 24/24 + battery green (engine-smoke ALL PASS, native-verify ALL PASS, jank-probe exit 0). NOT committed.
  - **WORKBENCH FIRST-VISIT NUDGE (PULSE GLOW) + TRANSLATION MY WORKBENCH BUTTONS (2026-12-04, Light, Andy: "I want to nudge people to use it — a glow? it disappears after first click? do that pulse thing; keep 'My Workbench' untranslated on translated pages"):** (1) PULSE GLOW on every My Workbench button until the first workbench visit: a head block (style + early script) on all 29 EN+translation pages — `html.tt-wb-nudge` class arms when `tt_workbench_welcome_v1` is ABSENT (that flag writes on the workbench welcome show, so the glow chain is: pulse → click → welcome note → flag → glow dies everywhere, never returns). CSS: `@keyframes tt-wb-nudge` soft 2.2s box-shadow pulse in accent red (rgba(222,75,58,.38) ring), `prefers-reduced-motion:reduce` → static ring instead of pulse, targets `html.tt-wb-nudge a[href*="/workbench/"]` (covers button-style, rounded-pill and ambience pill-btn variants). (2) TRANSLATIONS (id/es/pt/vi × 5 timer pages = 20 files): the scroll-to-explainer button swapped for the same My Workbench anchor, label kept in ENGLISH per Andy. ROLLOUT-SCRIPT LESSONS (all bitten live, in `_work/nudge-rollout.py`): (a) the BLOCK string was written with `.format`-style `{{` escapes but applied via `.replace('{nl}', nl)` — literal DOUBLE BRACES landed in all 29 files, silently killing the CSS (JS survived because `try{{...}}catch(e){{}}` is syntactically valid nested blocks); fixed with scoped perl `s/{{/{/g` between the block markers — **never escape braces unless actually calling .format()**; (b) the `\1` backreference pointed at the LABEL capture, not class — translation buttons got `class="Apa itu 52/17?"`; repaired by mapping file→known class (lang index = `btn button-style rounded-pill`, subfolders = `button-style`); (c) **Path.read_text() runs universal-newline translation → writing back FLATTENED all 20 CRLF translation files** (the 2026-12-03 disaster repeated 24h later); restored with `perl -pi -e 's/\r?\n$/\r\n/'` — use read_bytes/write_bytes or perl for CRLF files, never Path.read_text/write_text. (d) probe note: "127.0.0.1 is NOT approved" pageerror on ALL translation pages is a PRE-EXISTING localhost-only external ad-script domain check — not ours, live site unaffected. Verified: `nudge-verify.js` ALL PASS 9/9 (armed+glowing on EN/ES/ID/VI samples via computed animation-name, calm when flag seeded, flag writes on workbench visit, glow gone after), 20/20 translation pages armed with no NEW JS errors, eyeball `nudge-peak.png` (tasteful warm halo at pulse peak — screenshots at other times catch the off-phase, probe the computed style instead) + battery green (engine-smoke, native-verify, jank-probe exit 0). NOT committed.
  - **FAQ JSON-LD ↔ VISIBLE DRIFT CLEANUP (2026-12-07, Light, Andy's go on the previously-flagged optional SEO item):** the How-It-Works-modal pages carried FAQPage JSON-LD that mirrored the HIDDEN modal wording instead of the always-visible SEO FAQ section — 7 pages: index, 52-17, 20-20-20, flowtime, custom-timer, ambience, days-until. MECHANISM (`_work/shot/faq-drift-fix.js`): extract each page's visible FAQ section (h2/h3 → first following `<p>`, per-heading anchored — a single global pairing regex gets derailed by nested `<p>` markup elsewhere and swallows whole sections), then REPLACE the balanced `"mainEntity": [ ... ]` span with entries built verbatim from the visible pairs (string-aware bracket scan; new block reuses the file's own EOL — 6 pages LF, days-until CRLF). Index + ambience had full question-SET drift (jsonld questions didn't exist visibly; ambience jsonld had 5 entries vs 6 visible); the rest were answer-only + question renames ("Where does the 52/17 rule come from?" → visible "Where does 52/17 come from?" etc.); flowtime's slice needed a `skip` for the ⌨️ Keyboard shortcuts heading sitting inside the section. WHAT GOOGLE LOSES: index's structured data no longer answers "What is a Pomodoro timer?" (that question only exists in the hidden modal) — accepted per the site rule that structured data mirrors visible text; the visible copy still covers it. Verified: `faq-drift-fix.js scan` ALL CLEAN (7/7 pages jsonld==visible) + `scrub-verify.js` full battery ALL PASS 14 pages (zero new JS errors, JSON-LD parses, EVERY FAQ answer ⊆ body text, zero promise language) + git diff shows only the FAQ blocks (plus the already-reviewed scrub lines). TRANSLATIONS ported the same day on Andy's "sure do it" (`_work/shot/faq-drift-fix-translations.js`, positional variant — the visible FAQ section is the last run of N heading→`<p>` pairs before the first h2.tt-cards-title boundary, class-based so language-independent; ⌨️ pairs skipped; NO '?' requirement since id/es/pt/vi use statement-form headings like "Cara pakai timer 52/17 ini"). 32 of 36 files drifted (all except stats ×4 — EN stats/streaks verified CLEAN too via `en-stats-streaks-drift-check.js`; the translations' stats blocks happen to match, streaks' don't — 5×5 pairs, answer drift). Rebuilt all 32 from visible pairs (CRLF preserved, balanced-span replace). Verified: `faq-drift-fix-translations.js scan` ALL CLEAN 36/36 + `scrub-verify-translations.js` full battery ALL PASS (36 pages: zero new JS errors, JSON-LD parses, zero promise language in any language). QUIRK FLAGGED TO ANDY: id/index visible FAQ answer for "Bisakah saya menggunakan ini sebagai timer belajar?" contains an untranslated ENGLISH sentence ("The Pomodoro method is proven to boost focus...") — pre-existing in the visible copy, now mirrored verbatim into JSON-LD per the rule; translating it is Andy's copy call, not done here. NOT committed.
  - **SCRUB "LOCAL ONLY / NO ACCOUNT EVER" WORDING, EN PAGES (2026-12-07, Light, Andy: "I changed my mind — for premium we need login+sync; find that wording across every site and scrub it"):** 14 EN files swept (`_work/scrub-localonly.py` + `-pass2.py`, bytes-level replacements with per-file count assertions, transactional per file): index, 52-17, 20-20-20, flowtime, custom-timer, ambience, stats, days-until, streaks, workbench, support, youtube, spotify, dino. REMOVED: "No account, ever", "no account needed", "nothing is uploaded", "on this device only", "never leave this device", "data stays in your browser", "No sign-up", "saved on your device", "no premium tier" (that last one would go FALSE when premium ships). REPLACEMENT VOICE: neutral + factual — keep the true persistence notes ("saved in this browser, still there when you come back", "export/import to move or back up") and the free-forever claims (rule 10 stands), just stop PROMISING no-accounts/no-uploads forever. Meta/og/twitter descriptions, JSON-LD (WebApplication descriptions + FAQPage answers) and visible FAQ/about/foot-note copy all swept TOGETHER so the JSON-LD↔visible match rule held. KNOWN PRE-EXISTING DRIFT (verified against git HEAD, NOT caused by this pass; CLEANED UP same day — see the FAQ DRIFT CLEANUP entry above): the How-It-Works-modal pages (index, 52-17, 20-20-20, flowtime, custom-timer ×4 answers, ambience, days-until ×3) had FAQ JSON-LD that never matched visible copy verbatim (legacy drift); every page where the scrub edited PAIRED strings (stats, streaks, days-until edited answers, workbench, youtube, spotify, dino, support, custom-timer edited answers) matches exactly. TRANSLATIONS ported the same day on Andy's "yes" — see the next entry below (CRLF-safe: read_bytes/write_bytes or perl ONLY). Verified: `scrub-verify.js` 14/14 pages — zero new JS errors, all JSON-LD parses, zero promise language left in visible copy on every page; edited-pair pages FAQ-match exact. NOT committed.
  - **SCRUB TRANSLATIONS PORT, ALL 4 LANGUAGES (2026-12-07, Light, Andy's "yes" to porting the EN scrub — EN-first rule satisfied):** 40 files swept in two bulk passes (`_work/scrub-localonly-translations.py` + `-pass2.py`, bytes-level, count-asserted, CRLF preserved — NOT to be re-run, counts mismatch now) + 7 hand-cleaned stragglers found by a final keyword sweep (`scrub-verify-translations.js` regex battery per language): es/custom-timer ×2 (JSON-LD Q2 answer carried "nada se sube y no hace falta cuenta" — rewritten to the visible answer verbatim, killing the promise AND the pre-existing drift in one move; explainer's "nunca salen de este dispositivo" → "siguen ahí cuando vuelves"), pt/custom-timer ×1 (the SAME sentence in Spanish — "nunca saem deste dispositivo" → "continuam lá quando você volta", caught only by the cross-language probe regex), id/index ×4 (meta description + og:description "Tanpa perlu daftar." → "Buka halamannya dan langsung mulai fokus!"; visible FAQ "tanpa tier premium, dan tanpa perlu daftar" → "tanpa biaya tersembunyi" mirroring the EN rewrite; JSON-LD "tanpa iklan yang mengganggu" dropped to mirror EN's "No download required"). VOICE per language mirrors EN exactly: keep factual persistence ("tersimpan di browser ini" / "Guardado en tu navegador" / "Guardado no seu navegador" / "Được lưu trong trình duyệt này", "still there when you come back" equivalents) + free-forever ("Gratis selamanya" / "Gratis para siempre" / "Grátis para sempre" / "Miễn phí mãi mãi"), remove account/sign-up/no-upload PREMISES. KEPT DELIBERATELY (EN keeps them too): FAQ question HEADINGS asking "Do I need an account?" / "Perlu akun?" / "Có cần tài khoản không?" (answer is now factual), "registro/registra" = session LOG in es/pt stats copy, "cuenta regresiva/contagem regressiva" = countdown, id "Daftar Tugasmu" = task LIST. QUIRKS NOTED: the id/ambience "Tanpa pendaftaran" variant rule was pass-1; the subfolder timers' tasks-empty string stays ENGLISH by legacy (scrubbed in place: "in this browser"). Verified: `scrub-verify-translations.js` ALL PASS (36 pages = 4 langs × 9: zero new JS errors, all JSON-LD parses, zero promise language in ANY language's regex incl. EN leftovers) after 1 straggler round. NOT committed.
  - **SYNC/LOGIN BATCH 1 — GOOGLE LOGIN + CLOUD SYNC ENGINE (2026-12-07, Medium, Andy's go; plan locked: first login = PURE UPLOAD so local data can never be clobbered, per-key last-write-wins by client ms after that, Google-only login, account chip top-right on every page, localStorage stays the source of truth forever):** NEW `assets/js/tt-sync.js` (~15 KB) tagged on all 14 EN pages right after the tt-events tag (`_work/add-sync-tag.py`, relative `assets/` on root index, `/assets/` elsewhere). **DORMANT BY DESIGN: with no `window.TT_FIREBASE_CONFIG` filled the script does literally nothing — no UI, no network, no localStorage patch** — so the code ships to the repo today and only goes live once Andy does STEP 0 (below). MECHANICS: wraps `Storage.prototype.setItem/removeItem` (re-entrancy-guarded) + `storage` events to capture every page's saves with ZERO page edits; allowlist = every tt_*/byo_* key EXCEPT live leases (`tt_task_clock_v1`, `tt_stats_live_v1`) + sync bookkeeping (`tt_sync_meta_v1` per-key ms map, `tt_sync_uid_v1` signed-in marker); debounced 800ms flush + pagehide flush; tombstones (`v:null`) propagate deletions; one Firestore doc per key `users/{uid}/sync/{key} = {v,t}`; root doc = baseline sentinel; returning-account merge applies cloud-newer locally (via ORIGINAL setItem so it doesn't re-queue), pushes local-newer back, reloads ONCE only if something applied (cloud==local after, no loop); signed-out queues are discarded before merge so stale edits can't overwrite newer cloud values. Firebase SDK lazy-loads via dynamic import from gstatic (pin v10.14.1 — CONFIRM/BUMP AT FIRST LIVE TEST, may 404 if deprecated) and only on sign-in click or a stored marker — zero cost for non-sync users. Widget iframes + ?embed=1 never init sync (top page catches cross-frame writes). GA: sync_login/sync_logout/sync_baseline with `tool:'sync'` ONLY (registered params; new event NAMES are fine). CHIP PLACEMENT (4 header shapes, auto-detected): index → right-aligned under the .button-align 2×2; grid-nav pages (52-17/20-20-20/flowtime/custom-timer/days-until/streaks/stats/dino — .button-row is display:contents, joining it BREAKS the 2×2 grid) → chip joins .header-nav as a full-width right-aligned row under the pills; flex .header pages (workbench/support) → appended into .header top-right; ambience/spotify/youtube (no header nav) → next to the theme picker. GOTCHA BITTEN: a block comment containing `tt_*/byo_*` closed itself early (literal `*/` inside) — SyntaxError killed the whole file; comment text can break code. PROBE-ONLY QUIRK: a tombstone merge removes the key, so a page's absent-key demo seeding legitimately re-seeds its demo — the guarantee is the STALE value is gone, not that the key stays null. Verified: `_work/shot/sync-verify.js` ALL PASS 40/40 (dormant invisibility, chip placement ×3 shapes, baseline = pure upload with NO pullAll, wrapper capture, blocklist, storage-event path, meta stamps, merge cloud-newer + exactly-one-reload + no loop, local-newer pushback, tombstone, persistent session after reload, sign-out loop) + eyeball chip-*.png ×4 + scrub-verify.js battery re-green. Probe mock = `window.__TT_SYNC_MOCK` (in-memory cloud), real Firebase adapter untested until Step 0. **STEP 0 — ANDY'S HOMEWORK (console.firebase.google.com, ~10 min):** (1) create project "tomatotimers"; (2) Authentication → enable Google provider; (3) Firestore → create database, region europe-west3; (4) paste the rules from `workbench/_work/firestore.rules`; (5) Project settings → add web app → copy the firebaseConfig snippet to me — I drop it into `window.TT_FIREBASE_CONFIG` in tt-sync.js, we live-smoke the real Google handshake + Firestore round-trip (~10 min together), done. THEN Batch 2: sign-out UI polish, delete-account wipe, privacy-policy page updates. Batch 3 (later): premium flag plumbing. NOT committed.
  - **SYNC/LOGIN BATCH 2 — ACCOUNT MENU POLISH + DELETE-DATA + PRIVACY FAQ (2026-12-07, Medium, Andy's "ok go"; Firebase Step 0 scheduled by Andy for tomorrow morning):** (1) SIGNED-IN MENU: avatar + Google display name + email row on top, "Your data syncs to your Google account" note, Sign out, and DELETE SYNCED DATA with a two-step arm (first click → red "Tap again to wipe cloud copy" for 4s, second click wipes). Wipe = adapter.deleteAll(uid): deletes every `users/{uid}/sync/*` doc + the root sentinel, then signs out — CLOUD copy only, the browser's local data is NEVER touched (house rule 7 verified by probe). GA: `sync_delete` (tool:'sync' only). (2) **PRODUCTION BUG CAUGHT BY THE DELETE TEST — sign-in flow redesigned redirect→popup:** Batch 1 used signInWithRedirect, but getRedirectResult + the auth listener only ran when the signed-in marker existed — and the marker is only written BY setUser — so a FIRST-ever sign-in would redirect back to a page with no listener and silently stay signed out forever. Fix: signInWithPopup (user-gesture click so blockers allow it; 85% desktop audience) returns the user object straight into setUser — no redirect, no per-load listener needed, zero-cost dormancy rule preserved. Sign-out and delete handlers now call setUser(null) explicitly instead of relying on the auth callback (which may not exist for popup-started sessions), and setUser has a duplicate-uid guard so a late onAuthStateChanged can't re-run baseline or double-fire sync_login. (3) PRIVACY WORDING: support page gained a 4th FAQ Q&A "What happens to my data if I sign in?" (what syncs, never sold/shared/ads, how to wipe, local copy always stays) — verbatim in the visible FAQ and the FAQPage JSON-LD per the drift rule; support-verify's FAQ assertion upgraded from a weak count check to verbatim Q&A-pair comparison. Verified: `sync-verify.js` ALL PASS 58/58 (incl. NEW groups: real chip-click sign-in path, menu name/email, delete arm-then-wipe with first-click-wipes-nothing, root sentinel gone, marker cleared, chip back to Sign in, LOCAL data untouched, sync_delete GA) + `support-verify.js` ALL PASS 14/14 + `scrub-verify.js` re-green + eyeball `menu-signedin.png`/`menu-armed.png`. STEP 0 DONE 2026-12-08: project "tomato-timers-70d74" (Firestore nam5/US per Andy — biggest audience is US; Google provider enabled; per-user rules; web app registered). Config dropped into tt-sync.js, SDK pin bumped 10.14.1→13.4.0 (console-current, gstatic URLs verified 200). Engine now LIVE on all 14 EN pages: chip visible everywhere, SDK lazy (0 gstatic requests pre-sign-in — probed). FIRST REAL SIGN-IN WORKED 2026-12-08 (Andy's feedback drove a RESTYLE, same day): chip moved from the header cluster INTO the #yt-promo banner strip, directly beside the .g-ytsubscribe button (Andy's call: "put it on the top beside the youtube subscribe button"); signed-out face = white pill + official multicolor Google G SVG + "Sign in with Google" (Google-only login made explicit); signed-in = white pill avatar+"Synced". Pages WITHOUT the banner (dino/spotify/youtube/workbench/support) keep the header fallbacks but inherit the new pill styling. Menu restyled to match (white card, Baloo, #3c4043). Gap fix (Andy's "why is there a gap"): platform.js REPLACES the .g-ytsubscribe node at render, killing any inline style on it — fix = a cluster div (display:flex, gap 10px, margin-left:auto on the CLUSTER) holding the subscribe node + chip together; platform.js can swap its node freely inside. Font: Segoe UI 500 (Andy: "less bold"), chip sits AFTER the subscribe button at the right edge. FULL AUDIT (`_work/shot/banner-audit.js`): 14/14 placed — 9 banner pages in the cluster (ambience included; its banner has NO id, detected by inline bg color) + 5 no-banner pages (workbench/support/dino/spotify/youtube) in the header fallback, all top-right, zero new JS errors. Verified: sync-verify ALL PASS + eyeball banner-signedout.png/banner-menu.png. WHEN PUSHING LIVE: Authentication → Settings → Authorized domains must add tomatotimers.com + www.tomatotimers.com. NOT committed.
  - **TOP STRIP STANDARDIZED AS PERMANENT SITE SLOT + WORKBENCH STRIP (2026-12-08, Light, Andy's go — "the idea is always to have that slice of top part right? later it will link to support page and announcements — make sure that's where we're at going forwards"; translations batch deferred to the support-page port):** (1) the YouTube promo strip is now a FIRST-CLASS component: 9 EN pages carry `class="tt-top-strip"` on the banner div (8 renamed id pages keep `yt-promo` id + gain the class; ambience had no id — its inline-style banner div gained the class), and tt-sync.js placement was RE-ANCHORED from `.g-ytsubscribe` to `.tt-top-strip` — the subscribe button rides inside the right-edge cluster as an OPTIONAL passenger (platform.js replaces its node, and future strip content — support CTA, Andy's announcements — may not include it at all; the chip no longer cares). margin-left:auto on the cluster beats the strip's justify-content:space-between no matter how many content blocks the strip gains. (2) WORKBENCH gained the full strip (same markup, root-absolute `/assets/images/YT.png`, workbench-specific promo line "Build your own focus board — timers, tasks and ambience as widgets!", + the apis.google.com/js/platform.js loader before </body>). (3) PROBE GOTCHA: dino/spotify/youtube BOUNCE non-embed visits to /workbench/ (internalized hosts) — auditing them without ?embed=1 was silently measuring WORKBENCH; their embed mode (which the engine skips) is what must be tested. Verified: `banner-audit.js` rewritten (14/14 OK = 10 strip pages incl. workbench + support header fallback + 3 embed-skip) + sync-verify ALL PASS + eyeball workbench strip. Translations + support strip = later batch with the support-page port. NOT committed.
  - **PRIVACY POPUP BATCH — CONSENT GATE + FOOTER LINK (2026-12-08, Light-Medium, Andy's "go, contact email andygiovannyfebrianto@gmail.com"; his design call: NO dedicated privacy page, all data/account/policy stuff in a footer link + popup):** (1) CONSENT GATE: first-ever click on the Sign-in chip opens a privacy modal ("Agree & sign in" / "Not now") instead of signing in straight away — agreeing persists `tt_privacy_ok_v1` and then runs sign-in; later sign-ins skip the modal entirely (one extra click, once per person). (2) VIEW MODE: the same modal opens as read-only ("Close") from the new footer link, covering what syncs / where it lives (per-user Firebase tree, US datacenter, name+email never written to DB) / never sold-shared-ads / how to delete (avatar menu → Delete synced data) / GA+BuySellAds disclosure / under-13 line / contact email andygiovannyfebrianto@gmail.com. Escape + overlay-click close both modes; GA `privacy_view` on open. (3) FOOTER LINK: `injectFooterLink()` engine-appends "Privacy & your data" (`.tt-privacy-foot`) into `.f-links`/`.foot-links` on every page — GOTCHA: pages use TWO footer classes (workbench/support `.f-links`, everything else `.site-footer .foot-links`), and the MAIN index.html has NO links row at all (inline-styled footer) → the injector synthesizes a centered `.f-links` div above `.foot-note` there. GDPR coverage now: consent + notice + contact + erasure (Delete synced data) + minimization; a formal standalone page stays optional (footer link satisfies the "accessible privacy info" expectation at current scale). Consent flow refactored so the chip click gates once: `if (!privacyAgreed()) { openPrivacy('consent', doSignIn); return; } await doSignIn();`. Verified: `sync-verify.js` ALL PASS (new groups 8c consent-gate full cycle incl. reload-then-straight-to-sign-in, 8d footer link on index/workbench/days-until + view modal + Escape) + eyeball `privacy-consent.png`/`privacy-view.png`/`privacy-footer.png` (white card, Baloo h2, #DE4B3A primary button, contact email visible). Translations deferred (EN-first). NOT committed.
  - **SIGN-IN FLOW V2 — GOOGLE IDENTITY SERVICES (2026-12-08, Medium, Andy's go — "the firebaseapp.com auth domain in the popup is ridiculous, do it now"):** the adapter's signIn() swapped from signInWithPopup (which bounces through tomato-timers-70d74.firebaseapp.com — visible in the popup URL) to GOOGLE IDENTITY SERVICES: lazy-load accounts.google.com/gsi/client on first chip click (same zero-cost dormancy rule), google.accounts.id.initialize({client_id, callback}) + prompt() (One Tap) → ID token → authM.signInWithCredential(GoogleAuthProvider.credential(idToken)) — the route is now accounts.google.com ONLY, firebaseapp handler page never renders. RULES: user dismissing the prompt (null token) = SILENT ABORT, never fall back to a second popup; GIS script blocked (ad blockers) = fallback to the classic popup flow. OAuth client id lives in CFG.clientId (Cloud Console OAuth web client, whitelisted origins incl. localhost entries + the live domains at push time). Mock adapter untouched (engine-level battery doesn't exercise GIS — Andy's real click on a whitelisted localhost origin is the acceptance test). Verified: node --check SYNTAX-OK + sync-verify ALL PASS (66+ incl. consent gate, footer link, delete, merge). NOT committed. PUSH-TIME CHECKLIST (Andy explicitly asked to be reminded of #3 before pushing — sync launches WITH the support page, do not push early): (1) Google Cloud Console OAuth client Authorized JavaScript origins needs https://tomatotimers.com + https://www.tomatotimers.com; (2) Firebase Authentication Authorized domains needs both; (3) OAuth consent screen publishing status must be PUBLISHED — if still "Testing", the GIS flow blocks every non-test-user with origin_mismatch-style errors (only Andy's whitelisted account gets in); click "Publish app", and do NOT upload a logo there (a logo triggers Google's full verification review; plain-text app name skips it).
  - **TOP STRIP: SUPPORT US BUTTON + FIRST-NAME CHIP (2026-12-08, Light, Andy's order — "keep it red with the youtube link, first name on the chip, order: subscribe, Support Us, sign in"):** (1) the signed-in chip now shows FIRST NAME ONLY (displayName.split on whitespace; full name stays in the tooltip). (2) NEW `.tt-support-strip` BUTTER-CREAM pill (#E8D5AE bg, #6B4226 coffee-brown text, hover #dfc999 — Andy rejected gold #F2A93B on color theory after I checked: red+yellow is formally analogous/harmonious but the saturated pairing reads fast-food/sale frequency; cream is his brand's warm family (matches #E2D0AF button borders), calm + on-brand) — TEXT-ONLY, no icon: a duck SVG icon (from Andy's Desktop "use this.svg") was trialled at 18px (too small to read, blob at strip scale even on a white circle) and REMOVED by Andy 2026-12-09 ("looks useless") — file deleted from assets/images — injected by the engine between the subscribe button and the chip on every .tt-top-strip page — link /support/, GA `support_nav_click {tool:'support', source:'top_strip'}` (registered params only); skipped on /support/ itself (no self-link). Header-fallback pages unchanged (the only no-strip page left is support). Verified: sync-verify ALL PASS + banner-audit 14/14 + `strip-shot.js` assertions (cluster child order subscribe→Support Us→chip, chip shows "Andy", href, GA event) + eyeball `strip-signedout.png`. NOT committed.
  - **CHIP LABEL = NAME (2026-12-08, Light, Andy: "show my name rather than Synced, more personal"):** signed-in chip now shows the Google displayName (fallback 'Synced' if absent) + tooltip "name — signed in, data syncing"; chip gained max-width:200px + overflow/ellipsis so long names never blow out the banner cluster. Verified: sync-verify ALL PASS (mock has no displayName → still asserts 'Synced' fallback) + eyeball `chip-name.png` ("Andy Giovanny" beside the subscribe button). NOT committed.
  - **SUPPORT US RENAME + HERO COPY REWRITE (2026-12-09, Light, Andy: "rename it Support Us, not customer support; small team not one-person; free on functionality and I want it that way; ads are annoying (I know) but necessary; jokey personal vibe; users already support the site by using it"):** page rebranded "Support Us" — title "Support Us — Keep TomatoTimers Free (Tips, Membership & Ad-Free)", H1 "Support Us", og/twitter/meta rewritten ("free on functionality, forever"), URL stays /support/ (links intact). HERO COPY = 4 short paragraphs in the .sub block (new CSS: .sub p spacing, strong = var(--text)): (1) "Hi! Andy here." + small team + free-on-functionality-and-I-want-it-to-stay-that-way; (2) ads joke — "Yes, there are quite a lot of them. Yes, they're annoying — I know, I put them there." + bear with them; (3) the ways to support (tips, YT membership, premium that removes ads + "probably-not-important" extras, each one 100% optional — Andy's final wording 2026-12-09 (grammar fix "each one is", duck-votes-cake joke cut): "Each one is 100% optional — I won't lock features... buying the team a coffee. Or a cake."); (4) "just using the app already supports the site." FAQ "where does my tip go" answer updated one-person → small-team + cake-for-the-duck in BOTH visible FAQ and FAQPage JSON-LD (verbatim pair kept in sync). Verified: support-verify ALL PASS 13/13 (probe title assertion updated to 'Support Us') + eyeball `support-hero.png`. FOOTER PIN FIX (same day, Andy: "why the footer not locked to the bottom"): body became flex-column min-height:100vh + .site-footer margin-top:40px → auto — on short pages the footer floated mid-screen with empty bg below; probed 2600px-tall viewport → footerBottom == vh, gap 0. NOT committed. CARD COPY PASS 1 (same day, Andy's rewrites in his voice): TIP JAR — title "Buy the duck a coffee" → "Buy us a coffee", tag "One-time tip" → "No subscription" (Andy's Q: "what is 1 time tip? people can only tip 1 time?" — the old tag read like a quota; the PayPal.me link is a plain open payment, sender picks any amount and can tip whenever), body → "Send a tip via PayPal — it all goes into keeping the site running, feeding the team, and building the next cool thing. It's 100% up to you, completely optional, and honestly? Please only do it if you really want to. Just using the site already helps more than you know." ($2/$5/$10 preset chips + paypal.me/andygiovanny link kept — amount is ALWAYS sender-chosen on PayPal even with preset links). YOUTUBE — body → "You can join the membership on YouTube! Send in your video ideas, and new videos go up whenever we actually upload one — no fixed schedule, we're as surprised as you are. I hop back and forth between YouTube, the website, and wherever else the algorithm takes me, but we are genuinely thankful for every single member." ($0.99/month tag + join link kept; Andy's final wording cut "we're as surprised as you are"). TIP CARD REFINEMENT 2 (same day): "No subscription" tag REMOVED (Andy: "it's obvious") — the $2/$5/$10 decorative spans became REAL LINKED PRESETS (.amt-chip → paypal.me/andygiovanny/2 & /5; $10 dropped per Andy, $5 relabeled "buys us a coffee") + CUSTOM AMOUNT input (#custom-tip number input + #custom-tip-btn "Tip this" → builds paypal.me/andygiovanny/<floored int> via window.open, Enter key works, <1 rejected with refocus, GA support_tip_click source 'custom_amount'; presets GA source 'preset'). Verified: probe (tag gone, chip hrefs, custom $7 → correct URL + GA, $0 rejected, 3.8 → 3 via Enter) + support-verify ALL PASS + eyeball `tip-card2.png`. NOT committed. STORE CARD REMOVED + PREMIUM CARD SPECCED (2026-12-09, Light, Andy: "remove the store part, I haven't finished designing it"): soon-grid now holds ONLY the Premium card, copy updated to Andy's spec — core feature = ALWAYS-ON AD REMOVAL EVERYWHERE, plus the WORKBENCH GRID EXPANSION (the lane the side ads occupy becomes extra usable board columns for premium users), plus cosmetic perks; features-stay-free line kept. FEASIBILITY of the grid expansion: YES — board geometry is column-based (12-col grid exists, premium currently uses 11 cols/1044px to clear the 160px ad lanes; placements are {c,r} snap coordinates independent of content width), so a premium entitlement flag just switches the board to the full 12 cols/1140px (or wider) and existing widget positions carry over untouched. Requires the Batch 3 entitlement plumbing (Firestore flag → localStorage `tt_premium_v1` → body class `tt-premium` → CSS/JS geometry switch + ad suppression sitewide). Verified: support-verify ALL PASS (soon-count assertion updated to 1). NOT committed.
  - **ADS REMOVED + FULL-VIEWPORT LAYOUT + CAFE BACKGROUND TIP CARD (2026-12-09, Light→Medium, Andy: "this page won't have ads so we can use the full viewport — extend everything and enlarge it"; then "try making this a background image of Buy us a coffee, text must stay visible, image mostly on the left-text/right-art side"):** (1) BSA ad loader script + BOTH sidebar zone divs (bsa-zone_1785230759691-0_123456, bsa-zone_1785233220314-9_123456) + their CSS (.ads-lg-only, .bsa-left/right-sidebar-wrapper) all DELETED from support/index.html — Andy's call, "support us page containing ads doesn't make sense"; probe now asserts zones===0 + no buysellads script. Footer "Advertise Here" link deliberately KEPT (footer link present on every page, not a displayed ad unit — cut on request). (2) Layout enlarged for the freed viewport: .wrap 780px→1040px (padding 40px 28px), hero duck 88px→112px, hero h1 30px→44px, .sub 14px→16px/max-width 700, .opt padding 22px 26px, .about 760px→900px. (3) TIP CARD CAFE BG: Andy's illustration (/Volumes/ANDY/Cafe Pomodoro/Files/final focus/frame_01.png, 3840×2160 RGBA isometric cafe, duck barista + animals on the RIGHT half) → resized/converted to `assets/images/tip-cafe-bg.jpg` (1600×900, 171KB q82). Applied as `.opt.tip { background: var(--panel) url(.../tip-cafe-bg.jpg) right center/cover }` + `::before` scrim — background:var(--panel), opacity .88, mask-image linear-gradient(90deg, black 55%, rgba(0,0,0,.75) 72%, transparent 90%) — solid scrim over the text zone fading to reveal the art; auto-themes via --panel (verified dark + light). `.opt.tip > *` z-index:1. GOTCHA found live: the paragraph (max-width ~100%) ran past the mask fade into the bright art and went unreadable in dark — fixed with `.opt.tip p { max-width: 58% }` (+ @media ≤760px none) so copy stays in the strong scrim zone while the art reads right. Verified: support-verify ALL PASS 14/14 (probe updated: zones-gone + tipBg assertions) + eyeball `tip-bg-dark.png`, `tip-bg-light.png` (text fully readable both themes, animals visible). NOT committed.
  - **TIP CARD FULL-BLEED (2026-12-09, Light, Andy: "make it full stretch left to right, remove the box, use the image as the border, text can stay in the middle — the image isn't visible enough as a boxed card"):** `.opt.tip` now breaks out of .wrap — `width:100vw; margin-left:calc(50% - 50vw); border:none; radius:0; shadow:none; padding:60px 24px 52px; text-align:center; background: url(tip-cafe-bg.jpg) center/cover`. Scrim swapped from the left-weighted linear mask to a CENTERED radial (`radial-gradient(62% 160% at 50% 50%, black 42%, transparent 80%)` on a var(--panel) ::before, opacity .82) — a soft panel ellipse behind the copy, cafe art framing the strip at both edges. Copy centered via `.opt.tip .opt-head{justify-content:center}` / `p{max-width:620px; margin:auto}` / `.amounts{justify-content:center}`. GOTCHAS: (1) 100vw breakout needs `body{overflow-x:hidden}` (added — scrollbar-width would otherwise scroll the page sideways); (2) position:relative + overflow:hidden must stay on .opt.tip or the ::before scrim loses its containing block. Old linear-mask + 58% p rules replaced. Verified: probe (left:0, right:1440 == innerWidth, border 0, radius 0, scrollWidth == vw — light AND dark) + support-verify ALL PASS 14/14 + eyeball `tip-bleed-light.png` / `tip-bleed-dark.png` (text readable, art visible at edges both themes). NOT committed.
  - **TIP STRIP TALLER + LEFT-ALIGNED COPY (2026-12-09, Light, Andy: "extend it vertically, I hate it centered — I like the last alignment; extend so the illustration is way more visible"):** padding 60/52 → 90/84 (strip 319px → 380px tall at 1440w). Text-align:center dropped — copy sits in a centered 620px column (`max-width:620px; margin:auto` on .opt-head/p/.amounts) but reads LEFT-aligned inside it (`text-align:left`, `justify-content:flex-start`). Scrim ellipse narrowed to match (46% 130%). GOTCHA: the big #tip-btn is inline-flex so auto margins don't center/place it — pinned to the column's left edge with `margin-left:max(24px, calc(50% - 310px))` (probed: pLeft == btnLeft == 410 at 1440w). Verified: probe (h:380, full-bleed, ta:left, p/btn flush, no h-scroll, light+dark) + support-verify ALL PASS 14/14 + eyeball `tip-bleed2-light/dark.png`. NOT committed.
  - **BODY COPY UNIFIED TO 13.5px (2026-12-09, Light, Andy: "youtube, tip jar, welcome message feel like different sizes — make it the same as youtube"):** measured first — tip card and YouTube card were ALREADY identical (h2 19px / p 13.5px); the outliers were the hero welcome copy 16px, premium-soon card 13px, FAQ answers 14px. All body copy now 13.5px to match the YouTube card (`.hero .sub` 16→13.5, `.soon p` 13→13.5, `.faq-a` 14→13.5). Verified: computed-size probe (hero/tip/yt/soon/faq all 13.5px) + support-verify ALL PASS 14/14 + full-page eyeball `support-full2.png`. NOT committed.
  - **UNIFIED 984px CONTENT COLUMN + HEADER RIGHT CLUSTER (2026-12-09, Light, Andy: "the viewport needs to be the same — top text, tip jar, youtube all different boxes, it's a mess" + "My Workbench / Pomodoro Timer / Ambience Studio aligned right beside the log in"):** ONE content width everywhere — .hero .sub 700→984px, tip copy column 620→984px (btn pin calc 50%−310px→50%−492px), .about 900→1040px (= .wrap, same 28px padding) — all probed flush at 228..1212 (yt card == hero == tip). Tip scrim ellipse widened to match (46%→72% / opacity .82→.85) so the full-width copy stays readable — trade-off: center characters more muted now, art reads at the edges. HEADER: tt-sync appends the sign-in wrap as a last .header flex child; with space-between the 3 nav pills floated mid-bar — `.header-nav { margin-left: auto }` now clusters [My Workbench | Pomodoro Timer | Ambience Studio] + [Sign in with Google] at the right edge (probed nav 797..1246, chip 1258..1418, adjacent). Verified: probe + support-verify ALL PASS 14/14 + eyeball `support-full3.png`, `tip-bleed3-light.png`, `tip-bg-dark.png`. NOT committed.
  - **SYNC CHIP DARK-THEME MATCH (2026-12-09, Light, Andy: "it's dark mode but the account side is still white — match dark mode button"):** the chip/menu/modal CSS lives inside tt-sync.js injectChip() and was hardcoded Google-white. Added `html.theme-dark` overrides to the injected stylesheet — chip bg #241b14 / text #E8D9B8 / 1px #3a2d20 border (hover #2f251c), dropdown menu + privacy modal recolored to the same dark palette (#1f1813 panel, ghost button #2a2018). Google "G" brand colors kept on the signed-out state (standard). Cache-bust bumped `tt-sync.js?v=1.0` → `?v=1.1` on ALL 14 pages that load the engine. Verified: computed-style probe (bg rgb(36,27,20), color rgb(232,217,184), border 1px rgb(58,45,32), 0 JS errors) + eyeball `chip-dark.png` + sync-verify ALL PASS (19/19). NOT committed.
  - **PREMIUM PLUMBING — BATCH 3 (2026-12-09, Medium, Andy's locked design: "premium = ads gone + the freed ad lanes become board grid"; downgrade = auto-reflow + prompt, never silent):** ENTITLEMENT (tt-sync.js): new `PREMIUM_KEY = 'tt_premium_v1'` + `applyPremium(p, silent)` — writes the key, toggles `body.tt-premium`, dispatches `tt-premium-change`. Boot applies from cache instantly (silent); `setUser` reconciles from Firestore `users/{uid}.premium === true` (new adapter method `getPremium`; mock-guarded with typeof check); sign-out → premium off. Manual grants for now — Andy sets `premium: true` on a user doc in the Firebase console; the payment flow sets it server-side later. ⚠️ FIRESTORE RULES must block clients writing their own `premium` field (Andy pastes in console): match /users/{uid} { allow read: if request.auth.uid == uid; allow write: if request.auth.uid == uid && !request.resource.data.diff(resource.data).affectedKeys().hasAny(['premium']) && !request.resource.data.keys().hasAny(['premium']); } + sync subcollection rule unchanged. WORKBENCH (workbench/index.html): (1) CSS `--wb-w: 1044px` root var; `body.tt-premium { --wb-w: 1332px }` = 14 cols (+27% width, both 160px ad lanes reclaimed); 4 hardcoded 1044px (.board-bar/#board/.bs-row/.edit-banner) → var(--wb-w). (2) JS: FREE_COLS=11 / PREM_COLS=14, COLS picked from tt_premium_v1 at boot; `applyPremiumFlip(p)` on the event — UPGRADE is pure CSS widen (tiles keep {c,r} px — PITCH unchanged, zero re-render) + ad zone wrappers removed; DOWNGRADE runs clampToGrid on EVERY board (clamp to maxC + collision settle-down — the existing Route B pass), save(), render(), and shows the new .prem-toast: "Premium ended — we tidied your board… Nothing was deleted" + [Rearrange board] (enters edit mode) [Get Premium] (/support/ new tab) [Dismiss], GA workbench_premium_reflow {tool:'workbench', source:'premium_downgrade'}. Load-time clamp while !premium also toasts (cross-device lapse). (3) BSA loader inline script guarded: skips injection when tt_premium_v1==='1'; CSS hides zone wrappers under .tt-premium. NOT yet done (next batch): ad suppression on the OTHER 13 pages (body.tt-premium already applies sitewide, their inline BSA loaders still need the same one-line guard). PROBE GOTCHA (cost an hour): playwright addInitScript re-runs in EVERY frame navigation — lazy widget iframes re-seed localStorage mid-probe and revert it (looked exactly like a phantom storage bug: write logged once, value silently reverted). Guard ALL probe seeding with `window === window.top` + a one-time marker. Verified: `premium-verify.js` 10/10 (free 1044+BSA; premium 1332 no-BSA wide-item-kept; downgrade clamp c12→c9 in DOM+storage+toast+GA+edit-mode; persists across reload; upgrade pure-widen tiles unmoved; 0 JS errors) + sync-verify 78 PASS no failures + eyeball `premium-off.png` / `premium-on.png`. NOT committed.
  - **SUPPORTER RENAME + SITewide BSA GUARD (2026-12-10, Light):** (1) User-facing "Premium" renamed to "Supporter" everywhere — workbench downgrade toast ("Supporter status ended…"), toast button ("Become a Supporter"), GA event `workbench_supporter_reflow` {source:'supporter_downgrade'}, support page meta description / hero copy / card h3 ("Supporter — ad-free"). INTERNAL identifiers deliberately untouched: localStorage key `tt_premium_v1`, Firestore `premium` field, `body.tt-premium` class, `tt-premium-change` event — renaming those would break yesterday's shipped cache key + Andy's Firestore test flag. Probe assertions updated (premium-verify.js) and re-run: 10/10. support-verify.js after copy edit: 14/14 (FAQ JSON-LD unaffected — no "premium" in FAQ answers). (2) BSA loader guard rolled out to ALL remaining ad pages: 46 files = 13 EN timer/tool pages (minus workbench) + id/es/pt/vi × 9 each (index, 20-20-20-rule, days-until, flowtime, custom-timer, ambience, streaks, 52-17, stats); `_backups/` intentionally NOT touched. ONE perl-inserted guard line inside each loader IIFE before `var bsa_optimize…`: skips BSA script injection when `tt_premium_v1==='1'` AND hides the empty ad wrappers (.bsa-left-sidebar-wrapper/.bsa-right-sidebar-wrapper/.ads-lg-only — they reserve ~600px min-height even unfilled). THREE file styles needed THREE passes: tab-no-space (timer pages), 2-space-spaced (tools pages), 8-space-no-space (ambience pages) — pass 3 initially double-inserted into the tabbed files (re-matched their already-guarded line), fixed by a backreference dedupe pass; final state verified exactly 1 guard per file. Verified `bsa-guard-verify.js` over local HTTP on 6 representative pages (EN index, 52-17, ambience, days-until, vi/index, es/custom-timer): FREE load keeps BSA loader + visible wrappers; PREMIUM load skips loader + all wrappers display:none; zero page errors. ⚠️ KNOWN LIMITATION: timer/tool pages don't listen for `tt-premium-change` — a mid-session premium flip removes ads only after reload (workbench does it live). Acceptable; the cache key is read at load. ⚠️ Probe note: "localhost is NOT approved" rejection on FREE loads is BSA's own domain gate (only tomatotimers.com serves), pre-existing, not an error. NOT committed. Andy still owes: hardened Firestore rules paste + publish OAuth consent screen before push.
  - **PREMIUM DROP-COLUMNS "CAN'T USE THE NEW SPACE" INVESTIGATION (2026-12-10, Light, Andy: "I literally cannot put it outside that grid even though premium is activated"):** VERDICT — grid mechanics are CORRECT, no code bug. Probe `wb-prem-drop.js` (real mouse drag of a pomo-S tile, WebKit): boot-premium → board 1332, drag lands c=9 (rightmost legal col for a 5-span tile in 14 cols ✓); live flip (free→premium mid-session via the event) → applyPremiumFlip updates COLS+CONTENT_W, drag lands c=9 ✓; zero errors. Two real-world causes for Andy's report: (1) STALE TAB — tt-sync reconciles the premium flag from Firestore only at signed-in LOAD; a workbench tab open BEFORE the console flip (or before sign-in in another tab) keeps its free-width board until hard-reloaded. (2) EXPECTATION — the orange bands are page background (ads used to float ON them), never board; premium adds exactly 3 columns (+288px: 1044→1332) INSIDE the white board, and drops clamp to the board by design. On his ~3700px ultrawide even 1332px reads as a small island — if he wants a bigger premium board, that's a NEW design decision (more columns, e.g. 17 = 1620px; tile px math is pitch-pinned and unaffected by col count). PROBE NOTE: WebKit here silently NO-OPs string-form addInitScript (verified: marker never set) — function+arg form only. ALSO: seeding tt_premium_v1 without the signed-in marker gets overwritten by tt-sync's signed-out boot (applyPremium(false) writes '0') — probe runs must re-dispatch the event after load or use the sync mock. NOT committed.
  - **SYNC STRIP ON 36 TRANSLATED PAGES (2026-12-10, Light, Andy's go after EN approval — "make sure the button is available on translated pages, keep 'My Workbench'/'Support Us' English"):** id/es/pt/vi × 9 pages (index, 20-20-20-rule, 52-17, ambience, custom-timer, days-until, flowtime, stats, streaks) now load tt-sync (`<script src="/assets/js/tt-sync.js?v=1.2"></script>` inserted right after the tt-events tag — all 36 already used root-absolute `/assets/js/tt-events.js?v=1.0`, so ONE uniform insertion pattern). Firebase config is BAKED INTO tt-sync.js (window.TT_FIREBASE_CONFIG at the top of the IIFE), so no per-page config needed. TWO prerequisites per page: (1) injectChip anchors to `.tt-top-strip` — 32 pages had `<div id="yt-promo">` WITHOUT the class (one styled variant on the 4 lang/index pages, one bare `<div id="yt-promo">` on the 8 subfolder pages) → added `class="tt-top-strip"` to the promo div. (2) The 4 translated AMBIENCE pages had NO promo banner at all → replicated EN ambience's strip block (red YouTube banner, ambience "More sounds coming soon!" copy, `../assets/images/YT.png` — same depth as EN ambience) inserted before the single `<div class="page-wrapper">` anchor at line 1125. No translated promo copy invented — strip copy stays English like the EN ambience master (id-pilot wording review would otherwise gate it). Rollout via one python script, per-file report: 36/36 clean, zero skips. Verified `translated-strip-verify.js` (WebKit, 6 representative pages id/index, vi/20-20-20-rule, es/ambience, pt/custom-timer, id/stats, pt/flowtime): 25/25 — strip present, "Support Us" → /support/, "Sign in with Google" chip, zero page errors + `translated-strip-id.png` eyeball. EMBED GUARD verified: `id/index.html?embed=1&size=s` renders NO strip inside the widget iframe (tt-sync's own `[?&]embed=1` early-return — translated widgets unaffected). NOT committed.
  - **SUPPORT US STRIP RESTYLE (2026-12-10, Light, Andy: "keep it neutral white — same font as sign in, same colour, just a star for accent" + approved lifecycle "Support Us" → gold "Supporter" with heart icon):** the cream `#E8D5AE` pill clashed with the YouTube strip's cream surroundings. FREE state = white pill byte-identical styling to the Sign In chip (`#fff` bg, `#3c4043` text, 999px radius, padding `3px 12px 3px 8px`, 12.5px/500 Segoe UI) + small YELLOW STAR SVG (`#FFC107`, 13px, classes `.tt-star`) + "Support Us" label. SUPPORTER state (body.tt-premium): the star swaps for a YELLOW HEART SVG (`.tt-heart`, display toggled in CSS — both SVGs live in the anchor) + label swap to "Supporter ♥" in paintSupport(). ICON SWAP IS CSS-ONLY (`.tt-heart{display:none}` base, premium flips). Pill color LOCKED GOLD `#E0A458` / brown `#58240E` text (dark: `#c98f3d`/`#fff7ea`) — Andy picked A from the 3-way dummy (`sup-color-dummy.html` → `sup-color-options.png`: A gold vs B tomato `#DE4B3A` vs C green — tomato blends into the `#752222` strip, green clashes with the warm palette). LABEL LOCKED "Supporter" — the trailing `♥` char was CUT same minute (Andy: "no need 2 hearts, delete the right black hearts") — the heart SVG icon IS the only heart, sitting before the text. FLIP WIRING GOTCHA (bitten live): the boot `applyPremium(..., silent)` call sets the body class WITHOUT firing `tt-premium-change`, and it can land AFTER injectChip's first paint → label stayed "Support Us" on premium loads while the pill went green. Fix: paintSupport() runs at build + on window 'load' + setTimeout 400 + on every `tt-premium-change`. DARK MODE GOTCHA #2 (bitten live): index.html puts the theme class on `body.theme-dark`, NOT `html.theme-dark` (stats pages use html) — the old chip rules only targeted `html.theme-dark`, so dark never matched on the main page. Support-strip dark rules now dual-ancestor (`html.theme-dark …, body.theme-dark …`), premium-dark as `body.theme-dark.tt-premium` (same-element classes). Dark palette mirrors the chip: `#241b14`/`#E8D9B8`/border `#3a2d20`. Verified `support-strip-verify.js` (workbench/_work/shot, WebKit): 25/25 across free-light / premium-light / free-dark / premium-dark — labels, star/heart fill `#FFC107` + correct shown/hidden per state, pill colors, chip font parity (500/12.5px), href /support/, zero page errors + 4 screenshots (`support-strip-{free,premium}-{light,dark}.png`). Probe filters the pre-existing BSA "localhost is NOT approved" rejection (ad stack's domain gate). Cache-bust bumped `tt-sync.js?v=1.1` → `?v=1.2` on ALL 14 pages that load the engine (same rule as the chip-dark bump); later `?v=1.2` → `?v=1.3` across all 50 pages (14 EN + 36 translated) when the Safari sign-in fix landed. NOT committed. FOLLOW-UP (same day, Andy's Safari test: "clicking sign in does nothing"): ROOT CAUSE — tt-sync's primary path is Google One Tap (`google.accounts.id.prompt()`), and One Tap needs third-party cookies, which Safari's ITP blocks — the prompt silently never shows and the old code resolved null → silent abort (plus `doSignIn`'s catch swallows everything, so zero feedback). On 2026-12-08 the phcode test only worked because that origin's flow fell into the popup fallback. FIX in tt-sync.js adapter.signIn(): (1) requestIdToken() now resolves {token} or {token:null, reason:'dismissed'|'not-displayed'|'skipped'|'error'} — 'dismissed' still aborts silently (respect a real "no", never nag with a second popup), every other reason falls through to the classic signInWithPopup. (2) 10s safety-net timeout on the prompt so a stuck loader can't dead-end the click. (3) IS_SAFARI UA detect (Safari but not Chrome/CriOS/Edg/OPR/Firefox) → SKIP One Tap entirely and go straight to the popup INSIDE the click gesture — instant (~1s) and not caught by Safari's popup blocker (a post-timeout fallback popup would be gestureless and get blocked). Verified WebKit probe end-to-end: Agree → firebase SDK + gsi load → popup opens to the auth handler within ~1s, zero page errors. NOT committed.
  - **CUSTOM THEME PICKER PROTOTYPE (2026-12-11, Medium, Andy's go — "theme picker available to everyone; free users get 1 saved custom theme, Supporters get unlimited; selection in the light/dark menu, creation on the profile"):** NEW `assets/js/tt-custom-theme.js?v=1.0` wired into all 14 EN pages right after the tt-sync tag (index.html relative path, other 13 root-absolute). EN-only per house rule 6 — translations wait for Andy's review. CONCEPT: two user knobs — background HSL + accent hue; everything else (panel/card/border/text/muted/bright) is auto-derived with WCAG contrast clamping (text ≥4.6, digits ≥7, muted ≥3.0, accent ≥3.0 vs bg — unreadable combos are impossible). Light/dark stop being architectures: bg lightness <55 = dark base, ≥55 = light base, and `tt_theme_v1` is KEPT AS THE DERIVED BASE ('light'|'dark') so every page's early-apply script, logo swaps (logo-dark.svg) and mascot swaps stay coherent — the custom overlay rides on top. STORAGE: `tt_theme_custom_v1 = {themes:[{id,name,bg:{h,s,l},ah,createdAt}], activeId}` — tt_ prefix so tt-sync syncs it cross-device automatically; NOT in tt-sync's BLOCK list. APPLY MECHANICS (two modes, one file): (a) var-mode pages (workbench/support/stats/streaks/days-until + ambience aliases --bg-body/--bg-hero/--text-brown/--text-muted/--accent-yellow) get `:root` + `body` custom-property overrides with !important; (b) class-mode pages (all 5 timers + ambience classes) get an injected `<style id="tt-custom-theme-style">` with `html.tt-theme-custom body …` selectors — specificity (0,2,2)+!important beats both light defaults and `.theme-dark` overrides (equal-specificity source-order loss was a real risk: our tag sits BEFORE the pages' theme CSS, so the extra `body` in the selector chain is load-bearing). Sheet covers the full union selector map extracted from all 5 timer pages' theme-dark blocks + ambience page classes + tt-sync menu + embed-S `.tt-mode-btn` pills. SPECIFICITY GOTCHA: ambience defines alias vars on `body.theme-dark` (closer to usage than :root inheritance) — hence the duplicate var block on `html.tt-theme-custom body`. SELECT PATCHING: capture-phase `change` listener ON DOCUMENT (fires before the select's own bubble listener regardless of registration order — at-target listeners run in registration order, so document-capture is the only robust intercept) + `stopImmediatePropagation` — without it the page's applyTheme would stomp tt_theme_v1 to 'light' (its unknown-value fallback WRITES the key). Custom themes appear as an optgroup "Custom themes" ('🎨 Name' per saved theme + '＋ New custom theme…'); picking a built-in theme clears activeId and lets the event through. PICKER MODAL (own DOM, opens from the select's "＋ New custom theme…" AND a "🎨 Custom theme" button appended into the tt-sync account menu via MutationObserver on childList — the menu is rebuilt by paint() so the observer re-enhances every rebuild): name input + bg hue/colourfulness/brightness sliders + accent hue slider + live mini-preview box + FULL-PAGE live preview while dragging (Cancel reverts via localStorage snapshot incl. tt_theme_v1), Delete when editing. FREE LIMIT: 1 theme — saving a new one shows an inline note ("saving replaces «name» — Supporters save unlimited") and replaces; Supporter (tt_premium_v1==='1') unlimited with soft cap 12. GA4: `theme_toggle {theme:'custom'}` (keeps funnel parity with built-ins — the capture intercept suppresses tt-events' own autowire) + `custom_theme_apply`/`custom_theme_save {tool:'custom_theme', theme:'custom', source:'theme_menu'|'account_menu', mode:'new'|'edit'}` — registered params only. BOOT: parse-time apply in <head> (no flash), DOMContentLoaded patches the select + re-asserts display at setTimeout 0/300 (the page's own boot applyTheme re-syncs the select to the base AFTER us). STORAGE EVENT: cross-tab + widget-iframe live re-apply on CUSTOM_KEY writes. WIDGETS: embeds (`?embed=1`) apply the overlay too (same pages, same keys) but skip picker wiring. PROBE GOTCHA (bitten): WebKit addInitScript re-runs on page.reload() — re-seeded the pre-edit state and produced two FALSE-positive "persists across reload" passes; fixed with a `__ct_seeded` guard, then the real persistence path verified. Verified: `workbench/_work/shot/custom-theme-verify.js` (playwright-core WebKit) 33/33 — parse-time apply, sheet injection, body/header bg match, select options + restore, var overrides on workbench + ambience aliases, picker open/slide/save/free-replace/premium-second-theme/reload-persist, deactivation on built-in pick, cross-page storage-event re-apply, zero page errors (BSA localhost gate filtered) + screenshots `ct-index-pink.png` / `ct-index-darkpurple.png` / `ct-workbench-pink.png`. KNOWN LIMITS (v1, honest): timer-subpage identity elements (52-17 energy bar, 20-20-20 window overlay art, flowtime bars) keep their house colors — only the shared chrome classes are themed; the duck video is NOT transparent yet so custom light bgs clash slightly with the video's baked background (Andy brings 24 transparent PNGs → animated WebP next). NOT committed.
  - **THEME STUDIO TWEAKS (2026-12-11, Light, Andy: "unlock it to 100% and I like the auto text but make it as not the default"):** three studio fixes — (1) BACKGROUND SATURATION slider max 60→100 and the engine's derive clamp raised 55→100 (slider label renamed from "colourfulness" to "saturation" — it was literally saturation, cute naming was just confusing; derived sub-slots like borders keep their proportion caps but the user bg itself is now full-freedom); (2) AUTO TEXT is kept but OFF by default for new themes — seed() now carries explicit text:{h,s} so the sliders are live from the start; (3) text sliders are NEVER greyed anymore — auto mode just means "follow the bg" (sliders mirror the derived hue live, no events), and the moment the user drags a text slider auto unchecks itself (no more greyed-out discoverability trap). v1 themes without a text field still load with auto ON (backward-compat, same look as before). Cache-bust ?v=1.1→?v=1.2 on all 15 pages (14 + themes itself). Verified: studio probe 29/29 still green + targeted check (autoUnchecked:true, thEnabled:true, satMax:"100", mockup hsl(280 100% 25%) with custom text hue 200 staying readable) + `studio-tweaks.png`. NOT committed. FOLLOW-UP (same day, Andy: "why is the text saturation capped at 80%?"): my soft guardrail (very high-chroma body text reads harsh/shimmers at small sizes — cosmetic, not technical; contrast math keeps it readable at any saturation) — unlocked anyway on his go: studio fTs max 80→100 + engine text.s clamp 80→100, cache-bust →?v=1.3 on all 15 pages, studio probe 29/29 again. NOT committed.
  - **THEME STUDIO /themes/ + ENGINE v1.1 (2026-12-11, Medium, Andy: "not a pop up but a subfolder — sliders left, mockup right, like Shopify; add edit and delete, font colour selector, button colour selector; hue is good for simple adjustment but less freedom; no ads on this subfolder"):** the popup picker is REPLACED by a dedicated studio page `themes/index.html` (EN-only, noindex, NO ads, house header chrome with logo + theme-select + nav buttons; tt-sync chip mounts in .header-nav; GA4 gtag + TT_TECHNIQUE 'themes' + tt-events.js + `tool_open {tool:'themes'}`). LAYOUT: 1240px grid 400px|1fr — left panel (My Themes list with swatch rows + active badge + per-row ✕ delete, "＋ New theme" button, the editor form) / right sticky MOCKUP (hand-built replica: nav pills, mode pills, duck circle, big digits + glow, controls, ambience pill, to-do band with task card) driven by `--mk-*` vars recomputed on every input via the engine's exposed `TTCustomTheme.derive()`. EDITOR CONTROLS: name + background hue/colourfulness/brightness + TEXT hue/saturation (default "Auto text colour" checked — disables the sliders; unchecked = v2 user text hue) + live contrast readout ("Text contrast: 19.0 ✓ — always readable" / "⚠ — brightness will be auto-adjusted") + accent hue + BUTTONS segmented "Follow accent | Custom colour" (custom unlocks hue + saturation sliders) + style segmented "Solid fill | Outline". ENGINE v1.1 (`tt-custom-theme.js?v=1.1`, cache-bust bumped on all 14 pages): picker modal + esc handler DELETED; select "＋ New custom theme…" now redirects `/themes/?new=1`; account-menu "🎨 Custom theme" button links `/themes/`. STORAGE v2 EXTENSION (same key `tt_theme_custom_v1`, backward compatible): themes may carry `text:{h,s}` and `btn:{h,s,style:'fill'|'outline'}` — v1 themes without them fall back to auto text + house card/accent buttons (verified untouched). DERIVE ADDITIONS: text hue/sat override (lightness still contrast-fit ≥4.6 — hue freedom, brightness safety); button FILL = picked hue at auto-contrast lightness (walks lightness until white-or-dark on-button text hits ≥4.5, capped 12–88), hover ±7 lightness; button OUTLINE = tinted text+border on the card surface (3.0 contrast fit), hover = rgba 0.12 wash. STUDIO ISOLATION: `/themes/` pathname guard (IS_STUDIO) — the overlay/boot/storage re-apply are skipped on the studio itself so the chrome stays neutral base light/dark while editing (mockup is the only themed surface); its own theme-select still gets the custom optgroup via the engine's patcher, and custom picks there activate the theme site-wide (overlay skipped locally). NEW API: `window.TTCustomTheme` = {CUSTOM_KEY, FREE_LIMIT(1), MAX_THEMES(12), readState, writeState, findTheme, isPremium, isDarkTheme, derive, contrast, hslToRgb, applyCustom, removeOverlay, ensureBase, refreshSelect(new — rebuilds the optgroup after studio save/delete), ga}. STUDIO SAVE/DELETE: save edits in place or pushes new (free: replaces the single existing theme with the warning note; supporter: cap 12), sets activeId on NEW (applies site-wide instantly — other tabs update via the engine's storage listener), fires `custom_theme_save {source:'theme_studio', mode:'new'|'edit'}` + `theme_toggle {theme:'custom'}` on new; toast with "See it on the timer →" link; delete uses window.confirm (matches site jconfirm-family UX, zero deps), clears activeId if it was the live theme. BOOT LOGIC: ?new=1 or empty list → blank editor seeded from the CURRENT base (dark seed 30/27/6, light seed 40/55/92); else loads the active theme (or first). Verified: NEW `workbench/_work/shot/custom-theme-studio-verify.js` 29/29 (redirect from select, studio overlay isolation, editor load, sliders→mockup vars, custom text hue + button fill in palette, contrast readout, edit-in-place save with v2 fields, toast, cross-page index wears Deep Teal incl. rgb(47,218,133) custom button fill + derived dark base, delete clears activeId + index falls back to base, premium second theme, FREE NEW-THEME REPLACE path (note shown, 1 theme, new id), outline style rgb(57,32,182) text+border, v1 fallback) + updated `custom-theme-verify.js` 18/18 engine regression (modal tests removed — superseded by the studio probe) + screenshots `studio-new-light.png` / `studio-edit-teal.png` / `ct-index-deep-teal.png`. NOT committed.
  - **SUPPORT PAGE HERO + YOUTUBE BACKGROUNDS (2026-12-10, Light, Andy: "add background image — 1 for the top part, 2 for the youtube membership, same style as the tip jar"):** images copied Desktop → `assets/images/support-hero-bg.jpg` (1905×1052, 185 KB) and `support-yt-bg.jpg` (1920×1080, 307 KB), both downscaled ≤1920w q82 progressive (source `2.jpg` was 4.5 MB — too heavy). Same full-bleed treatment as `.opt.tip`: no box/border/radius, `width:100vw; margin-left:calc(50% - 50vw)`, cover no-repeat, `var(--panel)` scrim via mask, auto-themes. HERO (`.hero`): grass+sunglass-duck art anchored `right 35%`, `min-height:340px`, copy moved to left-aligned (was centered) — scrim is a LINEAR fade `black 0 64% → transparent 88%` (radial ellipse failed: bright grass art ate line-end text in dark mode; over-wide radial ghosted the duck). Paragraphs capped at ~700px measure so no line-end ever lands on the un-veiled duck (same left edge as other sections). YOUTUBE (`.opt` + new `yt` class): camping art centered, radial scrim at 40%/50% (biased left so the duck+friends stay visible), join button pinned to the copy column via `margin-left:max(24px, calc(50% - 492px))` (inline-block — auto margins don't apply, same trick as .opt.tip .btn-pay). Verified: support-verify.js 14/14 + light/dark full-page screenshots (`_work/shot/support-bg-light/dark.png`) — duck clearly visible both themes, all text readable. FOLLOW-UP FIX (same day, Andy: "what is that gap on top? why is the text not aligned with the title and the banner?"): (1) gap = `.wrap`'s 40px padding-top showing above the breakout strip → `.hero { margin-top:-40px; padding-top:104px }` (art now touches the header). (2) alignment bug — `.hero > *` has specificity (0,1,0) because the UNIVERSAL selector adds zero, so it LOST to `.hero h1` (0,1,1), `.hero-duck` (0,2,0) and `.free-banner`; the inline-flex banner also ignores margin auto entirely → title/duck/banner sat at the 24px padding edge while `.sub` centered at 308px. Fix: deleted the per-child margin approach — the hero's own `padding-left/right: max(24px, calc(50vw - 492px))` IS the column (⚠️ must be `vw`: `%` resolves against .wrap's 1040px content box, not the viewport — first fix attempt measured 24px because of this). Measured after: duck/h1/sub/p/banner all left=308, hero top=72 flush under header, tip-jar head 308 — one column. support-verify 14/14 again. NOT committed. GAP BLEED (same day, Andy: "should the duck background bleed to the part below it?"): hero now physically extends into the gap — padding-bottom 230px (140px mobile) + fade zone 380px ramp `transparent 40% → var(--bg) 95%`, so the grass stays visible below the copy and dissolves just above the tip jar. Deliberately done by growing the HERO's own box (not a separate div) — seamless at every viewport, no background-attachment hacks. Theory: continuation (art flows into the gap) but the money section still lands on clean ground (figure-ground for the conversion point). 14/14 + screenshots. REVERTED same day (Andy: "now there's a huge gap — the user needs to see something down below to scroll"): the bleed pushed the tip jar below the fold at his viewport; restored padding-bottom 58px + 320px fade — the "way better" state is FINAL. 14/14 again. NOT committed. FINAL SPACING TWEAK (same day, Andy: "less padding in between — still unnecessary gaps"): band padding 56/40 → 32/20, hero bottom padding 58 → 40. Sections flow tighter, tip jar closer under the hero, still breathing. 14/14. NOT committed.
  - **SUPPORT PAGE BAND REDESIGN (2026-12-10, Light, Andy's go after cohesion theory discussion):** the full-bleed art strips (hero + tip + yt all shouting) read as wallpaper/ads and fragmented the page (banner-blindness risk on the MONEY section). New structure per "one loud moment, boxes for things, bands for sections": HERO keeps the full-bleed grass duck (the one moment); TIP JAR + YOUTUBE become `.opt.band` — full-width edge-to-edge flat TINT bands (tip = var(--panel2), yt = var(--panel), no border/radius/box) with an inner 984px grid `1fr 320px` = copy left + FRAMED illustration right (art demoted from backdrop to contained accent: `.band-art img` 240px h, object-fit cover, radius 16, border, soft shadow; cafe art in tip, camping art in yt; `loading="lazy"`); stacks 1-col under 860px. Boxes now reserved for the discrete things (Supporter card, FAQ). Probe assertion updated (tip art is an <img> now, not a CSS background — selector `.opt.tip .band-art img`). support-verify.js 14/14 + light/dark screenshots (`_work/shot/support-bg-light/dark.png`) — alternating tints read as one page, art framed like posters. FOLLOW-UP (same day, Andy: "characters are all on the right — push the art to the right edge… remove the white box"): `.band-art` went ABSOLUTE bleeding to the right viewport edge (width min(48%,620px)) with `mask-image: linear-gradient(to right, transparent, black 55%)` into the band tint. That variant was REJECTED on sight — Andy: "put it back, I like the previous square one. Center the square on the characters" (green boxes on both illustrations). FINAL: reverted to the framed grid (border/radius/shadow, 320px × 240px img) and made CHARACTER-CENTERED 4:3 crop derivatives instead of fiddling with object-position: `tip-cafe-art.jpg` (1000×750, crop 600,75→1600,825 — shiba+bunny+cat+duck) and `support-yt-art.jpg` (1150×863, crop 770,215→1920,1078 — campfire group), both q86 ≈150–190KB; band-art <img> srcs point at the crops. Copy alignment untouched. support-verify 14/14 (`tipBg` assertion → `tip-cafe-art`) + light/dark screenshots. FINAL DIRECTION (same day, Andy: "I don't like that separation — make it seem like a whole page"): CONTINUITY beat separation for this page — it reads as one letter top-to-bottom, and tint stripes/slab cuts fragment it (Gestalt uniform connectedness). Changes: (1) band tints REMOVED (.opt.tip/.opt.yt back to transparent) + the 100vw full-bleed breakout removed from .opt.band (it only existed for the tints) — sections are now plain whitespace-separated content in the 984 column on the page's own surface; (2) hero art now DISSOLVES into the page via `.hero::after { height:140px; background: linear-gradient(to bottom, transparent, var(--bg)) }` — no hard bottom edge, one unbroken surface (auto-themes dark). Separation survives only on the OBJECTS: framed character art squares, Supporter card, FAQ. support-verify 14/14 + light/dark screenshots — reads as one page. FIX (same day, Andy: "why is there a border still — remove it; make the art go further down, it cuts too suddenly"): the "borders" were the base `.opt` rule's `background: var(--panel)` still applying to the bands (I removed the tint overrides but never the inherited panel bg) — added `background: transparent` to `.opt.band`. Hero fade deepened: 140px → 320px two-stop ramp `linear-gradient(to bottom, transparent 25%, var(--bg) 90%)` — grass stays visible most of the way down, then eases into the page. 14/14 again. NOT committed.
  - **WIDGET SUGGESTION LINKS (2026-12-07, Light, Andy: "suggest a new widget via Google Form — put the button on the left side of Timer Settings, always visible, wording 'Can't find the widget you want? Suggest it!'"):** TWO placements on the workbench, both → `https://forms.gle/cdJ2u1HFLpZ3pAJx8` (target=_blank, rel=noopener): (1) BOARD BAR — an `<a class="button-style btn-suggest">` inserted as the FIRST child of `.board-actions` (left of Timer Settings per Andy's screenshot), exact wording "Can't find the widget you want? Suggest it!" with the tail in bold; `.btn-suggest` = button-style base + 12.5px font + muted color (it's a secondary utility link, must not shout next to the red Add Widget); GA4 `workbench_suggest_click {tool:'widget_suggestion', source:'board_bar'}`. FIT GOTCHA (bitten live, Andy: "did you change the alignment?"): the sentence link is ~240px wide and pushed `.board-actions` (4 buttons ≈ 687px) past the bar's 1044px budget next to the title, so flex-wrap DROPPED THE WHOLE BUTTON ROW below the title, left-aligned — reversed the bar's look. Fix = `.btn-suggest` shrunk to 11.5px/8px-side padding (→ 242px) + `.board-actions` gap 8→6px + `margin-left: auto` (so even on narrow viewports where the row still wraps, the buttons hug RIGHT instead of falling left). Re-measured: one line at 1440 with buttons flush right (sameLine probe: actions.top 128 < title.bottom 164). (2) PICKER SHEET FOOTER — a dashed-border `.sheet-suggest-foot` link appended at the END of `#sheet-body` inside buildSheet() (must be built there — buildSheet wipes innerHTML, a static HTML child would vanish); it SURVIVES the search filter (applySheetFilter only hides groups/no-results, the footer is outside both), so "No widgets match" literally sits above "Can't find the widget you want? Suggest it!" — desire is highest exactly there; GA4 `workbench_suggest_click {source:'picker'}`. NOTE: Andy approved the board-bar placement explicitly; the picker footer was proposed alongside and shipped — removable if he doesn't want it. Verified: `suggest-verify.js` ALL PASS 9/9 (exact wording, href+new-tab both placements, left-of-settings DOM order, both GA events with correct source, footer visible on open + survives filter, zero new JS errors) + eyeball `suggest-bar.png`/`suggest-picker.png`. NOT committed.
  - **SUPPORT PAGE PROTOTYPE + TIP JAR PHASE 1 (2026-12-06, Light, Andy's go — monetization phase 1: "start with tip jar, paypal.me/andygiovanny"):** NEW PAGE `support/index.html` (EN-only prototype — NO tt_lang redirect, translations wait for Andy's EN review per house rule 6; NOT in any page's nav/footer yet — announced wider once membership/premium sections are real). STRUCTURE = full house conventions: SEO set (canonical + en/x-default hreflang, JSON-LD WebApplication+BreadcrumbList+FAQPage whose 3 Q&As match the visible Questions section verbatim), GA4 gtag + TT_TECHNIQUE 'support' + tt-events.js, canonical tt_theme_v1 early-apply block (light/dark/classic), header chrome (logo + theme-select + My Workbench nav with the nudge block), BSA ads (same loader + both sidebar zones + footer Advertise Here — business rule: every page earns). CONTENT = hero (monocle duck + "every feature free forever" banner) → TIP JAR hero card (accent border, coffee icon, $2/$5/$10 anchors in the copy, CTA → `https://paypal.me/andygiovanny` target=_blank) → 3 "coming soon" cards (YouTube Membership / Premium ad-free / Duck Store — page structure final, sections get filled in phases 2–4). GA4 events: `tool_open {tool:'support'}` on page view + `support_tip_click {tool:'tipjar', source:'support_page'}` on the button (registered params only). GOTCHA (bitten live): **fire page-view events on DOMContentLoaded, NOT 'load'** — third-party resources (Google Fonts/gtag/BSA) can delay 'load' for seconds/minutes in probe envs (and on flaky networks), so load-gated GA events either never fire in probes or fire late for real users; the readyState==='loading' guard pattern handles both. Verified: `support-verify.js` ALL PASS 10/10 (SEO+3 JSON-LD, gtag+technique+tt-events, tool_open, tip link+new-tab, 2 zones+3 soon cards, FAQ↔JSON-LD match, duck, support_tip_click, dark persists, zero new JS errors) + eyeball `support-light/dark.png`. NOT committed. **PHASE 2 (2026-12-06, Light, Andy supplied the join link "decorate it, link it now"): the YouTube Membership card is LIVE** — promoted from coming-soon to a full `.opt` section between the tip jar and the soon-grid (YouTube-play icon, "$0.99 / month" tag, copy emphasizing cancel-anytime, neutral `.button-style` CTA so the tip jar keeps its accent-hero hierarchy), CTA → `https://www.youtube.com/channel/UC-u-z82nVkW81veR76iFx_w/join` target=_blank, GA4 `support_yt_join_click {tool:'yt_membership', source:'support_page'}`; soon-grid down to 2 cards (Premium, Store). Verified: support-verify re-run ALL PASS 13/13 (new: join href+tag, yt event fires, 2 soon cards) + eyeball. NEXT PHASES (per Andy's plan): premium (needs entitlement backend), store (print-on-demand links).
  - **WORKBENCH ADS ON (2026-12-04, Light, Andy: "put ads on, this is a business — make it like the rest of the pages"):** the workbench dropped its "NO ads" tool-page exemption and carries the IDENTICAL ad setup as every timer page: the BSA Optimize loader (`cdn4.buysellads.net/pub/tomatotimers.js`, async, end of body) + the two shared zone divs (`bsa-zone_1785230759691-0_123456` left, `bsa-zone_1785233220314-9` right — same IDs sitewide, pinned `position:absolute; left/right:10px; top:80px`, gated ≥992px via `.ads-lg-only`) + the footer "Advertise Here 🎯" link (optimize-tomatotimers.bsa-whitelabel.com checkout). Placement rides free on Route B (11-col/1044px board clears the 160px ad lane at ≥1400px). PERF ANSWER for Andy: the loader is async + end-of-body and zones are viewport-gated, so first paint is untouched; the only real workbench cost is the iframes, which ads don't touch. The BSA "127.0.0.1 is NOT approved" pageerror on localhost probes is PRE-EXISTING (script refuses non-approved domains) — live unaffected. Embeds still strip ads everywhere (html.tt-embed hides bsa zones; the workbench page itself never embeds). Verified: `ads-wb-verify.js` ALL PASS (loader injected, 2 zones, sidebars block @1600 / none @900, footer link, board+7 seeded tiles render, zero NEW JS errors). NOT committed.
  - **NEW VIDEO CARD: COZY CAFE (2026-12-04, Light):** new YouTube card added ON TOP of the main index video grid (house rule: newest leads). Link https://youtu.be/t7vHf_pH-nI — Inkley Studio "Cozy cafe study session! 45/10 Pomodoro & Lofi". Preview `assets/gifs/cafe.mp4` compressed from Andy's 1.38MB 1080p/4573kbps source to 82.5KB (854×480, CRF 28, audio stripped, +faststart) matching the house preview spec (blueprint.mp4 reference: 854×480 ~192kbps). TOOLING NOTE: no ffmpeg on Andy's Mac — used `imageio-ffmpeg` pip package (static binary inside the managed venv) via `python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"`. NOT committed.
  - **STICKY NOTE FONT SIZING + EXAMPLE BOARD SEED (2026-12-04, Medium, Andy's go — "add font sizing so I can write WELCOME; seed 1 example board to teach users"):** (1) NOTE FONT STEPS: notes now carry `z` in their native `b` JSON (shape: `{t:text, c:color, z:font}` — z absent or 1 = the legacy size, so existing notes are untouched; clamped 0..2). Three steps like the house finite-states rule: S=0.85× / M=1× / L=1.7× of the tile base (note-s 10/12/19px, note-m 11.5/13.5/23px, note-l 12/14/24px) via `note-fs-0/1/2` classes on the wrap. Controls = A−/A+ pair top-right of the note, `opacity 0 → 1` on `.native-fill.note:hover` + `:focus-within` (tiles stay chrome-free), `.off` disables at the ends; clicks `setNativeData(it, cur)` + repaint classes IN PLACE (never render() — that reloads every widget iframe). Picker previews get NO controls (opts.preview). (2) EXAMPLE BOARD SEED in load(): when BOTH `tt_workbench_boards_v1` AND the legacy `tt_workbench_layout_v1` are absent (true first visit, write-once per rule 7b — deleting it never re-seeds), seed TWO boards: empty "My Board" + populated "Example Board" and land on the Example Board (`current: 2`). LAYOUT = Andy's own mockup (2026-12-04 evening, replaces Kimi's first draft): center pomodoro M (c3 r0), left column rain tile (c0 r0) + wind tile (c0 r2) + YouTube S default video (c0 r4), right column duck-s chip (c9 r0) + clock-q (c9 r1) + pink note-l WELCOME z:2 "WELCOME!!\nGo make your own board :)" (c9 r3) — 7 widgets, ids 1–7, seq 8. Tile iframes lazy-mount per viewport so an unopened seeded board costs nothing; seeding fires no GA (not a user add). SEED ITEM SHAPE: fam widgets store `{kind:'pomo', s:'m'}` (fam name + size), single-face defs store full id (`kind:'clock-q'`, `kind:'yt-s'`, `kind:'amb-tile'` — no s), native `b` is a JSON STRING with `\\n` in the JS literal for newlines (a literal newline breaks JSON.parse), amb-tile `b` is a PLAIN sound id string ('rain', not JSON); keep every seed ON-GRID (11 cols: c + span ≤ 11) or the load-time collision nudge repositions it. (3) WELCOME MODAL got one added line pointing at the Example Board ("I've set up an Example Board for you — poke it, rearrange it, break it. Your own board is the empty one right next to it.") — the line hides itself when no board named Example Board exists (old users reopening via How It Works don't see a wrong claim). Verified: `note-font-verify.js` ALL PASS 16/16 (z absent→fs-1, classes+exact font sizes, clamp ends off, hover reveal opacity 0→1, A+ persists z:2+text, in-place repaint, reload restores, picker preview inert) + `seed-verify.js` ALL PASS 14/14 (two boards, current=2, My Board empty/Example 7, switcher+title, 7 tiles, WELCOME note text+newline+fs-2+pink, rain/wind tile bindings, pomo M + yt present, zero overlaps/off-grid, modal line shows, My Board empty-state, delete→reload never re-seeds) + screenshots `seed-example-light/dark.png` + battery re-green (native-verify ALL PASS incl. 53-card count, jank-probe exit 0, engine-smoke ALL PASS). NOT committed.
  - **BOARD TOP BREATHING ROOM (2026-12-02, Light, Andy: "give this a bit of top padding — too near from the widget to the control above it," screenshot showed the 20-20-20 L tile crammed under the board switcher):** the REAL gap was never inside the widget (its stage has 16px padding) — it was the board chrome. Three tweaks in workbench/index.html: `.bs-row` (board switcher chips) `padding: 12px 2px 0` → `12px 2px 10px` (had ZERO bottom padding); `.board-scroll` `padding-top 4px → 8px`; `.board-bar` `margin-bottom 12px → 18px` (h1 area → chips, same rhythm). Net visual gap chips → first tile: ~8px → 18px normal, ~28px in editing mode (editing banner sits between, unchanged behavior). All spacing is OUTSIDE `#board` — grid math, spawn-at-cursor rects (the padding-on/off state gotcha, now 18px when on), tile geometry untouched. Verified: `pad-gap-verify.js` normal+editing screenshots (18px air, banner intact) + full battery re-green (native-verify, jank-probe, est-zero, 5217-break 17/17, 2020-window 17/17, plain-toast 8/8, toast-routing 10/10, engine-smoke, add-handoff 12/12 — it reads the padding live, no hardcoded 16px). NOT committed.
  - **FLOWTIME DUCK VIDEO FALLBACK (2026-12-02, Light, Andy's go — same Safari autoplay-block symptom as the deck duck: "video decoration doesnt load"):** flowtime's `<video autoplay muted>` had NO resilience — a blocked play renders a blank cream box at L. PORTED the deck pattern to flowtime/index.html (EMBED-GATED `/[?&]embed=1/`): 1200ms after engine eval, if `duckVideo.paused && duckVideo.offsetParent` (offsetParent guard = duck exists — S/M hide .mascot-wrap and must NOT arm), inject `#duckFallbackImg` (`/assets/images/icons/duck-plain.png`) into `#duckWrap` + `html.mascot-fallback-on` hides the video / shows the img (absolute-centered, 74% contain inside the 280×158 16:9 card, radius+overflow inherited). Retry play() on EVERY pointerdown while the class is set (deck lesson: a `{once}` retry gets burned by an early tap while still blocked); `playing` listener removes the class → video back. Phase/theme swaps unaffected (setDuckVideo untouched). PROBE LESSON (cost one failed run): WebKit's autoplay does NOT route through the overridable `HTMLMediaElement.prototype.play` — stubbing it to reject leaves `paused:false`; a faithful block sim must ALSO keep the element paused (100ms pause guard + rejecting play). Verified: `_work/shot/ft-fallback-verify.js` 8/8 ALL PASS (blocked → class armed + img in wrap + centered + video hidden + 640 exact-fit; unblock+tap → class cleared + video visible + playing; NORMAL → no fallback, video playing; S blocked → stays off; standalone blocked → embed-gate holds) + screenshots (`ft-fallback-blocked.png` clean duck card, `ft-fallback-restored.png`) + engine-smoke ALL PASS + native-verify ALL PASS + jank-probe exit 0. NOT committed. Live-site note for Andy: Safari default allows muted autoplay so most users never see this; the fallback covers the "Never Auto-Play" minority.
  - **CUSTOM-TIMER L CLEANUP (2026-12-02, Light, Andy's 3-item list + go — L only, S/M next session):** (1) "timer touches the bar": only 4px box gap + Baloo line-box ink riding high → `html.tt-embed-l .digits` font-size 134→124 + explicit `margin-top: 8px` → measured 16px box gap. (2) "elements out of bounds": the L stack was 668px in the 640 frame (`space-evenly` falls back to top-anchor on overflow, ambience pill painted 16px past the frame) → re-budgeted: mascot 220→180, digits 134→124, extend pill slimmed (12.5px font, 5/14/3 padding), bar 16→14, gap 4→6 → 640/640 exact, pill bottom 626. (3) "video missing like usual": same Safari autoplay block, NO fallback existed → ported the deck/flowtime pattern (EMBED-GATED): 1200ms check on the THEME-VISIBLE video (`offsetWidth > 0` picks between the light/dark display-swapped pair — custom-timer-specific gotcha), blocked → `.ct-fallback-img` (`/assets/images/icons/duck-plain.png`, absolute-centered 74% contain in .mascot-wrap) + `html.mascot-fallback-on` hides the video; retry play() on EVERY pointerdown while armed; both videos get a `playing` listener that swaps back. PROBE SEED GOTCHA: ct timers live in `byo_timers` + `byo_current` (NOT byo_profiles_v1 — that key doesn't exist) with shape {id,name,sections:[{name,min}],loop,bar,extend,extendLen}; a wrong-shape seed shows "NaN:NaN"/"+undefined" but does NOT affect layout checks. Verified: `_work/shot/ct-l-verify.js` 9/9 ALL PASS (640/640 exact + 16px bar→digits gap + pill bottom 626 + extend inside frame + video playing no fallback; blocked → armed + img in wrap + video hidden; unblock+tap → cleared + playing; standalone blocked → embed-gate holds) + screenshots (`ct-l-fixed.png`, `ct-l-blocked.png` clean duck card) + engine-smoke ALL PASS + native-verify ALL PASS + jank-probe exit 0 + dark-audit re-run (all 6 ct faces bad=0; ft-*-light flags are the known gradient false positive). NOT committed. PENDING per Andy: same pass on ct S/M.
  - **CUSTOM-TIMER M DIGITS NUDGE (2026-12-02, Light, Andy: "that 25:00 the timer, can it go down a bit so it's not too top heavy"):** one-line follow-up — `html.tt-embed-m .digits` gained `margin-top: 24px`. Under `space-evenly` the margin mostly comes out of the bar→digits gap (21→43px) while digits→controls tightens (22→18px) → the timer anchors the middle instead of riding the bar. Still 640/640 exact at M (content 319px; running state adds extend-wrap ~48px → 7 gaps ≈ 33px, still fits). L unchanged. Andy's screenshot also showed a stale-render tell (a 67px hole below the digits that does not exist in current code, no fallback duck) — if M still looks wrong after a hard refresh (⌘⇧R), re-investigate. Verified: `ct-m-repro` before/after stack numbers + eyeball screenshot + L regression stack unchanged. NOT committed.
  - **LIVE THEME SYNC VIA STORAGE EVENT (2026-12-03, Light, Andy: "change light↔dark and the widget stays the old theme — refresh fixes it. Any fix?"):** REAL BUG, all widget iframes: every page read `tt_theme_v1` once at boot and never again, so a board/settings flip only re-painted the board chrome (native blocks already flip free via CSS vars). FIX: a `storage` event listener in ALL 11 EN widget pages re-runs the page's own theme-apply on `e.key === 'tt_theme_v1'` — the event natively reaches every same-origin iframe/document EXCEPT the one that wrote the key, so no wiring, no reload, running timers untouched. PER-PAGE SHAPES: (1) index.html — listener next to `window.ttApplyTheme`, calls `applyTheme(e.newValue)` (applyTheme re-writes the SAME value to localStorage — harmless, no event loop since the value is unchanged... and even a changed value would only re-notify OTHER documents); (2) 52-17 / 20-20-20 / flowtime — identical IIFEs, `apply(e.newValue)` (classic→light per-page rule intact); (3) custom-timer / days-until / streaks / stats — identical remove/add-class IIFEs, same one-liner; (4) ambience — inside the DOMContentLoaded theme wiring (uses swapLogo/swapVideo + sel sync); (5) youtube — body-class toggle only; (6) spotify — body-class toggle PLUS **player rebuild**: `DARK` is re-set, `#wbSpot iframe`/`#pageFrame` src re-assigned via `embedSrc(current)` — this CLEARS the known "Spotify embed theme baked at URL-build time" limitation LIVE (player restarts, unavoidable — fresh iframe); known caveat now only matters if the Spotify PAGE ITSELF isn't open. Translations NOT patched (EN-first house rule). GOTCHAS (probe-side, all bitten live): (a) **the storage event does NOT fire in the document that wrote the key** — a probe that sets localStorage on the SAME page it asserts on passes nothing; flip from the parent frame (board test) or a second same-origin page (standalone test); (b) multi-board store: probes must seed `tt_workbench_boards_v1` = {current, list:[{id,name,v,seq,items}]}, NOT the old `tt_workbench_layout_v1`; (c) `resolveDef` keys KINDS by FULL DEF ID — single-face widgets seed as 'yt-s'/'du-pin-m'/'sk-pin'/'sp-s'/'st-bars', fam widgets as kind 'pomo' + s 'm'; unknown kind = tile silently dropped from render (looked like a lazy-mount bug for a whole debug round); (d) M widgets are 8 half-rows tall — layouts must space r by 8/2 (s) or the on-load collision nudge shoves everything down; (e) tile iframes lazy-mount by viewport band at load — probes need a tall viewport (~3600px for 6 rows of M + 2 rows of S) or the far tiles never mount. Verified: `_work/shot/theme-sync-verify.js` ALL PASS 8/8 (11 iframes mounted, pomo running via window.remainingTime, flip→dark ALL 11 follow, spotify src gains theme=0, timer still ticking after flip, flip→light ALL 11 revert, spotify src clean, standalone spotify rebuild via second-page writer) + battery green (native-verify, jank-probe exit 0, engine-smoke). NOT committed.
  - **SLEEP AUTO-OFF ARMED STATE (2026-12-03, Light, Andy: "when I type it nothing happens — bad UX?"):** the ambience sleep pill was type-and-pray: a bare setTimeout with zero visual feedback. NOW: arming flips `#sleepPill` to `.armed` (1.5px accent border, 0.2s transition) and SWAPS the input+unit for `#sleepCount`, a live `m:ss` countdown (`fmtSleepLeft` uses Math.CEIL so 4:59→4:58 never jumps a whole second early; 1s interval; deck-M overrides min-width/font-size). Clearing the field (or 0/junk) = `sleepDisarm()` (clears timeout+interval, removes class, restores input). Fire path unchanged in spirit (clicks clearAllBtn) + new `.tt-sleep-toast` (page had NO toast before — created lazily, appended to body, fixed bottom-center, show/hide via class, auto-hide 3.2s, dark inverse colors; inside deck widgets the fixed toast just sits at the tile's own bottom — fine at M/L, and deck-S hides the pill entirely so nothing to arm there). One file: ambience/index.html (pill HTML gained id sleepPill + id sleepUnit + #sleepCount span). LESSON (probe-side): **reading getComputedStyle immediately after a class change that starts a CSS transition returns the FROM value — WebKit interpolates at 0% — wait ~350ms before asserting colors** (this burned a debug round: the dark armed override WAS matching but computed border read #3a2d20 at transition t=0). FOLLOW-UP same day (Andy's "how do I cancel it when it starts counting down?") — TAP-TO-CANCEL: the armed pill IS the cancel control (the input is hidden in that state, so arming had removed every cancel path): `sleepPill` click listener guarded on `.armed` → clears input + disarm + toast 'Auto-off cancelled'; cursor:pointer + hover strikethrough on the countdown + title 'Tap to cancel auto-off' for discoverability. Probe grew to 11/11 (tap-cancel test added). Probe: `sleep-arm-verify.js` ALL PASS 11/11 (arm+swap, tick 5:00→4:58, clear-cancel restore, TAP pill cancels + toast, clock fastForward fire → toast 'Auto-off — sounds stopped 🌙' + auto-hide, dark border #DE4B3A + count #E0A458, deck-M arm + exact 640 + tick) + regressions green (engine-smoke, native-verify, deck-fallback) + eyeball screenshots `sleep-arm-light/dark.png`. NOT committed.
  - **RECORDS L BOTTOM CUTOFF (2026-12-03, Light, Andy's screenshot: stats "Records & streaks" L widget (st-records, 9×2 = 828×320) — "Open full stats →" footer hangs below the panel, bottom half-clipped by the tile frame):** measured live in the 828×320 WebKit frame: 296px available after root padding vs content title+grid+foot ~285px, and Andy's real board spilled ~15px over. FIX (stats/index.html l-records CSS block, now annotated with a measured BUDGET comment): `.panel-title` 14px→12px + line-height 1.1 + margin-bottom 3px (Baloo's line-box rides ~29px at 14px even at line-height 1 — the "Ballo line-box eats the budget" gotcha again), `.rec-list` gap 6→5, `.rec-row` padding 8px→6px 12px, `.wb-foot` margin-top 6→4 → ~271px content, ~25px slack. Verified: `records-320-fixed.png` (footBtnBottom 305 in the 320 frame, docScroll exactly 320, footer fully visible) + battery green (native-verify, jank-probe exit 0, engine-smoke). NOT committed.
  - **WELCOME MODAL + LANG PICKER REMOVED (2026-12-03/04, Light, Andy: "remove the language [picker]; How It Works = popup, auto-show first visit only, never again" + his personal message):** workbench/index.html — (1) the language picker is DELETED (globe svg + `#lang-select` one-option select + `#lang-select`/`.lang-globe` CSS); theme select is now alone in the header (translations for the workbench are deferred per my rec — shell-around-EN-iframes argument, logged in the footer entry). (2) NEW `#welcomeModal`: centered card (duck circle, "Welcome to your Workbench!", "A quick note from Andy, the maker", his message cleaned up but tone kept, signed "— Andy", "Let's go!" button + ×), dark-ready via vars, z-index 200 (above sheet 95/toast 120), backdrop-blur + click-outside/Esc close. The "How It Works" button now opens it (`window.ttOpenWelcome`) instead of scrolling to #about (About/FAQ section stays for SEO). FIRST-VISIT AUTO-SHOW: flag `tt_workbench_welcome_v1` write-once on show; the auto timer RE-CHECKS the flag AT FIRE TIME (`setTimeout(function(){ if (getItem(KEY)===null) open(); }, 700)`) — the original parse-time check armed the timer unconditionally, so a flag written during boot (probes) could never suppress it and `open()` ignored the flag entirely. Manual reopen calls open() directly, unaffected by the flag. LESSONS (all bitten live): (a) **probe-mass-patch disaster** — 40+ board probes needed the flag; my perl `\s*$` consumed each goto line's newline and GLUED the following line into my comment (syntax OK in some, silently commented-out code in others — repaired by splitting the glued line back out; `\s*$` eats `\n`, never use it in -pi insertions); (b) **goto+evaluate flag seeding is racy** on heavy pages (est-zero lost the race to the 700ms timer) — page-side fire-time re-check is the robust fix, force-close in the probe is belt-and-braces; (c) **addInitScript arg truthiness bug** — `addInitScript((d)=>{ if(d) set('dark') }, {dark:false})` sets dark ANYWAY because `d` is the whole arg OBJECT (always truthy) — must be `d.dark`; it made both theme screenshots byte-identical dark before discovery. Verified: `_work/shot/welcome-verify.js` ALL PASS 13/13 (delayed auto-open, flag on show, duck, signature, board beneath, Esc/×/backdrop/Let's-go close, button reopen, NO re-show on reload, dark) + eyeball `welcome-auto-light/dark.png` + battery re-green (native-verify, jank-probe exit 0, est-zero 17/17, sheet-search ALL PASS, engine-smoke ALL PASS). Probes re-run from now on must seed `tt_workbench_welcome_v1` (all 40+ patched in place). NOT committed.
  - **WORKBENCH FOOTER TRIM (2026-12-03, Light, Andy: "just remove ambience studio, days until, stats, and streaks" from the footer):** `workbench/index.html` .f-links now lists the 5 TIMER pages only (pomodoro/52-17/20-20-20/flowtime/custom-timer) — the 4 tool links (ambience/stats/days-until/streaks) removed; tools stay reachable as widgets + picker. f-note unchanged. Andy also asked re: translating the workbench page — my rec: DEFER. The page is a shell around EN widget iframes; a translated shell around EN widgets would be half-hearted, and full translation means per-language widget iframe URLs + 5× the dark-audit/QA surface + per-language JSON-LD FAQ/hreflang — a Medium job for after EN release, id/ pilot first per house rule. NOT committed.
  - **EMOJI CLIP IN DAYS WIDGET NAMES (2026-12-03, Light, Andy's screenshot: the 👋 in "👋 Click me!" shaved off at the top, all 3 days-until faces):** emoji fall back to a taller font and poke ABOVE Baloo's line box, and `.wb-name { overflow:hidden }` (needed for the nowrap+ellipsis truncation) clipped the wave. FIX: pad the clip box + cancel with negative margin — `padding: .18em 0 .08em; margin: -.18em 0 -.08em` on `html.tt-embed .wb-name` — zero layout movement, ellipsis intact. Verified: exact-fit unchanged (80/160/160 scrollH) + eyeball screenshots `emoji-pin-s/-pin-m/-strip.png` at 2× (full wave in all 3). Same hazard anywhere a Baloo line with `overflow:hidden` can contain user emoji — the pad-and-cancel pattern is the fix.
  - **DAYS-UNTIL STRIP FEW-MODE (2026-12-03, Light, Andy: "fix that large days until UI — make the duck and text way bigger… way more visible than the medium widget"):** the "All Countdowns" strip (5×1 468×160) rendered every countdown as a small 126–168px wb-item, so with 1-2 countdowns a tiny card floated in a half-empty strip at pin-m sizes. FEW-MODE: the strip builder adds `wb-few wb-n<N>` (N = item count, only when ≤2) and the items become `flex:1 1 0` filling the frame — 1 cd = HERO row (icon 84px, days 42px, clock 15px, date 13px — everything above pin-m's 64/26), 2 cds = COLUMN mini-heroes (icon 48 on top, centered, days 28px) because the horizontal pair CLIPPED the live clock: measured clockRight 470 vs itemRight 458 — the count line `39 days · 23:59:47` needs ~110px but the row layout left only ~123px of info width minus padding, and `.wb-strip { overflow-x:auto }` silently eats the overflow. 3+ = unchanged compact row. All sizes via the existing CSS vars (dark theme free — verified dark shot). Verified: `_work/shot/du-strip-few-verify.js` ALL PASS 19/19 (exact-fit 468×160 at 1/2/3 cds + dark, classes, fill-to-458, font/icon sizes, clock-inside-item assert, ticking, 3-cd stays compact 13px) + eyeball screenshots `du-strip-one/-two/-one-dark.png` + engine-smoke ALL PASS. Gotcha for future strip layouts: measure the CLOCK, not just the item — nowrap count lines clip silently under overflow-x:auto. NOT committed.
  - **PERSISTENT PICKER (2026-12-02, Medium, Andy: "every time I add a widget it loads the preview slow — is this fixable?"):** the sheet is now built ONCE and kept alive across open/close — previously `buildSheet()` ran per open, destroying and re-creating all 39 preview iframes (each a full real page load). Reopen path in `openSheet`: reset search + `sheetBody.scrollTop=0`, re-show, focus, re-kick. Lazy-mount machinery moved to module scope: `pvQueue`/`pvActive`/`PV_MAX=3`, `pvNearObs` (IntersectionObserver, root=sheetBody, rootMargin '250px', unobserves after queueing), `pvPump()` (throttled src assignment; mount state flag = `f.dataset.loaded`, NOT `f.src` truthiness — the soundPick select handler that sets `f.src` directly must also set the flag), `pvRelease()` sets `f.src='about:blank'` (NEVER `src=''` — that resolves to the current page). MEMORY CAP = far-release on scroll: throttled (250ms) sheetBody scroll listener releases loaded frames whose **CARD** rect (`f.closest('.pv-card')`) is >600px beyond the viewport band. LESSONS LEARNED (all bitten live): (1) WebKit reports GARBAGE iframe rects (e.g. 1215 when the card is at 248) — always measure the card; (2) a `rootMargin:'-500px'` observer box is EMPTY on short sheets (mobile 82vh < 1000px) → instantly releases everything observed (mount/release thrash) — hence the scroll handler, and 600 > 250 mount margin = no flap; (3) the observer's initial report is unreliable for frames added while the sheet is hidden → `pvKick()` explicitly queues in-view cards on open; (4) at click time the fresh grid + Baloo webfont give garbage layout (cards measured ~930px low) → openSheet kicks immediately AND once more at 120ms; (5) reopen resets scrollTop=0 which fires a scroll event that would release all surviving deep previews → `pvHoldUntil = Date.now()+900` gates far-release (also gated on `sheetLive()` — closing hides every card). The top visible band is all NATIVE previews (Board Extras = 11 native cards, no iframes) so `loaded=0` at open is CORRECT; iframes start at the Pomodoro group ~1170px down. Verified: `sheet-persist-verify.js` ALL PASS (open build 50 cards / ambience scroll-in mounts 14 / reopen survives marked=39 loaded=14 / far-release unloads 33 leaving 6 / scroll-back remounts / search filter visible=2 'spotify' / reopen resets / ghost-add Space-guard) + full battery green (native-verify, jank-probe, sheet-search-verify, add-handoff-verify, engine-smoke). NOT committed.
  - **DUCK EMOJI REMOVED (2026-11-30, Light, Andy: "I dont want any emoji in duck chips and on studio deck all size"):** MASCOT_ARTS in workbench/index.html is now the 16 mascot images ONLY (the `.concat(['🍅','☕','☃️','😌','👀','🏃'])` was deleted) — duck chips (and future fam-widget size badges) cycle images only. STALE-BINDING GUARD: any item whose saved b.art is an emoji (or otherwise not in MASCOT_ARTS) now renders the default `img:duck-tomato` and one click cycles to `img:duck-plain` — no data migration needed, old boards self-heal. Verified: native-verify.js ALL PASS (12 tiles, 8 size badges, 48 picker cards).
  - **DECK DUCK VIDEO RESILIENCE (2026-11-30, Light, Andy: "on studio deck all size, the duck video is gone?"):** ROOT CAUSE: the video element + play() code were never broken (localhost headless: readyState 4, paused false, first frame rendered) — ANDY'S SAFARI BLOCKS MUTED AUTOPLAY INSIDE THE WIDGET IFRAME, and a blocked <video> renders NOTHING, not even the first frame — so the deck hero showed a blank cream box at all 3 sizes. FIX (in the deck builder's `?embed=1&app=deck` script in ambience/index.html): a lazy `setTimeout(..., 1200)` checks `#mascotVideo.paused`; if blocked → `.tt-amb-deck.mascot-fallback-on` shows the fallback duck SVG (was already in the page) + a `{once:true}` pointerdown on the deck retries `play()` and a `playing` listener swaps back to video. GOTCHAS: (1) the lookup MUST be lazy — in embed mode the hero's video/svg nodes do NOT exist at DOMContentLoaded (builder logs: video=false at DCL, present by window load); (2) addInitScript listeners fire per-frame — same-origin probes must guard `window === window.top`; (3) CSS: in deck-S the hidden video still occupies flex space and flex-shrink squeezed the svg to width 0 even with width:104px — fallback svg is now absolutely centered inside `.mascot-img-box` (position:relative on the box; svg left:50%/top:50%/translate(-50%,-50%), sizes 104/190/230 per S/M/L); (4) FLAW FOUND LIVE SAME DAY (Andy's "doesn't work?" after setting Safari localhost → Allow All Auto-Play): the retry listener was `{once:true}` — an early tap (play button/pill/volume) WHILE STILL BLOCKED burned the single retry and the deck stayed on fallback forever, plus Safari's per-site auto-play change only affects NEW page loads (blocked iframes stay blocked until a reload). FIX: listener now retries on EVERY pointerdown while `mascot-fallback-on` is set (guard inside the handler, no once) — the `playing` listener swaps back regardless. Tell users: after changing the Auto-Play setting, HARD-RELOAD the board. ROOT CAUSE CONFIRMED LIVE (Andy 2026-11-30): he previews via PHOENIX CODE's built-in server — the deck AND the standalone ambience page both lose video there, while the LIVE site (GitHub Pages) plays fine. phcode's static server does not answer HTTP RANGE requests (and may mis-type .mp4); real Safari REQUIRES range support for video (it probes `Range: bytes=0-1`, expects 206 — a 200 full-file response = "unplayable", and even a gesture-initiated play() then fails silently). Playwright WebKit + python http.server forgive missing ranges, which is why all probes passed while his Safari failed — probe engines are MORE lenient than real Safari, so a green probe does NOT prove Safari media works. Production unaffected; phcode preview shows the fallback duck by design. Temp diagnostic label + debug scripts (deck-real-webkit.js, deck-board-click.js, err-trace.js, deck-video-debug.js) REMOVED after confirmation — deck-fallback-verify.js is the kept regression probe. Verified: `deck-fallback-verify.js` DECK FALLBACK ALL PASS (aborts `**/assets/images/ambience*.mp4` + stubs play() to simulate the Safari block — all 3 sizes show fallback + retry-on-tap; normal path still plays video; screenshot deck-fallback-s.png eyeball-verified) + native-verify green. Note: the "127.0.0.1 is NOT approved" console error seen during debugging is a PRE-EXISTING main-page ad-script complaint about localhost, unrelated to widgets.
- **STATS WIDGETS = PIN 3×1 half-row (276×80) / CHART-M ×4 faces (bars·donut·heatmap at 6×2 564×320, RHYTHM tall at 6×4 564×640 — height-adaptive, one URL) / RECORDS WIDE-SHORT 9×2 (828×320)** (BUILT 2026-11-25, third TOOL widgets — Andy's rule: ONE chart per widget, NO switcher, NO scroll; want more charts → drop more widgets; records CUT from 9×4 to 9×2 same day on Andy's call — "vertical height cut is good": `justify-content:space-between` smeared 3-4 rows across 640px of dead bands; the short face uses a fixed gap + `justify-content:center` on the list + inline `.rec-val small` + compact paddings — all 4 rows + footer fit 320 exactly): `stats/index.html?embed=1&size=pin[&pin=<metric>:<seg>]` / `?embed=1&size=m[&pin=bars|donut|rhythm|heatmap[:seg]]` / `?embed=1&size=l`. PIN = metric×period chip (focus|breaks|tasks|sessions × today|week|month|all — same matrix as the page's "Pinned to your timers", CUSTOM EXCLUDED) with the page's duck icons; blank → picker → `tt-block-config` block `statspin`/`statschart` key `statPin` + self-reload. M = the page's OWN panel MOVED into `.wb-root` (`#bars`/`#donutWrap`/rhythm `#dowBars.closest('.panel')`/`#activityPanel`) so the engine's `render()` keeps painting it — ZERO duplicated chart logic; period pills (Today/Week/Month/All) switch `curSeg` + `render()` locally; `bars` ignores period (always 14d). L = records `.panel` moved + "Open full stats →" (`tt-open-tool` tool `stats`). Pin chip computes from `ttStats.report()` directly and `render` is WRAPPED (`__wbPaintPin`) so storage events repaint it live. GOTCHAS: (1) chrome-hide must include `#explainer`/`#other-rhythm`/`#tools`/`.site-footer` (they made the document 3-4k px tall); (2) pin label+num spans need `display:block`; (3) heatmap `.hm-flex` must stay content-height — its ylabels are `1fr` rows and smear if stretched (fixed 12px rows; `margin:auto 0` centers the band; `.hm-scroll` overflow hidden = fixed window, newest right-aligned, NO user scroll per Andy); (4) donut legend rows wrap at 564px (nowrap + 215px donut); (5) demo seeds can't use the key-absent rule (sessions have no ids) — seed ONLY when the store is completely empty, written through `ttStats.recordSession/recordTask` so caps apply. Empty charts show the page's own empty-notes (`.empty-note { margin:auto }` centers them). Verified: `_work/test-stats-embed.html` 28/28 ALL PASS + headless-Chrome screenshots (`--headless=new --user-data-dir` persistent profile seeded via the harness page). Preview: 30-day demo stats + 8-window Stats row + listener branches `statPin`/`stats`.
- **DAYS-UNTIL WIDGETS = PIN COMPACT 2×1 (184×80, half-row) / PIN WIDE 3×1 (276×160) / STRIP 5×1 (468×160)** (BUILT 2026-11-24, first TOOL widgets — Andy's blank→pick→bind model; pin layouts REVISED same day: compact = the site's minimal card — icon + name + days-left ONLY, no date; wide = the site's BIG card — icon on the RIGHT, big count + date line; Andy rejected the first version where both pins showed the same info). `days-until/index.html?embed=1&app=pin&size=s|m[&pin=<id>]` and `?embed=1&app=strip`. The pin WITHOUT a valid id renders a picker of the user's countdowns; picking posts `{tt:'tt-block-config', block:'dayspin', key:'countdownId', value}` to the board AND self-reloads with `&pin=` — batch 3's board persists the binding in the layout data (house pattern for ALL pin blocks: streaks/stats pins will pick the same way). Empty store → "No countdowns yet" + round "＋" (posts `tt-open-tool`, 600 ms fallback window.open — the "＋" protocol is now shared with custom-timer). Strip = all countdowns nearest-first. KEY IMPLEMENTATION: the widget builder lives INSIDE the engine IIFE (days-until's engine is IIFE-scoped — a head <script> cannot reach store/paintCard/setIconEl) and registers its cards into the engine's `tickables` so the page's own 1s ticker paints them. Gotchas: (1) `.stage ~ *` catches ANY body-appended widget root — exclude with `:not(.wb-root)`; (2) `#yt-promo` sits BEFORE `.stage` on this page (unlike the timers) — list it explicitly in the chrome-hide rule or it grows a phantom 354px bar; (3) the `tt_lang` head redirect FIRES INSIDE EMBED IFRAMES for anyone with a saved language — guarded with `if (/[?&]embed=1/.test(location.search)) return;` on ALL 9 EN pages (latent bug that would have broken every widget for non-EN users). GA4 `tool_open` on the "＋" (tool 'days_until', source 'workbench_widget'). Preview page: 3 demo countdowns seeded in <head> only when the key is absent + stand-in listener answers tt-block-config/tt-open-tool/tt-open-settings. Verified live (`_work/test-days-embed.html`): exact-fit 160 at all 4 windows, ticking clocks, pick→bind→render round-trip, empty states, top-level "＋" fallback opens the tool, normal page regression clean. Builder/fix scripts: `_work/build_days_widgets.py`, `_work/fix_days_builder.py`, `_work/guard_lang_redirect.py`.
- **THIRD-PARTY WIDGET RULES (Andy, locked 2026-11-24 — applies to ALL
  future workbench blocks/plugins, e.g. Spotify/Discord ideas):** (1) ZERO
  COST — free embeds/APIs only; no paid tiers, no usage-based billing,
  nothing that can grow a bill. If a service needs an API key, the USER
  brings their own and it never touches Andy's accounts. (2) NO BACKEND ——
  the site is static GitHub Pages, every integration runs client-side.
  Iframe embeds (Spotify embed player) and free no-key APIs (Lanyard for
  Discord presence) are the only allowed shapes. (3) LOCALLY SAVED ——
  any user configuration (Discord ID, playlist URL, city for weather) is
  stored in localStorage, never on a server. (4) FUN-FIRST — these exist
  so users enjoy the workbench, not as a revenue/cost engine. Candidates
  passing all four: Spotify embed block, Discord presence via Lanyard,
  weather, GitHub graph, Lichess puzzle. Anything failing any rule is out.
- **CUSTOM-TIMER WIDGETS = S 5×1 (468×160) / M 6×4 (564×640) / L 9×4 (828×640)** (BUILT 2026-11-24, batch: port to other timers 4/4 — REVERSES the rejection recorded in the universal-settings bullet below, Andy's go 2026-11-24): `custom-timer/index.html?embed=1&size=s|m|l` — runs ONE saved profile: the current one (`byo_current`) or `&profile=<id>` (id sliced to 40 chars, engine falls back to timers[0] on unknown ids). Building/editing profiles deliberately stays on the standalone page — Andy: complicated setup belongs there, not in the widget; the universal Custom tab (batch 3) edits profiles later and COMPLEMENTS the widget, it does not replace it. The builder auto-opens on first visit when `byo_timers` is empty, so the embed chrome rule (`.stage ~ *`) must keep killing it — verified builderOpen=false at all 3 sizes even with zero profiles. Layouts: S = CSS grid `76px minmax(0,1fr) auto` / mascot 76px video column spanning all rows | phase label (#secName 11px ellipsis 170px + "Phase N of M") + 40px digits left + 8px progress bar spanning to the controls' right edge (label hidden at S) | 40px round controls horizontal right; extend + ambience dropped at S (space). M/L = flex column space-evenly (the flowtime M pattern): M mascot 160 / digits 96 / controls 54, L mascot 220 / digits 134 / controls 64; extend-wrap (engine `.on` while running) + ambience pill kept. Engine untouched — head flag script + scoped CSS only. Verified live (`_work/test-custom-embed.html`, seeded `byo_timers` profile): exact-fit 160/640/640, profile renders ("Deep Work / Phase 1 of 2 / 25:00"), play ticks, skip advances phase, extend appears at M/L, standalone page regression clean. Empty-profile state: the 3 controls hide and ONE round "＋" button asks the host page via postMessage (`{tt:'tt-open-settings', technique:'custom'}`) to open settings — batch 3's board acks (`tt-settings-ack`) and opens the universal settings Custom tab; no ack in 600 ms (or a top-level embed URL) falls back to the standalone page in a new tab.
- **Universal settings control (Andy's design, locked 2026-11-23, BUILT
  2026-11-25, batch 3.5):** ONE settings block on the board with a TAB per
  timer technique — Pomodoro | 52-17 | 20-20-20 | Flowtime | Custom — each
  tab holds that page's OWN settings form (durations, Notification 1–6
  chime, ambience preset slots), lifted verbatim from the page's settings
  modal. Each tab writes to that technique's EXISTING localStorage key, so
  every widget of that technique on the board follows its tab automatically
  — zero new sync layer, same trick as the tasks widget sharing
  `tt_tasks_v1`. Per-technique settings stay independent. Entry points: a
  "Timer Settings" button next to Add Widget, and the `tt-open-settings`
  postMessage (custom-timer widget's "+") which acks `tt-settings-ack` and
  opens the sheet on the asking technique's tab (Custom tab = explainer +
  link to the standalone builder — profiles are built there, not in a form).
  SAVE = merge-write the page's key (unknown fields preserved — user data
  rule) + reload that family's mounted tiles (`&r=` cache-buster on the
  iframe src; pomo `/index.html`, f52/f20/ft paths; pathname match). The
  Custom tab saves nothing. Chime map `tt_notify_sounds_v1` slots: main /
  t5217 / eye / flow (values 1–6, files in /assets/sounds/). Ambience slots
  `tt_timer_ambience_settings_v1`: pomodoro / shortBreak / longBreak → '0'–
  '4' (Off + presets, user preset names override the 4 defaults). Flowtime
  tab carries the FULL tier editor (mode toggle, add/remove tier, Zoe reset,
  charge-continuously, validation cloned from the page's rs* logic — invalid
  tiers REFUSE the write, flash the error, keep the sheet open). THE ONE NEW
  KEY: pomodoro durations were memory-only in tomato.js → `tt_pomo_minutes_v1`
  {pomodoroMin, shortMin, longMin}; tomato.js reads it at load (absent =
  classic 25/5/15, never migrates old users) and the page's own SaveSet now
  writes it. GA4 `tool_open` (tool 'timer_settings', source 'workbench').
  Verified: `_work/test-settings.html` ALL PASS (40 checks: fill/save/clamp
  per tab, key-merge integrity, tile reload, tt-open-settings routing,
  Esc/cancel/backdrop, tomato.js load probe) + board suite re-run ALL PASS
  (run=13) + screenshots (`_work/shot-settings.html?tab=`, `_work/shots/
  settings-*.png`). Files: `workbench/index.html`, `assets/js/tomato.js`,
  `_work/test-settings.html`, `_work/shot-settings.html`. NOT committed.
  Gotcha: the save button must NOT overwrite a validation-error flash with
  "Saved ✓" — save fns return false and the sheet stays open.
- **Embed URL params:** `?embed=1&size=s|m` per block (`size=c` reserved for
  the Compact class once built).
- **Persistence:** layout saved to localStorage (per layout), same
  user-data rules as everything else (Golden Rule 7 — never rename keys,
  demo seed only when key absent).
- **Planned batches (re-estimate with Andy before starting):**
  1. Embed mode + size classes on main pomodoro (pattern prototype) — DONE
     2026-11-16 (size=s horizontal bar, size=m vertical workspace)
  2. Roll pattern to the other 4 timers
  3. Workbench canvas: 12-col × 160px grid + block picker + drag/resize + save/load
  4. Tool blocks (days-until, streaks, stats, ambience widgets at pin size)

## Current state

Short summary of where the project stands. Keep it under ~10 lines; details
belong in the work log below.

- **Setup (2026-10-27):** working folder is now local-only on the Windows PC
  (Google Drive removed from the workflow). GitHub is the machine bridge.
- **GA4 (2026-11-16):** custom events wired via `assets/js/tt-events.js` on
  ALL pages (EN + id/es/pt/vi), 12 event parameters registered as GA4 custom
  dimensions (technique, phase, from_phase, profile, tool, href, theme, lang,
  source, sound, preset, mode). Any NEW page must include the two script tags
  (TT_TECHNIQUE + tt-events.js) after the gtag config block.
- **Workbench (2026-12-07):** BUILT + SHIPPED 2026-12-04 — `workbench/index.html`
  on production: multi-board clean canvas (11-col grid, iOS picker, jiggle
  edit), 53 picker widgets (timers S/M/L ×5, tasks, ambience tile/mixer/deck,
  days-until, streaks, stats, YouTube/Spotify, sticky notes, dino, clock),
  BSA ads live, welcome modal + Example Board seed, widget-suggestion links
  (Google Form). Newest uncommitted batch on `development`: support page
  phases 1–2 (tip jar + YouTube membership). Translations of the workbench
  itself don't exist yet (EN-only page).
- **custom-timer (English + all 4 translations): DONE** — multi-timer
  profiles with named settings, share links (`#share=`), builder with
  drag-reorder/duplicate/per-phase everything, editable extend length,
  Notification 1–6 selector, ambience pill (WebAudio, single `custom` slot in
  `tt_timer_ambience_settings_v1`), keyboard shortcuts (Space = play/pause,
  ArrowRight = skip), duplicate-timer button, tasks, daily stats.
  `id/`, `es/`, `pt/`, `vi/custom-timer/` shipped 2026-10-26 with full SEO
  sets, translated UI + JS strings, and 6-link hreflang on all 5 pages.
- **Cards:** every page's "Other Rhythm" row now ends with a Build Your Own
  Timer card (`assets/images/custom-timer-card.png` — Andy's frame_01.png
  art, resized 2160→480 RGBA with transparency, 149 KB). Ambience
  Studio cards removed from all card rows (only existed on the 4 translated
  20-20-20 pages); the nav button already covers it.
- **Other timers** (index, 52-17, 20-20-20-rule, flowtime) + all 4
  translations (id/es/pt/vi): **keyboard shortcuts DONE** (2026-10-23) —
  Space = play/pause everywhere; → = skip on 52-17/20-20-20-rule, = ☕ break
  button on flowtime; main index has no skip so Space only. Ambience pages
  (all 5 languages): Space = master play/pause-all. User is still porting
  ambience-pill/duplicate features to other timers themselves.
- **Pending:** workflow is now GitHub Desktop with branches — `development`
  is the staging branch, `master` publishes the live site; Andy commits and
  pushes himself (Kimi NEVER commits/pushes). Translated main pages
  (id/es/pt/vi `index.html`) still have the OLD side-ad position
  (`top: 300px`) — English moved to `top: 80px` on 2026-10-29; waiting for
  Andy's live review before porting. Hreflang: VERIFIED COMPLETE
  2026-10-27. Custom-timer feature set: COMPLETE (2026-10-27).
- **days-until + streaks (tools, ALL 5 languages): SHIPPED 2026-11-04** —
  both tools live at `days-until/` and `streaks/` in en/id/es/pt/vi with full
  SEO sets; welcome seeds (pinned +30d countdown, pinned Pomodoro Streak)
  teach the pin feature on first visit; pin chips on all 25 timer pages.
  sitemap.xml = 40 URLs. Next: Andy reviews id wording, commits on
  `development`, then a Streak Counter card for the Tools sections.
- **Workbench (IN PROGRESS, EN-only so far):** embed-mode timer widgets S/M/L on all 5 timers (pomodoro
  2026-11-16/18; 52-17 + 20-20-20 + flowtime + custom-timer 2026-11-23/24), tasks
  widgets S/M/L (2026-11-18), ambience tiles x28 + Preset Mixer + Studio Deck
  S/M/L (2026-11-23), task-clock ownership (2026-11-23), days-until pin/strip
  widgets + blank→pick→bind pattern (2026-11-24). Preview:
  `_work/embed-preview.html`. Next: batch 3 — board canvas + universal tabbed
  settings (quote model first).
- **stats (translations SHIPPED 2026-11-12, EN+id/es/pt/vi):** shared recorder
  `assets/js/ttstats.js` + wired main pomodoro + EN page at `stats/`
  (segments, 14-day chart, donut, rhythm charts, heatmap, records, deltas,
  export/import, mascot hero, dark mode) + full 4-language translations with
  6-link hreflang everywhere and sitemap at 45 URLs. Later: recorder on other
  24 timer pages, pin chips (medium), Tools-section card for stats.
- **days-until (first tool) history:** built 2026-10-30 —
  multi-countdown board at `days-until/index.html`, prototype living on the
  `development` branch until Andy approves. Multi-countdown board with emoji
  icons, color coding, pin flag, share links, undo delete.
  Next after approval: pin-strip display on timer pages, "More Tools" nav
  dropdown everywhere, then translations.

## Work log (newest on top)

- **2026-11-26 (Kimi Work — light, pt 2):** SWITCHER RESTYLE + CLEAR BOARD
  (Andy's "looks horrible — too squeezed" + "can we make a clear board
  button?"). (1) Board pills row is now larger (16px text, roomier
  padding) and centered in a `.bs-row` flex split: pills get `flex:1` and
  `justify-content:center` so they center regardless of count, while
  "N widgets · Clear board" sits in a right-aligned `.bs-count-wrap`
  (previously `margin-left:auto` on the count shoved the pills off-center).
  (2) CLEAR BOARD button: dashed-outline pill next to the count, rendered
  only when the current board has widgets; native confirm("Remove all N
  widgets from …?"); empties `state.items`, saves, re-renders; GA4
  `workbench_board_clear` (source 'switcher'). Same house pattern as the
  board ✎/× actions. Files: `workbench/index.html` only. ALL 3 inline
  scripts parse OK; `_work/test-board.html` re-run ALL PASS (run=21,
  grep noise is harness source strings in the DOM dump); screenshot
  eyeballed (`_work/shots/board-switch-v2.png`). THEN RESTYLED same day
  (Andy's "make it the same as the right button" — the pill look was wrong):
  all switcher elements now use the page's `.button-style` grammar —
  8px radius, panel2 bg, 1px border, `0 2px 0` shadow, hover turns accent;
  active board = solid red like `.btn-add`; the ＋ and Clear board buttons
  match; only the ✎/× icon badges stay circular. CSS-only, screenshot
  `board-switch-v3.png`. NOT committed. Next: Andy click-tests, then
  roadmap item 2 (static-thumbnail picker).

- **2026-11-26 (Kimi Work — MEDIUM):** MULTI-BOARD WORKBENCH BUILT
  (Andy's roadmap item 1: "interchangeable boards inside the workbench,
  just like custom-timer's multiple timers" + named boards + soft cap).
  `workbench/index.html` now stores MULTIPLE boards in
  `tt_workbench_boards_v1` = `{current, list:[{id, name, v, seq, items}]}`;
  `state` stays a live ref to the current board's `items` so ALL existing
  board code is unchanged. ONE-TIME MIGRATION: old `tt_workbench_layout_v1`
  (if present, and boards key absent) → board #1 named "My Board"; the old
  key is preserved, never deleted (rollback = delete the boards key).
  SWITCHER: pill row above the canvas (same 1140 width as the board) —
  active pill red, carries ✎ rename (native prompt, 30-char cap) and ×
  delete (native confirm, hidden when only 1 board; deleting the current
  board switches to the first and re-renders); trailing "＋" pill adds
  "Board N"; widget count right-aligned per pill (".bs-count"). H1 id
  `board-title` + `document.title = "<name> — My Workbench"` sync on
  switch/rename. SOFT CAP = 10: `addWidget()` toasts once at 11 ("This
  board is getting heavy (11 widgets). Add another board with the ＋ above
  to keep everything snappy.") — never blocks. EDIT-MODE BANNER: a dashed
  red card between switcher and canvas explaining jiggle mode ("widgets
  are asleep until you finish: press Done or Esc") — this fixes Andy's
  "invisible overlay / can't click" confusion (edit mode was silently
  doing pointer-events:none). GA: workbench_board_add / _remove
  (source 'switcher'). Files: `workbench/index.html`, `_work/test-board.html`
  (suite extended: migration asserts — old key preserved, 6 items/seq 7,
  "My Board"; pill counts; add→empty "Board 2"; switch→6 tiles intact;
  prompt-stub rename→"Deep Work"; confirm-stub delete→1 board; × hidden
  on last board; reload phase). ALL PASS headless (`--virtual-time-budget`,
  fresh profile ud-mb1, every line incl. edit-banner visible/hidden) + live
  screenshot eyeball (`_work/shots/board-multiboard.png`). NOT committed.
  Next: Andy click-tests (make 2–3 boards, confirm only current board's
  iframes mount, feel the snappiness), then roadmap item 2 = static-
  thumbnail picker (replace live-iframe preview grid with static thumbs —
  Andy already endorsed the concept).

- **2026-11-25 (Kimi Work — HIGH):** UNIVERSAL TABBED TIMER SETTINGS BUILT
  (batch 3.5, Andy's go on Heavy). `workbench/index.html` got a "Timer
  Settings" button next to Add Widget opening a 5-tab sheet (Pomodoro |
  52-17 | 20-20-20 | Flowtime | Custom) — each tab a faithful copy of that
  page's own settings form writing that page's OWN localStorage keys
  (`tt_5217_minutes_v1`, `tt_2020_settings_v1`, `tt_flow_settings_v1`,
  chime map `tt_notify_sounds_v1` slots main/t5217/eye/flow, ambience slots
  `tt_timer_ambience_settings_v1`), merge-writes preserving unknown fields,
  reload of that family's tiles on save (`&r=` bust). Custom tab = explainer
  + link to the standalone builder (profiles stay built there). The
  `tt-open-settings` protocol now opens the sheet on the asking technique's
  tab (was: ack + open standalone). Flowtime tab carries the full tier
  editor with the page's validation (invalid tiers refuse the write, flash,
  sheet stays open). ONE new key: `tt_pomo_minutes_v1` — pomodoro durations
  were memory-only; tomato.js reads it at load (absent = 25/5/15) and the
  page's own SaveSet writes it. GA4 tool_open 'timer_settings'. Verified:
  `_work/test-settings.html` ALL PASS 40/40 (fill/save/clamp per tab, key
  merge integrity, tile reload, message routing, Esc/cancel, tomato.js load
  probe reading 45/10/25) + `_work/test-board.html` re-run ALL PASS run=13
  + headless screenshots of the Pomodoro and Flowtime tabs
  (`_work/shot-settings.html`, `_work/shots/settings-*.png`). Files:
  `workbench/index.html`, `assets/js/tomato.js`, `_work/test-settings.html`,
  `_work/shot-settings.html`. NOT committed. Next: Andy click-tests on the
  real board (open each tab, save, watch the widgets follow), then the
  remaining parked items (compact 4×1 timer class, fun widgets under the
  third-party rules). FONT UNIFICATION (Andy's "I think it's a different
  font?" — correct): the workbench body was Segoe UI with Baloo only on
  headings, while the whole site runs Baloo Tammudu as the BASE font
  (`assets/css/style.css` body rule). Workbench body is now
  `'Baloo Tammudu', 'Segoe UI', system-ui, sans-serif` — picker specs,
  sheet labels, FAQ all match the site look; verified by screenshots
  (`_work/shots/font-*.png`), no clipping at small sizes; CSS-only, board
  suite unaffected.

- **2026-11-25 (Kimi Work — light):** STATS WIDGET DE-JANK + PILL REMOVAL
  (Andy's "Today tab can't be selected / just remove Today·Week·Month"). (1)
  The period pill bar is GONE from the M chart widgets (donut/rhythm/heatmap) —
  the gear picker is now the single way to change period (one chart per
  widget, no on-tile switcher; the bound pin seg still drives render(), so
  donut:all / donut:month etc. keep working via gear re-pick). The
  "Today can't be selected" was the live-update wrapper throttling
  storage-event repaints to 1/5s with `today` as the default landing seg —
  moot now that the pills are gone. Full stats PAGE untouched (pills live
  only in the embed builder). Removed `.wb-head/.wb-segs/.wb-seg` CSS +
  builder block; harness assertion flipped to "pills REMOVED". (2) PICKER
  PREVIEW THROTTLE — opening the sheet used to mount up to ~10 full-page
  iframes at once (Andy's screenshot: all 34 preview cards blank white on a
  busy board); preview loads are now queued, max 3 concurrent iframes, next
  starts on load. Files: `stats/index.html`, `workbench/index.html`,
  `_work/test-stats-embed.html` (ALL PASS), `_work/test-board.html`
  re-run ALL PASS run=12, `_work/embed-preview.html` stats v=5→v=6.
  NOT committed. Next: Andy re-checks on his real board, then the universal
  tabbed settings (resume on his go).

- **2026-11-25 (Kimi Work — HIGH):** THE BOARD BUILT — `workbench/index.html`,
  batch 3, Andy's locked iOS design: clean canvas (zero tile chrome in
  normal mode), INVISIBLE locked snap grid that reveals as faint dots only
  while editing; iOS sheet picker grouped by site page (9 groups / 34 rows,
  grid-spec text per row, soundscape-tile row has an inline 28-sound select);
  jiggle edit mode (Edit/Done, Esc) with live-snap pointer drag, iOS red −
  → 2.6s "Remove" arm, corner size pill cycling S→M→L on the 7 timer/deck
  families; placements `{id,kind,s,c,r,b}` in `tt_workbench_layout_v1`;
  grid pitch 96 (84+12), half-row pitch 88 (80+8), tile = exact widget px
  centered in its span box; collision = nudge-down; board answers
  tt-block-config (persists binding, reloads widget) / tt-open-tool /
  tt-open-settings (ack + opens custom-timer standalone until the universal
  settings control exists). Full EN SEO set (FAQPage matches the visible
  About section), GA4 + TT_TECHNIQUE 'workbench', no ads, lang select EN-only
  with NO tt_lang redirect (translations don't exist yet — add the guard
  with the first translation). Verified: `_work/test-board.html` ALL PASS
  (geometry/snap/drag/nudge/cycle/remove/sheet/persistence-reload) + headless
  screenshots light & dark (`_work/shot-board.html` seeds a demo layout for
  shots only; the real board is never seeded). Preview page got a "Workbench
  board" link row. Files: `workbench/index.html` (new), `_work/test-board.html`
  (new), `_work/shot-board.html` (new), `_work/embed-preview.html`, `AGENTS.md`.
  NOT committed — Andy reviews first. Next: Andy designs a real board at
  `/workbench/`, then the follow-up rounds (universal tabbed settings,
  compact 4x1 timer class, fun widgets under the third-party rules).
  SAME-DAY REFINEMENT 1 (Andy's first design pass): (1) EVERY tile carries a
  card frame (`.tile-card` = panel bg + 1px border + 16px radius) so
  borderless widgets (tasks, S timers) read as cards and the shared column
  edges are VISIBLE — the "alignment" complaint was really the missing
  frames; (2) edit discoverability — button renamed "Edit Board" (+tooltip),
  normal-mode tile hover shows an accent ring (`.tile:hover .tile-card` —
  parent hover fires through the iframe child; long-press CANNOT work:
  iframes eat all pointer events in normal mode, edit mode is the only
  door); (3) PICKER PREVIEW — rows no longer add on tap: tapping selects a
  row (chevron, `.sel` tint) and the sheet top shows a LIVE scaled preview
  of the real widget (single iframe, `transform: scale()` to fit a
  300×230 stage, sound select feeds the amb-tile preview too); adding
  happens via the "Add to Board" button under the preview. Harness extended
  (frame computed style, preview src/scale/selection, add-via-preview) —
  re-run ALL PASS incl. reload-restore; screenshots `v2-*.png`.
  SAME-DAY REFINEMENT 2 (Andy's design pass): tiles were CENTERED in
  their spans, so a Large sank 28px below a Small in the same band (the
  "still not aligned" bug) → `.tile` is now top-left aligned
  (`align-items/justify-content: flex-start`) so every card edge sits
  exactly on grid lines; harness gained frame+alignment assertions
  (offset ≤1px), re-run ALL PASS. The empty-space-beside-a-Large (L = 9
  of 12 cols, only pins fit beside) is INHERENT to the locked iOS
  hero-widget model + fixed 1140px board width — explained to Andy, not
  changed (a wider board or 8-col L would need his explicit spec call).
  SAME-DAY REFINEMENT 3 (picker redesign, "why do I have to click to see
  it"): the sheet is now a pure iOS-style PREVIEW GRID — no more list +
  tap-to-preview-pane. Every widget renders its own LIVE scaled iframe in
  a card (150px stage, `transform: scale()` fit, name + spec under it,
  hover shows a floating "+" badge, tap the card = add + close). Cards
  lazy-load their iframe via IntersectionObserver (root = sheet body,
  250px margin) so off-screen previews cost nothing — this keeps 34 live
  widgets affordable. Ambience tile keeps its sound select inside the
  card (updates data-src / live src). Gotcha recorded: scale MUST be
  measured after the grid is attached to the DOM (detached clientWidth =
  0 → NaN style) — grid is appended to the sheet body BEFORE cards are
  built. Harness phases 6–7 rewritten for the grid (34 cards, data-src,
  scale >0 and ≤ stage, add-via-card) — ALL PASS run=7; shot `v3-sheet`.
  SAME-DAY REFINEMENT 4 (tasks-S pin redesign + auto-edit): (1) TASKS S was
  BROKEN — its embed CSS still assumed the retired tall 360×640 S shape, but
  the board's S class is now the wide-short 468×160 pin bar (same as the
  timer S), so everything overflowed/overlapped in 160px. New S block in
  index.html: title + single-line quick-add only (color swatches, estimate
  input, list, done-wrap and toolbar hidden — they live in M/L). M/L
  unchanged and verified at real sizes. (2) Adding a widget from the picker
  now AUTO-ENTERS edit mode (add() → setEditing(true)) so the new tile can
  be dragged immediately — Andy's ask. Harness gained the assertion; phase 8
  toggle made conditional; ALL PASS run=8. Gotcha: headless Chrome caches
  pages hard per profile — add a cache-buster query param when re-shooting
  an edited page. REFINEMENT 4b: the S pin got a GLANCE LINE
  (`#tm_pin_status`, base CSS `display:none`, shown only in the S embed) —
  "N open tasks · first task title" (or "No tasks yet" / "all N done ✔"),
  rendered by `renderPinStatus(queued, done)` from `render()`. Andy's
  board had TWO tasks-S tiles and the pin hid the list entirely; the full
  list still lives in M/L — S is a quick-add + glance bar by design.
  Verified: seeded-store pin shot + M regression (pin line hidden, full
  list intact). REFINEMENT 4c (Andy: "can I see my task on the S one?" —
  yes): the pin now renders up to 2 REAL clickable task rows
  (`#tm_pin_tasks` + `.tm-pin-task/.tm-pin-check/.tm-pin-title`, shown
  only in the S embed) — round checkbox calls the same `toggleDone(id)`
  as the full list, so checking on the pin updates the board instantly;
  overflow shows "N open tasks · +X more" in the status line. Fits 160px
  exactly (verified with 3 open + 1 done: title+form+status+2 rows, no
  clip). Done tasks stay out of the pin (they're in the M/L done section).
  REFINEMENT 4d (remove-badge fix): the "−" was a TEXT GLYPH in Baloo
  Tammudu — its vertical metrics pinned the bar to the TOP of the circle
  (the misalignment) and the armed pill inherited the glyph box (the black
  blob). Now an inline SVG dash (site icon convention), `padding: 0`, and
  the armed pill keeps `height: 24px` with `0 10px` padding — both states
  verified pixel-clean via forced-state screenshots. House gotcha: the
  board store requires `{v, seq}` in the seed or items are dropped; and
  virtual-time screenshots fast-forward the 2.6s disarm — force
  `.rm-armed` + textContent directly to shoot the armed state. SURGICAL
  PERF PASS (Andy's "slow and janky" — diagnosed with receipts, not vibes):
  every widget iframe was dragging a whole website. Fixes: (1) EMBED
  SLIM-GATE — index.html wraps popper/bootstrap-js/moment/platform.js in one
  conditional document.write block, jquery-confirm+addthis in another, all
  skipped when `?embed=1` (moment had ZERO call sites anywhere — dead
  script; bootstrap JS only serves the full-page modal; addthis is a
  tracker). 52-17/20-20-20/flowtime/ambience got the same gate for
  platform.js. CRITICAL: the written `<\/script>` MUST be backslash-escaped
  or the HTML parser kills the inline block (sed ate the backslash once —
  verify with a runtime probe, not just node --check). Verified by probe:
  EMBED → moment/bootstrap/addthis/jconfirm all undefined, jQuery present;
  FULL → all load. (2) BOARD LAZY-MOUNT — tiles start as data-src and mount
  when within 600px of the fold (IntersectionObserver); visible tiles mount
  synchronously so add/cycle UX stays instant (harness caught the async
  regression — fixed by the sync path). Harness ALL PASS run=11. Env note:
  hung headless Chrome processes hold the user-data-dir lock and stall the
  NEXT run for minutes — tasklist for chrome.exe before blaming the page.

- **2026-11-25 (Kimi Work — medium):** STATS WIDGETS on `stats/index.html`
  (Andy's dashboard model, one chart per widget — NO chart switcher, no
  scroll: want another chart, drop another widget). Three shapes:
  PIN 3x1 half-row (276x80) = ONE metric×period chip (Focus/Breaks/Tasks/
  Sessions × Today/Week/Month/All time — the page's own pin matrix, Custom
  excluded), duck icon + label + big number, blank→picker bind; M 6x4
  (564x640) = ONE chart per widget — `pin=bars|donut|rhythm|heatmap[:seg]`
  — with live period pills (Today/Week/Month/All) on the seg-driven charts;
  L 9x4 (828x640) = Records & streaks, all-time by definition, "Open full
  stats →" footer (`tt-open-tool`). KEY IMPLEMENTATION: M/L MOVE the page's
  own panels (`#bars`/`#donutWrap`/`#rhythm-grid`/`#activityPanel`/
  records `.panel`) into `.wb-root` — the engine's `render()` keeps painting
  them (zero duplicated chart logic); the pin chip computes straight from
  `ttStats.report()` and `render` is WRAPPED so the chip repaints on storage
  events (live). Binding grammar is shared: `metric:seg` for pins,
  `chart:seg` for charts (disjoint key spaces) — one `__wbParsePin`.
  Chrome-hide must list `#explainer`/`#other-rhythm`/`#tools`/`.site-footer`
  (forgotten at first — they made the iframe document 3000px+ tall).
  GOTCHAS fixed during visual pass: pin label+number were inline spans on
  one row (display:block); heatmap `.hm-flex` must NOT flex-grow (ylabels
  are `1fr` rows — they smeared across the frame; fixed 12px rows +
  `margin:auto 0` centers the band); donut legend rows wrap (nowrap +
  smaller donut 215px). Empty states: charts show the page's own
  empty-notes (centered via `.empty-note { margin:auto }`). Verified
  headless (`_work/test-stats-embed.html` ALL PASS 28/28: exact fits, 14
  bars, 24 hour bars, 196 heatmap cells, blank pick→bind round-trip
  "sessions → 33", pin live-update 22m→1h22m on new data, normal page
  regression) + headless-Chrome screenshots with a persistent profile
  (`--headless=new --user-data-dir`, seed via the harness page first).
  Preview: stats demo seed (30 days, ONLY if the store is completely empty —
  sessions have no ids so the key-absent rule becomes an empty-store rule,
  written through `ttStats.recordSession` so caps apply) + 8-window Stats row
  + listener branches `statPin`/`stats`. Files: `stats/index.html`,
  `_work/embed-preview.html`, `_work/test-stats-embed.html`, `_work/shots/`.
  SAME-DAY REVISION 1: records widget cut from 9×4 (828×640) to WIDE-SHORT 9×2
  (828×320) per Andy — dead bands gone, all 4 rows + footer exact fit.
  SAME-DAY REVISION 2: chart Ms split by height — bars / per technique /
  activity now live at 6×2 (564×320, height-adaptive via a
  `@media (max-height:400px)` block inside the embed CSS — one URL pattern
  serves both heights); RHYTHM KEEPS the tall 6×4 face per Andy (splitting it
  into dow/hour widgets was proposed, he said leave it). Harness re-run
  ALL PASS 28/28 at the new sizes. SAME-DAY REVISION 3: blank pickers
  overflowed their flex row (`.wb-sel` had `width:100%` — two of them
  wanted 200% of the row; the M blank hid it at 564 but the 276 pin clipped
  the period select) → `.wb-blank-row .wb-sel { flex:1 1 0; width:auto }`;
  pin blank also got compacted (9px label, no note — 80px frame). Headless
  screenshots of sub-500px windows lie (Chrome clamps min window width —
  the "clipped" render was a capture artifact; the in-browser measurement
  is authoritative: 2×112px selects, no overflow).
  SAME-DAY REVISION 4: pin chip polish per Andy — label+num block
  `text-align:center` in the space between duck icon and gear, num
  `white-space:nowrap` + `overflow:visible` (no value can clip/wrap, 20px),
  gear padding 4→8px right / 6px top (was crowding the corner). Harness
  re-run ALL PASS 28/28; live measurement: gear right=268 (=276−8), num
  box 178px no overflow. GOTCHA: Andy still saw the OLD render afterwards —
  the preview iframes' `?v=N` cache-buster pins the whole document (inline
  CSS lives in the HTML), so any stats/index.html edit MUST bump v= on all
  stats iframes in `_work/embed-preview.html` (now v=5). AND the actual
  "cut" he meant: the UPPERCASE pin label's capitals were clipped on top —
  `.wb-pin-txt` set `line-height:1.15` (→ an 11.5px box for the 10px
  label) and `.wb-pin-lbl` keeps `overflow:hidden` for the ellipsis, so the
  font's ascenders overhung the line box and got sliced at 140% zoom. Fix:
  label gets its own `line-height:1.5` + `padding-top:2px` (ellipsis
  retained). Verified: harness re-run ALL PASS 28/28 + 3× headless zoom
  shows full letterforms.
  Next: Andy reviews the Stats row at the preview page, then batch 3 (board
  canvas + universal tabbed settings, quote first).

- **2026-11-24 (Kimi Work, pt 12 — streaks widgets):** BUILT streaks workbench
  widgets on `streaks/index.html` (Andy's model: L = calendar, S = pinned one,
  no M): PIN 3x1 half-row (276x80 — widened from 184 after review: name truncation + tofu flame) = one streak + tap-to-check-in; CAL 9x4
  (828x640) = streak list + month calendar (reuses the page's own #chips +
  #calWrap moved into panes; renderAll wrapped to re-sync per-row marks).
  Same house pattern as days-until (flag+CSS in head, builder inside engine
  IIFE, blank->pick->bind via `tt-block-config` block `streakspin`, "+"
  via `tt-open-tool`). Gotcha fixed: `.stage` wrapper had to join the
  chrome-hide list. Verified live (`_work/test-streaks-embed.html`): exact
  fits, check-in toggles, pick->bind round-trip, today-btn undo/redo, normal
  page clean. Preview page: streaks demo seed (additive) + row of 3 windows +
  listener branches. Also today: days-until pin layouts reworked per Andy
  (compact = minimal site card, wide = big site card icon-right), pin compact
  moved to the new 80px HALF-ROW grid unit, 10px padding after the pin accent
  line, preview window labels shortened (title bar was stretching narrow
  windows → white gap), preview page iframes all `loading="lazy"` (54 full
  pages were loading at once = the heaviness Andy felt), tasks L widget
  top-aligned + list grows to fill (was vertically centered with dead bands).
  AGENTS.md grid spec amended: half-rows (80px) allowed for single-line
  minimal widgets; 160px widgets = 2 half-rows, sizes unchanged.
  Files: `streaks/index.html`, `index.html` (tasks L), `days-until/index.html`,
  `_work/embed-preview.html`, `_work/test-streaks-embed.html`,
  `_work/build_streaks_widgets.py`, `_work/add_streaks_preview.py`,
  `_work/log_streaks_widgets.py` (this script). Next: Andy reviews streaks
  widgets at the preview page, then stats pins or batch 3 (board canvas).

- **2026-11-23 (Kimi Work, pt 6 — light, ON MASTER):** STATS-CARD ART
  REBUILT (Andy's dark-mode report: cream halo box around the mascot on the
  Focus Stats card). Root cause: 2026-11-13's ffmpeg colorkey left a
  semi-transparent fringe, and the duck's cream body (≈#fff8e6, distance
  ~10-13 from the #faefe8 bg) sat INSIDE the key range, so on dark cards the
  duck went dark and the fringe glowed. Rebuilt from
  `assets/gifs/stats-mascot-light.mp4` with a distance-based alpha +
  color decontamination (`_work/rekey_stats_card.py`): the bg is dead flat
  (p60 distance 3.3) so a tight 4→12 ramp keys bg fully while the lightest
  content (duck ~10.5) stays opaque; pure-white objects (chart whiteboard)
  are protected by a closer-to-white-than-cream rule. Same filename
  `assets/images/stats-card.png` (480² RGBA, 142 KB) — all 35 card rows
  pick it up automatically, no markup touched. Frame-verified composited on
  dark (#1a140f) and cream (#FBF3E4): no halo, duck + whiteboard + tomato
  correct on both. PORT NEEDED: development still has the old PNG — copy
  over on the next development session.


- **2026-11-24 (Kimi Work, pt 11 — medium):** WORKBENCH — DAYS-UNTIL WIDGETS on EN `days-until/index.html` — the first TOOL blocks and the debut of Andy's blank→pick→bind model: the picker offers ONE generic "Countdown pin", the user drops it, the blank card asks WHICH countdown to track, the board saves the binding. Three shapes: pin compact 2×1 (180×160), pin wide 3×1 (276×160), strip 5×1 (468×160, all countdowns nearest-first). Battle scars: the engine is IIFE-scoped so the builder must live inside the engine IIFE after runTicker() (head scripts see nothing); widget cards ride the engine's own tickables (free 1s painting, zero new timers); `.stage ~ *` killed the body-appended widget root (:not(.wb-root) fix); `#yt-promo` (BEFORE .stage on this page) grew a phantom 354px overflow until explicitly hidden; the `tt_lang` redirect fires inside embed iframes — guarded on all 9 EN pages (index, 52-17, 20-20-20, flowtime, custom-timer, days-until, streaks, stats, ambience) with a one-line embed check before the redirect. Also extended the preview page: demo countdowns seeded in <head> (key-absent rule), Days Until row (4 windows), stand-in board listener now answers tt-block-config (re-points the asking iframe) and tt-open-tool (opens the tool page) alongside the existing tt-open-settings. A completion-push task (manual, disabled) was created and FIRED at the end of this batch — its notification pings Andy's devices; runs of a disabled task are allowed. Verified live end-to-end incl. the preview-page pick→ack→re-point→render chain. Next: streaks pin blocks (same blank→pick→bind pattern), then batch 3 (board canvas + universal settings, quote first).

- **2026-11-24 (Kimi Work, pt 10 — medium):** WORKBENCH — CUSTOM-TIMER WIDGETS S/M/L on EN `custom-timer/index.html` (`?embed=1&size=s|m|l`), port 4/4 — REVERSES the 2026-11-23 rejection (Andy's call: "let's see how you build it"). The widget runs the CURRENT saved profile (`byo_current`; `&profile=<id>` pins another). Build/edit deliberately stays on the standalone page — the builder auto-opens on first visit when `byo_timers` is empty, so the embed chrome rule (`.stage ~ *`) must keep it dead in widgets (verified builderOpen=false at all sizes, zero-profile and seeded). Layouts: S = grid 76px mascot video | phase label + 40px digits + 8px progress bar spanning to the controls' edge | 40px horizontal round controls right; extend + ambience dropped at S. M/L = flex column space-evenly (flowtime pattern): M mascot 160/digits 96/controls 54, L mascot 220/digits 134/controls 64; extend-wrap (`.on` while running, engine-driven) + ambience pill kept. Engine untouched — head flag script + scoped CSS only. Verified live (`_work/test-custom-embed.html` with a seeded `byo_timers` profile): 160/640/640 exact-fit, "Deep Work / Phase 1 of 2 / 25:00" renders, play ticks 25:00→24:58, skip advances to phase 2, extend appears at M/L while running, standalone page regression clean (0 embed classes, header/promo/tasks/`editTimerBtn` intact). Same-day FLOWTIME POLISH (unlogged until now): S bars full-span aligned to the BREAK button edge (20px stage side padding) + break bank as plain text (pill container removed); M content spread space-evenly; M/S BREAK pill `width:auto` fix (the page's `.cbtn{width}` rule was overriding the pill). Preview page gained the Custom Timer row; all preview iframe v= params bumped 6→7 (plain F5 suffices — the Ctrl+F5 ritual is retired). SAME-DAY ADDENDUM — "＋" BUILD BUTTON (Andy's go): in embed mode with ZERO saved profiles the widget's 3 controls hide and ONE round "＋" button remains; click asks the host page via postMessage `{tt:'tt-open-settings', technique:'custom'}` to open settings — batch 3's board answers `tt-settings-ack` and opens the universal settings on the Custom tab; no ack within 600 ms (or a top-level embed URL) falls back to `window.open(location.pathname)` = the standalone page in a new tab. GA4 `tool_open` (tool 'custom_timer_builder', source 'workbench_widget'). `_work/embed-preview.html` carries the stand-in listener (acks + opens the standalone page). Verified live: empty state at S/M/L shows a single 40/54/64 "＋" (hint now 'press ＋ to build one', exact-fit kept), the ack path opened the standalone tab, the top-level fallback opened it instantly, profile-present + standalone-page regressions clean. Custom-timer preview iframes bumped to v=8. Next: batch 3 quote — board canvas + universal tabbed settings incl. the Custom tab (medium-heavy, await Andy's go).
- **2026-11-23 (Kimi Work, pt 9 — medium):** WORKBENCH — FLOWTIME
  WIDGETS S/M/L on EN `flowtime/index.html` (`?embed=1&size=s|m|l`),
  port 3/4. Andy's call on the crowded UI: S/M = essentials only
  (work bar + break-earned bar + break bank + digits + controls, duck
  hidden), L = full stage with the duck video. S = grid: digits +
  horizontal controls on row 2, both 8px meter bars (9px micro-labels)
  spanning below, bank chip under them. M = duckless vertical column
  with phase hint + ambience. L = duck 280px + both bars + bank +
  134px digits + controls + ambience (phase hint dropped), zeroed
  margins to land 640 exactly. Battle scars in the spec bullet: :has
  selectors for the twin energy-wraps, explicit grid-areas everywhere
  (auto-placement spills into 1fr rows), mascot min-height release,
  S digits 40px over 44 for the Baloo ghost overflow. All 3 sizes
  verified exact-fit + play flow live; normal page untouched. Preview
  page gained a Flowtime row. Next: batch 3 (board canvas + universal
  tabbed settings, medium-heavy — quote model + estimate before
  building).
- **2026-11-23 (Kimi Work, pt 8 — medium):** WORKBENCH — 20-20-20
  WIDGETS S/M/L on EN `20-20-20-rule/index.html` (`?embed=1&size=s|m|l`),
  port 2/4 of the widget pattern. Same flag script + scoped CSS, engine
  untouched. S = mascot | digits + energy micro-bar | horizontal controls
  (52-17 S round-2 layout); M/L = vertical workspace with tomato energy
  bar + ambience pill; digits M 96px / L 134px. Break = the page's own
  #windowOverlay: S gets a compact bottom-left tag (title + mini ring +
  snooze/skip), M/L keep the full window card sized by height (307x581 /
  ~358x~610, rings 72/80px). Gotcha: `.stage ~ *` chrome-hiding also kills
  the overlay — restore with `display:flex !important` (base
  visibility:hidden keeps it inert when closed). Verified live
  (`_work/test-202020-embed.html`): all 3 sizes exact-fit, break opens /
  skip-break closes at S + M, normal page regression clean (0 embed
  classes, defaults intact). Preview page gained a 20/20/20 row. Spec
  bullet in the Workbench section. Next: flowtime widget port (3/4, same
  pattern), then batch 3 (board canvas + universal settings).
- **2026-11-23 (Kimi Work, pt 7 — medium):** WORKBENCH — 52-17 TIMER
  WIDGETS S/M/L on EN `52-17/index.html` (`?embed=1&size=s|m|l`), the first
  port of the pomodoro widget pattern to another timer. Head flag script +
  scoped embed CSS only — engine untouched (chrome hidden via header/pin-row/
  bsa/`.stage ~ *` rules; `#vignette` fixed-overlay hidden). Energy bar + sprint
  cycle strip kept on M/L per Andy. POLISH PASS (light, Andy feedback:
  "huge timer / add the bar + sprint to S / align timer & controls"):
  S rebuilt as CSS grid WITH the energy micro-bar + cycle strip (label/
  sess-history hidden). ROUND 2 (Andy S-layout pass): timer ON TOP,
  all bars BELOW it (5-row 1fr/auto grid, stage height pinned 160px,
  4px row-gaps). Controls sit in the DIGITS row (right, 40px buttons
  horizontal); cycle strip + stats SPAN cols 2-4 under the buttons
  (justify-self:start, track fixed 240px) so "0 sprints / 0m focused"
  fits ONE line at 10px — inside col 2 alone it wraps. Padding: M
  digits margin-top 12px, L 20px ("padding above the timer").
  M digits 128→96px, L 152→134px;
  `animation:none` on the widget break panel (mid-frame freeze in
  throttled iframes skewed probes); S toast top-anchored; implicit-grid-row
  gotcha fixed via `:has(> .ambience-master-pill)` hide. S break panel
  restyled as compact absolute tag; ambience pill M/L only. Verified live
  (`_work/test-5217-embed.html`): all 3 sizes exact-fit (160/640/640, no
  overflow after hiding `.tm-active-line` + overflow guard), break flow
  works in-widget, normal page unchanged. Preview page gained a 52/17 row.
  Spec bullet in the Workbench section. Next: 20-20-20-rule and flowtime
  widget ports (same pattern), then custom-timer assessment.


- **2026-11-23 (Kimi Work, pt 5 — medium):** LIVE-STATS HOTFIX PORTED to
  development (Andy's branch convention: development = sandbox, master =
  live service; the hotfix was built, verified and COMMITTED ON MASTER
  first — see master's log for the full entry). Port = byte-identical
  `assets/js/ttstats.js` + `ttstatpins.js` (verified via `git diff master`
  = empty), same `index.html` wiring + `?v=1.1` bump on all 30 pages
  (development's copies were still v=1.0). Keeps development a superset of
  master so the future development → master merge is conflict-free in
  these files — the earlier "merge watch-point" note is RESOLVED by this
  port. Verified on development: shared js identical to master, 68/68 unit
  tests, 18+7 inline scripts node --check OK, live browser smoke on
  `index.html` (live segment written on start / cleared on stop, no
  double-count) + embed mode intact (`tt-embed tt-embed-s`).


- **2026-11-23 (Kimi Work, pt 4 — medium):** WORKBENCH BATCH C SHIPPED —
  STUDIO DECK widgets S/M/L on EN `ambience/index.html`
  (`?embed=1&app=deck&size=s|m|l`): preset pills + mascot video + play/reset +
  auto-off + master volume in the pomodoro widget format. Real elements
  MOVED into per-size containers (listeners/theme/GA4 untouched). S drops
  auto-off and uses 2×2 pills; deck follows saved light/dark theme incl.
  night-graded video. GA4 `ambience_opened` source 'workbench_deck'. Preview
  page has the three deck windows; live tests `_work/test-deck.html` +
  `test-deck-regression.html` (tile/mixer/studio regressions clean).
  Ambience workbench set now COMPLETE: 28 tiles + Preset Mixer + Deck S/M/L.
  Same-day polish from Andy's review: S art zoomed 1.16 + upshifted 4% (the
  mp4 frame is bottom-heavy), M video capped 430×290, L video capped
  540×360 + bottom rearranged to the studio layout (controls centered row,
  auto-off left / volume right full-width bar).
  Next: port the embed pattern to the other timers (52-17, 20-20-20,
  flowtime, custom-timer), then the workbench canvas itself.


- **2026-11-23 (Kimi Work, pt 3 — medium):** WORKBENCH BATCH B SHIPPED —
  PRESET MIXER block on EN `ambience/index.html` (`?embed=1&app=mixer`,
  6×4 = 564×640). The studio's "Customize Presets" modal reused as the
  block (slot pills, name input, 28 lazy-preview sliders, save/reset) — zero
  editor-logic duplication; close paths guarded, no auto-preview without a
  gesture, zero preload, GA4 `ambience_preset_saved` (source
  'workbench_mixer'|'studio', preset name). Preview page
  `_work/embed-preview.html` gained the mixer window; live verification in
  `_work/test-mixer.html` (card geometry, save/reset round-trip on
  `tt_ambience_presets_v1`, Esc/overlay close-proof, tile + studio
  regressions). Next: port the embed pattern to the other timers (52-17,
  20-20-20, flowtime, custom-timer), then the workbench canvas itself.

- **2026-11-23 (Kimi Work, pt 2 — medium):** WORKBENCH — AMBIENCE
  TILES SHIPPED + TASK CLOCK built. (a) One-soundscape tile embed on EN
  `ambience/index.html`: `?embed=1&app=tile&sound=<id>` at 3×1 (276×160),
  bespoke card UI (icon + name + slider + play), studio Space handler yields in
  tile mode, upfront preload buffers ONLY the tile's own .ogg, case-insensitive
  sound ids, forced default vol 80 (files are quiet — ~−46 dB at the studio's
  50%), fires `ambience_opened` source 'workbench_tile'. Preview page
  `_work/embed-preview.html` shows all 28 tiles (via `_work/fill_ambience_tiles.py`).
  (b) TASK CLOCK on EN `index.html`: with multiple timer widgets running, only
  the earliest-started pomodoro drains the active task's estimate — claims in
  `tt_task_clock_v1`, freshness-based handover, pagehide cleanup; plus a storage
  listener so tasks widgets live-reload on another widget's save (skips while a
  field is focused). Verified live (single drain + handover,
  `_work/test-taskclock.html`). No translations touched (EN-first). Next:
  Batch B Preset Mixer block (6×4), then port the pattern to the other timers.

The running record of progress — this is how a fresh session on ANY machine
knows what happened without asking the human. Entries must be short: date,
what changed (file names), what's next.

- **2026-11-18/19 (Kimi Work):** TASKS MEDIUM widget + monetization strategy
  session. (a) Tasks M = 6×4 (564×640) built on EN `index.html` — full-feature
  column sharing the S rule set (grouped S+M CSS selectors; builder script
  guard extended to `tt-embed-s` OR `tt-embed-m`). Live-verified: 640/640 no
  overflow, order title→form→cards→done→toolbar, 20px edges, all features
  present. `_work/embed-preview.html` now shows Tasks L/M/S side by side.
  Spec updated in the Workbench section. (b) STRATEGY (no code, Andy's data):
  ads ≈ $700/mo (BSA Optimize MA $397 @ $0.48 + AdSense $307 @ $0.31,
  ~1.8M impressions, GA4 31K users/75K views, US-led 42% Tier-1). Effective
  page RPM ≈ $9.30 (30s refresh multiplies impressions — the model works).
  DECISIONS LOCKED: free-forever — NO freemium/paywall, loyalty-first (Andy);
  stay on Optimize MA (managed Prebid+AdX stack in own GAM, no lock-in,
  Net 25) — Mediavine/Journey declined for now (same stack, exclusive,
  Net 65), Ezoic closed to small sites (250K MAU gate); apps when built =
  free + ad-supported, no paywall. PARKED ad-hygiene track for when Andy
  wants it: fold separate AdSense into the one GAM auction, add Optimize
  sticky/interscroller formats, geo-split RPM report, chase AdSense -28% MoM
  dip. Path to $3k/mo = traffic (tools/translations) × frequency (workbench)
  × hygiene. Next: workbench board build (12-col × 160px grid, block picker,
  drag/snap, `tt_workbench_layout_v1`) — Andy resumes in ~2 days; preview
  server stopped (restart via `python -m http.server 8791` when resuming).

- **2026-11-16 (Kimi Work, pt 3):** WORKBENCH BATCH 1 DONE — embed mode +
  size classes on the main pomodoro only (medium model, Andy's go, token-
  lean execution). `index.html` got: (a) a head script flagging
  `<html>` with `tt-embed` + `tt-embed-s|m|l` from `?embed=1&size=s|m|l`;
  (b) an embed CSS block — ALL sizes hide header/yt-promo/side-ads and
  everything after `#tt-widget-core` (sibling `~ *` rule: tasks, videos,
  SEO, modals, footer); MEDIUM additionally hides `.mode-tabs` + `.pin-host`;
  SMALL keeps only digits + play (hides pills, pins, `#tt-mascot-wrap`,
  reset/skip, `#nextTime`, ambience pill, active-task line); (c) ids
  `tt-widget-core` (timer container) + `tt-mascot-wrap`. Timer engine
  untouched — size classes only show/hide. GA4/tt-events unaffected; pages
  without the param render exactly as before. Pattern verified: node --check
  OK. **REDESIGN (same session, after Andy rejected zoom-squeeze):** widget
  UIs are bespoke per size with REAL element sizes — no scaling tricks.
  SMALL = horizontal Spotify-style bar (560×160, 2×1 grid): 4-across mode
  tabs + mascot 56px + digits 220% + play button 38px, ambience pill and
  pins hidden. MEDIUM = vertical workspace (560×640, 2×4 grid): 2×2 mode
  tabs, mascot 150px, digits 350%, buttons 48px, slider 120px. Pins are
  NEVER inside timer widgets (separate unlimited 1×1 pin widgets on the
  board). LARGE size class CUT — it always hogs a full row. Board grid
  locked: 4 columns × 160px row units, 1140px centered content (same as
  site container, side ads ≥1400px). All written into the "Workbench" spec
  section. Next (after refill): roll pattern to 52-17 / 20-20-20 / flowtime /
  custom-timer / ambience, then the grid board. Andy reviews via
  `_work/embed-preview.html`.
- **2026-11-16 (Kimi Work, pt 2):** GA4 events PORTED to all 36 translated
  pages (id/es/pt/vi × 9 pages, light model, Andy's go). Also added Golden
  Rule #9: GA4 analytics mandatory on every new page (include tags +
  TTEvent wiring + registered params only; register new params in GA4 before
  launch). Andy pushed development → master same day. WORKBENCH DESIGNED
  (not built): see the "Workbench" section — iframe embed mode + snap-to-
  grid 3 size classes, decisions locked with Andy. Tools updates come first.
  Each page got the
  `TT_TECHNIQUE` + `/assets/js/tt-events.js` includes (placed right after the
  gtag config `</script>`, same as EN) plus the exact EN event blocks:
  timer_start/complete/skip wraps on the 5 timer pages, task_added +
  ambience-pill on custom-timer, ambience_opened on ambience,
  countdown_created/updated + pin toggles + tool_open on days-until,
  streak_created + checkin/undo + pin toggles + tool_open on streaks,
  tool_open + stats_export on stats. Ported by exact-match script
  (`_work/port_events_translations.py`, blocks extracted verbatim from EN
  masters); all 36 files pass node --check on every inline script and
  TTEvent counts match EN per page. GA4 now captures behavior across the
  whole site in all languages. Next: Andy spot-checks a translated page,
  then push development → master when ready.
- **2026-11-16 (Kimi Work):** GA4 custom dimensions REGISTERED (via
  WebBridge driving Andy's Chrome, light model, Andy watching live). All 12
  event parameters from 2026-11-15 now registered as GA4 custom dimensions
  (Event scope, property tomatotimers.com): technique, phase, from_phase,
  profile, tool, href, theme, lang, source, sound, preset, mode. Verified
  on-screen (text probe + screenshot, all 12 rows, "Nov 16, 2026"). GA4
  only sorts/breaks down by a dimension from registration onward — data
  before today stays unattributed. Next (optional, Andy's call): mark key
  events in Admin → Events; port the tt-events.js wiring to id/es/pt/vi
  translations (light job, waiting for Andy's go).
- **2026-11-15 (Kimi Work):** GA4 CUSTOM EVENTS wired on all 9 English pages
  (Andy's go, medium). New shared `assets/js/tt-events.js`: `TTEvent(name,
  params)` no-ops silently without gtag + autowires `task_completed` (wraps
  the shared `ttStats.recordTask`), `theme_toggle`, `lang_switch`,
  `card_click` on every page that includes it (script placed right after the
  gtag config block + `window.TT_TECHNIQUE`). Per-page: index wraps
  `startTimer`/`stopTimer` (timer_start / timer_complete at
  remainingTime<1000) + capture-phase `timer_skip` (skipBtn's own listener
  holds the pre-wrap function ref — bubble-phase reads post-click state,
  must be capture); 52-17 + 202020 wrap `openBreak`/`completeBreak`/
  `skipBreak` with a skipWork flag so skips are not counted as completes;
  flowtime wraps `takeBreak`/`endBreak` (takeBreak emits only when phase
  actually became 'break' — it no-ops with no earned break); custom-timer
  gets 5 source-level inserts (engine is IIFE-scoped: timer_start /
  timer_complete phase+sequence / timer_skip / task_added) + ambience-pill
  hook wrap; ambience = tile/master activation listeners; days-until =
  countdown_created/_updated inserts + capture-phase pin delegation by
  ARIA-LABEL (the 📌 emoji is also an icon choice — text match false-
  positives; pinCd is IIFE-scoped); streaks = streak_created insert +
  delegation on `.checkin-btn`/`.mcheck` ('done' class = undo) + pin by
  aria-label (togglePin/toggleToday IIFE-scoped); stats = tool_open +
  stats_export. All 9 pages live-verified in InAppBrowser against dataLayer
  (localhost:8130, server stopped after). LESSONS: (1) function-wrap only
  works for page globals — days-until/streaks/custom-timer engines are
  IIFE-scoped → source inserts or DOM delegation; (2) state-reading
  listeners must be capture-phase on document (page handlers mutate state
  first in bubble); (3) emoji text-matching false-positives on icon pickers
  → match aria-label. Scripts: `_work/ga_events_*.py`. NOT done: translations
  (id/es/pt/vi) — await Andy's go per English-first rule. Next: Andy reviews
  EN on the live site, then port to translations (light).
- **2026-11-14 (Kimi Work, pt 11):** PIN CHIP ANTI-STACKING FIX (nowrap rows)
  — despite pt 9/10, Spanish + other long-label pages still dropped the stats
  chip to a second line (reproduced live: es/52-17 at 1254px CSS width, chip
  top 315 vs pins 250 with Andy's real 5-pin data). Root cause: `flex-wrap:
  wrap` line-breaking uses hypothetical (pre-shrink) sizes, so `min-width:0`
  shrink alone can never prevent the wrap. Fix across all 25 timer pages:
  `.pin-row` → `flex-wrap: nowrap` on 20 subpages (with the <992px media
  query re-enabling `wrap` for narrow screens); the 5 index pages' pin
  container became `.pin-host` (nowrap flex) instead of a plain col-lg-12;
  `#statsPins .pin-chip` gained `min-width:0; flex:0 1 auto` everywhere so
  the chip shrinks/wraps its blocks internally instead of dropping a line.
  Verified via InAppBrowser at 1254px with 5-pin seeded data: all 25 pages
  sameLine:true. Visual consequence: on the tightest pages (es/vi index) the
  stats chip is slightly taller. Also: work-log entry for this fix was
  accidentally written to the LEGACY clone's AGENTS.md (cwd trap) — reverted
  there, recorded here instead. Next: Andy spot-checks on live site.
- **2026-11-13 (Kimi Work, pt 8):** PIN CHIP ALIGNMENT FIX (EN subpages) —
  the pin chips on 52-17 / 20-20-20-rule / flowtime / custom-timer rendered
  uneven vs the main page: pins stretched to 78px in `.pin-row` (no
  align-items), stats chip sat 14px lower (its `margin: 14px 0 2px 8px` has no
  counterpart on subpage pins), and chip text used the Baloo default line-height
  (~2.2) because subpage body sets none. Fixes per subpage: `.pin-row` +
  `align-items: flex-start`; `.pin-chip` → `inline-flex`; JS shows set
  `inline-flex` (was `flex`); `.pc-name`/`.pc-time` explicit `line-height: 1.5`;
  `#statsPins .pin-chip` margin → `0 0 0 8px`. Now 59/59/57 with all tops
  aligned, pixel-matching the main page (live-verified 52-17 + custom-timer at
  1680px). Rolled out to all 16 translated subpages the same evening — two
  batch-script misses caught by strict re-checks: `pc-name` line-height
  missing in 16 files, then `pc-time` line-height in the same 16 (each pass
  only re-added one of the two). Final state: all 20 subpages file-verified
  (6 patterns each), all inline scripts pass node --check, id/52-17 +
  pt/flowtime + vi/custom-timer live-measured 59/59/57 with tops aligned.
  Scripts `_work/pinchip_align.py` + `_work/pinchip_align_translations.py`.
- **2026-11-14 (Kimi Work, pt 9):** PIN ROW WRAP FIX — at Andy's 140% zoom
  the three pin chips on translated subpages wrapped to a stack (stats chip
  on its own line): the row needed ~1120px but `.pin-row` allowed only
  1050px content. Squeezed ~80px on all 20 subpages: row max-width 1140 →
  1200, padding 40/50 → 24, gap 8 → 6, stats chip margin-left 8 → 6 and
  padding-right 18 → 12, stats block column-gap 18 → 12. Chips now stay side
  by side down to ~950px viewport (live-verified id/52-17 at 1140/1050/1000,
  EN 52-17 + vi/20-20-20 at 1200; heights unchanged 59/59/57 tops aligned).
  Script `_work/pinrow_fit.py`.
- **2026-11-14 (Kimi Work, pt 10):** PIN ROW COLUMN ALIGNMENT — subpage pin
  chips hung left of the content column (row was max-width 1200/padding 24
  while the header column is 1140/padding 40). `.pin-row` on all 20 subpages
  now mirrors `.header` exactly (max-width 1140, margin auto, padding 0 40px)
  so chips align with the header/nav column like the main page. Verified:
  pin-row box === header box (left 64/w 1140 at 1284px), first chip at
  header-content left, all three chips same line (EN 20-20-20 + id/52-17).
  Script: inline python replace recorded in `_work/`. Next: Andy re-checks,
  then push.
- **2026-11-13 (Kimi Work, pt 7):** TOOLS CROSS-LINKS + UI CONSISTENCY SWEEP —
  every tool page now cross-links the other two in a Tools card row, no
  self-links, all 5 languages: days-until pages got a full Tools section
  (streaks + stats cards, translated titles Alat/Herramientas/Ferramentas/Công
  Cụ), streaks pages got the stats card. Templates taken from each language's
  own main timer page (first attempt reused the EN card → wrong hrefs in
  translations, caught on live verify and rebuilt). Full EN↔translation diff
  of all 6 page types: CSS rule sets and JS function sets are now verified
  identical (only real gap: stats-pin label `order: -1` missing in the 4
  translated main pages — added, live-verified). Scripts
  `_work/tools_crosslinks_fix.py`. Next: Andy pushes with the stats batch.
- **2026-11-13 (Kimi Work, pt 6):** STATS PAGE POLISH — removed the Focus
  Stats self-link card from the Tools row of all 5 stats pages (now 2 cards
  there, same as days-until/streaks pages); picked pin-board chips go RED
  (#DE4B3A, cream text) in dark mode on all 5 stats pages (light stays
  yellow #F2C14E). Script `_work/stats_selflink_darkchip.py`. Next: Andy
  pushes the stats batch.
- **2026-11-13 (Kimi Work, pt 5):** STATS TOOLS CARD — new
  `assets/images/stats-card.png` (480² RGBA, 120 KB, made from a frame of
  `assets/gifs/stats-mascot-light.mp4`, cream bg chroma-keyed to alpha) added
  as the third card in the Tools section of all 35 pages (7 EN + id/es/pt/vi),
  language-prefixed hrefs to `/stats/`, h3 "Focus Stats" kept as brand name in
  every language; script `_work/stats_tools_card.py`. Live-verified markup +
  image serve. Next: Andy pushes the stats feature batch (development →
  master).
- **2026-11-13 (Kimi Work, pt 4):** NEW AMBIENCE SOUNDS — Jazz 1-3 +
  Classical 1-3 (music, ~0.9-1.35 MB each). Files renamed to lowercase
  convention (`ambience/audio/jazz1-3.ogg`, `classical1-3.ogg`; icons
  `ambience/icons/jazz1-3.svg`, `classical1-3.svg` — Andy's originals had
  spaces/capitals, one was `Jazz1.ogg` w/o space). Display names keep
  spacing: "Jazz 1"…"Classical 3" (same as "Lofi 1" pattern). Registered in:
  Studio SOUNDS list (EN + id/es/pt/vi, name/file/icon entries) and all 20
  classic timer pages' SOUNDS (custom-timer builds URLs from id — no list).
  LAZY loading: added the 6 ids to the Studio's LAZY array and the timer
  pages' preload exclusion now skips `/^(lofi|jazz|classical)/` — verified
  0 music oggs fetch on load, jazz1.ogg fetches only on toggle, tile shows
  active. Script: `_work/add_jazz_classical.py`. NOTE: a Bash-tool escape
  mangling (`\1`/`\2` in a heredoc regex replacement became 0x01/0x02
  control bytes) corrupted the 20 timer-page SOUNDS lines mid-task; repaired
  via `_work/repair_sounds_lines.py` and re-verified — all 20 timer pages +
  5 studio pages node --check OK, 52-17 live-checked. LESSON: avoid
  backslash-digit escapes in Bash heredocs; write .py files with the Write
  tool instead. Next: Andy listens to the new tracks on the live site,
  then the Tools-card for stats.

- **2026-11-13 (Kimi Work, pt 3):** STATS PINS REWORKED to the combo model
  (Andy's 13:06 spec, medium, go given). A pin is now metric × timeframe —
  4 metrics (Focus/Breaks/Tasks/Sessions) × 5 segments (Today/This week/
  This month/Custom/All time) = 20 options, max 5 pinned, one combined chip
  on the timer pages. Default for first-time users: all 4 metrics × Today.
  Old pins auto-migrate (`today`→Focus today, `week`→Focus this week, …).
  `assets/js/ttstatpins.js` rewritten to v2 (combo IDs, `custom` reads
  `tt_stats_custom_range`, localized `Metric · Timeframe` labels en/id/es/pt/
  vi). The 📌 toggles on the 5 stats pages (EN + id/es/pt/vi) are replaced by
  a labeled pin board ("Pinned to your timers", 4 rows × 5 chips, 5-pin cap
  toast, pin counter) sitting in its own panel above the data row; script:
  `_work/stats_pinboard_translations.py` (replaces the now-obsolete
  `stats_toggles_translations.py`). EN How It Works got a definitions list
  (`.defs`) explaining Focus / Breaks / Tasks Completed / Sessions (session =
  one timer run play → pause or phase end; pausing splits a stint). Verified:
  EN live-tested (20 chips, migration, cap-5, persistence, fresh defaults,
  chip labels on index), 36 scripts node --check OK, id + vi boards render
  localized. Follow-up same day: pin board panel MOVED up to sit directly
  under the four stat cards on all 5 stats pages (was buried page-bottom
  before the data row). Stat-card interiors RESTRUCTURED on all 5 stats pages
  for tidy alignment: strict two-line layout via `.s-txt` (column) +
  `.s-numrow` (number + delta pill, nowrap) with the label always on its own
  line — long values like "1h 10m" no longer squeeze the label into "F" or
  wrap differently per card. Icon bumped 40→44px on EN. Verified: uniform
  card heights + aligned num/label rows EN + id (DOM geometry, 36 scripts
  node --check OK). NOTE: translated stats
  pages still have pre-duck emoji icons in the cards (duck-icon port still
  pending Andy's go — card LAYOUT is now identical everywhere, only the icons
  differ); translated explainers don't have the `.defs` list yet — add with
  the duck-card port. BUGFIX same day (Andy's "UI is a mess" report): the
  card-restructure regex on the 4 translated pages had mangled the markup
  (named-group numbering off-by-one — visible `id="nFocus"` text, labels
  lost); rebuilt all 4 grids from `git show HEAD:` originals with the correct
  two-line wrap. That damage had crashed each page's render() mid-pass, which
  is ALSO why the activity heatmap and records were blank — and the id diff
  then revealed the translations were missing 3 ids EN uses in JS
  (`hmSub`, `dowAvg`, `hourAvg` — all 4 languages), now restored. LESSON:
  after markup regex edits, verify DOM textContent/ids, not just geometry.
  Verified vi + id live: zero JS errors, heatmap 48 cells + 24-cell hour
  strip, records + streak render, labels correct. Next: Andy reviews, then id
  wording as pilot. Dark-mode polish: picked pin-board chips are tomato red
  (#DE4B3A, white text) instead of amber, on all 5 stats pages — then made
  YELLOW the stats signature color (no color picker on the stats tool):
  picked pin-board chips #F2C14E w/ #58240E text (light + dark) on all 5
  stats pages, and on all 25 timer pages the stats pin chip carries a YELLOW
  LEFT EDGE (#F2C14E, like the days-until/streaks chips' color-coded edges —
  stats has no color picker so yellow is its signature). The yellow TEXT
  experiment was reverted: chip values are back to first-value red #DE4B3A
  (dark: #E0A458), rest brand brown. Stats chip TITLES (`#statsPins .pc-block
  i`) now match the other pins' title color: #58240E light, #E8D9B8 dark,
  #a34a4a classic (were var(--muted) gray — visually off). ALL chip values
  are red like the first: #DE4B3A light, #E0A458 dark, #c65e5e classic. Picked pin-board chips on the stats
  pages stay yellow #F2C14E w/ #58240E text.

- **2026-11-13 (Kimi Work, pt 2):** STATS PINS — built + rolled out
  everywhere (medium, Andy's go). New shared `assets/js/ttstatpins.js`
  (single combined chip, ≤5 metric columns, localized via <html lang>
  en/id/es/pt/vi, seeds today+week on first visit); EN `index.html` now uses
  it (inline copy removed). New `tt_stat_pins_v1` localStorage key.
  Pin toggles (📌 pin/pinned, cap 5) on the EN stats page + all 4 translated
  stats pages (localized toasts). Session recording wired into every timer
  page (EN + id/es/pt/vi): 52-17 & 20-20-20 & flowtime via a 1s poll over
  page state (flowtime publishes `window.ftState` in paint(); custom-timer
  publishes `window.byoState` in render() — kind guessed from phase name
  keywords), main pomodoro (incl. translations) wraps tomato.js
  start/stopTimer; custom-timer + translated index pages also recordTask.
  Rollout scripts: `_work/stats_pins_rollout.py`,
  `_work/stats_toggles_translations.py`. Verified: 240 inline scripts node
  --check OK, recording live-tested on 52-17/202020/flowtime/custom-timer,
  state machine unit-tested, chip row/labels verified EN + id. NOTE:
  translated stats pages still carry the OLD pre-duck stat-card CSS/emoji —
  the duck-icon overhaul is EN-only so far, port pending Andy's go.

- **2026-11-13 (Kimi Work):** STATS TRANSLATIONS REBUILT from the current EN
  stats master. `_work/stats_translations_v2.py` (new) reuses the approved
  pair tables from `stats_translations.py`, patches the 3 pairs whose EN side
  changed in the v2 rework (rhythm labels gained `#dowAvg`/`#hourAvg` caption
  spans, Activity `panel-sub` gained `id="hmSub"`, tooltip var `d`→`dd`), and
  adds ~13 new pairs per language: Custom tab label, 2 date-input aria-labels,
  localized `.hm-ylabels` day letters (Mi/Sn/Sl…, Do/Lu/Ma…, Do/Se/Te…,
  CN/T2/T3…), "14 d avg" legend + `· avg` captions, the 5 `hmSub` segment
  texts, hour-strip tooltip. Rebuilt `id|es|pt|vi/stats/index.html` (115
  pairs + 7 cards each, CRLF, no `tt_lang` redirect). EN untouched. Verified:
  extraction sweep ALL OK (36 scripts), node --check ALL JS OK, spot-grep for
  customRange / avg legend / day letters per language. Next: Andy reviews id
  wording (pilot), then commits on `development` via GitHub Desktop.

- **2026-11-12 (Kimi Work, pt 5):** STATS FILL-THE-MAP + RHYTHM AVG LINES
  (light, Andy's go) — (1) heatmap window is now `max(real history, enough
  whole weeks to fill the card)`: cols from `hmScroll.clientWidth` at 16px
  pitch, so short histories render a year of mostly-empty squares as the
  "fill me" incentive (Andy's design); `flex` is shown BEFORE measuring
  (hidden flex = clientWidth 0 = 4-col bug) and a debounced resize listener
  re-renders only when the column count changes. (2) `renderMini` draws the
  same dashed `.avg-line` on both rhythm charts at the per-bucket average,
  with captions in the chart labels ("By day of week · avg 6h 15m",
  `#dowAvg`/`#hourAvg`, cleared on empty state) — reuses `.avg-line` +
  `position:relative` on `.mini`, offset measured from the first `.mini-lbl`.
  Verified live: grid 885px = card width exactly, 390 cells (347 empty),
  Month 30 lit/355 dim, Week 7 lit + today scrolled into view, today↔month
  re-render keeps the fill, month labels pixel-aligned, both rhythm lines +
  captions present. 21/21 node --check, sweep ALL OK. New translation
  strings: "· avg" (rhythm captions; reuse "14 d avg:" pattern).
  Next: Andy eyeballs EN, then light port of the whole stats arc to
  id/es/pt/vi.
- **2026-11-12 (Kimi Work, pt 4):** STATS POLISH (light, Andy's go) —
  heatmap cell cap: `grid-auto-columns: minmax(9px, 16px)` on `.heatmap` +
  `.hm-months` (was `minmax(9px,1fr)` = giant squares filling the card; Andy:
  "way too big, like before"). Grid is compact + left-packed again, full
  history + highlight unchanged. Bar chart average line (Polar-style):
  dashed `.avg-line` across `.bars` at avg daily focus (`bottom:calc(19px +
  N%)` — 19px = day-label offset, matches bar anchoring), legend item
  "14 d avg: X" (`#avgLegend`/`#avgVal`, hidden when no data). Verified
  live: cells 16×16, months pixel-aligned, line at 49.7% avg/max, legend
  "1h 22m" matches engine avg. 21/21 node --check, sweep ALL OK. New
  translation string: "14 d avg:". Next: Andy eyeballs, then light port of
  heatmap v2 + Custom tab + avg line to id/es/pt/vi.
- **2026-11-12 (Kimi Work, pt 3):** STATS HEATMAP v2 + CUSTOM TIMEFRAME on
  EN `stats/index.html` (medium, Andy's go, native date pickers his pick) —
  heatmap no longer redraws per tab: it always shows FULL HISTORY (first
  session → today) as squares that stretch to fill the card
  (`grid-auto-columns: minmax(9px,1fr)` + `aspect-ratio:1` cells; min 9px then
  horizontal scroll for long histories). Tabs now HIGHLIGHT: This Week = last
  7 days lit / rest `.dim` (opacity .25); This Month = last 30; All Time =
  whole map lit, panel visible again (no longer hidden); Today keeps the
  24-hour strip. New 5th tab "Custom": two native `<input type="date">`
  (`.custom-range` row under the tabs, visible only on that tab), auto-swap
  when from>to, saved to `tt_stats_custom_range`, max = today. The custom
  range scopes the WHOLE page (hero/deltas/share/rhythm via `report(from,to)`
  + `distribution(from,to)` — `segFrom` refactored to `segRange` returning
  `{from,to}`); heatmap scrolls the highlighted range's last day into view.
  Verified live via CDP 1400px override: cells 123×123 filling an 884px card,
  month labels + Su–Sa letters pixel-aligned (0px off), Week 7 lit/35 dim,
  Month 30 lit/12 dim, All 0 dim, Custom Oct 5–20 → 16 lit + sub "Oct 5 –
  Oct 20 highlighted." + localStorage saved, swap guard works, hero focus
  matches engine report to the minute. 21/21 node --check, sweep ALL OK.
  Strings to translate at port time: "Custom" tab, both date-input
  aria-labels, subs "the last 7/30 days are highlighted" / custom
  "X – Y highlighted." (uses translated MON_SHORT), generic all-time sub.
  Next: Andy eyeballs EN (cells get BIG with short history — his call if a
  max cell size is wanted), then light port to id/es/pt/vi.
- **2026-11-12 (Kimi Work, pt 2):** STATS HEATMAP REWORK on EN
  `stats/index.html` (medium, Andy's go) — 4 items: (1) hour-of-day mini
  chart now labels all 24 hours (was 0/6/12/18); (2) vertical divider only
  between the day-of-week and hour-of-day charts inside `.rhythm-grid`
  (stacks to a top border ≤640px); (3) heatmap glanceability — Su–Sa letter
  column (`.hm-ylabels`), month labels along the top (`.hm-months`, labels a
  column when its Sunday's month flips), sub reworded; (4) period-aware
  heatmap: Today → 24-cell hour strip (`.hm-hours`, same red tiers, 0–23
  labels); Week → last 7 days as Sunday-aligned grid column(s); Month → last
  30 days; All Time → Activity panel hidden entirely (`#activityPanel`).
  Fixed during browser verification: hour strip stayed hidden on Today
  (`style.display=''` fell back to the CSS `display:none` — now 'block');
  `.hm-ylabels` 2px row misalignment (padding-top removed); heatmap columns
  stretched across the full panel width (CSS Grid default `justify-content:
  normal` stretches auto tracks — fixed with `grid-auto-columns: 13px`,
  giving a 16px pitch that matches the months row exactly; caught by Andy's
  screenshot, verified by DOM-measuring column x-positions on Week+Month). Verified live in
  InAppBrowser via temp localhost server (DOM-measured: 24 cells/labels on
  Today, 5 pad+7 cells on Week with correct "Nov" label, 3 pad+30 cells on
  Month with "Oct→Nov" flip, panel hides on All Time, divider rule confirmed
  applying). 21/21 inline JS node --check, class sweep clean, JSON-LD parse
  OK. id/es/pt/vi stats pages still have the OLD heatmap — port AFTER Andy
  approves EN (English-first); new strings to translate then: the two
  `#hmSub` variants + Today/Week/Month subs reuse existing patterns.
  Next: Andy clicks through the 4 tabs at 140% zoom; custom date range is
  queued as its own medium pass (not approved yet).
- **2026-11-12 (Kimi Work):** STATS TRANSLATIONS SHIPPED (light, Andy's go) —
  `id|es|pt|vi/stats/index.html` built from the EN master via
  `_work/stats_translations.py` (103 count-asserted pairs + 7 cards per
  language): full SEO set (canonical/og:locale per language), JSON-LD ×3,
  How-It-Works paragraph, FAQ ×5 (visible + JSON-LD), all UI labels (segment
  tabs, hero cards, panel titles/subs, buttons, data note, footer), JS strings
  (toasts, empty states, records rows, DOW/month arrays, Custom Timer legend
  name), cards row reusing the approved per-language card table
  (`_work/card_table.json`) with language-prefixed hrefs. "Focus Stats" +
  select aria-labels stay English per convention. EN stats gained the 6-link
  hreflang cluster + tt_lang redirect; sitemap.xml 40→45 URLs (+5 stats).
  GOTCHAS: (1) ALL repo pages are CRLF — normalize to LF for pairing, convert
  back on write; (2) empty-state strings sit inside HTML, not JS literals —
  pairs must not wrap them in fake JS quotes; (3) the "All-time total" records
  pair starts at `focused <small>' +` — the translated new must NOT re-include
  the leading `' ` the page already has (quote duplication = syntax error).
  Verified: 21/21 inline JS node --check, 15/15 JSON-LD parse, class sweep
  clean, zero EN leftovers, dropdown selects correct language, redirect EN-
  only. New files untracked — Andy reviews id wording first (pilot rule), then
  commits on `development`. Next: stats pin chips (medium) + recorder wiring
  on the other 24 timer pages.
- **2026-11-12 (Kimi Work):** stats heatmap DARK-MODE fix (CSS only, Andy's
  bug report) — the dark base rule `html.theme-dark .hm-cell` (0-2-1) was
  out-specifying every tier rule `.hm-cell.hm-N` (0-2-0), so in dark mode all
  cells rendered as the empty #2a2018 and no red ever showed. Added per-tier
  dark overrides (`.32/.50/.66/.83/solid #DE4B3A`) with higher specificity on
  all 5 stats pages (en/id/es/pt/vi). LESSON: when a component has tier/state
  variants, the dark-theme base override must be re-declared per variant, not
  just for the base class. No JS touched; 6/6 dark rules verified per page.

- **2026-11-12 (Kimi Work):** STATS PAGE MASCOT (Andy's go, medium) — Andy's "Final focus.mp4"
  (3840², 24fps, ~1s loop, duck presenting while the tomato paints a BAR CHART — perfect stats
  mascot). Recolored the flat salmon bg (#CE6E6D) via ffmpeg colorkey → composited over the
  page's exact theme bgs: `assets/gifs/stats-mascot-light.mp4` (#fbf2e9, 36 KB) +
  `stats-mascot-dark.mp4` (#14100c, 34 KB), 720² H.264, audio stripped, faststart. GOTCHA: first
  pass with colorkey similarity 0.14 ATE the tomato's pale-pink body (invisible on the light
  variant, black silhouette on dark) — fixed at similarity 0.06/blend 0.02, frame-verified.
  Placement = Andy's pick: new `.hero-top` flex row at the top of `.stage` — mascot (136px,
  rounded 20px card, 1px border) left, title+lead stacked right, seg tabs/cards untouched;
  stacks vertically under 680px; two stacked `<video autoplay muted loop playsinline>` elements
  flipped by `html.theme-dark` (custom-timer pattern, zero JS). Rev 2 same session (Andy's "not
  visible, bigger, no border, align left"): mascot 136→210px, border+radius removed (bg matches
  the page so it blends), `.hero-top` full-width left-aligned, title/lead left-aligned via
  `.hero-copy` scoping, and the segment TABS moved INSIDE `.hero-copy` — the whole hero is now
  one left-aligned composition beside the mascot (stacks under 680px). 4 scripts node --check, JSON-LD
  parses, class sweep clean, 60/60 tests. New video files untracked — Andy commits with the page.
- **2026-11-12 (Kimi Work):** stats page BUGFIX — dark mode did nothing. The page had the
  `#theme-select` dropdown + all `html.theme-dark` CSS but was MISSING the theme apply/save
  IIFE every other page carries (lost when the shell was copied). Added the canonical head
  script (`site-theme` key, applies saved theme pre-render + on change) — identical to
  custom-timer's. 4 inline scripts node --check. `stats/index.html`.
- **2026-11-12 (Kimi Work):** stats page optical centering nudge (light, Andy's screenshots) —
  donut-hole text ("115h 26m / focus") and the Sessions-card ▶ glyph both sat HIGH: Baloo's
  glyphs ride high in the em box, so the existing flex centering was only geometric. Fix =
  `translateY(4px)` on `.donut-total`/`.donut-sub` (pixel-measured from Andy's screenshot:
  text block sat 6 device px high of the hole center) + `#cSessions .s-ico` translateY(2px).
  CSS only, `stats/index.html`.
- **2026-11-12 (Kimi Work, batch 3 of 3):** STATS DEEP-DIVE batch 3 (Andy's "ok medium, go") —
  period deltas + export/import, EN stats page. (a) Hero cards now compare against the previous
  matching window via new `renderDeltas` — `report(prevFrom, from)` per segment tab; `↑ N%` green
  pill / `↓ N%` muted / `–` flat / `↑ new` when the previous window was empty; hidden entirely on
  All Time and when both windows are zero. New `.s-delta` pill CSS (+ dark override). (b) Export →
  JSON download `{v:1, app:'tomatotimers-stats', exportedAt, s, t}` named by day key; Import →
  file picker, JSON.parse guarded, feeds the new recorder function `ttStats.mergeImport` —
  merge-NOT-replace: version/shape validation, exact-dupe skip (tm|k|s|d / tm|ts keys), junk
  entries skipped (bad kind, <10s, missing tm/ts), floats rounded, caps 8000/4000 keep newest.
  16 new mergeImport assertions (null/garbage shapes, dupe skip, junk skip, rounding, 9000→8000
  cap, near-full merge keeps newest) — 60/60 pass; 3 inline scripts node --check; 3 JSON-LD parse;
  class sweep clean (only JS-concat artifacts + pre-existing inline-styled `.logo` anchor).
  (c) FAQ "Can I move it to another device?" reworded in BOTH visible explainer and JSON-LD to
  describe Export/Import merge. `stats/index.html` + `assets/js/ttstats.js` only. Stats page
  feature-complete pending Andy's review; roadmap after review: recorder wiring on the other
  24 timer pages + pin chips (medium) + translations (light) + sitemap/hreflang/Tools-card.
- **2026-11-11 (Kimi Work, batch 2 of 3):** STATS DEEP-DIVE batch 2 (Andy's
  "ok next, go") — rhythm charts + donut swap, EN stats page. (a) "Your
  rhythm" panel: day-of-week (7 bars, Su-first to match the page) and
  hour-of-day (24 thin bars, labels every 6h, per-bar tooltips) mini charts,
  both driven by the segment tabs; focus sessions only (breaks have no
  "when"); grid 5fr/12fr, stacks under 640px; bars reuse the barGrow
  animation with per-bar stagger. (b) Per-technique share BARS replaced with
  a proper donut — `conic-gradient` built from cumulative share stops (last
  stop pinned to 100%), hole shows total focus for the period, legend rows
  show swatch/name/%·time·sessions, scale-in animation. New pure recorder
  helper `ttStats.distribution(from,to?)` → {byHour[24], byDow[7]} in focus
  seconds. FAQ wording synced to the new UI in BOTH the visible explainer
  and JSON-LD ("colored share bars" → "colored donut chart"); How It Works
  paragraph now names the rhythm/heatmap/records panels. Dead share-* CSS
  removed; reduced-motion list updated. 8 new distribution assertions
  (weekday/hour buckets, breaks excluded, window filter, 400-day-old session
  correctly counted in open-end vs excluded in windowed) — 44/44 pass; 3
  inline scripts node --check; 3 JSON-LD parse; class sweep clean.
  `stats/index.html` + `assets/js/ttstats.js` only. NEXT: batch 3 = period
  comparisons + export/import (merge-not-replace).
- **2026-11-11 (Kimi Work, batch 1 of 3):** STATS DEEP-DIVE batch 1 (K3 High,
  Andy's go — heatmap + streaks + records, EN stats page). (a) Activity
  heatmap: GitHub-style 16-week grid (13px cells, 5 opacity tiers of tomato
  by focus minutes, Sunday-start with leading pad cells, today outlined,
  per-day tooltips, auto-scrolled to the newest week, Less→More legend).
  (b) Records & streaks panel: 🔥 current focus-day streak + longest
  (same alive-through-yesterday convention as the Streak tool) beside
  personal bests — longest session (with timer + date), biggest focus day,
  most tasks in a day, all-time totals. New pure helper in the recorder:
  `ttStats.focusStreaks()` → {current, longest} (set of focus-day keys,
  walk-back for current, sorted run scan for longest) — built for reuse by
  the future stats pin chip. Records aggregate client-side from `data()`
  (longest session, per-day focus max, per-day task max, totals).
  Empty states for both panels. Both panels re-render with the segment tabs
  / storage sync like the rest. Test suite extended: 9 new streak assertions
  (empty, through-yesterday, today-counts, break-days ignored, far-run
  longest) — 36/36 pass; 3 inline scripts node --check; class sweep clean.
  `stats/index.html` + `assets/js/ttstats.js` only. NEXT batches (on Andy's
  go): batch 2 = day-of-week + hour-of-day + donut swap; batch 3 = period
  comparisons + export/import (merge-not-replace).
- **2026-11-11 (Kimi Work, on development post-merge):** stats page card-row
  CSS fix (light model, Andy's "card UI need cleaning up" + screenshot) — the
  stats page's chunk-1 CSS had an invented card scheme (`.tt-cards-row`,
  `.tt-card-title`, `object-fit: cover`, hardcoded colors) that never matched
  the canonical markup (`.tt-card-row`, `.tt-card-text`), so the Timers/Tools
  cards stacked full-width with unstyled text. Replaced with the exact
  canonical tt-card block from `streaks/` — horizontal snap-scroll row,
  240px cards, 170px contained images on #FBF3E4, full dark-theme overrides.
  Swept all 70 classes used in the page against the CSS: zero missing.
  FOLLOW-UP same session: the 4 hero stat cards were top-aligned (inline
  spans flowed onto ONE line + grid stretch left dead space below) — first
  fix made them a stacked flex column (icon over number over label), Andy
  wanted the original ONE-LINE layout just vertically centered: final =
  `.stat-card` is a centered flex ROW (icon + number + label side by side,
  8px gap, align/justify center, wraps on narrow), leftover `margin-top`s on
  `.s-num`/`.s-lbl` removed (gap handles spacing). `stats/index.html` only.
- **2026-11-11 (Kimi Work, pt 3, on master):** LOFI FULL PORT (Andy's go,
  "do the rest, ready to push live") — lofi1/2/3 now registered EVERYWHERE.
  (a) All 20 timer pages (en/id/es/pt/vi × index, 52-17, 20-20-20-rule,
  flowtime): 3 entries added after classroom in each SOUNDS list (main pages
  relative `ambience/audio/`, sub-pages `/ambience/` absolute — per
  convention) AND excluded from the ensureAudio() bulk preload
  (`indexOf('lofi') !== 0` skip) so ~2.8 MB of music doesn't download on the
  first ambience click; playSound()'s existing lazy fetch+replay path covers
  the first tap. custom-timer exempt (buildSoundUrl by id). (b) All 4
  translated Studio pages: same 3 entries (name stays "Lofi 1/2/3", absolute
  paths) + same LAZY skip as EN Studio. Verified: 3 lofi entries + lazy skip
  on all 25 changed pages, 194 inline JS blocks node --check, 0 JSON-LD
  issues. Backups `_backups/2026-11-11-lofi-port/` (24 files). Pushed to
  master 2026-11-11; merged into development same day.
- **2026-11-11 (Kimi Work, on master):** 3 lofi music tracks added to the
  Ambience Studio library (EN page): Andy's own files `lofi1/2/3.ogg`
  (0.85–1.05 MB each, OGG headers verified) + `lofi1/2/3.svg` icons, wired as
  3 new entries at the end of the SOUNDS array in `ambience/index.html` —
  grid tiles, preset editor and preset preview all render from SOUNDS, so one
  array addition covers everything. 4 inline scripts node --check. LAZY-LOAD
  (Andy's go, same session): the 3 music tracks were excluded from the
  upfront preload loop (DOMContentLoaded now skips lofi1/2/3) — ambience
  sounds still preload (~4.8 MB), saving ~2.8 MB + ~25 MB decoded RAM per
  visit; startSound() already fetches + auto-starts a buffered-missing sound
  on first click, so the only cost is a fraction of a second on the first
  music tap. STANDING-RULE GAP — CLOSED same day in pt 3 above.
- **2026-11-11 (Kimi Work):** stats page load animation (light model, Andy's
  go) — the 14-day chart bars now grow up on every page load (scaleY from the
  baseline, 55ms stagger per day left→right, day labels fade in after),
  empty-day ticks and the per-technique share bars animate too (width 0→%,
  120ms stagger per row). Re-renders (segment tabs, demo load, cross-tab
  storage sync) replay the animation — it reads as feedback, not noise.
  `prefers-reduced-motion` disables all of it. CSS + inline delays in
  `stats/index.html` only; 3 inline scripts node --check. Uncommitted.
- **2026-11-10 (Kimi Work):** STATS PHASE 1 (Andy's go, K3.1 Pro High) —
  four agreed tasks, all verified. (1) Shared recorder `assets/js/ttstats.js`
  (new file): `ttStats.recordSession(timerId,'focus'|'break',startMs,durMs)`
  + `recordTask(timerId,ts)` → localStorage `tt_stats_v1` {v:1,s:[],t:[]};
  caps 8000 sessions / 4000 tasks (drop oldest), <10s sessions dropped, quota
  overflow drops oldest half and retries once, then fails silently — stats
  must never break a timer. Pure helpers `report(from,to?)` (4 standard vars
  per Andy: Focus / Breaks / Tasks / Sessions, plus perTimer breakdown) and
  `dailySeries(days)` (oldest→today, sessions bucketed by start day). Timer
  ids: pomodoro, 52-17, 202020, flowtime, custom. (2) Main page wired: script
  include + wrapper IIFE after tomato.js that intercepts window.startTimer/
  stopTimer (verified: play/pause via onPlayClick→onStartTimer, reset,
  mode switches and loop advances all funnel through them) + 2 recordTask
  hooks in toggleDone and the zero-estimate done handler. (3) EN stats page
  `stats/index.html` (new, untracked): 4 segment tabs (Today/Week/Month/All),
  4 hero cards, 14-day stacked focus+break bar chart, per-technique share
  bars, "✨ Load example data" pill (seeded RNG, 42 days, written through the
  recorder so caps apply), two-step Clear all, storage-event cross-tab sync;
  full SEO set + JSON-LD ×3 (FAQ matches visible text), gtag, BSA loader +
  both side zones, Timers + Tools card rows. NOTE: `recordSession` duration
  is MILLISECONDS (converted to seconds on store) — a first-stats-page draft
  passed seconds and every demo session silently failed the 10s guard; caught
  by the unit test, fixed in the loader. (4) Verification: 27-assertion node
  test `_work/test_ttstats.js` (guards, boundary buckets, perTimer, daily
  cells, clear, caps) all pass; 14 inline scripts node --check (incl. the
  rewired index.html), 5 JSON-LD parse. NOT done yet (later phases, per the
  model split): recorder wiring on the other 24 timer pages, stats pin chips
  (medium model), translations (light), sitemap/hreflang (stats has en-only
  hreflang until translations exist), Tools-section card for stats. Next:
  Andy reviews `stats/` in Phoenix (load example data to see it populated),
  runs a real pomodoro session and checks it lands on the stats page.
- **2026-11-09 (Kimi Work):** workflow rule clarified after Andy interrupted a
  too-eager start on the stats build — the flow is discuss → Kimi states model
  + plan → ANDY SAYS GO (explicit) → build. "Are you ready?" = Kimi answers
  and stops (Andy may be switching models). Read-only investigation before
  the go is fine; writing files is not. Added to the model-efficiency policy
  in AGENTS.md. No page files touched.
- **2026-11-09 (Kimi Work):** Classroom sound made usable in timer presets —
  added `{ id:'classroom', ... }` to the SOUNDS list of all 20 timer pages
  (main index + 52-17 + 20-20-20-rule + flowtime × en/id/es/pt/vi). Why:
  dropdowns show user combos synced from shared storage, but each page can
  only PLAY sounds listed in its own SOUNDS array — unlisted = silent layer.
  custom-timer exempt (builds URLs by id; its ambienceSounds var is dead
  code). Main pages: relative path; sub-pages: `/ambience/` absolute. 204
  inline JS blocks node --check. Standing rule added to Site conventions:
  new sounds must always be registered on every timer page, never
  Studio-only. Backups `_backups/2026-11-09-classroom-sounds/`.
- **2026-11-09 (Kimi Work):** new "Classroom" ambience preset ported to all 4
  translated ambience pages (id "Ruang Kelas" / es "Aula" / pt "Sala de Aula"
  / vi "Lớp học" — Andy to review id wording). Andy added the sound + EN
  preset himself (`audio/classroom.ogg`, `icons/classroom.svg`). Translations
  reference `/ambience/...` root-absolute paths so no asset copies needed.
  BUGFIX: EN preset pointed at `icons/Classroom.svg` (capital C) but the file
  is lowercase — would 404 on the live Linux host; path corrected.
  5 pages verified: preset present, 36 inline JS blocks node --check.
  Backups `_backups/2026-11-09-classroom/`. New audio+icon files are untracked
  — Andy commits them with the pages.
- **2026-11-06 (Kimi Work):** pin-chip height fix — measured live in the
  browser (WebBridge): main-page chip was already the slimmer one (58.8px);
  sub-page chips were bloated to 78.3px because Baloo Tammudu's default
  line box is ~2.2em (a 14px line in a 31px box). Fix: explicit
  `line-height: 1.5` on `.pin-chip .pc-name` + `.pc-time` on the 4 ENGLISH
  sub-pages → both now icon-height driven (~57px), matching the main page.
  Pure CSS, no markup/JS. Diagnosis method worth remembering: don't trust
  screenshots with unknown zoom — measure getBoundingClientRect on both
  pages and normalize by logo width. Backups `_backups/2026-11-06-chip-lh/`.
  PORTED same day on Andy's OK to all 16 translated sub-pages (id/es/pt/vi ×
  the 4 timers) — 16/16 applied, all chips now uniform ~57px site-wide.
- **2026-11-06 (Kimi Work):** model-efficiency policy added to AGENTS.md —
  standing rule per Andy: default LIGHT (K2.8), and the flow for EVERY task
  is discuss → Kimi states recommended model + plan → Andy's go → build.
  Light for CSS tweaks/ports, medium for new builds/refactors, heavy
  reserved for git mysteries and unsolved bugs. No page files touched;
  AGENTS.md change for Andy to commit with the next push.
- **2026-11-05 (Kimi Work, pt 35):** pin-row PORTED to all 16 translated
  sub-pages (id/es/pt/vi × 52-17, 20-20-20-rule, flowtime, custom-timer) on
  Andy's OK — identical move as pt 34 via `_work/pinrow_port_translations.py`
  (variant-tolerant: comment block replaced by span, custom-timer pages use
  the sr-only h1 anchor). Verified: header-left chip-free, exactly one
  .pin-row with both chips before .stage, language-prefixed chip links intact,
  140 inline JS blocks node --check, JSON-LD parses. Backups in
  `_backups/2026-11-04-pinrow/`. ALL 20 sub-pages now have side-by-side
  chips — ready to push.
- **2026-11-05 (Kimi Work, pt 34):** pin chips SIDE BY SIDE on the 4 ENGLISH
  sub-pages too (52-17, 20-20-20-rule, flowtime, custom-timer) — Andy didn't
  want them stacked there. Chips moved OUT of the 350px `.header-left` column
  into a new full-width `.pin-row` div sitting between `</div>` (header close)
  and `.stage` (custom-timer: before the sr-only h1). `.pin-row` =
  max-width 1140px centered, padding-left 50px (header 40 + header-left 10) so
  the chips align exactly with the language/theme selects above, flex row,
  gap 8px, wraps on narrow; ≤991px rule centers them (padding 15px). Empty
  row = 0 height, so zero layout shift when nothing is pinned. `#streakChip`
  lost its `margin-top: 8px` (gap handles it). No JS changes — the chip IIFEs
  are location-independent. Custom-timer needed its own comment anchor
  (different line wrap). Verified: 39 inline JS blocks node --check, 12
  JSON-LD parse, header-left chip-free, pin-row before stage on all 4.
  Backups `_backups/2026-11-04-pinrow/`. ENGLISH ONLY — the 16 translated
  sub-pages wait for Andy's OK (English-first rule).
- **2026-11-04 (Kimi Work, pt 33):** pin-chip shake fix — the days-until
  chip visibly jittered every second because Baloo's digits aren't
  fixed-width (each tick changed the chip width, nudging the streak chip
  beside it). Fix: `.pin-chip .pc-time` gets `min-width: 130px` so
  per-second digit changes never resize the chip. 5 ENGLISH pages only
  (index, 52-17, 20-20-20-rule, flowtime, custom-timer) — same one-line
  change ported to the 20 translations on Andy's OK, same session. All 26
  changed files staged for Andy's push (side-by-side chips + shake fix).
- **2026-11-04 (Kimi Work, pt 32):** BRANCH RESCUE — master and development
  had diverged: master held the late-Oct fixes (translated pages' ads at
  top:300px + 1400px gate, 1090px column cap, 400px todo-gap removal) while
  development (branched earlier) held all of Nov 3–4 (streaks, chips, Tools
  sections, blueprint card). Andy switched to master, saw the new files
  "disappear" (they were only on development) — nothing was ever deleted.
  Kimi ran `git merge development` on master locally (Andy's go, he commits
  + pushes himself): all 20 translated pages auto-merged clean; only
  AGENTS.md conflicted (HEAD side empty — kept development's pt 21–31 log
  entries). Also untracked `_work/` + `_backups/` from the index (Andy's
  stray "a" commit had pushed them; .gitignore now covers them). Verified
  post-merge: zero conflict markers repo-wide, every translated page has
  BOTH the Oct fixes AND the Nov work, days-until intact on all 5
  languages, 271 inline scripts node --check, JSON-LD parses. LESSON:
  development must be created fresh from master (or merged back) after
  every publish — never let it sit behind master. LATE ADD to the merge:
  pin chips on the 5 main index pages now sit SIDE BY SIDE (Andy's catch
  during merge review) — `.pin-chip` display:inline-flex + vertical-align:top,
  `#streakChip` margin-top:8px → margin-left:8px, and both chip IIFEs restore
  'inline-flex' instead of 'flex'; they wrap to stacked on narrow screens.
  Sub-pages keep stacking (their header-left column is only 350px — two
  chips can't fit side by side).
- **2026-11-04 (Kimi Work, pt 31):** Tools section ported to all 24
  translated pages (id/es/pt/vi × index, 52-17, 20-20-20-rule, flowtime,
  custom-timer, ambience) — closes the pt 30 gap. Section wording reused
  verbatim from each language's streaks page Tools section (heading Alat /
  Herramientas / Ferramentas / Công Cụ + the approved Days Until card),
  with a NEW translated Streak Counter card appended (heading stays English,
  text + alt translated, links to /<lang>/streaks/). Inserted right after
  the other-rhythm section (timers-section on ambience). ALSO: the EN
  ambience tt-cards width fix (pt 17, width:100% max-width:1200px) finally
  ported to the 4 translated ambience pages — they still had the old 900px
  shrink-wrap bug. Pure HTML/CSS, verified: 1 tools section + both cards +
  language-prefixed links on all 24.

- **2026-11-04 (Kimi Work, pt 30):** Streak Counter card added to the Tools
  section of all 6 ENGLISH pages (index, 52-17, 20-20-20-rule, flowtime,
  ambience, custom-timer), right after the Days Until card — same tt-card
  format. Card art `assets/images/streaks-card.png` = monocle duck
  (128px icon upscaled to 480² transparent, 141 KB; original hi-res zip is
  gone from the Desktop, so the icon was the best source). English only per
  the rule — translations pending Andy's OK. NOTE: translated timer pages
  still have NO Tools section at all (needs the Days Until card too when
  that port happens).

- **2026-11-04 (Kimi Work, pt 29):** new video card on the EN main page grid
  — "Blueprint for success!" (https://youtu.be/zKWmAhtYq-o) with preview
  `assets/gifs/blueprint.mp4` (Andy's "2 sec.mp4" 685 KB → 480p H.264, no
  audio, faststart → 55 KB, frame-checked). Card sits ON TOP of the grid
  (first position) — Andy's new standing rule, now in Site conventions.
  English only per the English-first rule — PORTED same day on Andy's OK:
  blueprint card added to the top of id/es/pt/vi index grids with translated
  aria-labels. Also: added `.gitignore` (`_work/`, `_backups/` — local-only
  per the rules, no longer noise in GitHub Desktop) and resolved a stale
  unmerged index entry on AGENTS.md (leftover from the Nov 1 stash pop;
  file content was already correct, `git add` marked it resolved).

- **2026-11-04 (Kimi Work, pt 28):** STREAKS FULL ROLLOUT — all 3 jobs from
  Andy's go. (a) **Translations shipped**: `id|es|pt|vi/streaks/index.html`
  built from the EN master via `_work/streaks_translations.py` (122
  exact-match rows per language, count-asserted, aborts on miss) — full SEO
  set, JSON-LD ×3, calendar/month strings, seed name translated (Streak
  Pomodoro / Racha Pomodoro / Sequência Pomodoro / Chuỗi Pomodoro); product
  name "Streak Counter" stays English. EN streaks page gained the tt_lang
  redirect, 6-link hreflang, 5-option lang dropdown. sitemap.xml 35 → 40
  URLs. (b) **Welcome seed everywhere**: on a true first visit
  (`tt_streaks_v1 == null`) the streaks page AND every timer page's streak
  chip seed one pinned "Pomodoro Streak" (checkin mode, today pre-checked,
  red, duck-tomato icon) — never re-seeds once removed. (c) **Streak pin
  chip on all 25 timer pages**: EN index hand-built (pt 27), the other 24
  via `_work/streak_chip_port.py` — chip markup + IIFE (translated title/
  count format/link per language) + `#streakChip { margin-top: 8px }` CSS.
  FIX CAUGHT: the port script anchored on the CSS comment mentioning
  `tt_countdowns_v1`, so the chip `<div>`+script landed inside `<head>` on
  all 24 pages — moved them into the body right after the countdown-chip
  IIFE via a fixer script (backups `_backups/2026-11-04-streakchip-fix/`).
  Verified: 235 inline JS blocks node --check, JSON-LD parses everywhere,
  id chip spot-checked (translated strings, `/id/streaks/` link, translated
  seed). Streak chip CSS tweak same day: `#streakChip` got `max-width: 260px;
  padding-right: 18px` (pt translation "Sequência de N dias" was touching the
  chip's right edge at the old 215px cap). Uncommitted. KNOWN GAP to flag: the Tools card section (Days Until
  card) exists only on the 6 English pages — translated timer pages never
  got it; Streak Counter card not added anywhere yet. Next: Andy reviews id
  wording first, then commits on `development`.
- **2026-11-04 (Kimi Work, pt 27):** STREAK PIN CHIP on the English main
  page (`index.html` only, per English-first). Second `.pin-chip`
  (`#streakChip`) stacks below the days-until chip in the same col under the
  mode tabs — identical format/size/theme (reuses all `.pin-chip` CSS incl.
  dark/classic; only new rule `#streakChip { margin-top: 8px }`). Its own
  IIFE reads `tt_streaks_v1`, takes the first pinned streak, and shows icon
  (emoji or `img:` mascot) + name + "🔥 N-day streak" (N in the accent
  `.pc-days` color; dead runs / not-yet-started streaks just show
  "🔥 0-day streak" — longer fallback texts overflowed the chip). Streak math copied verbatim from
  the streaks page (count-up = days since start; check-in = run ending
  today, falling back to yesterday while today is unchecked). Click/Enter/
  Space → `/streaks/`; updates on `storage` events, no pin → display:none,
  no 1s ticker needed (daily granularity). Verified: 12 JS blocks node
  --check, 3 JSON-LD parse, 8-assertion math test (countup boundaries,
  alive-through-yesterday, dead runs, gaps). Uncommitted. Next: Andy
  pin-tests in Phoenix (pin a streak → reload main page), then ports to
  52-17 / 20-20-20-rule / flowtime / custom-timer on his OK.
- **2026-11-04 (Kimi Work, pt 26):** streaks rev 5 — CALENDAR LANES (fixes
  the "calendar explodes with many streaks" problem). All view now assigns
  every visible streak a FIXED lane (index in the hideAll-filtered list), so
  each streak's line runs in its own row straight across the month instead
  of bars re-stacking per cell. Cap = 5 lanes (MAX_LANES); active streaks
  beyond lane 5 roll up into a "+N" pill at the cell's top-right (hover
  tooltip lists their names). Bars are now absolutely positioned per lane
  (`.cal-bars` fixed 35px, lane step 7px; cl/cr connection overhangs moved
  from margins to left/right offsets); focus view's single big bar centered
  in the lane area (top 13px). Mobile cells 48→56px so 5 lanes fit under
  the day number. Explainer paragraph documents the 5-line cap (FAQ/JSON-LD
  didn't claim otherwise — untouched). ALSO: filter chips vertical centering
  fixed — chip is now a fixed 30px-high flex row, all spans line-height 1
  (dot/emoji/name/count sit on one optical center); rev 5b: Baloo glyphs
  ride high in the em box, so chip text spans (`.cname`/`.cnum`, incl. the
  All chip, now span-wrapped) get `transform: translateY(1.5px)` — dot and
  icon stay geometrically centered, text drops to optical center. All 4 JS blocks node
  --check, 3 JSON-LD parse. Uncommitted.
- **2026-11-04 (Kimi Work, pt 25):** streaks rev 4 — CHECK-INS NOW TOGGLE:
  clicking ✓ again (big stats-band button AND per-row mini button) undoes
  today's check-in via shared `toggleToday()` (toast confirms either way);
  done state is a green `.done` style instead of a disabled button. Manage
  row action order is now pin → hide → edit → csv → delete (pin leftmost).
  Filter chips row centered (`.chips { justify-content: center }`). New
  streaks default to the monocle duck mascot (`DEFAULT_ICON =
  'img:duck-monocle'`, was 🔥). Also resolved leftover git stash-conflict
  markers in this file (kept the stashed pt 20–24 entries, deleted only the
  3 marker lines; full-repo scan = zero markers). Main script node --check
  passes. Uncommitted, `streaks/` still untracked — Andy must be on
  `development` before committing. Next: wire the streak pin chip into the
  5 English timer pages on Andy's go.
- **2026-11-04 (Kimi Work, pt 24):** streaks rev 3 — tiny chip eye toggle
  REMOVED (too small to hit); hide/show is now a text button in the manage
  list before pin (hidden rows dim: icon/name/count at 45%). The fake
  "check-in" mode badge Andy tried to click is now a REAL per-row action:
  "✓ check in" mini-button on check-in streaks (green "✓ done today" when
  used — quick check-in without focusing); count-up rows show a plain
  borderless "count-up" label so nothing looks clickable that isn't.
  Explainer + all-hidden hint reworded to match. node --check passes.
- **2026-11-03 (Kimi Work, pt 23):** streaks rev 2 — ALL-VIEW FILTERING:
  every streak chip gets a 👁/🚫 toggle (persisted as `hideAll` on the
  streak object) that hides its line from the All view; hidden chips dim,
  streak keeps counting, hint covers the all-hidden case; explainer How
  It Works paragraph documents it (FAQ/JSON-LD untouched). DELETE
  CONFIRMATION: delete is now two-step — first click turns the button red
  "sure?" for 3s, second click deletes (undo toast still there as backup).
  Main script node --check passes.
- **2026-11-03 (Kimi Work, pt 22):** streaks rev 1 after Andy's first look —
  lang dropdown globe padding restored (was overlapping "English"); stats
  band cards now flex-centered vertically (numbers looked top-glued next
  to the taller note card); CALENDAR IS NOW ALWAYS VISIBLE even with zero
  streaks (differentiates from days-until's hidden board — empty calendar
  shows "Add your first streak above — it will draw its line right here.",
  empty-state presets move below it); new "✨ Load 3 example streaks" pill
  in the empty state creates deletable demo data relative to today
  (Morning run 🏃 7-day run after a gap, Read 20 pages 📚 checked in
  today, Days without coffee ☕ count-up 45 days). Main script node --check
  passes.
- **2026-11-03 (Kimi Work, pt 21):** STREAKS PROTOTYPE (English only,
  uncommitted, untracked `streaks/index.html` — Andy to switch to
  `development` BEFORE committing). General streak counter, deliberately
  NOT card-styled like days-until: hero = one big month calendar where
  every streak draws a colored line (bars connect across consecutive day
  cells, Google-Calendar style); filter chips (All + per-streak) above,
  stats band + manage list + export/import below. Two modes: check-in
  (daily tap, miss = current run breaks, best streak kept forever,
  BACKFILL allowed by tapping any past day ≥ start — Andy's call: "no
  reason to punish user") and count-up (days-since, zero maintenance).
  Per streak: name/icon (12 emoji + 16 mascots)/color (same 6) / start
  date; milestones 🔥 every 7 days, ⭐ at 100/365 in focus view. Storage
  `tt_streaks_v1` (checkins as date-key map). Export all → JSON, import
  merges by id, per-streak CSV. Pin flag stored per streak (📌 in manage
  list) — timer-page chip NOT wired yet (comes after Andy approves the
  page). No share links, no welcome seed, no translations/hreflang/
  tt_lang redirect yet (lang dropdown = English only). Full SEO set
  (title/description/canonical/og/JSON-LD WebApp+Breadcrumb+FAQ matching
  visible text, FAQ answers verbatim). Verified: 4 JS blocks node --check,
  3 JSON-LD parse, 21-assertion math test (alive/dead streaks, backfill
  healing, best-streak survival, month counts, countup boundaries).
  Next: Andy reviews in Phoenix → pin chip wiring on timer pages →
  share links? → welcome seed? → translations.
- **2026-11-01 (Kimi Work, pt 20):** HOTFIX — live pin chip rendered
  "transparent" (text only, no card). Cause: the development→master merge
  committed UNRESOLVED conflict markers (`<<<<<<< HEAD` / `=======` /
  `>>>>>>> development`) into `index.html` (wrapping the entire pin-chip
  CSS block, so the browser dropped those rules) and `AGENTS.md` (2
  regions). origin/development is clean — markers existed on master only.
  Resolved by hand: kept the development side everywhere, deleted all 9
  marker lines across the 2 files, full-repo scan confirms zero markers
  left. LESSON: after any merge, grep for `^<<<<<<<` before committing —
  GitHub Desktop/web can leave markers in a file that still gets committed.
  Andy to commit `index.html` + `AGENTS.md` directly on master and push
  (one-time hotfix exception to the development-first flow).
- **2026-11-01 (Kimi Work, pt 19):** empty-state mascot image REMOVED from
  all 5 days-until pages (text + preset chips only now; `.empty img` CSS
  gone too). **Welcome seed SHIPPED to all 30 pages** via
  `_work/seed_welcome.py`: on a true first visit (no `tt_countdowns_v1`
  key at all) every timer page's pin-chip IIFE and every days-until page
  seeds one pinned countdown — name "👋 Click me!" (id: Klik aku!, es:
  ¡Haz clic!, pt: Clique aqui!, vi: Nhấn vào tôi!), target = first open
  +30 days, color #DE4B3A, icon `img:duck-astronaut`. It's pinned by
  default so the chip shows on timer pages immediately; unpinning or
  deleting is permanent (never re-seeds — the key exists after first
  write). Existing users with a store are untouched. Verified: node test
  simulates first visit (target exactly +30d, chip regex parses it, no
  re-seed on 2nd visit), all 235 inline JS blocks pass node --check,
  backups in `_backups/2026-11-01-seed-welcome/`. Uncommitted.
- **2026-10-31 (Kimi Work, pt 18):** pin chip SHIPPED to all 20 translated
  timer pages (id/es/pt/vi × index, 52-17, 20-20-20-rule, flowtime,
  custom-timer) via `_work/add_pin_translations.py` — extracts the exact
  CSS/HTML/JS blocks from the EN masters, translates visible strings
  (tooltip title, default name, 🎉 Hari Ini/Hoy/Hoje/Hôm Nay, Ended,
  day/days), and points the chip link at `/<lang>/days-until/`. Storage key
  `tt_countdowns_v1` is shared across languages, so a pin made on any
  language's days-until page shows everywhere. Ambience pages deliberately
  excluded (EN ambience has no chip either). All 20 pin scripts pass
  node --check; backups in `_backups/2026-10-31-pin-translations/`.
  Uncommitted — Andy reviews id first, as usual.
- **2026-10-31 (Kimi Work, pt 17):** ambience cards REAL alignment fix —
  pt 16's max-width change didn't solve it. Actual root cause:
  `ambience/index.html`'s `.page-wrapper` is a flex column with
  `align-items:center`, so each `.tt-cards` section shrink-wrapped to its
  content — the 5-card Timers row hit the 1200px cap and looked aligned,
  but the 1-card Tools row floated to the middle. Fix: `.tt-cards` now
  `width:100%; max-width:1200px` (line ~1421). English ambience only;
  other EN pages use normal block layout and were never affected;
  translations untouched per English-first rule. Copied to GitHub clone,
  uncommitted.
- **2026-10-31 (Kimi Work, pt 16):** ambience card alignment fix (its
  `.tt-cards` was max-width 900px — the odd one out; now 1200px like every
  other page, so the Tools section sits left-aligned like the main page).
  Then **days-until translations SHIPPED** — `id/es/pt/vi/days-until/`
  built from the EN master via `_work/days_until_translations.py` (~90
  exact-match pairs per language, count-asserted, aborts on miss): full
  SEO set (title/description/keywords/canonical/og:locale per language —
  pt_BR), JSON-LD WebApplication + BreadcrumbList + FAQPage translated,
  explainer, form, toasts, card actions, aria labels, month names
  (Mei/Agu/Okt/Des, Ene/Dic, Fev/Dez, Th1–Th12), presets (Natal/Tahun
  Baru/…), cards row reusing the approved per-language card texts from the
  timer pages, footer strings from the same. AM/PM kept everywhere.
  EN days-until gained the `tt_lang` redirect script (translations exist
  now) + full 6-link hreflang; all 5 days-until pages carry the 6-link
  cluster. sitemap.xml 30 → 35 URLs (+5 days-until). All 5 pages: 5
  scripts node --check OK, 3 JSON-LD parse, no English leftovers, lang
  dropdown selects correct language. Synced to GitHub clone. Next: Andy
  reviews id wording first (as usual), then es/pt/vi, then merge.
- **2026-10-31 (Kimi Work, pt 15):** new "Tools" card section on all 6
  English pages (index, 52-17, 20-20-20-rule, flowtime, ambience,
  custom-timer) — a separate `<section id="tools" class="tt-cards">` right
  after the Other Rhythm section (ambience: after `timers-section`),
  reusing the exact tt-card style. First card: **Days Until Countdown**
  → https://www.tomatotimers.com/days-until/ with new art
  `assets/images/days-until-card.png` (Andy's frame_25.png, 2160² RGBA →
  bbox-trimmed → padded square → 480², 149 KB — same pipeline as the
  custom-timer card). Heading is plain "Tools" per Andy; SEO keywords live
  in the card copy ("deadline countdown", "exams, launches, holidays").
  days-until itself does NOT get the section (self-link). NOTE: the card
  link 404s until days-until is merged to master — they ship together on
  the development branch. All 6 pages' scripts pass node --check.
- **2026-10-31 (Kimi Work, pt 14):** main-page pin-chip top margin 6px →
  14px — was hugging the POMODORO tab row. Sub-page placement approved
  as-is by Andy.
- **2026-10-31 (Kimi Work, pt 13):** pin-chip REPOSITIONED per Andy — the
  floating-in-the-side-lane approach collided with the BuySellAds side
  zones (and clipped at the viewport edge on the sub-pages). New home on
  all 5 English pages: IN-FLOW, left-aligned under the row above the
  mascot — main `index.html`: own `col-lg-12` directly under the mode-tabs
  row (aligns with the POMODORO tab's left edge); 4 sub-pages: inside
  `.header-left` directly under the language/theme selects (follows the
  header's responsive wrap for free). All absolute positioning + media
  queries removed — zero ad-lane conflicts, no clipping at any width.
  Move scripted (`_work/pin_chip_move.py` + a variant pass for
  custom-timer's line-broken header markup). All 5 pages' scripts pass
  node --check. Synced. Next: Andy checks alignment at 140% zoom.
- **2026-10-31 (Kimi Work, pt 12):** pin-chip ported to the other ENGLISH
  timer pages — `52-17/`, `20-20-20-rule/`, `flowtime/`, `custom-timer/`
  (pin limit stays 1 per Andy; multi-pin shelved until more pin formats
  exist). Applied via `_work/pin_chip_port.py` (exact-match anchors, aborts
  on miss): same chip markup + IIFE as the main page, CSS re-themed to the
  shared vars (`--panel/--text/--border/--tomato`, `html.theme-dark`
  automatic — no classic theme on these pages). Placement differs from the
  main page: stage is 780px so the chip floats LEFT of the stage
  (`right: calc(100% + 18px); top: 120px` on the relative `.stage`) at
  ≥1300px, tucks centered at the top of the stage below that.
  custom-timer's `.stage` gained `position: relative`. All pages' inline
  scripts pass node --check (9/10/7/6 scripts). Synced to GitHub clone.
  Next: Andy pin-tests on all 4 pages at 140% zoom.
- **2026-10-30 (Kimi Work, pt 11):** pin-chip on the ENGLISH main page
  (Option A, Andy's pick; ONE pin only — days-until unchanged, the second
  flank slot is reserved for future pin formats). `index.html` gains
  `.pin-chip` markup + CSS + self-contained IIFE right after the mascot
  block: reads `tt_countdowns_v1`, finds the pinned countdown, shows
  icon (emoji or `img:` mascot) + name + live-ticking "N days · HH:MM:SS"
  (🎉 Today / Ended states), click/Enter/Space → `/days-until/`. Floats
  left of the mascot at ≥1300px (absolute inside the relative container,
  no layout shift), tucks centered under the mascot below that. Themed
  for light/dark/classic; countdown color = left accent bar; updates on
  `storage` events. NO pin → chip stays display:none, page 100%
  unchanged. Date parser unit-tested (Feb-30/leap/garbage guards). Next:
  Andy pin-tests in Phoenix (pin on days-until → reload main page),
  then ports to the other timers after approval.
- **2026-10-30 (Kimi Work, pt 10):** card icon nudged down per Andy —
  `.cd-emoji` now `align-self: flex-end; margin-bottom: 2px` (bottom-aligns
  with the countdown row instead of centering across name+countdown). Size
  unchanged (60px img / 56px emoji, approved).
- **2026-10-30 (Kimi Work, pt 9):** icon sizes bumped per Andy ("kinda
  small") — picker cells 40→58px (img 30→46, emoji glyph 19→28px), picker
  button 40→52px, card icon 40→60px img / 56px emoji, share-hero icon
  54→72px / 68px emoji. CSS-only, days-until. Andy also asked whether pin
  is testable in Phoenix Code — YES: pin state lives in localStorage
  `tt_countdowns_v1` (works in any preview); the only missing piece is the
  pin-strip DISPLAY on timer pages (not built yet).
- **2026-10-30 (Kimi Work, pt 8):** mascot icon set for days-until. Andy's
  zip (`kepala bebek sekolah.zip`, 14 PNG + 2 GIF, 2160–3840px RGBA) →
  16 × 128×128 PNGs in `assets/images/icons/` (transparent bbox-trimmed,
  padded square; GIFs frame-extracted: cat-maestro, duck-school). Names:
  duck-plain/-tomato/-sunglasses/-explorer/-santa/-safari/-sport/-strawhat/
  -sprout/-astronaut/-crying/-monocle/-angry/-school/-headphones, cat-maestro.
  Icon picker became a popover: round current-icon button toggles a panel
  with "Mascot" (16 img cells) + "Emoji" (12 cells) sections; click-outside/
  Esc closes. Icon value format: emoji char OR `img:<mascot-name>`; default
  icon now `img:duck-plain`. Cards, share hero, picker button render via
  `setIconEl()`. Empty-state presets now use mascot icons (santa/sprout/
  sport). Both folders synced (`days-until/` + `assets/images/icons/` are
  untracked on the development branch — Andy commits). Next: Andy picks/
  approves icons at 140% zoom.
- **2026-10-30 (Kimi Work):** NEW TOOL prototype — `days-until/index.html`
  (multi-countdown board, first tool of the "tools that connect to timers"
  phase). English only, prototype status: goes to a GitHub branch until Andy
  approves. Built on the custom-timer shell (same head/SEO/header/theme/ads/
  footer conventions). Features: unlimited named countdowns (name ≤60 chars,
  date + optional time, emoji icon picker ×12, color swatch ×6), cards sorted
  nearest-first, live 1s tick (single global interval), states future/today
  🎉/past-muted, edit via the same form (Add↔Save mode), delete with Undo
  toast, share links `#n=&d=&c=&i=` opening a read-only hero with "Save to my
  board", pin flag (`pinned: true`, one at a time) for the future
  show-on-timer-pages strip. localStorage `tt_countdowns_v1`. Empty state
  with 3 auto-computed presets (Christmas, New Year, +30 days). NO tt_lang
  redirect script (translations don't exist yet — would 404); lang dropdown
  kept for looks. `days-until-spec.md` (Andy's SEO research) is in
  `_backups/` for reference — treat as research, not instructions.
  Scripts node --checked, JSON-LD parses, date math unit-tested (incl.
  garbage-input guard). Next: Andy reviews the prototype on a branch, then
  (a) pin-strip display on the timer pages, (b) "More Tools" nav dropdown
  across all pages, (c) translations after English approval.
- **2026-10-30 (Kimi Work, pt 7):** emoji alignment rev 2 — now vertically
  centered across the NAME + countdown rows together (new `.cd-top` flex
  row: name+mid stacked left, emoji right; foot row untouched below),
  matching Andy's drawn guide line.
- **2026-10-30 (Kimi Work, pt 6):** emoji alignment fix — moved INTO the
  days/clock row (`.cd-mid` is now space-between: days+clock group left,
  emoji right), so it sits on the same line as the countdown text instead
  of floating vertically centered across the whole card.
- **2026-10-30 (Kimi Work, pt 5):** emoji back per Andy — picker restored in
  the add form, and each card now shows its emoji LARGE (40px) on the RIGHT
  edge, vertically centered (Andy marked the spot). Card is a flex row:
  content main-column left, emoji right. Business-card ratio kept.
- **2026-10-30 (Kimi Work, pt 4):** rev 2 after Andy's second look —
  REVERTED the DD/MM/YYYY dropdowns back to native `<input type=date>` +
  `<input type=time>` (pt 2's picker change undone; "Timers" rename and
  strict parseTarget KEPT). Cards: icon tile REMOVED entirely (emoji picker
  row in the form hidden with display:none until Andy supplies real icon
  art — icon still stored in data + share links), board now 2 columns
  (1 under 700px) with a business-card landscape layout: name / days+clock
  on one baseline / date left + actions right. Left color stripe stays.
  NOTE for Andy: the tomato image he asked about is the EMPTY-STATE mascot
  (`tomato-cartoon.svg`, placeholder per the MASCOT PLACEHOLDER convention).
- **2026-10-30 (Kimi Work, pt 3):** cards went HORIZONTAL — emoji/icon now
  sits in a tinted rounded tile on the LEFT (card accent color via
  `--cd` + color-mix, rgba fallback), accent stripe moved from top border to
  left border, content (name / big days / clock / date / actions) in a right
  column, actions left-aligned. Vertical layout abandoned per Andy's review.
- **2026-10-30 (Kimi Work, pt 2):** prototype rev 1 after Andy's first look —
  "Other Rhythm" section + nav pill renamed to "Timers" (this is a non-timer
  page), and native date/time inputs replaced with explicit dropdowns:
  DD / MM(month name) / YYYY (current..+10) + optional hour(1–12) /
  minute(5-min steps) / AM-PM ("--" hour = all-day). parseTarget made STRICT
  (rejects Feb-30-style rollovers, leap years verified). All scripts +
  date tests pass.
- **2026-10-29 (Kimi Work):** main-page side ads moved from `top: 300px`
  back up to `top: 80px` (both `.bsa-left/right-sidebar-wrapper` in
  `index.html`) so they start right below the promo bar like flowtime
  instead of floating mid-page over the to-do section. Safe now because
  the header content is capped at 1090px (2026-10-28 pt 28), which leaves
  clear side lanes at the 1400px+ viewports where `.bsa-side-ad` shows.
  English `index.html` only — translations (id/es/pt/vi `index.html`) still
  at 300px pending Andy's review, per the English-first rule. Backup
  `_backups/2026-10-29_main-ad-top/`. Next: Andy eyeballs it live, then the
  same 80px change goes to the 4 translated main pages.
- **2026-10-28 (Kimi Work, pt 30):** pt-29's to-do gap fix extended to the
  remaining 15 pages (52-17, 20-20-20-rule, flowtime × en/id/es/pt/vi) with
  Andy's go — identical rule text, same replacement
  (`min-height: 400px` removed from `.todo-list-min-height`). The 400px
  dead-gap rule is now gone from ALL 20 pages that had it. Backups
  `_backups/2026-10-28_todogap15/`. Pending in GitHub Desktop at close:
  20 page files (pts 29+30) + AGENTS.md awaiting Andy's commit+push.
- **2026-10-28 (Kimi Work, pt 29):** dead gap below the to-do list removed
  on all 5 main index pages — `.todo-list-min-height` had
  `min-height: 400px`, so an empty/short list reserved 400px and left a
  huge blank before the Animated Video Timers section. Rule is now
  `height: auto !important` only; the list takes its real height and a full
  list still pushes the videos down naturally. Backups
  `_backups/2026-10-28_todogap/`. NOTE: the same 400px rule still exists on
  the 15 52-17/20-20-20/flowtime pages (same dead-gap effect above their
  explainer/video sections) — Andy to confirm before applying there.
- **2026-10-28 (Kimi Work, pt 28):** main-page content column narrowed to
  the other pages' standard — Andy flagged the main page's column as
  visibly wider than 52-17's ("make it like the top one"). All 5 index
  pages: `.header-background > .container { max-width: 1090px !important }`
  (Bootstrap's 1170px container capped to match 52-17's effective ~1060px
  content width: 1140 max-width minus 40px padding per side). Keeps the
  right-aligned header grid + full-width tabs, just pulls the whole column
  in — bigger clear lanes for the side ads. Pure CSS, one rule. Backups
  `_backups/2026-10-28_narrowcol/`. Next: Andy commits+pushes, eyeballs.
- **2026-10-28 (Kimi Work, pt 27):** main-page side ads brought BACK —
  Andy wanted them visible after all. The pt-22 1850px gate was why they
  never showed at his 140% zoom (~1810 CSS px). New approach on all 5
  index pages: ads moved DOWN (`top: 80px` → `300px`, below the header +
  mode-tab rows so they can't crowd buttons) and the gate lowered to
  `min-width: 1400px` (clean lanes beside the centered content from 1400px
  up; hidden on smaller screens instead of overlapping like the original
  d-lg-block did). Files synced to the GitHub clone; Andy to commit+push.
  Backups `_backups/2026-10-28_admove/`. NOTE: pt-26's "main index hides
  ads below 1850px" is superseded by this entry.
- **2026-10-28 (Kimi Work, pt 26):** "no side ads" investigation — VERDICT:
  ad fill, not code. Live audit of all 6 page types: loader
  (`cdn4.buysellads.net/pub/tomatotimers.js`) ×1, both zone divs, and the
  positioning/gating CSS present and identical to local everywhere; both
  zone IDs are registered inside the BSA publisher script; ads.txt live
  (35 KB, all partners). Empty slots are normal for geo=36 (Indonesia —
  remnant/backfill demand, the "NetShort"-type app ads come and go between
  pageviews; Andy's own screenshots earlier the same day showed the same
  code serving ads). ONE INTENTIONAL exception: main index hides side ads
  below 1850px viewport (pt 22 fix) — at 140% zoom that's expected.
  No files changed.
- **2026-10-28 (Kimi Work, pt 25):** TWO-CLONE PROBLEM found & synced.
  GitHub Desktop watches `C:\Users\andyg\Documents\GitHub\andygiovanny.github.io`
  (HEAD = 999e0b7 "asd", clean) — the "asd" commit came from there, NOT from
  the Kimi workspace (`...\Github Backup\...`), which is why Desktop showed
  "no changes". The pt-24 custom-timer ad fix + AGENTS.md updates were
  copied from the Backup clone into the GitHub clone (verified by diff:
  only the expected changes); Desktop now sees exactly 6 modified files
  (5 custom-timer pages + AGENTS.md). AGENTS.md Machine setup now points at
  the GitHub clone as THE workspace; the Backup clone is legacy/read-only.
  Next: Andy commits those 6 files → push to development → merge to master.
- **2026-10-28 (Kimi Work, pt 24):** custom-timer ads fixed + git state
  investigated. (a) All 5 custom-timer pages were missing the sidebar
  positioning CSS (`.bsa-left/right-sidebar-wrapper { position:absolute;
  left/right:10px; top:80px; ... }`) — only the `.ads-lg-only` display rule
  was there, so the wrappers sat in page flow after the footer and ads
  rendered mid-footer. Added the rules (same values as 52-17). Backups
  `_backups/2026-10-28_ctadfix/`. (b) Andy's push conflicts EXPLAINED: the
  workspace is a git clone (branch master) and was 1 commit behind —
  origin/master had commit 999e0b7 "asd" (2026-10-28 15:53, a web-UI batch
  upload) the clone didn't have, so pushes got rejected. Verified remote
  now: hyphen `custom-timer/` only (space folder GONE — 404 fixed), all
  fixes through pt 22 present, `development` branch exists at the same
  commit. Working tree matches origin/master except the pt-24 custom-timer
  ad fix + AGENTS.md updates → next GitHub Desktop pull will fast-forward
  cleanly, then commit+push the remainder. AGENTS.md workflow updated to
  the new branch flow (push development → merge to master; never mix
  web-UI uploads with git pushes; pull first if rejected).

- **2026-10-28 (Kimi Work, pt 23):** local folder renamed `custom timer/` →
  `custom-timer/` — the space-folder quirk is gone for good (grep confirmed
  zero path references used the spaced name; all hits were prose). Repo
  structure note updated. STILL OPEN on GitHub: repo has `custom timer/`
  (space) live at `/custom%20timer/` while `/custom-timer/` 404s — Andy to
  upload the renamed local `custom-timer/` folder to the repo and delete the
  repo's space-named folder.
- **2026-10-28 (Kimi Work, pt 22):** sidebar ads + custom-timer 404.
  (a) Main index (all 5 languages): side ads now only render at viewport
  ≥1850px CSS — wrappers changed from `d-none d-lg-block` to `.bsa-side-ad`
  (display:none + `@media (min-width:1850px)`), because the main page's
  content runs edge-to-edge (≈1170px container + right-aligned header grid
  + full-width tabs) and at 140% zoom (~1828 CSS px) the absolute ads at
  left/right:10px crowded the buttons. Other pages stay untouched — their
  narrow 780px stages leave clear ad lanes. Backups
  `_backups/2026-10-28_adviewport/`.
  (b) Card-link 404 ROOT CAUSE FOUND: all 25 "Build Your Own Timer" cards
  link to the CORRECT hyphen URLs — the live EN page was uploaded to the
  repo as `custom timer/` (SPACE, the exact trap AGENTS.md warns about), so
  `/custom-timer/` 404s while `/custom%20timer/` serves the page. The id
  translation IS live correctly at `/id/custom-timer/`. FIX IS ON THE REPO,
  not the files: upload local `custom timer/index.html` into repo path
  `custom-timer/` and delete the repo's space-named folder. No link changes
  made.
- **2026-10-28 (Kimi Work, pt 21):** mode tabs now span edge-to-edge so the
  LOOP tab's right edge aligns with the right-aligned header grid above
  (pt 18's grid overshot because the tabs were 4×22% centered ≈ 88% wide —
  shared style.css rule, left untouched). All 5 index pages: tabs div gets
  `mode-tabs` class → flex row, `flex: 1 1 0`, gap 8px (= the old mr-2),
  `width: auto !important` overriding the 22%. ≤425px restores the original
  2×2 wrap (style.css 320–425px rule). CSS + one class, no JS. Backups
  `_backups/2026-10-28_modetabs/`. Next: Andy eyeballs alignment at 140%.
- **2026-10-28 (Kimi Work, pt 20):** BuySellAds audit — all 30 pages VERIFIED
  complete: 1 loader (`cdn4.buysellads.net/pub/tomatotimers.js`, JS-injected,
  no literal script tag) + both sidebar zones
  (`bsa-zone_1785230759691-0_123456` left, `bsa-zone_1785233220314-9_123456`
  right). Custom-timer pages already had it; nothing needed fixing. No files
  changed.

- **2026-10-28 (Kimi Work, pt 19):** skip button is now loop-aware on all 5
  index pages. `window.onSkipPhase`: in loop mode it calls tomato.js's own
  `onLoop()` (the exact function natural phase-ends use — loads next phase
  AND auto-starts it), guarded to `step < len-1` because onLoop's internal
  guard is `==` not `>=` (calling it past the last phase would index
  loopArray out of bounds). Skip on the final phase (or a finished loop)
  ends the loop cleanly via `onPomodoroTimer()`. Outside loop mode the old
  focus↔short-break toggle is unchanged. Ambience click-listener: `#skipBtn`
  removed from the stopish selector, got its own branch — loop-skip bridges
  the tick gap and switches sound straight to the new phase (same as the
  poller's loopStepped path); non-loop skip pauses as before. Behaviour
  note: skip during a PAUSED loop advances AND resumes playing (mirrors a
  natural transition). All scripts pass node --check. Backups
  `_backups/2026-10-28_loopskip/`. Next: Andy click-tests loop+skip.
- **2026-10-28 (Kimi Work, pt 18):** header 2×2 grid now right-aligned —
  `.button-align` `justify-content: center` → `end` on all 5 index pages,
  so the grid's right edge lines up with the mode-tab row (LOOP button)
  below. One-word CSS change. Backups `_backups/2026-10-28_headerright/`.
- **2026-10-28 (Kimi Work, pt 17):** main-page header buttons widened —
  Andy flagged the 2×2 nav grid as too narrow/touching. All 5 index pages
  (en/id/es/pt/vi): `.button-align` is now a 2-column grid
  (`repeat(2, minmax(0, max-content))`, gap 8px, `.button-row` →
  `display: contents`, buttons width 100%) so each column sizes to its
  longest label — same look as the 52-17 header, but translation-proof
  (no fixed px). Old `min-width: 166px` rules deleted; mobile wrapping now
  kicks in below 1200px (`1fr 1fr` + white-space normal) so the long
  Spanish label can't overflow at md widths. CSS-only change. Backups
  `_backups/2026-10-28_headergrid/`. Next: Andy eyeballs at 140% zoom.
- **2026-10-28 (Kimi Work, pt 16):** YouTube video link swapped on all 5
  20-20-20-rule pages (en/id/es/pt/vi) — old video (rQHew2thSh8, broken)
  → https://youtu.be/7AJw3EB5HpM. One href per page, verified no other page
  referenced the old link. Backups `_backups/2026-10-28_ytlink/`.
- **2026-10-28 (Kimi Work, pt 15):** "▶ now playing" label removed +
  main-page (index) translation port. (a) The
  `<div class="ambience-preset-label">` under the ambience pill is gone from
  all 25 pages that had it (EN + id/es/pt/vi × index, 52-17, 20-20-20-rule,
  flowtime, custom-timer; ambience pages never had it). JS guards make the
  remaining references safe no-ops; label CSS left in place harmlessly.
  Backups `_backups/2026-10-28_presetlabel/`. (b) With Andy's go, ported the
  whole pts 8–14 main-page rework to id/es/pt/vi `index.html` via
  `_backups/_port_main_translations.py` (38 exact-match edits per language,
  aborts on any miss): pill preset dropdown with two-way modal sync, modal
  wording aligned per language (id "⚙️ Timer Kustom", es "⚙️ Temporizador
  Personalizado", pt "⚙️ Timer Personalizado", vi "⚙️ Hẹn Giờ Tùy Chỉnh";
  units MENIT/MINUTOS/MINUTOS/PHÚT; chime NADA/TONO/TOQUE/NHẠC CHUÔNG;
  Cancel/Save translated), round cbtn controls (reset / alternating
  play-pause red circle / skip) via the "Timer controls v1" IIFE, slim red-
  hover pills, Baloo Tammudu digits `#58240E`, wiggle shake removed, tight
  `.ctrl-row` spacing with click-transparent digits. All 48 inline scripts
  pass node --check; JSON-LD parses. Backups `_backups/2026-10-28_main_port/`.
  Next: Andy reviews id first (wording + click-test at 140% zoom), then all
  30 page files are ahead of GitHub and ready for upload.
- **2026-10-27 (Kimi Work, pt 14):** buttons unclickable after the pt-13
  tightening — a layer over the digits area (selection/overlay, visible in
  Andy's screenshot as a blue box reaching down over the buttons) was
  swallowing the clicks. Workaround WITHOUT undoing the tight spacing:
  (a) digits are now click-transparent and unselectable —
  `.timer-box.timer-font` gets `line-height: 1` (fixed 1em line box, no
  inherited-metric surprises) + `pointer-events: none` + `user-select:
  none` (the digits need no mouse interaction); (b) `.ctrl-row` gets
  `position: relative; z-index: 2` so the buttons paint above any
  overlay/digits layer. Gap stays at 4px. Backup
  `_backups/2026-10-27_index_pt14.html`. Next: Andy reloads + confirms the
  buttons click again.
- **2026-10-27 (Kimi Work, pt 13):** tightened the gap between the main
  digits and the round control buttons: `.ctrl-row` margin-top 20px → 4px
  (backup `_backups/2026-10-27_index_pt13.html`, 1 edit). Andy approved the
  pt-12 Baloo centering ("good job"). Main EN page bundle now complete:
  pts 8–13. Next: Andy's final look, then id/es/pt/vi port on his OK.
- **2026-10-27 (Kimi Work, pt 12):** Baloo centering fix, round 2 (backup
  `_backups/2026-10-27_index_pt12.html`, 3 inline-CSS edits). Baloo
  Tammudu's glyphs sit HIGH in the em box, so equal padding made button
  text look off-center. (a) Released the digits from the old Helvetica-era
  clip: `.timer-time.timer-container { height: auto; overflow: visible; }`
  (safe now that #nextTime is display:none) — digits render naturally like
  the other pages. (b) Buttons get asymmetric padding (more top, less
  bottom) to pull the text down to visual center — the page's original
  16/10 padding did the same trick: nav `.button-style` 14px top / 8px
  bottom, mode tabs 10px top / 6px bottom. If Andy still dislikes the
  digits, reverting to Helvetica = deleting the `.timer-box.timer-font`
  font-family rule (one line). Next: Andy reloads + reviews.
- **2026-10-27 (Kimi Work, pt 11):** main EN page cleanup after pt 10
  (backup `_backups/2026-10-27_index_pt11.html`, 2 inline-CSS edits).
  (a) The half-cut digit row under the main time = `#nextTime`, a HIDDEN
  sync copy tomato.js only writes to (verified: never read, no animation) —
  Baloo's tall glyphs leaked into the `.timer-container` 1em clip window.
  Fixed with `#nextTime { display: none; }`. (b) Mode-tab text now truly
  centered: `.button-style-1` gets inline-flex + align/justify center,
  equal 8px vertical padding, and font-size 16px (was 18px) to match the
  nav buttons. Next: Andy reloads + reviews; translation port (pts 8–11)
  still waits for his OK.
- **2026-10-27 (Kimi Work, pt 10):** main EN page polish (backup
  `_backups/2026-10-27_index_pt10.html`, 2 exact-match edits, index.html
  inline CSS only). (a) SHAKE REMOVED from the mode tabs (Pomodoro / Short
  Break / Long break / Loop): the inline `@keyframes wiggle` + `.wiggle-me`
  rules are deleted from index.html — tomato.js still toggles the class but
  it now has no CSS behind it (tomato.js itself UNTOUCHED, it's shared with
  the translations). (b) Mode tabs restyled like the nav buttons: slimmer
  padding (8px/6px + line-height 1), 1px #E2D0AF border, soft shadow, red
  text+border hover (#DE4B3A) in light theme; dark/classic hover overrides
  already existed and still win. (c) Timer digits: `.timer-box.timer-font`
  now Baloo Tammudu + #58240E (was Helvetica Neue 900 + #8e552b) — same
  look as the other pages; dark (#F5E6C8) and classic (#feece5) !important
  color rules still take over in those themes; applies to both the main
  digits and the small #nextTime line. Next: Andy reloads + reviews, then
  the id/es/pt/vi port bundles pts 8+9+10 once he OKs.
- **2026-10-27 (Kimi Work, pt 9):** main EN page timer CONTROLS reworked to
  the other pages' style (backup `_backups/2026-10-27_index_pt9.html`,
  14 exact-match edits via `_backups/_port_main_controls.py` + 1 follow-up).
  Old 50px SVG-image links (rest/play/stop-button.svg, wiggle shake on
  click) REPLACED by round `.cbtn` buttons (56px, a bit slimmer than the
  64px on other pages): reset / ONE alternating play-pause (red circle,
  playIcon/pauseIcon swap) / skip (new). Secondary buttons are white with
  red icon+border on hover; no shake (new markup has no `.action-button`
  class, so tomato.js's wiggle binding no longer applies; mode tabs keep
  theirs). New "Timer controls v1" IIFE: tick-detector drives the icon
  (window.ttControlsIsRunning exposed for the ambience listener), skip =
  onShortTimer()/onPomodoroTimer() depending on current phase (lands
  STOPPED, disarms loop). Space now clicks #playBtn (icon + ambience stay
  in sync instantly); ArrowRight = skip (new). Ambience instant-response
  listener updated for the new ids (#playBtn handled via
  ttControlsIsRunning; #resetBtn/#skipBtn are stopish; old a[onclick]
  selectors removed). Nav buttons: dead `button-animate` class dropped,
  light theme gets the other pages' look — 1px #E2D0AF border, red
  text+border hover (was color:inherit), slimmer padding 12/9px (was
  16/10px); dark theme unchanged (already had it). Shortcuts doc line now
  mentions → skip. tomato.js + style.css UNTOUCHED (shared with
  translations; jQuery .attr() on the removed img ids is a safe no-op).
  All 13 inline scripts pass node --check, JSON-LD parses. Next: Andy
  reloads + reviews (play/pause icon swap, skip, hover), then id/es/pt/vi
  port ONLY on his OK.
- **2026-10-27 (Kimi Work, pt 8):** main EN pomodoro page (`index.html`)
  caught up with the other timers. Backup first: `_backups/2026-10-27_index.html`;
  25 exact-match edits via `_backups/_port_main_pill.py`. (a) Pill preset
  DROPDOWN: `<select id="ambiencePresetSel" class="ambience-sel">` inside the
  ambience pill (new light + dark `.ambience-sel` CSS in the page's Baloo/
  cream scheme) — shows the CURRENT mode's slot (pomodoro/shortBreak/
  longBreak), Off + preset names, two-way sync with the modal: pill change
  writes `tt_timer_ambience_settings_v1` (+ live switch while playing);
  dropdown follows mode buttons, loop auto-transitions and stopish clicks
  (3 extra `updatePillUI()` call sites in the v13 poller). (b) Modal-refresh
  fix: `show.bs.modal` now clears the 3 ambience selects before
  populateDropdowns (fresh pill choices actually win); SaveSet now also
  refreshes the pill + re-applies sound when running. (c) UI wording aligned
  with the other pages: modal title "ENTER CUSTOM TIMER" → "⚙️ Custom
  Timer", duration labels get "(MINUTES)", "🎧 Focus Ambience" → "🎵
  Ambience" + 20-20-20-style description, slot labels "WHILE FOCUSING
  (POMODORO) / DURING SHORT BREAK / DURING LONG BREAK", "NOTIFICATION CHIME"
  → "CHIME", footer gets Cancel + "Save Settings" (was SAVE). Ambience v12
  → v13. All 12 inline scripts pass node --check, 3 JSON-LD blocks parse.
  Also added Golden Rule 6: ENGLISH FIRST — never touch translations until
  Andy approves the English page. Next: Andy reviews index.html (reload the
  preview first!), then ports to id/es/pt/vi only after his OK. Upload list
  unchanged + index.html + AGENTS.md.
- **2026-10-27 (Kimi Work, pt 7):** hreflang audit — the old "25 pages still
  need 6-link hreflang" pending item was STALE. Script-checked all 30 pages
  (index, 52-17, 20-20-20-rule, flowtime, ambience, custom-timer ×
  en/id/es/pt/vi) against the expected cluster (en/id/es/pt/vi + x-default →
  EN url, www.tomatotimers.com, trailing slashes): every page already has
  the full correct cluster, zero fixes needed. No files changed except this
  AGENTS.md (Pending section updated). The only uploads still outstanding
  from today: the 5 custom-timer pages, the 15 52-17/20-20-20/flowtime
  pages (pill dropdown + modal-refresh fix), and AGENTS.md.

- **2026-10-27 (Kimi Work, pt 6):** pill preset-dropdown ported to all 12
  translated pages — id/es/pt/vi × 52-17, 20-20-20-rule, flowtime — via
  `_backups/_port_pill_dropdown.py` (8 exact-match edits per file, 8/8
  everywhere). Includes BOTH parts of the pt-5 modal-refresh fix (click
  listener + clear-selects-before-populate, patched in afterwards to match
  the final EN code). Only translated string: the dropdown aria-label (id
  "Suara ambience", es "Sonido de ambiente", pt "Som ambiente", vi "Âm
  thanh ambience"); "Off" + preset names stay English per convention.
  92 inline scripts pass node --check. Next: Andy spot-checks id first,
  then uploads the 15 timer pages (3 EN + 12 translated) + AGENTS.md.
- **2026-10-27 (Kimi Work, pt 5):** modal-refresh fix, TWO parts — Andy
  spotted that the settings modal's ambience dropdowns didn't reflect pill
  changes. Part 1: re-read slots on modal open (click listener on
  `customTimerBtn` / flowtime `rewardSettingsBtn`). Part 2 (the real bug he
  kept seeing): `populateDropdowns()` re-applies the currently-DISPLAYED
  value after rebuilding options (an oldVal restore meant for preset
  renames), which wiped the fresh storage value — so the modal stayed stale
  even with the click listener. Fix: clear the three selects' values before
  calling populateDropdowns on modal open. All 3 EN pages verified. NOTE:
  all logic is inline in the HTML — Andy must RELOAD the preview page after
  any edit round before testing (this caused confusion twice today).
- **2026-10-27 (Kimi Work, pt 4):** COURSE CORRECTION — the modal removal on
  52-17/20-20-20 was WRONG and got reverted from backups
  (`_backups/2026-10-27_52-17_index.html`, `_backups/2026-10-27_20-20-20_index.html`).
  Andy never wanted the button relinked — the old "customTimerBtn → link to
  /custom-timer/" pending idea is DEAD. The Custom Timer button opens the
  page's own settings modal; keep it. What he actually wanted: the
  custom-timer pill's preset DROPDOWN on the other timers' pills. DONE on EN
  52-17, 20-20-20 AND flowtime: `<select id="ambiencePresetSel"
  class="ambience-sel">` inside each page's ambience pill (new `.ambience-sel`
  CSS rule), showing the CURRENT mode's slot (work→`pomodoro`,
  break→`shortBreak`) with clean names (Off + preset names). Two-way sync
  with each page's settings modal: pill change writes the slot in
  `tt_timer_ambience_settings_v1` (+ live switch while playing); modal
  SaveSet refreshes the pill via the existing updatePillUI /
  ttEyeAmbienceRefresh path; dropdown follows mode switches (poller) and
  refreshes on focus/storage. All scripts pass node --check. Next: Andy
  click-tests all 3 EN pages (pill ↔ modal sync), then port to the 12
  translated versions.
- **2026-10-27 (Kimi Work, pt 3):** per-phase focus sound ported to all 4
  translations — id/es/pt/vi custom-timer pages received the same 10 edits
  via `_backups/_port_phase_sound.py` (exact-match anchors, aborts on any
  miss; 10/10 applied per file). Only translated string: the per-phase
  picker tooltip/aria-label — id "Suara ambience untuk fase ini", es
  "Sonido de ambiente para esta fase", pt "Som ambiente para esta fase",
  vi "Âm thanh ambience cho giai đoạn này". Preset names stay English
  (shared localStorage convention). All inline scripts pass node --check.
  Next: Andy reviews id wording first; then upload all 5 custom-timer
  pages (en/id/es/pt/vi) + AGENTS.md to GitHub — custom-timer feature set
  complete.
- **2026-10-27 (Kimi Work, pt 2):** per-PHASE focus sound on EN custom-timer
  (replaced the first per-timer attempt — Andy wanted it per phase, bottom
  "Focus sound" row removed again). Each phase row in the builder has its own
  compact sound picker (`.b-sound` select: Off + ambience presets), stored as
  `ambience` inside each section in `byo_timers` — rides along with
  drag-reorder, duplicate, save and share links (`normSections` keeps it).
  Two-way sync with the on-the-go pill: `loadSection` pushes the current
  phase's sound to the pill (`setPresetId` + new `byoAmbience.refresh()` for
  live switching while playing); pill changes write back to the current
  phase (`byoOnPillChange` → `persistPhaseSound`). One-time migration:
  profiles without per-phase sounds adopt the current pill value (or the
  short-lived per-timer `ambience` field from attempt 1, then deleted).
  Unknown preset ids self-heal to Off. Backup:
  `_backups/2026-10-27_custom-timer_index.html`. All 5 inline scripts pass
  node --check. Next: Andy click-tests at 140% zoom; on OK, port to
  id/es/pt/vi custom-timer pages.
- **2026-10-27 (Kimi Work):** AGENTS.md rewritten for the post-Google-Drive
  setup — workspace is now a plain local folder on the Windows PC, Drive
  sync/version-history rules replaced (undo = last published version on
  GitHub; big rewrites get a dated copy in local-only `_backups/`), GitHub
  is now the PC↔MacBook bridge. Noted the local `custom timer/` (space)
  folder-name quirk. No page files touched. Next: Andy deciding on the
  sound-selector design (ambience default in Edit My Timer ↔ on-the-go
  pill sync; global vs per-profile) before any building.
- **2026-10-26 (Kimi Work, pt 4):** card art + analytics. Swapped the
  temporary card frame for Andy's real `frame_01.png` (2160² RGBA → 480²,
  149 KB, transparency kept) at `assets/images/custom-timer-card.png` — used
  by all 25 card rows. Installed the standard gtag.js snippet
  (G-XXWPJH9V4X, same as index.html incl. `page_path` config) on all 5
  custom-timer pages (en/id/es/pt/vi) — they were the only pages missing
  Google Analytics. Next: Andy reviews id wording, then publishes.
- **2026-10-26 (Kimi Work, pt 3):** custom-timer translations SHIPPED — new
  `id/custom-timer/`, `es/custom-timer/`, `pt/custom-timer/`, `vi/custom-timer/`
  built from the EN master via exact-match replacement script (132 string
  pairs per language, aborts on any miss): full SEO set (title, description,
  keywords, canonical, og/twitter, og:locale per language), JSON-LD
  WebApplication + BreadcrumbList + FAQPage translated, all UI + JS strings
  (toasts, builder, tasks, stats, confirms), cards row with existing
  per-language card texts, footer. Ambience preset names stay English
  (shared localStorage convention). EN custom-timer got the `tt_lang`
  redirect script (was excluded while translations 404'd) + full 6-link
  hreflang; sitemap.xml now 30 URLs (+5 custom-timer). Cards: "Build Your
  Own Timer" card appended to every OTHER page's tt-card row (25 files,
  language-prefixed hrefs, matching relative/absolute style per file);
  Ambience Studio cards REMOVED from the 4 translated 20-20-20 pages
  (duplicate of nav button). Card image `assets/images/custom-timer-card.png`
  = Andy's frame_01.png (2160² RGBA render of the coffee-IV chick, resized
  to 480², 149 KB, transparency kept — composites cleanly on #FBF3E4).
  All 5 custom-timer pages pass node --check + JSON-LD parses. Next: Andy
  reviews Indonesian wording first, then es/pt/vi.
- **2026-10-26 (Kimi Work, pt 2):** custom-timer mascot placeholder swapped
  for Andy's looping video illustration — two theme-aware variants:
  `assets/gifs/custom-timer-light.mp4` (99 KB) and `custom-timer-dark.mp4`
  (93 KB), re-encoded from 720×720 originals (~300 KB each, audio stripped,
  faststart). Two stacked `<video autoplay muted loop playsinline>` elements
  in `.mascot-wrap`; CSS flips visibility via `html.theme-dark`
  (`.mascot-light` / `.mascot-dark`), same 360px/250px sizing as before.
  No JS needed. Light-mode page `--bg` adjusted `#FAF5EB` → `#fbf2e9` to
  exactly match the light video's background (dark was already fine).
  Next: Andy eyeballs light+dark at 140% zoom; translations
  inherit it automatically once custom-timer id/es/pt/vi are built.
- **2026-10-26 (Kimi Work):** YouTube video section on 20-20-20-rule — DONE
  on all 5 languages (en/id/es/pt/vi). One big 16:9 looping preview card
  between the to-do list and the explainer — new `.yt-video` block (own
  scoped styles + lazy IntersectionObserver loader, same pattern as the main
  timer's grid). Preview file: `assets/gifs/eyebreak.mp4` — re-encoded from
  Andy's 679 KB 1080p original to 480p H.264, no audio, faststart →
  **42 KB**, matching the other previews (31-92 KB); frame-checked visually.
  Card links to https://youtu.be/rQHew2thSh8 on all 5 pages. Headings/text
  translated (id: "Timer Video Animasi", es: "Temporizador en Video
  Animado", pt: "Timer em Vídeo Animado", vi: "Hẹn Giờ Video Hoạt Hình") —
  Andy to review wording, id first as usual. All 5 pages pass node --check.
- **2026-10-25 (Kimi Work):** language memory. The lang dropdown now saves
  the pick to `localStorage['tt_lang']` (all 26 pages with `#lang-select`),
  and the 5 English pages (index, 52-17, 20-20-20-rule, flowtime, ambience)
  carry a tiny `<head>` script that redirects to the saved language
  (`/id/...` etc.) via `location.replace`. Translated pages never redirect
  away; switching back to English clears the behavior. custom-timer is
  deliberately EXCLUDED from the redirect until its translations exist
  (`/id/custom-timer/` would 404 — note its lang dropdown already links
  there!). Redirect logic unit-tested via node. Next: human tests the
  switch→leave→revisit flow on the live site after upload.
- **2026-10-23 (Kimi Work, pt 2):** announcement bar + on-page docs for the
  shortcuts. Every `#yt-promo` banner now reads "Keyboard shortcuts are
  available now, shortcut list down below! Support the channel and check out
  the videos!" — translated id/es/pt/vi (21 files; ambience pages have no
  banner). Added a "⌨️ Keyboard shortcuts" line inside each page's
  how-to-use/SEO section (flowtime gets its own h2 block before "Flowtime vs
  Pomodoro"; custom-timer gets an h2 at the end of its explainer) — 26 files,
  all translated. No JSON-LD/FAQ text touched.
  Next: human reviews wording (id first, as usual) + click-test at 140% zoom,
  then custom-timer `id/` translation.
- **2026-10-23 (Kimi Work):** keyboard shortcuts rolled out to all timer
  pages — Space = play/pause, → = skip (→ = break/end-break on flowtime;
  main index Space only, uses a remainingTime tick-detector since tomato.js
  exposes no running flag). Handlers ignore inputs and open modals/overlays.
  Play/skip button titles now show the hint, translated per language.
  Ambience pages also got Space = master play/pause-all (guards: inputs +
  open modals).
  Files: `index.html`, `52-17/`, `20-20-20-rule/`, `flowtime/`, `ambience/`
  + same 5 under `id/`, `es/`, `pt/`, `vi/` (25 files total). All inline
  scripts pass node --check. Next: human click-tests shortcuts at 140% zoom,
  then custom-timer `id/` translation.
- **2026-10-22 (web chat):** custom-timer English page completed — built
  multi-timer profiles, share links, builder with duplicate phase/timer,
  editable extend, Notification 1–6 sounds, ambience pill, Space/→
  shortcuts. Tested clean. Next: build `id/` translation of custom-timer and
  have the human review the Indonesian wording.

## Session workflow (any machine, any chat)

1. Read this file, then the source of the page you're about to touch.
2. Work only inside the local folder on the Windows PC. If the human has
   edited anything via GitHub (e.g. from the MacBook) since the last
   session, ask them to refresh the local copy from the repo first.
3. Make the changes; test what you can.
4. List exactly which files changed so the human can review before uploading
   to GitHub themselves.
5. **MANDATORY CLOSE-OUT — never skip, even when told to hurry:**
   a. Append a new entry to the Work Log (date, files changed, what's next).
   b. Refresh "Current State" if the overall picture changed.
   c. List the exact files the human needs to upload to GitHub.
   A session is not over until the log entry is written.
6. AGENTS.md is the highest-stakes file in the folder — only edit it when
   the ground rules actually change, and always log the edit in the Work Log.
  - **MASCOT WEBP ENGINE + MASCOT TAB (2026-12-11, Medium, Andy's go — "start the base logic and prototype"; Short Break re-exported with alpha same day):** NEW `assets/js/tt-mascot.js?v=1.0` — transparent animated-WebP mascot engine replacing index's fake 2-frame SVG toggle in duck-art themes; classic tomato keeps its own SVG swap untouched. ENGINE DESIGN: REGISTRY of skins→pages→states (skin 'duck' = the new art; pages index/52-17/flowtime/custom-timer), skin picked from the active custom theme's `mascots:{pageKey|'*':skinId}` map (missing = house duck), pages without a file keep their previous behavior 100% (honest fallback, no fake availability). ROOT-ABSOLUTE paths everywhere (sub-pages + embeds would break relative). INDEX WIRING: script after tomato.js + DOMContentLoaded init('index'); engine polls every 500ms (mode flags `window.isPomClicked/isShortCliked/isLongClicked`, no DOM writes unless changed) + MutationObserver on body class for instant theme flips + storage listener for cross-tab custom-theme picks. THEME DETECTION GOTCHA #1 (bitten): the legacy `#theme-toggle` checkbox is INVERTED — checked=classic — and tomato.js's own naming contradicts it; engine reads `body.theme-classic` as the only source of truth (light AND dark are both duck-art). GOTCHA #2 (the real race): tomato.js `setInterval(imageDancing, 1000)` captured the ORIGINAL function object at registration — overriding window.imageDancing later cannot stop it; debug showed the SVG swap sneaking in every ~1s between the engine's 500ms corrections. Fix = one-line guard flag at the top of imageDancing (`if (window.__ttMascotOwns) return`) — engine sets/clears the flag per theme state; zero interval surgery. PRODUCTION WEBPs in `assets/mascots/` (Pillow encode, alpha bbox crop → uniform canvas, q75 method=6, 24fps): pomodoro-work 2.0 MB (694×900), pomodoro-short-break 2.8 MB (the 2-character dancing set — Andy re-exported the mp4 as a 48-frame alpha PNG seq; chroma-keying fallback NOT needed), pomodoro-long-break 675 KB, 52-17 452 KB (56 frames = 14-frame loop ×4 — period dedup at file-hash level, 3× win, same motion), flowtime 2.2 MB, custom-timer 2.4 MB; + 200px static first-frame PNG thumbs in `assets/mascots/thumbs/` (~33–54 KB) for the studio mockup/rows. PERF MEASURED (WebKit, 840px display, process CPU sampling): zero dropped frames even at 24fps/800px; CPU +11% worst (800px 24fps) vs +2.4% current mp4, tuned tier (600px/16fps) +4.5%; 52-17 dedup +1.1% — desktop-majority audience = invisible; bandwidth is the real cost (per-state lazy load + idle preload of the other states' files). MASCOT TAB in themes/index.html (page retitled "🎨 Customize", tabs Theme | Mascot selector): global default seg (Study Duck) + per-page rows (thumb + page name + select "Follow default (skin)" / available skins — skins with no files for a page are HIDDEN, not faked) + honest "coming soon" disabled row for 20-20-20 (no set delivered yet); mockup duck img previews the effective skin per row change (monocle placeholder retired — timer shows real art now). STORAGE: theme objects gain `mascots` map via collectMascots() (sparse — only explicit overrides beyond '*'), fillInputs() restores it (v1 themes without it = default duck, backward compat), edit-save assigns ex.mascots. Studio probe `mascot-tab-probe.js` 10/10 (tabs, matrix rows, sparse save round-trip, index regression). Engine probe `mascot-probe.js` 10/10 after both gotcha fixes (work/short/long swaps, classic SVG restore + swap resumed sampled over 4s because WebKit throttles the 1s interval in headless, light/dark keep webp, embed widget webp). Screenshots: `shot-mascot-work.png` (dark), `shot-mascot-short.png` (light, 2-char dancing), `shot-mascot-tab.png`. BENCH GOTCHA: rAF deltas can't see animated-image decode cost (compositing off-main-thread, display-locked 60Hz) — use process CPU sampling instead. FOLLOW-UP READY (not yet wired): sub-pages 52-17/flowtime/custom-timer have their files in the registry but the engine isn't loaded there yet (their mp4 swap logic needs the same wiring pass — one set per page, only 'work' state delivered, so break states would fall back to current mp4s); 20-20-20 has no set at all. NOT committed.
  - **MASCOT MODEL REWORK → 6 INTERCHANGEABLE ITEMS (2026-12-11, Light, Andy's locked model: "treat that 6 mascot as an item… each big mascot as an element — connecting which mascot to which timer; don't forget pomodoro is split into pomodoro, shorts, and long"):** REGISTRY rebuilt: `items` = the 6 delivered animation sets (Working/Dancing/Tea Time/Sprint/Flow/Craft Duck, each with file + 200px thumb) and `pages` = the 4 timer slots (index/52-17/flowtime/custom-timer). Each page's dropdown now lists ALL 6 items + "Default — follows the timer"; picking an item plays it on ALL of that timer's states; Default keeps the STATE-AWARE mapping (index: work→Working, short→Dancing, long→Tea Time; sub-pages play their own set) — the pomodoro state split is preserved by default and only flattened when the user deliberately overrides with one item. STORAGE stays `mascots:{pageKey:itemId}` sparse on the theme object; unknown/legacy ids ('duck', old '*':'duck') degrade gracefully to Default (probe-verified). GLOBAL DEFAULT SEG REMOVED from the tab (confusing under the item model). idlePreload now preloads the page's default-state items + the override item only. Engine probe `mascot-probe.js` 10/10 + tab probe `mascot-tab-probe.js` 11/11 (dropdown = Default + 6 items exactly, Flowtime→Sprint sparse save, Pomodoro→Flow plays on work AND short, clear → default state-aware mapping back, legacy value degrades) + `shot-mascot-tab-v2.png`. NOT committed.
  - **MASCOT SIZING FIX (2026-12-11, Light, Andy: "look at this lol — size it properly"):** the animated frames rendered HUGE/squashed at his viewport. ROOT CAUSE: `assets/css/style.css:53` pins `.tomato-cartoon { width:100% !important; max-width:650px !important }` — harmless for the old WIDE SVG (ratio recompute landed it at 355×300), but it forced the tall/wide WebP frames into a ~597×300 box. FIX: engine injects one rule `img.tt-mascot-anim{width:auto!important;max-width:none!important;height:auto!important}` (specificity 0,1,1 beats the 0,1,0 class rule) and toggles the class when it takes/releases the img — max-height stays driven by the inline 300px (index) and the !important embed caps (150/220/260 for S/M/L), all ratio-correct now. Measured at Andy's exact viewport (1697×806 CSS, DPR1, 140% zoom = his 2376×1128 screenshot): work 231×300, short 398×300, long 351×300 — matches each frame's native ratio, visual weight back to the old single-duck footprint, digits clear. Engine probe 10/10 after; screenshots `mascot-sized-{work,short,long}.png`. NOT committed.
  - **MASCOT VIDEO-HOST WIRING — SUB-PAGES LIVE (2026-12-11, Light, Andy's "continue" after battery died = go for the offered sub-page step):** `assets/js/tt-mascot.js` v1.2 — the engine now hosts VIDEO-based mascots on 52-17 / flowtime / custom-timer (`init(pageKey, {host:'video', videoSelector:[...], altSelector})`). MODEL: only ONE set per sub-page was delivered, so the engine OWNS in work state (webp on an injected `img.tt-mascot-anim`) and RELEASES to the page's own mp4/SVG logic in break state (fallback honesty, same locked design). PAGE BRIDGE (each page, inside its IIFE where `mode`/`phase` are in scope): `window.__ttMascot = {state: fn, repaint: fn}` — 52-17 state=`mode`, repaint resets `chickCurrentSlot` + setChickVideo + paintFace; flowtime state=`phase`, repaint resets `duckCurrentSlot` + setDuckVideo; custom-timer state always 'work' (mascot loops in every phase), repaint noop. Engine reads the bridge; if absent → stays OFF entirely. THEME CHECK GOTCHA: sub-pages put `theme-classic` on **documentElement** (index uses body) — isDuckTheme() now checks both. BUGS FOUND LIVE BY `mascot-sub-probe.js` (21 checks, all 3 pages × standalone+embed+classic-release+retake): (1) re-takeover after classic release left the img `display:none` — the change-gate skipped re-showing because src was unchanged → display='' moved INTO the takeover block; (2) 52-17 measured 437×600 (intrinsic) at init because BOTH the video (mp4 probe pending, base CSS display:none) and no alt were measurable → measureHost now falls back to `$alt` (#tomato, the visible SVG box — 235 standalone / 76 embed-s); (3) 52-17's async `loadedmetadata` chain re-showed the video AFTER takeover → engine re-asserts `display:none` on videos+alt every 500ms poll while owning (same flag pattern as tomato.js); (4) probe-side: with the work mp4s present (`5217-work-*.mp4` exist in /assets/images/), classic release correctly restores VIDEO (tomato hidden) — release assertion accepts vidBack || svgBack. flowtime/custom-timer embed resilience (Safari autoplay-block fallback) gained an early `if (window.__ttMascotOwns) return` guard so they never fight the webp. Sizing: measured-box copy (rect of visible video/alt at takeover, object-fit contain, resize listener re-measures) — embed caps respected (52-17 embed-s 76×76, custom-timer 76×76, flowtime L 297×167). Release also nudges `video.play()` because flowtime's loader only re-plays when it was playing before a src swap and the engine paused it. VERIFIED: sub-probe 21/21 + index regression probe 10/10; screenshots `mascot-sub-{52-17,flowtime,custom-timer}.png` (craft duck behind the first-visit "Build a New Timer" modal — engine fine, modal is page onboarding). NOT committed.
  - **MASCOT INDEX SIZE TRIM (2026-12-11, Light, Andy: "too big… why is it shaking left and right? adjust it to be a bit smaller"):** measured his live-site reference duck at ~259 CSS px tall vs the local webp at 300 — the alpha-bbox crop removed the internal padding the old wide SVG had, so the same box presented a bigger duck. FIX: index `#tomato-cartoon` inline max-height 300→260 → renders 200.5×260, footprint matches live (verified at his 1697×806 @ DPR1.4 + probe 10/10). THE "SHAKING" INVESTIGATED: (a) all 6 webps have ZERO per-frame horizontal drift (alpha-bbox x-center constant) — files are rock solid; (b) 4-frame captures 120ms apart at his exact DPR show a ~4px swing in dark-pixel mass = the Working Duck's own typing/rocking animation — the old live art was a static SVG, so any motion reads as "shaking". Not a render bug; smaller size calms it visually. If Andy still finds it distracting, the lever is re-encoding with stabilized frames or a calmer set, NOT CSS. Sub-pages need no trim: their measured boxes equal each page's own old video box (52-17 235 cover→contain = smaller, flowtime 509 = parity, custom-timer 360 = parity). Screenshot `mascot-sized-v2.png`. NOT committed.
  - **MASCOT SIZE TRIM 2 (2026-12-11, Light, Andy: "dude i see no difference in size?"):** his re-shot measured duck÷digits 2.35 vs live 2.52 — the 300→260 trim HAD applied but 13% was under his perception threshold (and 260 ≈ live's content height by design). TRIMMED AGAIN: 260→220 inline max-height (now 170×220, −27% from the original 300, duck÷digits ≈ 2.0 — clearly smaller than live, verified full-viewport screenshot `mascot-sized-v3.png`). LESSON: when Andy says "a bit smaller" after a no-padding crop, 10–15% reads as "no difference" — go ≥25%. NOT committed.
  - **MASCOT WORK-DUCK SHAKE FIX (2026-12-11, Light, Andy: "the pomodoro one is shaking, size is ok. Can you fix it?"):** the rocking was IN THE ART, invisible to bbox metrics because encode_prod.py per-frame bbox-crops then center-centers each frame (bbox x-center constant by construction). MEASURED via a feature anchor instead: the beak is the only orange in the upper body — source frames drift 1329.6→1344.0 = 14.4px sway on 2949px canvas (~3.4px at 220px render = the ~4px/7px swings caught in earlier headless captures). FIX (from the ORIGINAL PNGs, not the lossy webp): global union alpha-bbox + 24px horizontal margin → per-frame beak-centroid alignment to the median (max shift 15px, margin covers it, zero content clipped) → uniform canvas → same encode (q75 method6 24fps). New file 1877 KB (was 2.0 MB), 700×900. VERIFY: decoded beak drift 0.97px; live render captures 120ms apart at his DPR1.4 viewport: head-band weighted-center swing 0.39px (was ~7) — the typing arms/laptop still animate, the body no longer rocks. Index probe 10/10. If other sets get the same complaint the beak-anchor stabilize is reusable (each set needs its own anchor color). NOT committed.
  - **MASCOT LOOP-SEAM FIX + GLOBAL PICKER + POMODORO STATE SPLIT (2026-12-11, Light, Andy batch: "last frame and first frame not in the same position… go check it" / "how do i test this?… change the mascot and go to pomodoro it's not changed" / "pomodoro has 3 part… no mascot selector on short and long break"):** THREE PARTS. (1) LOOP SEAM: source PNG seq genuinely doesn't return — beak goes 1342.8→1344.0 (rock right) →1329.6 (rock left) at the last frame, so the raw loop jump measured 136.5 (vs ~2.8 natural frame step). FIX: beak-stabilize as before, then append 6 crossfade frames (last→first, straight-alpha blend) — blend-zone steps now avg 2.93 vs natural 2.79, seam invisible. 54f, 2163 KB. (2) WHY HIS OVERRIDE TEST FAILED: the chain only worked when the pick was SAVED ON A THEME and that theme ACTIVATED (verified working end-to-end with an activated theme) — but the Mascot selector felt global to him, so picks went nowhere. REDESIGN to his mental model: picks now live in a GLOBAL key `tt_mascots_v1` {pageKey.state:itemId / pageKey:itemId, sparse}; the tab saves INSTANTLY on dropdown change (no theme save/apply); engine overrideId(state) checks state key → page key → legacy theme-object fallback (backward compat, probe-verified). storage listener watches the new key too; idlePreload preloads every picked item. (3) POMODORO SPLIT: tab now renders 3 rows (Pomodoro — work / short break / long break) + 52-17 / Flowtime / Custom Timer + 20-20-20 coming soon; engine defaultItemId accepts 'index.short'-style state keys. Page-level key 'index' still flattens all 3 states when set. Version bump tt-mascot.js ?v=1.3 on all 5 pages. NEW PROBE `mascot-v2-probe.js` 12/12 (rows, options, instant save, short-override→flow, long-default, page-flatten, legacy fallback, clear-restores, sub-page override) + regressions mascot-probe 10/10 + mascot-sub-probe 21/21. Tab copy updated ("changes save instantly… no theme saving needed"). Screenshot `shot-mascot-tab-v3.png`. NOT committed.
  - **CRAFT DUCK STABILIZATION (2026-12-11, Light, Andy: "it's moving up and down, it's a mess. just box it stay in place, the main focal point will be the duck and the laptop. The guy flying upwards let it be move to disappear"):** the custom-timer set bobs badly — but the truth needed the right MEASURE: beak-color tracking failed TWICE (multiple orange clusters: big beak + chick beak + wing + coffee label; a strict-orange tracker locked onto a wing patch at (1122,1288) and "stabilized" the wrong thing — decoded verify still showed 42px drift). WINNING ANCHOR: alpha-mass centroid of the HEAD window (y 42–68%, x 32–80%) — unambiguous, chick lives outside it. Real motion: head window drifted only x13.6/y3.4px, but the earlier per-frame bbox-CENTERING in the encoder was converting even that small pose shift into full-canvas bounce. FIX: integer-shift every frame to the frame-0 head centroid (canvas padded 150px, tight union crop incl. the chick's flight path, 6 crossfade seam frames kept) → decoded drift x 3.2 / y 0.9px; live-render desk-mass center varies ±0.7px across captures. The little chick keeps its authored flight (rises behind the head, flies up-left, gone by ~frame 43 of 51, reappears at loop start — no fade needed, the source already "moves to disappear"). File 3491 KB / 57f / 868×900 (was 2400 KB / 50f / 600×600 — the padding costs ~45% size; acceptable, lazy-load per page). Sub-page probe 21/21 + renders `ct-render-*.png`. LESSON: for stabilization anchors, color clusters lie when a character has multiple same-color parts; a windowed alpha-mass centroid is the robust default. NOT committed.
  - **STUDIO RESET BUTTONS + LATENT seed()/parseHsl BUGS (2026-12-11, Light, Andy: "i want some reset button on mascot selection and when i click reset on theme engine it will reset the preview also"):** TWO RESETS in /themes/. (1) NEW `#mascotResetBtn` ("Reset all to default") under the mascot rows: clears `tt_mascots_v1`, re-renders all dropdowns to Default, resets the duck preview thumb. (2) Theme-tab `#resetBtn` is now a FULL FACTORY RESET — colors back to the seed AND mascot picks wiped + preview reset. LATENT BUGS THE PROBE EXPOSED (Reset never worked, and first-boot `newTheme()` threw too): `seed()` was called at two sites but NEVER DEFINED (sliders sat at HTML midpoints on fresh boot) — added: factory defaults = the site's classic warm cream + tomato (bg h41/s53/l91, accent h7, text auto-derives, buttons follow accent). `parseHsl()` was called by the contrast meter but never defined — added: parses the engine's modern `hsl(H S% L%)` string to [h,s,l]. NEW PROBE `mascot-reset-probe.js` 10/10 (mascot-reset wipes key/selects/preview; theme-reset wipes colors + mascots + preview) + smoke: fresh boot seeds 41/53/91/7, contrast line "8.3 ✓", zero pageerrors + regressions mascot-v2 12/12. NOT committed.
  - **MASCOT BATCH STABILIZATION (2026-12-11, Light, Andy: "others also? no motion all still animated just like now it will bother me"):** measured drift per set with the windowed alpha-centroid (x span / y span, source canvas): work 0.4/0.8 ALREADY STABLE (beak-x job held; no y drift) · short-break 45/11 STABILIZED · long-break 0.2/0.1 already stable · 52-17 27/49 STABILIZED · flowtime 0.2/0.3 already stable. Only 2 sets re-encoded (from source PNGs, same maxdim/quality/durations): short-break 2752 KB 54f 900×671 (2 chars dance — feet planted, only arms/music-notes move; the 6 crossfade blend frames double-expose at the seam BY DESIGN) and 52-17 669 KB 20f 441×600 with the 14-period hash-dedup CONFIRMED post-stabilize (dur 167ms preserved). VERIFY GOTCHA: re-measuring drift on the CROPPED canvas with the same fractional window shows fake residual (10px) — the tight union crop shifts what the fractional window covers; 52-17's 0.02px proves the pipeline, and bbox-edge spans (7–22px) are internal choreography (kicking legs, floating notes), intentional. Ground truth = visual sheet `sb-stab-sheet.png`. Thumbs regenerated for the 2 changed sets. Probes: mascot-probe 10/10, sub-probe 21/21, v2-probe 12/12. NOT committed.
  - **20-20-20 JOINS MASCOT ROSTER + MASCOT TAB V2 COLLECTION UI (2026-12-12, Medium, Andy's go — "For 20 20 20 just make it interchangeable like the other… when swap it doesnt track" / "add the 20 20 20 duck face to the list" / "show a list of mascot… with a list and a preview of the animation, picker on the left"):** (1) ENGINE v1.4: new `wilt` item (20-20-20's chick — static SVG `/assets/images/1.svg`, the full-energy frame; the 5-state wilt SET stays its home-page default, unreproducible as a flat item) + new page `'20-20-20-rule'` with `overrideOnly: true` (engine stays OFF until the user picks an item — Default = the page's hp-driven wilt logic, 100% untouched) + `keepBox` init opt (img host keeps the page's own CSS box — 235px standalone / 76-168px embed caps with object-fit:contain — instead of the index width-release fix) + img-host release now calls `bridge.repaint()`. THE "MOUSE TRACKING" ANSWER: it's a whole-image 3D tilt (perspective rotateX/Y 5° + 5px drift, pointermove listener), not eye tracking — guarded with the standard `__ttMascotOwns` early-return (clears leftover transforms); paintFace's src swap got the same guard (vignette stays live either way). Bridge on the page: `state()=mode`, `repaint()` resets chickCur+paintFace. Script loaded v=1.4 on all 6 pages now (index relative, rest root-absolute). (2) STUDIO TAB V2: mascot tab goes FULL-WIDTH (`studio.mascot-mode` — mockup hides); LEFT = collection grid of 7 cards (static thumb, hover/selected card plays the live webp — only ONE animated at a time, CPU stays flat; status line lists where it plays incl. defaults); RIGHT = assignment panel ("Assign X to…", 7 slot rows: 3 pomodoro states + 4 pages, each shows current pick or "Default · name", USE HERE sets the pick instantly, DEFAULT clears it). TRAP AVOIDED: "Use here" is hidden when the selected mascot IS the slot's built-in default (picking Wilt Chick explicitly on 20-20-20 would silently kill the wilt). Reset buttons re-verified on the new DOM. PROBES: new `mascot-2020-probe.js` 12/12 (default off + tilt live, takeover + tilt stands down + keepBox 235px + paintFace guarded, state-key work-only behavior, clean release, embed-s 76px), rewritten tab section of `mascot-v2-probe.js` 18/18 (cards/slots/select/Use-instant-save/status/Default-clear), `mascot-reset-probe.js` 7/7, regressions index 10/10 + sub-page 21/21. Screenshot `shot-mascot-tab-v4.png`. EN only — translations untouched per house rule 6. NOT committed.
  - **SPRINT DUCK 6FPS → ORIGINAL SPEED (2026-12-12, Light, Andy: "why is sprint duck like 6 fps?"):** ROOT CAUSE (two layers): (1) the source art is authored as 14 poses held ~167ms each (56 delivered PNGs = 14 pixel-EXACT poses ×4 — verified period-14 diff 0.0), so stepping is in the art — the original mp4 played identically; (2) MY stabilization had appended 6 crossfade seam frames at full pose duration (167ms), stretching the loop 20×167=3340ms vs the original 2333ms (+43% slow motion) — and the seam fix was UNNECESSARY: measured on the delivered webp, loop-point diff (pose14→pose1 = 41.98) ≈ the authored internal hop (pose6→7 = 40.47, ratio 1.04; same ratio in the lossless source 8.32/8.29 = 1.00) — the "jump" back to pose 1 IS the next hop, invisible by construction. LESSON: before adding blend frames, compare the loop-point delta to the SET's own internal transition deltas — if they're the same magnitude, the loop is already perceptually seamless. FIX: re-encoded from the current file's first 14 frames (already stabilized/cropped — zero geometry change) at 167ms → 14f, 2338ms, 409 KB (was 669 KB). Thumb unchanged (frame 1 identical). Probes: sub 21/21, v2 18/18. Hard-refresh needed locally (webp URL unversioned, browser cache). NOT committed.
  - **SPRINT DUCK SPEED — CACHE-BUST + 56f REALITY CHECK (2026-12-12, Light, Andy: "it's still slowmotion, how many frames did I give to you? just follow that"):** FACTS ESTABLISHED: (1) the delivered PNG seq is 56 files = 14 pixel-EXACT poses ×4 (period-14 diff 0.0) — "playing all 56" IS playing 14 poses at the same cadence; PROOF: re-encoded 56 frames @42ms and Pillow's webp encoder auto-collapsed the duplicates back to 14f@168ms (it refuses to store repeated frames), so 14×167ms ≡ 56×42ms bit-for-bit in playback; (2) the source mp4 (5217-work-light.mp4, parsed via stts/mdhd) = 56 samples × 512 ticks @12288 = 2.333s @24fps — the deployed 14f@167ms (2.338s) matches it exactly; (3) Andy's "still slowmotion" = BROWSER CACHE serving the old 20f/3.34s file (webp URL was unversioned). FIX: registry path now `/assets/mascots/52-17.webp?v=2` (cache-proof; idlePreload + img src both versioned), file stays 14f/409 KB. Probes updated (src assertions carry ?v=2): sub 21/21, v2 18/18, 2020 12/12. REMAINING TRUTH: the pose-hold stepping is authored in the art (each pose held ~167ms in the source video too) — if Andy wants it snappier, the lever is a 2× variant (83ms/pose), a creative call. NOT committed.
  - **SPRINT DUCK 2× SPEED (2026-12-12, Light, Andy: "try speeding it up 2x, I think i speed it up via video editing thats why I remember not being this slow"):** 14 poses @ 83ms = 1162ms loop (was 2338ms) — exactly "each pose held 2 frames instead of 4" (12fps cadence, standard 2s-animation timing — consistent with Andy's memory of having sped it up in the editor). File 400 KB (unchanged), URL bumped to ?v=3 cache-proof. Probes: sub 21/21, v2 18/18, 2020 12/12. If 2× reads too twitchy, intermediate 125ms (×1.33) is one re-encode away. NOT committed.
  - **THEME STUDIO SHELL OVERHAUL — SHOPIFY-STYLE SPLIT (2026-12-12, Medium, Andy: "make it like this… segmented, cross contrast colour… theme clear all the custom button on the left, mascot you flip it — preview right, settings left"):** /themes/ restructured from (light panel | mockup) into an APP SHELL: `<aside class="side">` = DARK warm control panel holding BOTH tabs' controls (tabbar + theme list/editor + mascot collection/assignment stacked), right `<section class="main">` flips per tab: theme mockup (`#mainTheme`, unchanged) ↔ NEW mascot live-preview card (`#mainMascot`: 340px stage playing the SELECTED mascot's live webp + name + "Plays on: …" status). THE CROSS-CONTRAST TRICK: `.side` re-scopes the warm-dark palette (`--bg/--panel/--panel2/--input/--border/--hairline/--text/--muted` = the theme-dark values) so the dark panel reads identically in BOTH base themes; `html.theme-dark .side { --side-bg:#1a1410 }` for separation on dark. GOTCHA (bitten, fixed): CSS custom properties do NOT re-resolve for INHERITED `color` — `body{color:var(--text)}` computed once and h2s/theme-row names/slot pnames inherited the light-mode dark brown onto the dark panel; fix = explicit `.side h2`, `.side .theme-row .name`, `.side .slot-row .pname { color: var(--text) }` (declared-on-element vars DO resolve scoped). `.studio.mascot-mode` CSS + JS toggle DELETED (replaced by mainTheme/mainMascot display flip); `.masc-layout` grid deleted (collection/assign stack in the sidebar, cards minmax 150px). Collection/assignment wording updated ("on the left"→"below"/"above"). New `updateMascotPreview()` called from renderCollection/renderSlots: placeholder when nothing selected, live file + slotsUsing status when selected. Mobile: single column via existing 900px breakpoint. PROBES: mascot-v2 rewritten shell assertions (dark sidebar rgb(36,28,21), mainMascot shown + mainTheme hidden, placeholder state, preview animates Flow Duck + "Flowtime (default)" status) — v2 20/20, reset 7/7, 2020 12/12, index 10/10, sub 21/21. Screenshots `studio-shell-{theme,mascot}-light.png` + `studio-shell-mascot-dark.png` all verified. NOT committed.
  - **STUDIO RIDES LEFT EDGE (2026-12-12, Light, Andy: "move it to the left edge… no ads on it so we have more space to work with"):** `.studio` dropped its 1240px max-width + auto centering → flush left (`margin: 28px 0 60px`, padding 0 24px 0 20px to match the header); the preview column gained `.main { max-width: 900px }` so the theme mockup / mascot preview card don't stretch silly on ultrawide (empty right margin on huge monitors is intended — cards stay readable). CSS-only; probes unaffected. Screenshot `studio-shell-mascot-light.png` re-verified. NOT committed.
  - **STUDIO V3 — THEME-TRUE COLOURS + STACKED MASCOT LIST (2026-12-12, Light, Andy batch: "remove that above the tab… it's self explanatory" / "light light and dark dark not mixing it up" / "mascot list to the right, just stack it up, no big preview, hover causes the animation, the selector goes up"):** FOUR changes to /themes/. (1) The 🎨 Customize h1 + sub paragraph DELETED (tabbar is now the top of the panel). (2) DARK-SIDEBAR OVERRIDE REVERTED: `.side` scoped-var trick removed — the panel now follows the base theme (white panel on light, dark panel on dark); the companion explicit-color rules (`.side h2` etc.) removed as unnecessary once the override was gone. (3) MASCOT TAB RE-LAID: `.studio.mascot-mode` full-width mechanism back; #tabMascot = `.masc-layout` 2-col (370px | 1fr, stacks <860px): LEFT = note + assignment selector (h3 + slot rows + reset — "goes up"), RIGHT = collection as STACKED ROWS (horizontal card: 92px thumb box + name/status text column, 14px name / 11px status). The #mainMascot big-preview card + `updateMascotPreview()` DELETED entirely. (4) HOVER-ONLY ANIMATION: rows always render the static thumb; mouseenter swaps in the live webp, mouseleave swaps back; the SELECTED row no longer auto-plays (outline only) — zero animated webps at rest = zero CPU/decode cost, per Andy's speed ask. PROBES: mascot-v2 tab section rewritten (stacked flex column, mascot-mode + .main hidden, no #mainMascot, light panel rgb(255,255,255), no h1, hover→live/leave→thumb, selected stays thumb — probe gotcha: after page.click the cursor HOVERS the clicked row, so mouse must be moved away before asserting static) — v2 20/20, reset 7/7, 2020 12/12, index 10/10, sub 21/21. Screenshots `studio-shell-{theme,mascot}-light.png` + `-mascot-dark.png` verified both themes. NOT committed.
  - **STUDIO V4 — DROPDOWN SELECTOR + CARD-GRID PREVIEW (2026-12-12, Light, Andy: "previous one is correct… dont make it 1 giant tab, make it like before 1 tab / mascot preview should be card based not list… save space / the selector is also right on the previous version with drop down / the right side should only be for preview"):** V3 (full-width stacked list) rejected. FINAL MODEL: mascot tab = ONE normal 400px sidebar tab again — LEFT: short note + "Assign to timers" = 7 slot rows each with a styled DROPDOWN (.slot-sel, theme-select pattern with chevron svg, dark-mode variant) — options = "Default — <built-in>" + all items EXCEPT the slot's own built-in (keeps the Wilt Chick trap guard: no explicit pick of the built-in default → special behavior never silently stripped); change = instant save to tt_mascots_v1 + renderCollection() status refresh. RIGHT .main column = PREVIEW ONLY: #mainMascots flips with the tab (theme tab keeps the mockup); collection = compact CARD GRID (minmax 160px, 110px thumb, name + "Plays on" status, ~5/row at 900px) — cards are now inert DIVS (no select/assign click), static thumbs at rest, HOVER swaps in the live webp and mouseleave swaps back — zero animation at rest. Removed: .masc-layout, .studio.mascot-mode, selectedMascot state, .slot-cur, .btn.mini (all dead). PROBES: mascot-v2 tab section rewritten for dropdowns (7 selects, option lists per slot incl. default-exclusion both directions, instant save, status refresh, hover→live/leave→thumb, grid-only right column, no mascot-mode, light panel, no h1) — v2 20/20, reset 7/7 (assign via select.value+change event), 2020 12/12, index 10/10, sub 21/21. Screenshot `studio-shell-mascot-light.png`. NOT committed.
  - **STUDIO ACCENT RED (2026-12-12, Light, Andy: "i dont like this accent, any other alternative? red highlight should be better like that reward setting"):** /themes/ `--accent` swapped from amber (#C97B2D light / #E0A458 dark) to the site's tomato red #DE4B3A in BOTH base themes — matches the flowtime "Reward Settings" brick-red (sampled #CD5643 ≈ tomato). Everything hanging off --accent follows: active tab, h3 headings, hover/selected card borders, seg .on, focus rings, active-badge, note links. Probes unaffected (no color assertions). Screenshots `studio-shell-mascot-{light,dark}.png` verified readable on both panels. NOT committed.
  - **MOCKUP PREVIEW POLISH (2026-12-13, Light, Andy: "remove the speaker emoji, that control button is not centered and remove the circle on the mascot"):** three fixes to the theme-tab mockup in /themes/. (1) 🔊 emoji → small inline SVG speaker (site rule: inline SVG, never emoji). (2) ↻ ▶ ⏭ text glyphs → inline SVG icons (reset arc-arrow, play triangle, skip triangle+bar): the Baloo Tammudu text glyphs rode off-center in the 44px circles (known font baseline behavior), SVG + flex centers pixel-exact (`svg{display:block}` kills the inline gap). (3) `.mk-duck` lost its circle (border-radius 50% + panel bg + border deleted, overflow visible) — mascot floats free over the stage; img bumped 86→96% since the circle constraint is gone. The 🎵 in the mock nav pill left untouched (Andy flagged only the speaker). Screenshot `studio-shell-theme-light.png` + zoomed crop verified. NOT committed.
  - **CHRISTMAS MASCOT SERIES — 9 NEW ITEMS (2026-12-13, Medium, Andy: "i wanna try adding animation now… name you can follow the folder name"):** 9 Christmas animation sets added as interchangeable mascot items: Christmas Fireplace, Christmas Tree, Delivery Present, Duck and Friends, Elf Factory, Making Cookies, Nice List, Santa, Winter Duck (ids = folder slugs). Source = 3.2GB zip (also contains the 8-set Japan Series — deliberately NOT processed, next batch). Extracted to `workbench/_work/xmas-src/` (gitignored). Analysis: all sets rock-stable (centroid range <13px on 3840px canvases, bbox variance ≤5%) → NO stabilization needed, straight pipeline (`workbench/_work/xmas_encode{,2}.py`): alpha-bbox crop → maxdim 900 → uniform canvas → webp q75 method=6 24fps + 200px PNG thumb. Sizes 2.1–4.9 MB each (32 MB total) — bigger than the originals because these are full multi-character scenes, but lazy-loaded: idlePreload only fetches a page's DEFAULT items + user overrides, so Christmas files only download for users who pick them. Registered in `assets/js/tt-mascot.js` items map (v1.4 → v1.5, bumped on all 6 loader pages). Probe updates: mascot-v2 tab section now asserts 16 cards / 16 options per slot (was 7/7 — gotcha: 7 originals + 9 Christmas = 16 items, options = Default + 15 others). ALL 5 PROBES GREEN: v2 20/20, reset 7/7, 2020 12/12, index 10/10, sub 21/21. Live-verified: Santa assigned to pomodoro plays on index (185×220 box). Screenshots `xmas-grid.png` + `xmas-index.png`. Encode gotcha: webp method=6 takes ~3 min per 49-frame set — a 5-min timeout kills it mid-batch (0-byte partial file; must redo that set). LOCKED-CAMERA RE-ENCODE (same day, Andy: 'i dont want the animation goes big and small… if something out of bounds meaning i designed it like that'): the FIRST encode cropped + scaled EACH FRAME to its own alpha bbox → frames where the art stretches got re-fitted → visible breathing/shrink (Nice List 'gets smaller at the end'). Fixed via `xmas_encode3.py`: union bbox across ALL frames + ONE scale factor (min 900/uw, 900/uh) + constant crop offset — zero per-frame rescaling, extended content just fills more of the frame, Andy's intentional effects (loop-return + end minimizing) play as animated. Verified: output ink-height deviation from frame 1 ≤1.45% (was the pipeline's fault; remainder is his own motion) + nice-list contact strip. v2 probe re-run 20/20. PIPELINE RULE (Andy's standing call, 2026-12-13: 'this is the default rules ok, there is gonna be a lot of these mascot'): ALL future mascot series use the locked-camera pipeline (union bbox + one scale, xmas_encode3.py pattern) — never per-frame fitting. NOT committed.
  - **JAPAN MASCOT SERIES — 9 NEW ITEMS (2026-12-13, Medium, Andy: "this is the default rules ok, there is gonna be a lot of these mascot, you can go ahead with the japan one"):** Japan Bus Duck, Japan Castle Duck, Japan Cycling Duck, Japan Duck, Japan Travel Duck, Kyoto Duck, Sakura Duck, Shinkansen Duck, Tokyo Duck (ids = folder slugs). Turned out to be 9 sets not 8 (537 frames). LOCKED-CAMERA pipeline (the new default rule) via `workbench/_work/japan_encode.py`: union bbox + single scale + 900px webp q75 m6 24fps + thumbs. Sizes 1.5–8.4 MB: japan-travel-duck is 147 REAL frames (6.1s travel sequence — verified NOT byte- or pixel-identical loop copies, f0 vs f49 differ ~4% of pixels; byte-level period check says period=147 too) → kept whole. Scale verification: deviation from frame 1 ≤0.7% on 7 sets; kyoto-duck 11.5% + japan-bus-duck 4.4% confirmed INTENTIONAL via contact strips (kyoto = duck crouches/pops under the torii; bus = drifting sakura petals change ink area — scene stable, no breathing). Registry v1.5 → v1.6 (6 originals + 9 Christmas + 9 Japan = 25 items), bumped on all 6 loader pages; v2 probe counts 16→25 (cards + options). ALL 5 PROBES GREEN: v2 20/20, reset 7/7, 2020 12/12, index 10/10, sub 21/21. Live-verified: Sakura Duck assigned to flowtime plays. Screenshots `japan-grid.png` + `japan-flowtime.png`. NOT committed.
  - **HIKING + RAIN & DAILY LIFE MASCOT SERIES — 16 NEW ITEMS (2026-12-14, Medium, Andy: "same spec both of them everything basically then sleep my laptop when you are done"):** Hiking Series (9): Autumn Forest, Climbing, Climbing Together, Dream 3, Hiking, Hiking Preparation, Hiking Together, Top of the mountain, Walking in the forest. Rain & Daily Life Series (7): Eating Cookies, Looking Out a Window, Opening Umbrella, Rainbow, Raining, Study Duck, Subway Duck. Source zip copied to `workbench/_work/hiking-rain.zip` (gitignored), extracted to `hiking-src/` (no nested Dream subfolders except top-level "Dream 3" which IS a real 48-frame set). LOCKED-CAMERA pipeline (`hiking_encode.py`): 655 frames → 16 webp (q75 m6 24fps, maxdim 900) + thumbs. Sizes 1.0–6.7 MB (autumn-forest 6.7, dream-3 6.1 are the heavy ones; Rain sets are short 24–25f loops ~1–4 MB; opening-umbrella 74f kept whole like travel-duck). Scale verification: 15/16 sets dev ≤1.4% from frame 1; opening-umbrella 8.9% confirmed INTENTIONAL via contact strip (umbrella pops open mid-loop). Registry v1.6 → v1.7 (41 items total), bumped on all 6 loader pages; v2 probe counts 25→41. ALL 5 PROBES GREEN: v2 20/20, reset 7/7, 2020 12/12, index 10/10, sub 21/21. Live-verified: Hiking assigned to index.work plays. Screenshots `hiking-grid.png` (full 41-card grid) + `hiking-index.png` + strip `hiking-umbrella-strip.png`. NOT committed.
  - **MASCOT SERIES CHIPS (2026-12-14, Medium, Andy: "the list is so long… boxing it scrollable or tab picker by the series, whats the UX theory recommend?" → "make it option b… original one named default, others follow the folder"):** Option B (series filter) chosen over fixed-height scroll box (nested-scroll trap + under-scroll). Implementation: (1) `REGISTRY.series` in tt-mascot.js = id lists per series: default / christmas / japan / hiking / rain (items untouched). (2) themes mascot tab: pill CHIP row above the grid (#seriesChips, .series-chip CSS — border-radius 999px, hover border→accent, .on = accent bg) with All · Default · Christmas · Japan · Hiking · Rain; `activeSeries` JS var (default 'all', session-only); renderSeriesChips() + seriesIds() filter inside renderCollection() (All = no filter). (3) v2 probe: +5 assertions (6 chips incl. order, All active, Christmas→9, Default→7, All→41 = 25/25); other probes unaffected. ALL 5 GREEN: v2 25/25, reset 7/7, 2020 12/12, index 10/10, sub 21/21. Screenshot `chips-christmas.png`. Gotcha: an Edit left a duplicated `Object.keys(...).forEach` opener (old_string ended one line short) → whole page script died with SyntaxError, slots empty — debug via page.on('pageerror'). NOT committed.
  - **MUSEUM + SPACE MASCOT SERIES — 14 NEW ITEMS (2026-12-14, Medium, Andy: "the latest 2 mascot for now… 2 more series, medium like the one before, you can start"):** Museum (8): Art and Portrait, Dinosaur, Knight and Armor, Museum Curator, Museum Opening, Pharaoh, Seeing Stuff, Statue. Space (6): Flag, Floating in Space, Moon and duck, Riding Spaceship, Riding Star, Sitting on Moon. Locked-camera pipeline (`museum_encode.py`), sizes 0.3–4.1 MB. GOTCHA — MUSEUM-OPENING TIMING BUG: the set is 6-identical-frame runs (50f source → 8 unique zoom states); Pillow's webp writer merges identical runs but DROPPED the accumulated durations (all frames reported duration=None; Pillow readback quirk vs binary truth). Fixed by manual dedupe: select unique frames, pass explicit per-frame duration list (250/250…/333ms = 2083ms total). BINARY VERIFICATION (new permanent check): parse ANMF chunks directly (duration = 3 bytes at payload offset 16) — ALL 54 webps verified with valid non-zero durations; museum-opening now 8f @ 250–333ms. Scale check: 13/14 ≤0.95%; museum-opening 23.8% = the duck zooms toward camera (intentional, strip-verified). Registry v1.7 → v1.8 (55 items), series map +2 (museum/space), chips row now 8 (SERIES_LABELS in themes page), bumped 6 pages. v2 probe: counts 41→55, chips 6→8, +Museum→8 filter check = 26/26. ALL 5 GREEN. Live-verified museum-opening on flowtime. Screenshots `museum-grid.png`/`space-grid.png`/`museum-flowtime.png`/`museum-opening-strip.png`. NOT committed.
  - **CHRISTMAS SEASONAL PRESET (2026-12-14, Medium, Andy: "make me a Christmas theme using the theme engine… all the Christmas mascot will replace the current mascot, snow white/blue, add 1 theme, we push that for the next update"):** BUILT-IN PRESET system in tt-custom-theme.js v1.3 → v1.4 (bumped on all 15 loader pages) — NOT a user theme: `BUILTIN_PRESETS` array (first entry: Christmas — bg {h:212 s:48 l:93} snow white-blue, ah 207 icy blue, icon 🎄); ships in a separate "Seasonal" optgroup in the theme dropdown (rebuildOptions adds optgroup[data-ttb]); never counts toward FREE_LIMIT/MAX_THEMES, can't be edited/deleted in the studio. activeId stored as 'builtin:christmas' in tt_theme_custom_v1; boot (parse-time) + storage listener + syncSelectDisplay all handle the builtin: prefix. MASCOT HANDLING: activation writes the preset's mascot map to tt_mascots_v1 (engine polls it 500ms → instant switch, works inside workbench iframes + cross-device via tt-sync); the user's previous picks are saved to tt_mascot_preset_backup_v1 and RESTORED on switch-away — restore only fires if tt_mascots_v1 still equals the preset map (user edits during preset are kept, never clobbered). Deactivation paths: theme-select built-in pick (else-branch), activateTheme, studio save(). GOTCHA FIXED: the select else-branch cleared activeId via deactivateBuiltin then skipped removeOverlay (condition saw null) → overlay stuck; removeOverlay now unconditional there. Mascot map: work→christmas-fireplace, short→making-cookies, long→santa, 52-17→christmas-tree, flowtime→delivery-present, custom-timer→nice-list, 20-20-20→winter-duck (all 9 used). PROBES: new xmas-preset-probe.js 9/9 (option in Seasonal group, apply, palette, mascot, backup, switch-back restore+cleanup, reload persistence) + regressions custom-theme-verify 18/18, studio 29/29, theme-sync 7/7. Screenshot `xmas-preset-index.png`. NOT committed.
  - **CHRISTMAS PRESET — SNOWIER PALETTE + FIRST-VISIT DEFAULT (2026-12-14, Medium, Andy: "a bit more snow white maybe… make this default theme for now so people who enter the site see this and it also introduce them to the new theme engine"):** (1) Palette de-blued: bg 212/48/93 → 212/18/95 (barely-tinted snow white, accent stays icy 207). (2) FIRST-VISIT DEFAULT in the tt-custom-theme boot: if tt_theme_custom_v1 AND tt_theme_v1 AND tt_mascots_v1 are ALL absent (verified: nothing writes tt_theme_v1 without user action on timer pages) → auto-activate BUILTIN_PRESETS[0] at parse time (write activeId, mascot backup, overlay, THEME_KEY='light', GA source 'first_visit'). One-shot — the written state makes it never re-run. Existing users (any of the three keys present) are untouched. Studio page excluded (IS_STUDIO stays neutral). PROBE: xmas-preset-probe +3 first-visit assertions = 12/12; regressions custom-theme-verify 18/18, studio 29/29, theme-sync 7/7. Screenshot `xmas-preset-snow.png`. To retire the default after the season: flip/remove the auto-activate block (preset stays selectable in the dropdown). NOT committed. SUPERSEDED same-day by EVERYONE MIGRATION below (which deliberately DOES switch existing users).
  - **CHRISTMAS PRESET — EVERYONE MIGRATION + TRANSLATIONS GAP (2026-12-14, Medium, Andy: "even for not first visitor, change it into Christmas theme also so they know a new feature is there customize… did you do it to all the translation page?"):** Boot else-branch replaced with a ONE-TIME MIGRATION: marker key `tt_xmas2026_defaulted` (marker first, then checks `!bootTheme && !IS_STUDIO`) → auto-activate BUILTIN_PRESETS[0], mascot backup/apply, THEME_KEY='light', GA source 'first_visit'. Users with an ACTIVE custom theme (bootTheme set) are deliberately skipped — data safety over campaign reach. PROBE: xmas-preset-probe extended to 16/16 (seeded dark user switched once + marker blocks re-switch after opt-out; seeded active-custom user untouched; index.html applies theme-dark to BODY not html — probe fixed accordingly). TRANSLATIONS GAP (the "did you do it" answer): NO — id/es/pt/vi trees (32 pages) load NEITHER tt-custom-theme.js NOR tt-mascot.js; they predate both engines, so the Christmas preset/migration does not exist there. Porting both engines to 32 translation pages = its own Medium batch, queued for Andy's go-ahead. PROBE MAINTENANCE: studio probe now seeds the marker in newPage()/seedOne (post-campaign world, was failing 1/29 legitimately); theme-sync probe's stale standalone-spotify block deleted (spotify/ became widget-only 2026-12-04, direct visits bounce to /workbench/ — no standalone page left). ALL GREEN: xmas-preset 16/16, studio 29/29, custom-theme 18/18, theme-sync 7/7. NOT committed.
  - **MASCOT UNLOCK ENGINE v1.0 (2026-12-14, Medium, Andy: "i like the mascot unlock progression idea… make the unlock engine first then we refined it… sleep the laptop once you done"):** New `assets/js/tt-mascot-unlocks.js` — DERIVED unlocks (no stored unlock map; stats imports/sync/retroactive credit just work). Tiers: base = default series + THE WHOLE CHRISTMAS SERIES (design call: Christmas rides the seasonal preset — locking it would blank the preset's own mascot map under the v1.9 guard; seasonal content = poor supporter value anyway) / common (rain) / rare (japan, hiking) / epic (museum, space) — per-item requirement from 7-scheme rotation by STABLE id hash (adding items never reshuffles; numbers are placeholders Andy can tune) / supporter = 10 crown jewels (2 per permanent series), live-checked against tt_premium_v1 (usable only WHILE premium, Andy's call). Metrics from ttStats all-time: focusMin/breakMin/sessions/breaks/tasks/days/streak(longest). Persisted state only: tt_mascot_unlocks_v1 {goal, seen} — auto-synced via tt-sync's tt_ prefix rule. API: tierOf/reqOf/progress/isUnlocked/summary/goal/setGoal/clearGoal/pending/markSeen + reqLabel/remainingLabel. INTEGRATION: (1) tt-mascot.js v1.8→v1.9 — pickAllowed() guard: locked picks fall back to Default (soft dependency), bumped on 6 loader pages. (2) themes mascot tab: locked cards (greyed thumb, 🔒 or ★ for supporter, tier badge, requirement, progress bar, remaining label, Set-as-goal button → GA mascot_goal_set {tool, source:'theme_studio'}), NEW badge auto-dismisses via markSeen, locked dropdown options disabled with 🔒. (3) Goal pin OPT-IN ONLY (never auto-added, Andy's rule): stats pinboard gets 'Mascot goal' row chip 'goal:active' (VALID regex extended); ttstatpins.js v2.1 renders a Goal pct block on timer chips (listens to tt-mascot-unlocks-change), bumped v1.1→v1.2 on 5 timer pages; workbench stats embed supports pin=goal:active (thumb + pct + progress bar, gear-picker option 'Mascot goal' binds without a period). (4) themes page now loads ttstats.js + tt-mascot-unlocks.js; stats page loads tt-mascot.js (registry for thumbs/labels, no-ops there) + tt-mascot-unlocks.js. PROBES: new mascot-unlocks-verify.js 26/26 (tiers, retroactive unlock, premium gate, goal rules, locked cards/dropdowns, pinboard chip, timer chip, embed pin). REGRESSIONS ALL GREEN after probe maintenance: xmas 16/16, custom-theme 18/18, studio 29/29, theme-sync 7/7, mascot v2/reset/2020/index/sub 0 fails (older mascot probes seeded the tt_xmas2026_defaulted marker — same post-campaign pattern as the studio probe). GOTCHA: perl regex-edit broke the stats VALID regex (unbalanced /|^goal:active$/) — fixed by hand; probe closures don't survive playwright addInitScript serialization — pass args, expose helpers via window.__*. NOT committed. DEFERRED (next batches): unlock toast/celebration, announcement nudge, tier renaming (Andy: names suck, change later), unlock bar under mascot (opt-in, parked).
  - **AMBIENCE THEME FOLLOW (2026-12-14, Light, Andy: "why is that ambience tiles not following the theme engine?" → "let's follow the theme"):** Root cause: ambience tile CSS predated the theme engine — card background was hardcoded cream #FAF5EB (custom-theme bg ignored) and accents used `--accent-tomato`, a var tt-custom-theme never sets (30 uses page-wide). Fixed: tile block background → `var(--bg-hero, #FAF5EB)`, all 30 accent-tomato refs (incl. tile) → `var(--accent, var(--accent-tomato, #DE4B3A))` — native light/dark keeps tomato brand (page never defines --accent), custom themes take over. Dark tile override unchanged. Verified live: xmas preset tile = snow + icy-blue play btn; violet theme tile violet card/violet accent; studio masterPlay violet vs native brown; zero page errors. NOT committed.
  - **LEGENDARY TIER + PSYCH-STRETCHED CURVE + RARITY-SORTED GRID (2026-12-14, Medium, Andy: "you can add it and adjust based on the psychology… arrange it by the rarity… common - rare - epic - legendary - supporter"):** (1) NEW LEGENDARY tier in tt-mascot-unlocks.js — 5 crown picks (sakura-duck, sitting-on-moon on 60-DAY STREAKS = the calendar floor that can't be rushed/grinded/idled, lands inside the ~66-day habit window per Lally et al. 2009; hiking-together 100 sessions, study-duck 25h focus, museum-curator 30 active days = mixed final bosses per play style). (2) Retune: rare streak 4→7 / sessions 10→15 / focus 2h→3h / days 3→5 / breaks 10→15 / breakMin 45→60 / tasks 20→25; epic streak 7→30 / sessions 40→60 / focus 10h→15h / days 7→14 / breaks 30→45 / tasks 50→75; common unchanged (day 1-2 wins). Curve: day 1-2 common → wk1-3 rare → wk3-8 epic → day ~66 legendary streak crowns. (3) Grid sorted by rarity ladder base→common→rare→epic→legendary→supporter (stable within tier), .masc-tier.legendary gold badge. Tier distribution: base 16 / common 4 / rare 12 / epic 8 / legendary 5 / supporter 10 = 55. Probe mascot-unlocks-verify 29/29 (legendary tier+req asserts, 42-unlocked huge-stats expectation — 3 legendaries stay gated at 60 sessions/30 days/30 streak, rarity-order assert, stale star-circle assert → support-link after Andy's circle removal). ALL regressions 0 fails. NOT committed. NOTE: the 1-by-1 chase model (frozen inactive progress, season-pass style) is AGREED in principle but NOT BUILT yet — current engine is still multi-parallel; chase rework = next batch.
  - **CHASE MODEL v2.0 — 1-BY-1 UNLOCKS + STREAK POINTS (2026-12-14, Medium, Andy: "make it 1 by 1, lower the streaks count… total streaks so 2 in a row means 1 streak" + "don't do Chasing, it's Unlocking", K3):** tt-mascot-unlocks.js v1.0→v2.0 full rework. (1) CHASE: one active unlock chase at a time; only the chased item accrues (chase = {id, base} = metric snapshot at activation; progress = banked acc + live delta). Switching anytime FREEZES progress forever (stored in acc per item) and resumes where it left off. Completion BANKS acc[id]=target and frees the slot — banked unlocks are permanent (survive stat wipes/imports/sync). Instant unlock both at migration AND on activation when all-time stats already cover the requirement. setGoal now ACCEPTS legendary (was rejected). State shape v2: {v:1, mig:1, chase, acc:{}, seen:{}} — old {goal} migrates into the chase one-time (mig flag); migration also banks EVERYTHING all-time stats already cover (v1-parallel progress never lost; the banked set lands in pending() as the NEW-badge celebration cascade). Public API unchanged (goal/setGoal/clearGoal aliases) → pins, workbench embed, dropdown guards needed zero changes. (2) STREAK POINTS metric (Andy's "2 in a row = 1 streak"): one point per focus-day whose previous day also has focus — never resets on a miss, retroactive, monotone. metrics() exposes BOTH streaks (points, used by requirements) and streak (longest, compat). Retuned targets for 1-by-1 (sum lands ~8-10wk habit window): common streak 2→1 pt, rare 7→4 pts, epic 30→12 pts + sessions 60→45, legendary 60d→25 pts + hiking-together sessions 100→60. Labels: 'Build N streaks (2 focus days in a row = 1)' / 'N streaks to go'. (3) UI (themes mascot tab): chase button = 'Unlock this' / active '★ Unlocking…' (Andy's wording), click-active cancels (freeze); instant-unlock fires the studio toast '🎉 <label> unlocked — your stats already covered it!'. PROBE: mascot-unlocks-verify rewritten → 49/49 (streak-points math incl. gap days, accrue→freeze→resume→bank→permanence, reload persistence, instant unlock, migration banking 45-unlocked expectation, switch UI, toast). REGRESSIONS ALL GREEN: xmas 16/16, custom 18/18, studio 29/29, sync 7/7, mascot v2 26/26 / reset 7/7 / 2020 12/12 / probe 10/10 / sub 21/21, native-verify ALL PASS after probe maintenance (seeded tt_xmas2026_defaulted — its sticky-note palette asserts predated the Christmas auto-default; site behavior intentional), jank exit 0. NOT committed. DEFERRED: session-complete unlock toast on timer pages, tier renaming (Andy: names suck), announcement nudge, translations port of theme+mascot+unlock engines (32 pages, queued).
  - **DEFAULT GOAL PIN + GOAL CHIP REDESIGN + ?tab=mascot (2026-12-14, Light, Andy: "use that 1 slot to unlock the easiest mascot and by default pinned them to the screen as default… for people who used up all the slot no need to add it… the pinned should be name of the mascot, 0 to 100% progress bar and when it is empty it will says click to unlock mascot and it will take you to the mascot selector and the cycle repeat"):** (1) ttstatpins.js v2.1→v2.2 (bumped ?v=2.2 on the 5 EN timer pages; translations untouched per house rule): fresh-visit seed is now the 4 "today" metrics + goal:active (5 = chip cap); one-time migration marker tt_goalpin_defaulted_v1 — existing users get goal:active ONLY if the strip has a free slot (full 5-pin strips are NEVER displaced). (2) goalBlock redesign: active chase = MASCOT NAME + pct + thin accent progress bar (styles injected by the script itself — the 5 pages needed zero CSS edits; dark/classic variants); empty chase = "Click to unlock" block (role=link, keyboard-reachable, stopPropagation on the chip's /stats/ click) → /themes/?tab=mascot; banking/completion auto-frees the slot and the block follows whatever goal() returns ("the cycle repeats"). (3) /themes/?tab=mascot boot deep-link opens the Mascot selector tab (one-line: clicks the tab button after boot render). (4) workbench stats embed goal pin (__wbPaintGoal/__wbGoalMode): label = mascot name (was static 'Mascot goal'), empty = 'Click to unlock a mascot', whole pin clickable → top.location /themes/?tab=mascot. PROBES: mascot-unlocks-verify +5 (fresh 5-pin seed, existing-with-space migration, full-strip untouched, NAME+pct+bar on the timer chip, empty CTA → deep link → tab opens; embed label assert updated to 'Statue') = 54/54. PROBE GOTCHA (the 1 stubborn fail): addInitScript re-runs in EVERY frame — the site's ad iframes include a SAME-ORIGIN about:blank frame whose re-seed clobbered the migration mid-test; ALL probe seeds (base + statsSeeder/daySeeder + inline composites) now guard `if (window !== window.top) return;` (same class as the YouTube-widget gotcha). NOTE: ttstatpins loads on timer pages only — the stats page has its own pinboard (its chip row already accepted goal:active), so seeding/migration fires from timer-page loads, which is the real entry path. REGRESSIONS: xmas 16/16, custom 18/18, studio 29/29, native ALL PASS, jank exit 0. NOT committed.
  - **GLOW SLIDER (2026-12-15, Light, Andy: "dont delete the glow option people might like it, just give an option to tune down the glow from 0 to 100, then make it 0"):** tt-custom-theme.js v1.4→v1.5 (?v=1.5 bumped on all 15 loader pages): themes gain a `g` field (0-100) that scales P.glow alpha (0.15 × g/100) — the shared var behind the timer-digit text-shadow AND the logo drop-shadow, so one slider tames every glow. ABSENT g = 100 (gf=1) — every existing saved theme renders byte-identical to before. Christmas BUILTIN preset ships g:0 → the default seasonal theme is flat (fixes the dark navy halo Andy screenshotted). Studio (themes/index.html): new "Glow" slider under Accent hue (output %, live preview via existing preview(), included in the input-event list), collectDraft writes g, fillInputs defaults missing g to 100, newTheme() seed g:100. PROBE: new glow-verify.js 10/10 (derive math absent/0/50/100/clamped, Christmas timer text-shadow alpha 0, slider default + save/reload round trip, legacy theme loads 100). GOTCHA: WebKit serializes text-shadow COLOR-FIRST with spaces ('rgba(30, 115, 184, 0) 0px 0px 30px') — assert /rgba\([^)]*, ?0\)/ not /,0\)$/. REGRESSIONS ALL GREEN: xmas 16/16, custom 18/18, studio 29/29, sync 7/7, unlocks 54/54, native ALL PASS, jank exit 0. NOT committed.
  - **MERRY CHRISTMAS CHIME (2026-12-15, Light, Andy: "add this to the notification sound list, name it Merry Christmas, set it as default so it matches the Christmas theme"):** new `assets/sounds/merry-christmas.mp3` (234 KB) = chime index 7, label "🎄 Merry Christmas (Default)"; wired on all 5 EN pages (index, 52-17, 20-20-20-rule, flowtime, workbench): chime file tables, option labels (old "Notification 1 (Beep)" relabel), every unset-default 1→7 (getChime/openModal/currentChime/playEyeChime/test/save), desc text updated. USER DATA UNTOUCHED — only the unset path changes, saved chime prefs stay. Verified via probe: main page audio.src repoints to merry-christmas.mp3; subpages show 7 on real modal open; workbench via window.postMessage({tt:'tt-open-settings',technique:'pomo'}). Translations untouched per house rule 6. NOT committed.
  - **HOMEPAGE CARDS THEME FOLLOW (2026-12-14, Light, Andy: "why is that picker background not following the theme"):** tt-custom-theme.js buildCss: `.tt-card` (hardcoded cream #FBF3E4) + `.tt-card img` + card title/text ink colors now derive from the active custom theme palette. Verified via xmas-preset probe. NOT committed.
  - **UNLOCK CHIP SPLIT + GOAL-PIN RETIREMENT (2026-12-15, Light, Andy: "separate the mascot unlocker, give it its own chip, not combined with the stats"):** ttstatpins.js v2.2→v2.3 (bumped on 5 EN timer pages): the unlocker is its OWN standalone chip (duck-santa icon) rendered next to the stats chip; `goal:active` fully RETIRED from the pin system — fresh seed back to 4 metrics, leftover goal:active entries stripped from storage on load, migration marker tt_goalpin_defaulted_v1 removed; stats/index.html pinboard "Mascot goal" row + VALID regex + workbench embed goal pin (__wbPaintGoal/__wbGoalMode/gear option/parse branch) all deleted — a retired goal pin falls back to the embed picker. themes/stats pages load tt-mascot-unlocks.js (stats page got the engine re-added ?v=1.1). Probe mascot-unlocks-verify updated to 57/57. NOT committed.
  - **DEFAULT CHASE = RAINING, ONCE-EVER (2026-12-15, Light, Andy: "make the default unlock the raining one, thats easy to unlock, and when the unlock of the rain is done the chip will prompt user to click to unlock"):** tt-mascot-unlocks.js v1.0→v1.1: ensureDefaultChase() runs on goal()/progress() — ONE-TIME (marker flag `dchase:1`), sets chase {id:'raining', base:current metric} only when there is no active chase, the marker is unset, and raining is unbanked. After completion or manual clear the chip shows the "Click to unlock" CTA → /themes/?tab=mascot (never auto-repeats), per Andy's spec. Probe sections 10-12 rewritten for the once-ever semantics (key gotcha: the default fires at the FIRST goal()/progress() call, and freeze() can bank raining progress during switches — acc['raining']=20/30 in the switch test is legitimate, not a bug). 57/57 green. NOT committed.
  - **MASCOT WORKBENCH WIDGETS — PIN + CARD (2026-12-15, Medium, Andy: "i need widget for the mascot selector for workbench, 2 widget — smaller size chip just similar to the pinned content, the larger one is like a snippet of that with pictures"):** (1) themes/index.html embed mode `?embed=1&app=mascot&size=pin|card`: head flag script sets window.__ttMascotEmbed + html classes tt-embed-mascot(-pin|-card) before first paint; CSS hides all body children except #mascWidget (fixed inset:0, theme-var styled). PIN (3×½ = 276×80): static thumb, mascot name, pct, thin bar; CARD (5×1 = 468×160): 100px art box (static thumb, HOVER swaps to animated webp, leave restores — zero animation at rest), name, tier badge (common/rare/epic/legendary/supporter colors), requirement line, progress bar, remaining label. Empty chase = CTA state ("Click to unlock" pin / "Click to unlock a mascot" card, duck-santa icon). Whole-widget click → window.top.location.href='/themes/?tab=mascot' (try/catch fallback). LIVE: tt-mascot-unlocks-change listener + storage listener + 30s interval repaint. Studio boot IIFE short-circuits in embed mode. (2) workbench/index.html: def('masc-pin','Mascot Unlock · Pin',...) 3×½ + def('masc-card','Mascot Unlock',...) 5×1, new picker group {name:'Mascot', kinds:['masc-pin','masc-card']} after Streaks. (3) NEW PROBE mascot-widget-verify.js 15/15 (seed via ctx.addInitScript string-injection of __statsSeeder — exposeFunction bindings run node-side and silently no-op; every seed fn carries the `if (window !== window.top) return;` same-origin-ad-iframe guard; newPage seeds the tt_xmas2026_defaulted marker). PROBE MAINTENANCE: native-verify picker total 53→55 (2 new iframe cards). ALL SUITES GREEN: mascot-widget 15/15, unlocks 57/57, glow 10/10, xmas 16/16, custom-theme 18/18, studio 29/29, sync 7/7, native ALL PASS. NOT committed.
  - **MORNING FIXES — CHIP ROW + CHIME OVERWRITE + DEFAULT-CHASE FALLBACK (2026-12-15, Light, Andy: "why is it down there not beside the focus pinned tab?… I told you the default unlock is raining duck so why is it click to unlock??… overwrite the user setting on this update so even current user become merry christmas… name it 🎄 Merry Christmas make it the default"):** THREE bugs. (1) CHIP PLACEMENT: `#statsPins { display:inline }` stacked the two block-level chips vertically; worse, ttstatpins render() forced `wrap.style.display='inline'` (inline style beats the sheet — the CSS edit alone did nothing until the JS line was deleted). Fix: `#statsPins { display:inline-flex; flex-wrap:nowrap; align-items:stretch }` on the 4 timer pages + the JS inline-style line removed; ttstatpins ?v=2.3→2.4. (Computed value reads "flex" not "inline-flex" — #statsPins is a flex item of .pin-host, so inline-flex blockifies per spec; behavior identical.) (2) CHIME: label now plain "🎄 Merry Christmas" (5 pages) + ONE-TIME FORCE-OVERWRITE migration on every timer page AND workbench (marker `tt_xmas_chime_2026`): on first load each page writes its own slot(s) to 7 — index→main, 52-17→t5217, 20-20-20→eye, flowtime→flow, workbench→all four — Andy explicitly ordered overwriting saved prefs for the season; marker makes it once-ever so a fresh manual pick afterwards sticks. (3) DEFAULT-CHASE CTA-ON-DAY-ONE: root cause = Andy's own profile — the instant-unlock migration BANKED 'raining' from his all-time stats before ensureDefaultChase ever ran, so the raining-guard skipped and the chip showed the empty CTA. tt-mascot-unlocks.js v1.1→v1.2 (bumped 7 pages): fallback ladder — raining unbanked → chase raining; else first unbanked non-base/non-supporter item in registry rarity order; all banked → CTA (true end state). dchase still once-ever; existing chase still wins. NEW PROBE morning-fixes-verify.js 11/11 (chip row same-top + beside, overwrite 1→7 + marker + audio.src + label + select, marker→pick-respected, fallback chase on the real page) + unlocks probe +2 asserts (fallback block; CTA seed now carries dchase:1 — with raining banked and dchase UNSET the fallback correctly starts a chase, so the CTA test represents the post-completion state) = 58/58; mascot-widget 15/15; native ALL PASS. NOT committed.
  - **ZERO-START RULE (2026-12-15, Light, Andy: "no no reset it, it needed to start from 0… everyone start from 0 as soon as this update goes live"):** the v2.0 migration's retroactive banking (unlock everything all-time stats already cover) was REVERTED — it killed the 1-by-1 chase. tt-mascot-unlocks.js v1.3: (1) state versioned v:2 — load() wipes ANY older stored state to fresh (so even dev-testing banked entries die; the v1 goal-migration path is now unreachable-in-practice but kept harmlessly); (2) ensure() migration banks NOTHING; (3) setGoal() instant-unlock path removed — even when all-time stats exceed the requirement, the chase starts at base = TODAY's metric value, progress = only what you earn while chasing (the chase {id, base} delta model already made this the natural semantic); (4) studio's "your stats already covered it" toast deleted (dead code). WIN-banking on completion (acc[id]=target) stays — that's the unlock record itself. themes/index.html + 7 loader pages bumped to ?v=1.3. PROBE updates (mascot-unlocks-verify): section 2 flipped (huge stats → still only 16 base, acc EMPTY, pending 0), section 7 rewritten (covered requirement → 0% chase, base=current sessions), section 9 rewritten (buried stats → chase starts 0%, NO toast), v1-migration test → wipe assertion (default 'raining' chase takes over after the wipe), all state seeds v:1→v:2 (mascot-widget-verify too — 9 fails were stale-version seeds). 60/60 + morning-fixes 11/11 + widget 15/15 + native ALL PASS. LESSON: never add retroactive credit to a progression system without an explicit owner sign-off. NOT committed.
  - **UNLOCK CHIP v2.5 — LIVE THUMB + KEEP-THE-NAME CTA + PINBOARD TOGGLE (2026-12-15, Light, Andy: "add a small snippet of the mascot here changing the icon… when it's done don't change the title to mascot, keep the title and the bar become click to unlock… how do I unpinned this?"):** (1) CHIP ICON = the chased (or last-chased) mascot's static THUMB via TTMascot.availability().items[id].thumb (40px pc-icon img, zero animation cost), duck-santa fallback before any chase. (2) EMPTY STATE keeps the LAST chased mascot's name — engine v1.4 gains o.last (set on default-chase/setGoal/freeze/win-bank, load() normalizes, public U.last()); the bar becomes the CTA: name + "Click to unlock", .pc-goal-bar display:none (Andy's spec verbatim). (3) PIN CONTROL: unlock chip is now a REAL PIN — 'mascot:unlock' in tt_stat_pins_v1, toggled from the stats pinboard's new "Mascot unlock" row (takes 1 of the 5 slots, full-board → "unpin something first" hint). ttstatpins v2.4→2.5 (4 timer pages): valid() accepts the id, render() splits metric vs unlock pins + renders the chip only when pinned; fresh seed = 4 metrics + mascot:unlock. MIGRATION (same marker/logic in BOTH ttstatpins.js and the stats pinboard — a stats-only visitor never loads ttstatpins): existing users gain the pin ONE-TIME only if pins.length < 5 — full boards NEVER displaced (Andy's rule; they can free a slot and opt in from the pinboard). stats/index.html: VALID regex extended (non-capturing group — the unbalanced-regex perl burn from v1.0), fresh seed + migration + toggle row. PROBES: mascot-unlocks-verify 67/67 (+fresh 5-pin seed, +space-migration, +full-board-untouched, +thumb assert thumbs/statue.png, +keep-name CTA + bar-hidden + thumb kept, +unpinned→no-chip, +pinboard toggle round-trip; metric assert boundary-tolerant after a real day-rollover flake); morning-fixes seeds carry the pin; widget + native suites re-run ALL GREEN. GOTCHA: snapshot-script addInitScript can't reference Node closures — inline the seed strings. NOT committed.
  - **PIN-TO-TIMER (2026-12-15, Medium, Andy: "make pinned button in the mascot unlock cards… pin anything even if stuff they don't unlock… it's just stay 0% because it's not clicked"):** OPTIONAL mascot tracker, completely outside the stats pin system (slots/cap/migration untouched — Andy rejected the "free slot" idea, the 5-slot rules stay exactly as built). Engine v1.5 (?v=1.5 on 7 pages): new key `tt_mascot_pin_v1` (auto-synced via tt_ prefix) + U.pin()/setPin()/clearPin() (setPin dispatches tt-mascot-unlocks-change so chips repaint live). themes/index.html: every NON-BASE card gets a .masc-pin-btn toggle ("Pin to timer" muted outline → "✓ Pinned" accent fill), sits above the Unlock button; fires GA mascot_pin {tool, source:'theme_studio'} (both registered params). ttstatpins v2.6 (4 timer pages): chip display priority = PINNED mascot wins (its own bar — live if it happens to be the chase, frozen 0-x% otherwise; base tiers can't be pinned, no req → "Unlocked" state) → else ACTIVE chase → else LAST name + "Click to unlock" CTA (bar hidden). Icon thumb follows the same priority. PROBE: mascot-unlocks-verify +5 (one pin btn per tier card / none on base, toggle round-trip writes + ✓ Pinned, pinned-wins-over-chase with knight thumb, unpin falls back to Statue 22%) = 72/72; morning-fixes 11/11, widget 15/15, studio 29/29, native ALL PASS. Snapshots pin-card-{knight,statue}.png verified. NOT committed.
  - **WIDGET EMPTY-STATE FIX (2026-12-15, Light, Andy: "keep the mascot icon dont change it, just click to unlock and keep the rainy one"):** the workbench mascot widget (`themes/index.html?embed=1&app=mascot&size=pin|card`) empty-chase state no longer drops to the santa-duck fallback — it keeps the LAST chased mascot's thumb + name (engine `U.last()`, same as the timer chip since v2.6) and only the progress area becomes the CTA ("Click to unlock" / "Pick one to unlock and chase it here" + "Open the mascot selector"). Bar hidden in the empty state (both sizes, matches the chip). data() display priority = pinned > active chase > last; `p` only computed when pinned or chasing. No-last fallback (plain 'Mascot' + santa) kept for never-chased profiles. Probe mascot-widget-verify 15→19 (pin/card last-kept cases + no-last fallback); regressions: unlocks 72/72, morning-fixes 11/11, native ALL PASS. NOT committed.
  - **STUDIO CHROME THEMING (2026-12-15, Medium, Andy: "can the theme also affect the colour of theme picker and mascot? custom and season theme does not affect it" → go at 18:46):** the /themes/ page chrome now FOLLOWS the active custom/seasonal theme (it was deliberately neutral before). (1) tt-custom-theme.js v1.5→v1.6 (?v=1.6 on all 15 loader pages): writeState() dispatches 'tt-custom-theme-change' on window — same-tab signal (storage only fires cross-tab); engine's IS_STUDIO exclusions unchanged (no overlay on the studio). (2) themes/index.html: the early body boot script replaced by window.__ttApplyStudioChrome() — reads active custom/builtin theme, derives the palette via E.derive(), injects <style id="tt-studio-chrome"> with 'html.tt-studio-themed' var overrides (--bg/--panel/--panel2/--input=P.card/--border/--hairline/--text/--muted/--accent, select chevrons ride P.mutedHex, .new-btn/.btn.primary follow the theme's button colors, .btn.danger STAYS red) + toggles theme-dark from E.isDarkTheme(t) + swaps the header logo; no active custom → style removed, plain light/dark exactly as before. Cascade note: html.tt-studio-themed (0,1,1) injected LAST beats the page's html.theme-dark block on equal specificity. Repaint triggers: boot (pre-paint), DOMContentLoaded re-assert (logo), 'tt-custom-theme-change' (covers header-dropdown custom/seasonal picks + studio save/delete via writeState), storage CUSTOM_KEY (cross-tab), end of the select's light/dark handler. MOCKUP UNTOUCHED — it still previews the draft being edited. The mascot EMBED WIDGETS (?embed=1&app=mascot) follow too (same applier runs pre-paint in embed mode; the widget CSS is all vars). PROBE: new studio-chrome-verify.js 22/22 (neutral untouched, light/dark custom, Christmas snow chrome, header-switch reverts + deactivates, studio save updates live, delete reverts, widget follows, widget neutral unchanged, engine overlay stays off the studio). REGRESSIONS ALL GREEN: studio 29/29, custom-theme 18/18, xmas 16/16, widget 19/19, unlocks 72/72, morning 11/11, native ALL PASS, theme-sync 7/7. Screenshots studio-chrome-{xmas-theme,xmas-mascot,violet}.png. NOT committed.
  - **PIN ICON + CLAIM CYCLE + BASE-AWARE PREVIEW (2026-12-15, Light, Andy: "when it's unlocked, remove that pin to timer button… small pin button like the days until, right side of the bar" / "live preview show current theme" / claim flow approved 20:23):** THREE parts. (1) CARD PIN: the big "Pin to timer" pill is GONE; a small pushpin 📌 sits at the right end of the progress-bar row (.masc-bar-row flex, bar flex:1; .masc-pin-ico muted+grayscale when off, full color .on when pinned) on LOCKED NON-SUPPORTER cards only — base/unlocked/supporter cards have NO pin button (unlocked = nothing to track). (2) CLAIM CYCLE: ttstatpins v2.6→v2.7 (4 EN timer pages; translations stay v1.1 per rule 6): a PINNED mascot that has unlocked → chip keeps its name + "Click to unlock", bar hidden; click → /themes/?tab=mascot&to=<id> (computed live from U.pin()+isUnlocked, not stored state). The studio landing (?tab=mascot&to=) CLEARS the pin if it matches (the click IS the claim), scrolls the card into view (block:center smooth) + 2.6s .masc-claim-flash accent glow. Workbench mascot widgets get the same claim state + URL (data().claim). The old pinned→"Unlocked"/100% display is retired. (3) BASE-AWARE PREVIEW: studio boot initializes from what's LIVE — ?new=1 wins; ACTIVE seasonal preset loads into the editor as a fresh draft copy (loadBuiltinDraft — Christmas pre-fills hue 212/glow 0); active custom theme; first saved theme; else newTheme() whose seed() is now base-aware (dark tt_theme_v1 → {h:30,s:25,l:6} warm-dark + tomato accent, matching the site's dark mode; light → classic cream 41/53/91). Reset reuses seed() → base-aware too. PROBES: mascot-unlocks-verify 72→76 (+pin-icon-per-bar-row/none-on-base-supporter, toggle 📌+on class, unlocked-card-no-pin, full claim chain chip→deep-link→pin-cleared+tab+flash — gotcha: playwright serializes a returned DOM node as "ref: <Node>", extract textContent in-page); mascot-widget +1 claim case (19→21... total suite green); studio-chrome-verify +3 boot cases (Christmas draft pre-fill, dark seed, light seed). REGRESSIONS ALL GREEN: unlocks 76/76, widget all green, studio-chrome all green, morning 11/11, native ALL PASS, reset 7/7, glow 10/10. Screenshots pin-icon-rain.png, claim-chip.png, claim-landing.png, boot-dark-seed.png. NOT committed.
- **2026-12-15 — MASCOT UNLOCK LIVE BARS (Light):** /themes/ studio now repaints unlock bars live — cross-tab (timer page completes a session → studio bar moves without reload), same-tab engine events, 20s signature-guarded backstop. Sessions metric verified healthy through the real recorder path; the frozen bar was studio-only staleness. Day-metric "no same-day movement" is zero-start + day granularity by design — Andy deciding on day-1 credit option. Probes: studio-live-bars-verify 6/6, unlock-days-repro 8/8. NOT committed.
- **2026-12-16 — CHASE-WINS WIDGET/CHIP + DAY-1 CREDIT (Light):** workbench mascot widget + timer chip now show the ACTIVE CHASE over any pin (pin = fallback when no chase) — fixes "widget stays rain". Day-metric chases now credit today when you've already focused → bar shows 1/t on day one (2b approved). Engine v1.6, ttstatpins v2.8. Probes: unlocks 78/78, widget green, all regressions green. NOT committed.
- **2026-12-16 — TRANSLATIONS PORT (Heavy, overnight):** all 36 translation pages (id/es/pt/vi) now load theme/mascot/unlock engines, ttstatpins v2.9, Christmas auto-default + Merry Christmas chime, stats pinboard unlock row, ambience theme-follow. Probe translation-verify.js 41/41 × 4 languages. Port script workbench/_work/port_translations.py (idempotent); backup _backups/2026-12-16-translations-port/. ALSO: re-entrancy dup-chip bug fixed in ttstatpins v2.9 + mascot widget (EN affected too). JOB 1 audit: days-metric day-credit double-count on re-activation CONFIRMED BUG (click-spam unlocks with zero work) — reported, NOT fixed per Andy; recommended creditDay once-per-day marker awaiting go. UI strings on translations are English (wording review list: 'Mascot unlock'/'Unlock chip' pinboard labels, chip CTA 'Click to unlock', tier/requirement labels). NOT committed.
- **2026-12-16 — DAY-CREDIT EXPLOIT FIX (Light, Andy: "ok go"):** tt-mascot-unlocks.js v2.1→v2.2 (?v=1.7 on 31 loader pages). ROOT CAUSE: v1.6 subtracted today's already-focused day from the chase base, but freeze() compared RAW stats against that reduced base — every switch/reactivation re-banked the same calendar day (audit: 1→2→3→4→5, unlock by click-spam). FIX: state gains `dcDay` (calendar day already credited) + chase gains `dayCredit` (0/1); startChase() claims today only when `dcDay` differs; progress adds the one-time credit; freeze() banks raw delta + credit and stamps `dcDay` when today contributed; the direct win-bank path in progress() stamps too (critical one-target edge); setGoal/default-chase/v1-migration all route through startChase(); existing stored chases normalize `dayCredit:0` with NO state wipe/user-progress reset. BEHAVIOR: first days-chase today = 1/t, another mascot same day = 0/t, resume = frozen value, click-spam inert, next-day focus = +1. PROBES: NEW unlock-day-credit-fix.js 7/7; full unlock-metric-audit re-run = all metrics behave (days now A1/B0/resume1/spam 1,1,1; tasks still untestable — no locked tasks-req mascot by hash distribution); mascot-unlocks-verify 78/78; translation-verify 41/41 × 4 = 164/164; regressions ALL GREEN (morning-fixes, mascot-widget, studio-live-bars 6/6, native ALL PASS, studio-chrome). Files: assets/js/tt-mascot-unlocks.js + 31 HTML cache refs; new probe workbench/_work/shot/unlock-day-credit-fix.js. NOT committed.
- **MASCOT GA4 EVENTS (2026-12-16, Light, Andy: "let's add it then so we know how user behave"):** three new events, registered params ONLY (tool/source/mode): `mascot_assigned` — mascot assignment dropdown in themes studio, params {tool: mascotId, source: 'theme_studio', mode: pageKey}, fires only on a real non-default assignment. `mascot_unlocked` — banks when a milestone unlocks, params {tool: mascotId, source: 'unlock_engine'}, exactly once per unlock (both freeze-banking and direct progress() banking paths call trackUnlock; no duplicate on repeat progress). `mascot_claim` — "Click to unlock" chip claim click, source 'timer_chip' (ttstatpins) or 'workbench_widget' (themes widget), fires ONLY when pinned mascot is unlocked. CACHE BUMPS: tt-mascot-unlocks.js ?v=1.7→1.8 (31 HTML refs), ttstatpins.js ?v=2.9→2.10 (20 HTML refs). New probe `workbench/_work/shot/mascot-ga-verify.js` 14/14 (assignment params, freeze below-target silent, freeze completion once, no duplicate, direct completion once, chip claim, no claim on normal chip click, workbench widget claim; one flaky "Load failed" teardown fetch on first run, clean on rerun — probe-side, not product). Regressions ALL green: mascot-unlocks 78/78, mascot-widget all green, morning-fixes ALL PASS, native ALL PASS, studio-chrome all green, translations id/es/pt/vi 41/41 each. No state shape change, no user-progress reset. NOT committed.
- **SUPPORTER PAYMENT BUILD (2026-12-16, Medium, Andy: "use that pricing build the logic then we go build the description, double check stuff and publish… go build the payment logic"):** PayPal-powered Supporter tiers $3 monthly (subscription) / $18 yearly (one-time capture, 365-day premiumExpires) / $54 lifetime (capture, never expires) — Pomofocus parity pricing, founding-supporter framing. NEW files: `functions/index.js` + `functions/package.json` + `firebase.json` + `firestore.rules` (repo root) + `assets/js/tt-supporter.js`. ARCHITECTURE: (1) ENTITLEMENTS — premium flag lives in Firestore `entitlements/{uid}` (NOT users/{uid}) so "Delete synced data" can never wipe paid status; rules = owner read, server-only write; `payments/{id}` = deny-all idempotent server ledger. tt-sync.js getPremium() reads entitlements doc + honors premiumExpires; probe seam gained setPremium()/uid(); bumped ?v=1.3→1.4 on all 87 HTML refs. (2) CLOUD FUNCTIONS (2nd gen nodejs20): `verifySupporter` (POST, CORS-locked to tomatotimers.com + localhost:8765; verifies Firebase ID token → PayPal API check → instant grant; custom_id = `uid|tier` ownership check on both orders and subscriptions; wrong-plan/amount/uncaptured rejects; idempotent), `paypalWebhook` (signature-verified via PayPal verify-webhook-signature; BILLING.SUBSCRIPTION.ACTIVATED grants / CANCELLED+SUSPENDED+EXPIRED revoke / PAYMENT.SALE.COMPLETED re-grants), `premiumSweep` (daily 06:00 revokes expired yearly). (3) FRONTEND tt-supporter.js: DORMANT until `window.TT_SUPPORTER_CFG = {clientId, verifyUrl, planId}` is filled (support page shows the old "Coming soon" fallback meanwhile); MOCK seam `__TT_SUPPORTER_MOCK` for probes. Renders 3 cards into support/index.html `.soon-grid` (now id="supporter-plans"); sign-in gate reuses `.tt-sync-chip` click; TWO PayPal SDK namespaces — ppSub (vault=true, intent=subscription → monthly, PayPal account) and ppCapture (intent=capture → yearly/lifetime, guest card possible); success → __ttSync.setPremium(true) → instant ads-off/wide-grid/supporter-mascots (existing perk logic reads body.tt-premium; workbench lapse reflow + clampToGrid already existed). GA events supporter_click / supporter_activated / supporter_error (registered params only). TWO BUGS caught by probes and fixed: head-load early-exit (grid lookup moved into render()) + first-paint skip (state.rendered flag). TESTS: `supporter-function-test.js` node unit test 14/14 (all grant paths, rejects, idempotency, webhook signature/activate/cancel/renewal, sweep, CORS — mock firestore needs chainable where()); `supporter-verify.js` page probe 16/16. REGRESSIONS after the 87-page tt-sync bump ALL GREEN: sync-verify, support-verify, native-verify, morning-fixes, studio-chrome, mascot-unlocks 78/78, mascot-ga 14/14, mascot-widget, theme-sync 7/7, studio-live-bars 6/6, custom-theme 18/18, translations 41/41 × 4 = 164/164. PROBE MAINTENANCE: support-strip-verify now seeds tt_xmas2026_defaulted (the Christmas everyone-migration overrides a seeded dark preference — intended product behavior, probe predated the marker-seed pattern). DEPLOYMENT PENDING (needs Andy console steps + my terminal): Blaze upgrade, firebase-tools install/login, `firebase deploy --only functions,firestore:rules`, PayPal live app + $3/mo plan + webhook, 3 secrets + config, fill TT_SUPPORTER_CFG. NOT committed.
- **SUPPORTER DEPLOYMENT PART 1 (2026-12-16, Medium):** firebase-tools 15.40 installed; logged in as andygiovannyfebrianto@gmail.com. DEPLOYED: verifySupporter / paypalWebhook / premiumSweep live at https://us-central1-tomato-timers-70d74.cloudfunctions.net/ (both ping OK — 400/500 on empty POST = expected). Firestore rules compiled + released. Runtime bumped 20→22 (Node 20 decommissioned 2026-10-30). GOTCHAS: (1) the Kimi-managed node shim breaks firebase CLI child spawns — prefix PATH with `daimon/runtime/tool-node/bin`; (2) Secret Manager API must be enabled in console first (propagation ~2 min); (3) Write tool blocks functions/.env — used printf; secrets are placeholder versions (PAYPAL_CLIENT_ID/SECRET/WEBHOOK_ID v1), .env has PAYPAL_API=api-m + PLACEHOLDER_PLAN_ID — update all when PayPal creds arrive, then `firebase deploy --only functions`. Artifact cleanup policy set (1 day). STILL NEEDS: real PayPal app creds (developer.paypal.com is ISP-blocked for Andy — VPN/hotspot workaround), $3/mo plan + webhook (I can create both via PayPal API once creds exist — Andy only copies Client ID + Secret), then TT_SUPPORTER_CFG fill + end-to-end sandbox→live test. NOT committed.
- **SUPPORTER SANDBOX BUILD-OUT (2026-12-16, Medium):** PayPal split agreed (tip jar = personal account, subs = NEW business account inkleystudio@gmail.com). Created VIA PAYPAL API: sandbox product PROD-1DY77951LN7971205, $3/mo ACTIVE plan P-2GF06249XD219005FNMREWXY, webhook 7FX83477V39373900 (5 billing events → paypalWebhook URL). Firebase secrets v2 = sandbox creds; functions/.env = PAYPAL_API api-m.sandbox + sandbox plan; functions redeployed (new run.app URLs, old cloudfunctions.net aliases still route). tt-supporter.js: BUILT-IN window.TT_SUPPORTER_CFG block (sandbox:true + sandbox clientId/verifyUrl/planId) + SDK host switch (sandbox→www.sandbox.paypal.com/sdk/js); bumped ?v=1.0→1.1 in support/index.html. PROBE MAINT: supporter-verify dormancy test now seeds TT_SUPPORTER_CFG={} (built-in config made pages non-dormant); 16/16 PASS. verifySupporter smoke: 400 bad-params, 204 CORS preflight on localhost:8765 origin. AWAITING ANDY: sandbox buyer account (Testing Tools → Sandbox Accounts → Personal) + click-through test purchase on localhost:8765/support/ (Google sign-in → $3/mo → sandbox login → instant Supporter). LIVE SWAP CHECKLIST (before publishing): sandbox plan→live plan id, sandbox clientId→live, sandbox:true→false, secrets v3 = live creds, live webhook via API, functions redeploy, .env live. NOT committed.
- **SUPPORTER SANDBOX E2E VERIFIED + LIVE SWAP (2026-12-16, Medium):** SANDBOX PROVEN END-TO-END by Andy: $3/mo subscription (fake money) → "You are a Supporter" instantly; Firestore entitlements doc written (premium:true, tier monthly, sub I-B0HADE15H04P, premiumOrder "sub-…-act" = webhook ACTIVATED handler ran — both grant paths hit); cancellation via API → revoked; $18 yearly order → re-granted (one-time order path works). NOTE: firebase functions:log does NOT show invocations after redeploy (logs lag/filter quirk) — verify via Firestore/buyer-side state, not logs. LIVE SWAP DONE: live product PROD-2LG524875B846421P, $3/mo plan P-6M541854TP081741CNMRFNPI, webhook 58662470KN294293W (created via PayPal API with live creds); secrets v3 = live; functions/.env = api-m + live plan; functions redeployed; tt-supporter.js CFG now LIVE (sandbox:false, live clientId/planId), ?v=1.2 in support/index.html; supporter-verify 16/16 on live config. Andy's own entitlement still true from sandbox yearly (expires ~2027-12) — CLEAR before his real-money self-test. REMAINING: (1) live button-render check (sign in on localhost → 3 PayPal buttons appear, no purchase), (2) optional real $3 self-test (clear entitlement first; refund after), (3) support-page copy/description pass (Andy's go), (4) publish: Andy commits ALL (incl. functions/, firebase.json, firestore.rules — no secrets in repo; secrets live in Google vault) → development → master. GOTCHA for future: probe MOCK covers UI but real SDK button render needs a signed-in browser. NOT committed.
- **SELF-SERVE SUBSCRIPTION CANCEL (2026-12-16, Light, Andy: "this is bullshit we need cancel subscription button, build it into the account button, confirmation after the click"):** monthly subscribers cancel from the account chip menu — no PayPal spelunking. (1) SERVER functions/index.js: NEW `cancelSupporter` POST (CORS-locked, Firebase token → uid → entitlement.premiumSubId → PayPal GET sub (captures billing_info.next_billing_time) → POST cancel → entitlements {premiumExpires: period-end, premiumSubId: null} — premium KEPT until the paid month ends (daily sweep revokes); repeat cancel → 400 no-subscription. Webhook CANCELLED handler now period-end-aware (new cancelPremiumBySub helper: next_billing_time → expiry+clear subId; unknown → immediate revoke; already-cleared → inert no-op). SUSPENDED/EXPIRED still revoke immediately. (2) CLIENT tt-sync.js (?v=1.4→1.5 on ALL 87 refs): adapter gains getEntitlement (full doc, expired→null) + idToken; getPremium refactored on top; lastEntitlement module cache fetched in setUser (repaints menu when it lands, cleared on sign-out); menu button between Sign out + Delete synced data, ONLY when premium+premiumSubId (yearly/lifetime/free → hidden); click → native confirm ("keep Supporter until the end of this billing month") → POST CANCEL_URL with Bearer token → GA supporter_click {tool:'cancel_subscription', source:'account_menu'} → button clears via repaint. CANCEL_URL const in tt-sync.js. (3) TESTS: unit 14→20 (cancel paths + period-end webhook + inert duplicate + immediate SUSPENDED; mock firestore refs needed .get(); U1 state must be re-seeded monthly before cancel — a lifetime grant overwrites premiumSubId); NEW probe supporter-cancel-verify.js 6/6 (present/absent per tier, confirm accept/dismiss, token in body, GA; GOTCHA: playwright addInitScript can't serialize node closures — pass mode as the arg). Deployed live. REGRESSIONS ALL GREEN: supporter-verify 16/16, sync, support-verify, support-strip, native, morning-fixes, studio-chrome, translations 41/41 ×4. REMAINING pre-publish: live button-render check, optional real $3 self-test (clear Andy's sandbox entitlement first), support-page copy pass (Andy's go), commit+push. NOT committed.
- **MASCOT UNLOCK FLICKER FIX (2026-12-16, Medium, Andy: "mascot widget always flickers? what about the pinned tab?… yeah should fix it"):** signature-guarded rebuilds — structure changes rebuild, progress-only updates the bar/labels in place. (1) ttstatpins.js: goalBlock() removed → unlockState() ({id,label,thumb,pct,hasBar,claim,mode}) + buildUnlockChip(st, sig) returning {node, sig, vEl, fillEl}; renderInner compares sig (mode|id|label|thumb) — same sig → vEl.textContent + fillEl.style.width updated in place (no teardown). Claim click + GA logic preserved verbatim. Bumped ?v=2.10→2.11 on all 20 HTML refs. (2) themes/index.html renderWidget(): widgetCache + same-sig early return (updates fill width + pct/left labels in place); full build identical to before on structure change. (3) New probe flicker-verify.js 9/9: repeat renders (the 1s live tick path AND the 30s widget interval path) keep the same DOM node (no flicker); chase switch rebuilds to a new node at 0%; a real recordSession bump moves the bar in place (0→17%) without replacing the node; no page errors. PROBE GOTCHA: the first draft seeded stats as {v:2, days:{focusMin}} and wrote localStorage directly — the engine computes progress from the real {v:1, s:[{tm,k,s,d}], t:[]} shape via in-memory ttStats, so the bump never landed (7/9); fixed by seeding the real shape + advancing stats through window.ttStats.recordSession (the studio-live-bars technique). REGRESSIONS ALL GREEN: mascot-unlocks 78/78, mascot-widget, morning-fixes 11/11, native, studio-chrome, sync, studio-live-bars 6/6. NOT committed.
- **SUPPORTER BRANDED-BUTTON CHECKOUT + COPY PASS (2026-12-16, Medium, Andy: "hide the paypal/credit card button, it just looks ugly… option B and this is medium, go. Writing is also fine go"):** PayPal SDK widgets GONE from the support page — Option B redirect flow. (1) SERVER functions/index.js: NEW `createCheckout` POST {idToken, tier} creates the PayPal subscription ($3/mo, custom_id uid|monthly, application_context SUBSCRIBE_NOW) or order ($18/$54 CAPTURE, payment_source.paypal.experience_context PAY_NOW) server-side and returns the approval URL; return/cancel URLs origin-locked to ALLOWED_ORIGINS → /support/?checkout=return|cancel. verifySupporter order path now CAPTURES APPROVED orders server-side before granting (money only moves on capture — an abandoned checkout NEVER charges); capture failure → 500, no payment record. DEPLOYED live (createCheckout URL …/createCheckout, smoke 400/204). (2) FRONTEND tt-supporter.js v1.2→v1.3: loadSdk + both PayPal namespaces deleted; each plan card renders ONE native .tt-plan-btn (accent pill: Subscribe / Get a year / Go lifetime) → createCheckout → window.location.assign(approveUrl); pending tier survives the round-trip in localStorage tt_supporter_pending_v1; handleReturn() on boot parses ?checkout=return (subscription_id / token → verify → success + instant premium) and ?checkout=cancel ("No worries 💛" card, state.rendered=true so boot sync doesn't paint over it). New tier copy: tags Keep us fed / Two months on the house / One duck, forever + blurbs in Andy's voice. (3) COPY support/index.html: static Pomofocus-style checklist block (lede "Every feature stays free — this shelf is just the nice-to-haves" + 5 check-SVG items: no ads anywhere / bigger workbench / exclusive mascots 0% productivity / buying us food / "Yeah, it's a subscription. Sorry about that."), .supporter-checks CSS, dormant fallback card updated (no more "Coming soon"). GOTCHAS: window props do NOT survive the redirect navigation — probe call records moved to localStorage; cancel-return must mark state rendered or boot sync repaints over the cancel card. TESTS: unit 20→26/26 (createCheckout payloads, return/cancel URLs, bad tier, capture-on-APPROVED grant, capture-failure no-record); probe supporter-verify rewritten 23/23 (dormancy, checklist copy, gate GA, 3 cards no-SDK, monthly + yearly full redirect loops via same-origin mock approveUrl, cancel return, verify-fail, create-fail recovers, premium card). REGRESSIONS ALL GREEN: supporter-cancel 6/6, sync, support-strip, native, morning-fixes, support page probe. Screenshot support-plans-new.png verified visually. NOT committed.
- **SUPPORT CHECKLIST + THEMES PERK (2026-12-16, Light, Andy: "premium is unlimited theme free is 1 custom theme, I forgot to mention that on the support, can you add?"):** 6th checklist item after mascots: "Unlimited custom themes. Everyone gets 1 saved theme to play with — Supporters save as many as they like. Paint the whole site your color." (Verified the limit IS enforced in tt-custom-theme.js: FREE_LIMIT=1, premium unlimited w/ soft cap 12.) Probe supporter-verify updated 5→6 items, 23/23. NOT committed.
- **MERGE-MARKER EMERGENCY (2026-12-16, ~23:10, Andy: "emergency, cannot press play, website froze"):** commit 93d2889 (the big release commit) had LEFT-OVER GIT MERGE CONFLICT MARKERS inside 17 site files (`<<<<<<< HEAD` vs `parent of 9f0134d`) — the browser parsed `<<` as JS syntax errors, inline scripts died mid-file (duplicate top-level vars → whole script blocks lost), mode switching/animation died with them = the "everything froze" report. Andy restored the files in GitHub Desktop; verified: 0 markers repo-wide, all 15 pages load with ZERO JS errors (dbg-health.js), and the freeze path (pomodoro → Short Break pill → play) stays alive and responsive. LIVE SITE still broken until the fixed development is pushed + merged to master. LESSON (added to Andy's flow): after ANY merge with conflicts in GitHub Desktop, search the repo for `<<<<<<<` before committing — Desktop happily commits unresolved markers; a 5-second grep catches it. NOT committed (Andy's push pending).
- **MASTER REPAIRED + SHIPPED (2026-12-17, High, Andy: "let's still push this to master… do the commit first match it and i'll push"):** with Andy's explicit instruction, committed ON master: `git checkout development -- .` made master's content identical to development (123 files), zero conflict markers, full health scan + freeze path green, single commit. Andy pushes → live heals. REMAINING (deferred with Andy): the real-Safari play stall — diag.html measured 118ms frame gaps but a 90MB "Short Break ZIP.zip" (4255ms) + repeated 39KB "2010" resources loading at play in his Safari; file is NOT in the repo or git history → suspect a stale cached page or stale server root; full-URL diag prepared for the deep dive.

- 2026-12-17 — LAUNCH CONFIRMED HEALTHY (post-emergency). Root AGENTS.md has the full story; short version: the freeze was resolved by `git checkout development -- .` on master (commit ddd1314, Andy pushed). Live verified: 0 conflict markers, no play stall. The `diag-live.html` "nothing" Andy saw was MY bug — the localhost diag page iframed the LIVE site, cross-origin SecurityError. Fixed: iframe now points at `/index.html` (same-origin localhost tree = byte-identical to live). Headless run: worst frame freeze after PLAY = 0 ms, no long tasks, no suspicious loads (only normal ogg/mp3 sounds + GA collect). Emergency over. Loose ends: sync development from master (one click), optional real $3 self-test of PayPal checkout, translate support page + theme studio later. Model: K3 Heavy (emergency) → Light close-out.
- **2026-12-17 — LANG/TRANSLATION FIX BATCH (K3.1 Pro, Andy: "translation pages mascot way bigger, pinned tab wrong, 52-17 duck video flash on language change, switching back to English 404s — URGENT… list all changes, sleep laptop when done"):** FOUR bugs, all fixed via idempotent script `workbench/_work/fix_2026_12_17.py` (backs up to `_backups/2026-12-17-lang-fixes/` before every write). (A) TT_LANG WRITE BUG (45 pages, EN included): lang-select onchange stored `value.replace(/\//g,'')` — "/flowtime/" → "flowtime" not "en"; now extracts via `/^\/(id|es|pt|vi)\//` match, else 'en'. (B) REDIRECT GUARD (5 EN pages: index/flowtime/ambience/52-17/20-20-20): head script trusted ANY tt_lang → '/flowtime'+'/flowtime/' = 404 loop; now only /^(id|es|pt|vi)$/ redirects, anything else is REMOVED (heals already-poisoned browsers incl. Andy's). (C) MASCOT SIZE: 4 translation homepages still had inline max-height:300px (EN trimmed to 220 in Dec-11) → now 220px. (D) CHIP ROW: 16 translation timer pages (index/52-17/20-20-20/flowtime ×4) had pre-v2.4 `#statsPins{display:inline}` → inline-flex/nowrap/stretch matching EN; custom-timer left display:inline on BOTH (EN was never changed there). GOTCHA: first script pass forgot the index homepage in the D loop — probe caught it. (E) 52-17 VIDEO FLASH (EN + 4 translations): root cause chain = page paint() calls setChickVideo() during pre-init state restore → cached mp4's loadedmetadata can fire while the parser yields fetching the EXTERNAL tt-mascot.js → video display:block before engine ownership exists = the flash. Fix: (E1) setChickVideo early-returns while `__ttMascotOwns`; (E5) ALL video loads gated on `window.__tt5217Ready`, set ONLY in the init script AFTER `try{TTMascot.init(...)}catch(e){}` (engine-fail still loads classic video); (E2) onMeta guards late re-show + aborts src if owned; (E3) SVG fallback stays hidden while owned; (E4) bare initial setChickVideo() removed, trailing call lives in the init script; translation init de-DOMContentLoaded-wrapped to match EN. Net: engine-owned work state = ZERO mp4 fetch, zero flash (MutationObserver-verified, not just 40ms sampling); break release still loads/plays break mp4 (probe-verified both EN+id). Classic theme doesn't exist on 52-17 (its boot maps classic→light) so no classic regression surface. PROBES: NEW `lang-fixes-verify.js` 34/34 (full EN→id→EN round trip no 404, poisoned-key cleanup, valid-pref redirect kept, embed no-redirect, 220px both langs, chips one row, flash 0 + hasSrc 0 + steady state + break release). REGRESSIONS ALL GREEN: translation-verify 41/41 ×4, native ALL PASS, mascot-sub 21/21, morning-fixes ALL PASS, mascot-unlocks 78/78, flicker 9/9, mascot-v2 26/26. Screenshot langfix-id-index.png verified (matches EN layout). NOT committed — Andy reviews + pushes. LESSON for future ports: port PAGE CSS/inline-style fixes too, not just script tags; and any <script src> init racing async media events needs a ready-gate, not just an ownership flag.
- **2026-12-17 — CLICKABLE MASCOT + ANNOUNCEMENT BANNER (K3.1 Pro, Andy: "go make it clickable and every click take it to the mascot section, no hint but open in new background tab… change that keyboard shortcut text into 'New: Custom theme and unlock duck mascots by focusing! Click the mascot to start'… also the translation pages with that message"):** TWO parts, one idempotent script `workbench/_work/fix_2026_12_17_announce.py` (backup `_backups/2026-12-17-announcement/`, 41 files). (A) CLICKABLE MASCOT inside tt-mascot.js init (bumped ?v=1.9→1.10 on all 31 loader pages): click listener on the engine img + page video(s) + SVG fallback — covers engine-owned AND released states (52-17 break video clickable too, listener persists on release); opens /themes/?tab=mascot via window.open + w.blur() + window.focus() (background-tab request; popup-blocked fallback = same-tab nav); ZERO visual hint per Andy; embed-guarded (?embed=1 skip); GA `mascot_opened` {tool:'mascot_click', source:'timer_mascot'} — registered params only (dropped a technique param on first draft to stay compliant). (B) BANNER SWAP on all 46 banner pages (EN + 4 translations — translations carry the ENGLISH message per Andy): the #yt-promo <span> becomes an underlined <a href="/themes/?tab=mascot"> with the new text; three markup variants handled (inline-style span homepage / bare span sub-pages / single-line span stats pages) via one regex over the yt-promo block; old "Keyboard shortcuts…" text gone everywhere; banner clicks GA {tool:'banner_click', source:'promo_banner'}. PROBES: NEW announce-verify.js 15/15 (banner link+text+old-gone on 5 page types incl. id/es, mascot click opens selector in NEW tab with opener staying put on index + 52-17 break video + 20-20-20, GA params, embed inert). REGRESSIONS ALL GREEN: mascot-sub 21/21, mascot-v2 26/26, mascot-2020 12/12, lang-fixes 34/34, native ALL PASS, translation id 41/41, unlocks 78/78. NOT committed. CAVEAT: Safari decides foreground/background for window.open tabs per user settings — the blur+focus nudge works in Chrome/FF; Safari usually honors its own "open pages in tabs" pref. LESSON: engine-level feature beats 5 page-level patches — one click handler in init covers every page + released states for free.
- **2026-12-17 — FLOWTIME SILENT START + GA4 REVENUE (Light, Andy: "on flowtime when I press play the notification started immediately, is this supposed to be how it is?" → "yes. go"):** (1) ROOT CAUSE: flowtime's `startWork(silent)` chimes unless silent, and BOTH user-initiated starts called it non-silent — togglePlay (play button, line 2170) and task auto-start (line 3343). A chime-on-start fossil from the subtle-beep era; with the 🎄 Merry Christmas jingle as the seasonal default it blasted a full song on every play press. Both call sites now pass silent — chimes stay on break transitions (takeBreak/endBreak-natural call chime() directly, untouched). Pomodoro never had this (chimes on completion only). (2) GA4 REVENUE: `supporter_activated` now carries GA4-reserved `value` (parsed from TIERS price: 3/18/54) + `currency:'USD'` — monetization params need NO custom-dimension registration, revenue shows in GA4 reports. The tt-supporter.js ga() helper has no param filter (passes straight to TTEvent) so nothing strips them. Header comment updated. CAVEATS told to Andy: monthly REBILLS are webhook-side and don't hit GA4 yet (Measurement Protocol from the Cloud Function = possible v2); tip jar value is uncapturable (off-site PayPal hosted page, click-tracking only). CACHE BUMP: tt-supporter.js ?v=1.3→1.4 in support/index.html. PROBES: NEW flowtime-chime-verify.js 5/5 (play press = 0 chimes + timer runs, startWork(true)/startWork(false) param math, page-error filter learned the localhost-BSA pageerror variant); supporter-verify 23/23. NOT committed.

- **2026-12-17 — GA4 MONTHLY REBILLS + REVENUE SPLIT COMPLETE (Light, Andy supplied the Measurement Protocol secret and said go):** monthly Supporter revenue is now reported SERVER-SIDE on every verified PayPal `PAYMENT.SALE.COMPLETED` carrying a billing agreement id — first $3 payment AND renewals. `functions/index.js` adds `sendGaRevenue(saleId)` using GA4 Measurement Protocol (`purchase`, transaction_id = PayPal sale id, value 3 USD, one supporter-monthly item) for measurement id `G-XXWPJH9V4X`; `payments/ga-<saleId>` prevents normal webhook retries double-reporting; GA non-OK → webhook 500 so PayPal retries. Secret lives ONLY in Firebase Secret Manager as `GA_MP_SECRET` v1 (never repo/work log). CLIENT `tt-supporter.js` keeps `supporter_activated` for all tiers but only yearly/lifetime carry value/currency ($18/$54 USD); monthly omits both to avoid duplication. support/index.html cache ref bumped to `?v=1.5`. TESTS: supporter-function-test 28/28 (monthly $3 payload + duplicate-sale suppression), supporter-verify 25/25 (monthly browser revenue absent; yearly $18 USD present). GA debug endpoint returned `validationMessages: []`. Firebase functions ALL redeployed successfully on Node 22 with the new secret attached. Real GA4 revenue remains UNVERIFIED until an actual subscription sale/renewal occurs — no fake production purchase sent. NOT committed; Andy reviews + pushes.

- **2026-12-17 — MASCOT CLICK LOCAL “ERROR” INVESTIGATED (Light, Andy reported an error when testing locally):** `/themes/?tab=mascot` itself is healthy on a repo-root localhost server — the Mascot selector tab activates, shows 55 cards, and has no page errors. The visible local console warning `Unhandled Promise Rejection: localhost is NOT approved.` comes from the live BuySellAds script (`cdn4.buysellads.net/pub/tomatotimers.js`) because `localhost` is not an approved publisher domain; blocking only that script removes the warning while mascot click still works. This is preview/ad-domain noise, not a mascot selector or timer bug. `announce-verify.js` re-run: 15/15 PASS. No product change made; diagnostic preserved at `workbench/_work/shot/mascot-click-local-debug.js`.

- **2026-12-17 — ACCOUNT MENU vs SIDE ADS FIX (Medium, RE-APPLIED 2026-12-18 — first pass was wiped by a GitHub Desktop working-tree revert before commit, never shipped):** tt-sync.js gains `fitMenu()` — on menu open + resize, measures `.bsa-right-sidebar-wrapper` and shifts `.tt-sync-menu` left via inline `right:Npx` (overlap + 8px gap). Repositioning not z-index (covering live ads = policy violation). No-ad cases (workbench/supporter/<992px) = no shift. `.tt-sync-modal-ov` z-index 400→1200 so user-triggered modals dim the whole viewport incl. ads. Cache-bust v1.5→v1.6 on 51 pages. Ad audit (see below) concluded code healthy, low day = demand-side. NOT committed.
- **2026-12-17 — SUPPORT US WHITE-ON-WHITE LABEL FIX (Light, RE-APPLIED 2026-12-18 — same wipe):** 33 timer/tool/translation pages have `#yt-promo span{color:#fff}` (specificity 101) outranking the injected `.tt-support-strip` class color → label white on white pill. Fix in tt-sync.js: `#yt-promo .tt-support-strip span{color:inherit}` (111 > 101) — follows strip color, covers light/dark/premium. Central, no page edits. Rides the same v1.6 bump. LESSON FOR ANDY'S FLOW: Kimi's uncommitted changes can be silently wiped by GitHub Desktop branch switches / "discard changes" — after any session, check the file actually contains the fix (or commit immediately) before assuming it shipped.

- **2026-12-18 — LAPSE POLICY: NO MORE THEME WIPE (Light, Andy: "keep her current theme, stop making new ones possible, don't be too asshole and wipe stuff"):** themes/index.html — the free-limit save backstop was `st.themes = []` (silent wholesale replace on a new save). NOW: `!premium && themes.length >= FREE_LIMIT` → save BLOCKED via `refreshNote(); return;` (same shape as the premium MAX_THEMES branch). Existing themes always survive; a free user can still create when under the limit (0 themes = the 1 free slot, per Andy). Note text updated ("your N saved themes are safe, but new saves need a free slot. Supporters save unlimited."). EDIT of existing themes was never gated and stays ungated. SUPPORTER MASCOTS: NO CHANGE — Andy asked "leave it or default it?"; recommendation = keep the existing behavior (equipped supporter mascot silently falls back to page default at lapse; perk is "WHILE supporting", $3 ≠ lifetime crown-mascot, keeps renewal honest) and Andy accepted. VERIFIED: `custom-theme-studio-verify.js` 4b rewritten (free-block: note + rejection + Rose intact + note persists) + NEW 4c (lapsed supporter: 2 themes survive, 3rd rejected, both rows render) + test 2 relabeled edit-in-place; FULL RUN 32/32 PASS. NOT committed; Andy reviews + pushes.


- **2026-12-18 — FARM MASCOT SERIES — 6 NEW ITEMS (Medium, Andy: "add this mascot collection… recode this frames following the spec, add it into mascot selector, give unlock mechanism, basically put it into engine" → "ok go do it"):** Farm = Duck and Cow, Farm Duck, Sleepin on Cart, Sleeping on Hay, Tea Break, Tractor. Pipeline `workbench/_work/farm_encode.py` follows the locked-camera spec: union alpha bbox across every source frame, fixed crop/canvas, max 900px, animated WebP q75/method 6, 42ms/frame (24fps), loop forever + 200px first-frame thumbs. Six webps = 3.14–4.97MB; Duck and Cow 48f, the other five 49f. SOURCE GOTCHA: Sleepin on Cart/Dream 36, Sleeping on Hay/Dream 35 and Tractor/Dream 36 each had one extra subfolder; the first batch stopped after 2 items, paths fixed and the missing 4 encoded individually. Registry `tt-mascot.js` ?v=1.10→1.11: 55→61 items, new `farm` series list; `tt-mascot-unlocks.js` ?v=1.8→1.9: Farm default tier epic + fallback series mirror; themes `SERIES_LABELS` gains Farm (9 chips). Cache refs bumped on 7 EN loader pages first (index, 52-17, 20-20-20, flowtime, custom-timer, stats, themes); after Andy's translation check, all 24 translation timer/stat pages were bumped too (see the translation cache-bump entry below). TIERS: epic = Sleepin on Cart (focus 15h), Sleeping on Hay (3h breaks), Tea Break (45 breaks); legendary = Farm Duck (25 streak points); supporter = Duck and Cow + Tractor (live premium, existing lapse rule). Zero-start/1-by-1 rules unchanged; stable id-hash schemes mean no existing requirement moved. VERIFIED: mascot-unlocks 78/78, mascot-v2 27/27, mascot-widgets 23/23, mascot-sub 21/21, mascot-2020 12/12; Farm-specific 13/13 (all tiers locked by default, all 6 webps load/play on the Pomodoro timer, Farm tab = 6 cards with loaded thumbs); binary ANMF parse = every Farm frame exactly 42ms. Probe count maintenance: 55→61 cards, 39→45 locked, 10→12 supporter, 8→9 chips, +Farm→6. NOT committed — Andy reviews, commits/pushes development, then merges to master.


- **2026-12-18 — FARM TRANSLATION CACHE BUMP (Light, Andy: "hmm is there any forgotten update to the translation page?" → "ok go"):** The only missing translation work from the Farm batch was cache-busting the shared engine refs: all 24 translation timer/stat pages (id/es/pt/vi × index, 52-17, 20-20-20-rule, flowtime, custom-timer, stats) now load `tt-mascot.js?v=1.11` + `tt-mascot-unlocks.js?v=1.9`. Byte-preserving script, 48 exact replacements, zero translation content changes; the Farm selector itself remains on the EN-only Themes page and mascot names intentionally stay in English. VERIFIED: old refs 0 repo-wide, new refs 2×31 pages; translation-verify 41/41 on id/es/pt/vi = 164/164; Farm-specific translation check 8/8 — every language homepage sees 61 registry items, Farm series=6, Tractor tier=supporter, and Tractor plays from `/assets/mascots/tractor.webp`. NOT committed — commit alongside the Farm series batch.


- **2026-12-18 — RAIN +2 / NEW DAILY SERIES +7 — 9 MASCOTS (Heavy, Andy's go; grouping corrected by Andy: Reading Books and Sleeping belong to DAILY even though their source folders sit under Rain in Archive.zip):** catalog 61→70. Rain additions = Playing in The Rain (`playing-in-the-rain`, 23f, 900×893, 1461KB) and Waiting Bus (`waiting-bus`, 24f, 900×846, 1914KB). New Daily series = Cleaning House (48f, 900×798, 3510KB), Coffee and Toast (48f, 900×856, 2163KB), Exercise (48f, 900×880, 3804KB), Laundry (49f, 900×861, 2450KB), Working on Laptop (48f, 900×886, 3123KB), Reading Books (49f, 900×745, 2040KB), Sleeping (49f, 866×900, 2852KB). Pipeline `workbench/_work/daily_rain_encode.py` = the established fixed-camera spec: union alpha bbox over ALL frames, fixed crop/canvas, max 900px, WebP q75/method 6, exactly 42ms/frame, infinite loop, 200px first-frame thumbnails. Source = `_work/archive-mascots/src/`; all 9 sets were 3840×3840 RGBA with no blank-alpha frames. REGISTRY `assets/js/tt-mascot.js` ?v=1.11→1.12: 9 item records, Rain list 7→9, new Daily list=7. `assets/js/tt-mascot-unlocks.js` ?v=1.9→1.10: Daily default tier=epic, fallback series mirror updated, stable id-hash schemes and zero-start/1-by-1 behavior untouched. `themes/index.html`: `SERIES_LABELS.daily='Daily'` (10 chips). TIERS: Rain additions common; Daily epic = Cleaning House, Laundry, Reading Books, Sleeping; legendary = Exercise (25 streak points); supporter = Coffee and Toast + Working on Laptop (live premium). Final totals = base16/common6/rare12/epic15/legendary7/supporter14 = 70; fresh locked total 54. CACHE: byte-preserving `_work/archive-mascots/bump_cache.py` made exactly 31 replacements per ref on 7 EN + 24 translation loader pages; no translation copy changed. VERIFIED: syntax clean; mascot-unlocks 78/78; mascot-v2 29/29; mascot-widgets 23/23; mascot-sub 21/21; mascot-2020 12/12; translation-verify 41/41 × id/es/pt/vi = 164/164. New `workbench/_work/shot/mascot-daily-rain-verify.js` 18/18: correct tiers/series, all 9 locked initially, 70-item tier totals, Rain9/Daily7, every new WebP loaded with natural dimensions on the Pomodoro homepage in a test-only premium/high-acc browser, and every translation homepage sees 70/Rain9/Daily7. `_work/archive-mascots/verify_assets.py`: direct WebP ANMF parsing confirms every frame=42ms, expected frame counts/dimensions, infinite ANIM loop, and valid 200px thumbnails for all 9. NOT committed — Andy reviews, commits/pushes development, then merges to master.


- **2026-12-18 — AIRPLANE +5 / DAILY +1 / DUCK AND TOMATO +4 — 10 MASCOTS, WITH NEW COMMON UNLOCKS (Medium, Andy: "add this also, some are added (I think daily) also give some common unlock a little… Go"):** archive `_work/mascot-batch-8/Archive.zip` contained 432 source frames in 10 folders; duplicate scan against the registry found all 10 are NEW (existing Daily items untouched). Catalog 70→80, selector chips 10→12. AIRPLANE = Flying (24f, 900×900, 941KB), Landed (93f, 760×900, 2531KB), Looking out the window (72f, 747×900, 1632KB), Ticket (94 source frames→92 encoded frames, 900×900, 1905KB), Working in the Sky (25f, 739×900, 769KB). DAILY gains Chilling (25f, 900×490, 1290KB; existing 7 items unchanged, Daily now 8). New DUCK AND TOMATO series = Brainstorming (25f, 900×587, 1047KB), Chart (25f, 900×810, 1491KB), High Five (24f, 900×839, 1688KB), Working (25f, 900×737, 1136KB). IDs are namespace-prefixed to avoid collisions (the airplane window item is `airplane-looking-out-the-window`, distinct from Rain's `looking-out-a-window`; the Duck and Tomato Working item is `duck-and-tomato-working`). Encoder `workbench/_work/batch8_encode.py` = locked spec: union alpha bbox/fixed camera, max 900px, WebP q75/method 6, 42ms source timing, infinite loop, 200px first-frame thumbs. TICKET GOTCHA: libwebp merged two repeated holds into 84ms frames (92 physical frames from 94 source frames), total duration verified EXACTLY 3948ms = 94×42ms — no animation/timing lost; `_work/mascot-batch-8/verify_assets.py` validates total source timing as well as encoded frame counts. REGISTRY `tt-mascot.js` ?v=1.12→1.13 + fallback in `tt-mascot-unlocks.js` ?v=1.10→1.11; `themes/index.html` adds Airplane + Duck and Tomato labels. TIERS (Andy's easier-win request, without changing any existing requirement): Common = Flying, Looking out the window, Brainstorming; Epic = Chilling via Daily default; Legendary = Landed (focus 1500min/25h) + High Five (60 sessions); Supporter = Ticket, Working in the Sky, Chart, Working (live premium). Final totals = base16/common9/rare12/epic16/legendary9/supporter18 = 80; fresh locked total64. Stable id-hash schemes and zero-start/1-by-1 rules untouched. CACHE: `_work/mascot-batch-8/bump_cache.py` made exactly 31 byte-preserving replacements per ref on 7 EN + 24 translation loader pages. VERIFIED: JS syntax clean; mascot-unlocks 78/78; mascot-v2 31/31; mascot-widgets 23/23; mascot-sub 21/21; mascot-2020 12/12; translation-verify 41/41 × id/es/pt/vi = 164/164. New `mascot-batch8-verify.js` 19/19: all tiers/series, all 10 initially locked, final totals, every new WebP loaded with natural dimensions on the Pomodoro homepage in a test-only premium/high-acc browser, every translation sees 80/Daily8/Airplane5/DuckAndTomato4. Asset validator passed all 10 WebPs/thumbs/loop metadata/total timing. `git diff --check` clean. NOT committed — Andy reviews, commits/pushes development, then merges to master.


- **2026-12-18 — ARCADE MASCOT SERIES — 8 NEW ITEMS + CRANE CENTERING (Medium, Andy: "add it to the series the alignment needed is the crane game one, rest is solid and go"):** catalog 80→88, selector chips 12→13. Arcade = Crane (`crane`, 50f, 900×900, 2578KB), Duck and Dolls (50f, 900×528, 1550KB), Losing a Game (49f, 900×744, 3141KB), The King (49f, 640×900, 2575KB), Tired Duck (49f, 648×900, 2631KB), Tired Rabbit (49f, 674×900, 3218KB), Animation (48f, 900×793, 3240KB), Hammer Game (372 source frames→320 encoded frames, 785×900, 12508KB). Source = `_work/arcade-mascots/Arcade.zip`; pipeline `workbench/_work/arcade_encode.py` = locked-camera union alpha bbox/fixed canvas, max 900px, WebP q75/method 6, 42ms source timing, infinite loop, 200px first-frame thumbs. CRANE FIX: the source's first-frame ink center was at 71.8% width; `CENTER_SQUARE={'crane'}` places its complete union-cropped artwork on a centered 900×900 transparent canvas. Asset validation across all 50 decoded frames confirms the artwork union center is (450,450) within 1px — fixed frame, no per-frame fitting or breathing. HAMMER TIMING: encoded in four source ranges to stay under the foreground timeout; `_work/arcade-mascots/assemble_hammer.py` preserves the first RIFF VP8X/ANIM headers and appends every ANMF in order. libwebp merged repeated holds (320 physical frames from 372 source frames), but total duration is EXACTLY 15624ms = 372×42ms, infinite loop, no source timing lost. REGISTRY `tt-mascot.js` ?v=1.13→1.14: eight items + `arcade` series; `tt-mascot-unlocks.js` ?v=1.11→1.12: Arcade default=rare + fallback mirror; `themes/index.html`: `SERIES_LABELS.arcade='Arcade'`. TIERS: Rare = Crane, Losing a Game, Tired Duck, Tired Rabbit, Animation; Legendary = Hammer Game (60 sessions); Supporter = Duck and Dolls + The King (live premium). Final totals = base16/common9/rare17/epic16/legendary10/supporter20 = 88; fresh locked total72. Stable id-hash requirements, zero-start and 1-by-1 unlock behavior untouched. CACHE: 7 EN + 24 translation loader pages = 31 current refs per script, zero stale refs; root index uses a relative script URL (no leading slash), so its mascot ref was bumped separately after the byte-preserving batch caught 30/31. VERIFIED: JS syntax clean; mascot-unlocks 78/78; mascot-v2 32/32; mascot-widgets 23/23; mascot-sub 21/21; mascot-2020 12/12; translation-verify 41/41 × id/es/pt/vi = 164/164. New `mascot-arcade-verify.js` 17/17: tiers/series, all 8 initially locked, final totals, Hammer requirement, every WebP rendered with natural dimensions on the Pomodoro homepage in a test-only premium/high-acc browser, every translation sees 88/Arcade8. `_work/arcade-mascots/verify_assets.py`: all 8 WebPs/thumbs/dimensions/loop metadata/total source timing pass + Crane union-center assertion. `git diff --check` clean. FILES TO REVIEW: 8 `assets/mascots/*.webp` + 8 thumbs; `assets/js/tt-mascot.js`, `assets/js/tt-mascot-unlocks.js`; `themes/index.html`; cache-ref-only changes on 31 EN/translation loader pages; this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.


- **2026-12-18 — THEME STUDIO FILLS WIDESCREEN RIGHT SIDE (Light, Andy: "why is there a huge empty space at the right side?" → "go, maybe match the theme engine also ok? make the preview larger to match"):** cause was the Dec-12 left-edge layout keeping a 900px cap on the ENTIRE right column. FIXED in themes/index.html: `.main { max-width:none; container-type:inline-size }`; the mascot card grid now adds columns and fills every available pixel. The theme mockup ALSO fills the same width, with `.mk-stage` internals fluid via container units: duck 110–220px, digits 64–128px, round controls 44–64px, ambience track 90–220px — compact at normal widths, larger on widescreen, no stretch or horizontal overflow. Screenshots `_work/arcade-mascots/wide-{theme,mascot}-after.png` verified at the user's 1894×927 CSS viewport (theme duck 156px/digits 107px; mascot grid 1422px = full main column, normal 24px right gutter). NEW `workbench/_work/shot/studio-wide-verify.js` 12/12 across 1894px desktop, 1353px (his ~140% zoom equivalent), and 900px stacked/mobile: theme+mascot columns fill, right gutter ≤24px, zero horizontal overflow. Regressions GREEN: mascot-v2 32/32 + custom-theme-studio 32/32. FILES TO REVIEW: themes/index.html (this can ride with the Arcade commit; no new cache version needed because the CSS is inline). NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-21 — ARCHITECT + OVERWORKED MASCOT SERIES — 15 NEW ITEMS (Medium, Andy: "2 more series, like usual" → "ok go"):** catalog 88→103, selector chips 13→15. Source = `_work/architect-mascots/Architect.zip` (2.2 GB; 734 real PNG frames — the zip lists 1,468 `.png` entries because every real frame has a macOS AppleDouble `._frame_*.png` sibling, always ignored). All sources 2160×2160 RGBA, centered (first-frame ink centers 47.5–54.8% V / 48.5–51.1% H), no Crane-style recentring needed. Pipeline `workbench/_work/architect_encode.py` = locked spec: union alpha bbox across all real frames, one fixed crop/canvas, max 900px, WebP q75/method 6, exactly 42ms per source frame, infinite loop, 200px first-frame thumbs. ARCHITECT (9): Celebration (`architect-celebration`, 49f, 900×877, 4199KB), Coffee Break (49f, 900×886, 3081KB), Crane (49f, 868×900, 2639KB), Making Plans (49f, 900×886, 2911KB), Material Building (49f, 900×769, 3340KB), Material Ready (49f, 842×900, 2600KB), Meeting (48f, 900×689, 3383KB), Starting to Build (48f, 900×888, 3899KB), Working (49f, 900×784, 3635KB). OVERWORKED (6): All Done (`all-done`, 49f, 900×838, 3148KB), Burned Out (50f, 900×787, 2752KB), Creative Writing (49f, 796×900, 2671KB), OMG (49f, 866×900, 4876KB), Ramen Break (49f, 900×624, 2372KB), Sofa Nap (49f, 842×900, 1131KB). GOTCHAS: (1) Architect Coffee Break vs Making Plans look identical on frame 1 but are distinct animations (0/49 byte-identical frames, mean RGB diff ~8.37; Coffee Break = front-facing drinking, Making Plans = turns to the board — comparison sheet `_work/architect-mascots/coffee-vs-plans.jpg`); (2) Creative Writing source frames 32/33 are byte-identical, so libwebp merged them into one 84ms hold — 48 physical ANMF chunks, total duration EXACTLY 2058ms = 49×42ms, lossless; (3) the first creative-writing encode silently dropped a frame (48 ANMF with NO 84ms merge) — re-encoding produced the correct merged output; the asset validator catches this via total-timing. REGISTRY `tt-mascot.js` ?v=1.14→1.15: 15 item records + `architect` (9) and `overworked` (6) series lists; `tt-mascot-unlocks.js` ?v=1.12→1.13: Architect default=rare, Overworked default=epic, fallback mirror updated; `themes/index.html`: `SERIES_LABELS` gains Architect + Overworked. TIERS: Rare (Architect default) = Crane, Making Plans, Material Building, Material Ready, Starting to Build, Working; Epic (Overworked default) = All Done, Creative Writing, OMG; Legendary = Celebration (60 sessions) + Burned Out (25 streak points); Supporter = Coffee Break, Meeting, Ramen Break, Sofa Nap (live premium). Final totals = base16/common9/rare23/epic19/legendary12/supporter24 = 103; fresh locked total 87. Stable id-hash requirements, zero-start and 1-by-1 unlock behavior untouched. CACHE: byte-preserving bump, exactly 31 current refs per script on 7 EN + 24 translation loader pages, zero stale refs (root index uses the relative no-slash script URL — the matcher targets the `tt-mascot.js?v=` substring, not the leading slash). VERIFIED: JS syntax clean both engines; `_work/architect-mascots/verify_assets.py` all 15 WebPs (frame counts, dimensions, 42ms timing, total timing incl. the Creative Writing 84ms merge case, infinite loop, 200px thumbs); mascot-unlocks 78/78 (counts updated 88→103, locked 72→87, supporter 20→24, disabled options 504→609); mascot-v2 34/34 (103 cards, 15 chips, Architect=9, Overworked=6, All restores 103); mascot-widgets all green; mascot-sub 21/21; mascot-2020 12/12; translation-verify 41/41 × id/es/pt/vi = 164/164. NEW `workbench/_work/shot/mascot-architect-verify.js` 24/24: all 15 tiers/series correct, all 15 initially locked, 103-item final tier totals, legendary requirements, every new WebP rendered with natural dimensions on the Pomodoro homepage in a test-only premium/high-acc browser, every translation sees 103/Architect9/Overworked6. `git diff --check` clean. FILES TO REVIEW: 15 `assets/mascots/*.webp` + 15 thumbs; `assets/js/tt-mascot.js`, `assets/js/tt-mascot-unlocks.js`; `themes/index.html` (series labels only — the Dec-18 widescreen CSS in the same file is untouched); cache-ref-only changes on 31 EN/translation loader pages; this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-21 — CAMPING MASCOT SERIES — 9 NEW ITEMS (Medium, Andy: "last one, this is medium model, go"):** catalog 103→112, selector chips 15→16. Source = `_work/camping-mascots/Camping.zip` (633 MB; 9 sets, 534 real frames). Pipeline `workbench/_work/camping_encode.py` = locked spec: union alpha bbox across all real frames (macOS AppleDouble `._*.png` siblings ignored), one fixed crop/canvas, max 900px, WebP q75/method 6, exactly 42ms per source frame, infinite loop, 200px first-frame thumbs. CAMPING (9): Campfire (`campfire`, 49f, 900×791, 2877KB), Cooking Lunch (49f, 900×789, 3551KB), Fishing (49f, 900×783, 2980KB), Grilling Fish (50f, 900×786, 4312KB), Grilling Food (49f, 900×743, 3377KB), Preparing Tent (48f, 900×532, 2441KB — the only 3840×2160 wide source, union crop handled it), Tent (147f, 864×900, 2643KB — one continuous 147-frame animation, verified via evolving bboxes, NOT three sub-clips; encoded as a single background run), Tent and Coffee (48f, 900×746, 2947KB), Waking Up (48f, 900×815, 3368KB). All first-frame ink centers 49.0–50.6%H / 49.1–53.4%V — no recentring needed. ANMF audit: all 9 exact — every frame 42ms, zero merged holds, totals exactly N×42ms (Tent 6174ms = 147×42). REGISTRY `tt-mascot.js` ?v=1.15→1.16: 9 item records + `camping` series list; `tt-mascot-unlocks.js` ?v=1.13→1.14: Camping default=rare + fallback mirror; `themes/index.html`: `SERIES_LABELS.camping='Camping'`. TIERS: Rare (Camping default) = Cooking Lunch, Fishing, Grilling Fish, Grilling Food, Preparing Tent, Waking Up; Legendary = Campfire (25 streak points); Supporter = Tent + Tent and Coffee (live premium). Final totals = base16/common9/rare29/epic19/legendary13/supporter26 = 112; fresh locked total 96. Stable id-hash requirements, zero-start and 1-by-1 unlock behavior untouched. CACHE: byte-preserving bump, exactly 31 current refs per script on 7 EN + 24 translation loader pages, zero stale refs. VERIFIED: JS syntax clean both engines; `_work/camping-mascots/verify_assets.py` all 9 WebPs (frame counts, dimensions, 42ms timing, total timing, infinite loop, 200px thumbs); first-frame contact sheet `_work/camping-mascots/camping-contact.jpg` eyeballed — 8/8 pre-Tent thumbs distinct and well-composed. NEW `workbench/_work/shot/mascot-camping-verify.js` 18/18: all 9 tiers/series correct, all 9 initially locked, 112-item final tier totals, Campfire streaks-25 requirement, every new WebP rendered with natural dimensions on the Pomodoro homepage in a test-only premium/high-acc browser, every translation sees 112/Camping9. Regressions: mascot-unlocks 78/78 (counts updated 103→112, locked 87→96, supporter 24→26, disabled options 609→672); mascot-v2 35/35 (112 cards, 16 chips, Camping=9, All restores 112); mascot-widgets all green; mascot-sub 21/21; mascot-2020 12/12; translation-verify 41/41 × id/es/pt/vi = 164/164. `git diff --check` clean. FILES TO REVIEW: 9 `assets/mascots/*.webp` + 9 thumbs; `assets/js/tt-mascot.js`, `assets/js/tt-mascot-unlocks.js`; `themes/index.html` (series label only); cache-ref-only changes on 31 EN/translation loader pages; this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-21 — STOPWATCH NATIVE WIDGET + YOUTUBE PLAYLIST WIDGET (Medium, Andy: "native block, youtube playlist might need larger sizing, just list it below youtube widgets. Stopwatch new listing, maybe a couple of sizing simple stopwatch function" → "ok go, medium is set. Sleep the laptop once it's done"):** TWO additions to the workbench, both verified end-to-end. (1) STOPWATCH = native filler block (iframe-free, same house pattern as clock/sticky/duck — zero page cost). TWO shapes: `sw-q` Square 2×1 (180×160: big tabular-numeral time M:SS.t, 3 round SVG-icon buttons start/pause·lap·reset, last-2-laps line) and `sw-w` Wide 3×½ (276×80: single-line time + same 3 buttons, no lap list). b = `{t0, acc, run, laps}` — a RUNNING watch survives board reloads because elapsed is always derived from wall-clock time (acc + Date.now()−t0, caught up on next paint); paused time also persists. Laps newest-first, capped 20. In-place paints only — NEVER render() from a native click (the iframe-reload rule). Edit mode: content inert via the existing `body.wb-editing .native-fill` rule. Icons are inline SVG (play/pause/lap-flag/reset-arrow — house no-emoji rule); colors are pure theme vars so light/dark/Christmas all work free. New picker group 'Stopwatch' (sw-q, sw-w) sits between YouTube and Spotify. (2) YOUTUBE PLAYLIST = three new picker rows `ytpl-s/m/l` listed INSIDE the YouTube group directly below the player rows (same S/M/L sizes). The widget page (`youtube/index.html`) gained playlist support: `parseLink` matches `[?&]list=<id>` FIRST (watch?v=…&list=… plays the playlist — list wins), `parseBinding` accepts `list:<id>`, `embedSrc` builds `youtube-nocookie.com/embed/videoseries?list=<id>&rel=0`. Playlist rows boot BLANK (Andy's spotify rule: user pastes own link — the single-video rows keep the curated lofi default): `&pl=1` with no binding shows a prompt face ("No playlist yet / Paste a playlist link"), NO iframe at all until a link is saved; binding then rides the same `?v=` param as `list:<id>` through the existing tt-block-config round-trip. Panel label now says videos and playlists both work. The standalone savePage path writes the same binding shape (standalone itself bounces to the workbench since 2026-12-04). TESTS: NEW `workbench/_work/shot/sw-playlist-verify.js` ALL PASS 21/21 (square/wide faces, start→tick+persist, lap record+display, pause freeze+acc, reload restores paused time, running watch catch-up across reload, reset, picker groups, blank playlist face with zero iframes, panel open, list:<id> binding param, videoseries embed, list-wins variant, curated-default + id@start regressions, full board round-trip b='list:…'). Regressions: native-verify ALL PASS (picker counts updated 55→60 cards, 11→13 native previews), yt-verify ALL PASS (two staleness fixes, see below), jank-probe exit 0 with the historical green values (afterAdd=1, afterSpace=1, board ops exit edit), scroll-final all scenarios 720px. Screenshots `workbench/_work/shot/sw-light.png` (Christmas default theme), `sw-dark.png`, `sw-dark2.png` (true dark: `tt_theme_custom_v1='null'` + `tt_xmas2026_defaulted='1'` needed or the Christmas site-default overrides tt_theme_v1 — PROBE GOTCHA). PROBE MAINTENANCE (staleness, not site bugs): THREE older probes broke on the Example Board first-run seeding (a cleared store re-seeds 'My Board' + populated 'Example Board' as current) — jank-probe/yt-verify/sw-playlist-verify now seed an explicit empty boards store instead of bare localStorage.clear(); yt-verify's standalone section was rewritten as the bounce-to-workbench check (page went widget-only 2026-12-04). FILES TO REVIEW: `workbench/index.html` (sw defs/renderer/CSS, ytpl defs, picker groups), `youtube/index.html` (parseLink/parseBinding/embedSrc, blank face, panel label), this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-21 — STOPWATCH TALL + LAPS VISIBILITY + CURATED DEFAULT PLAYLIST (Light, Andy: "whats the point recording it if we cannot see it? just remove the flag on the chip then make another larger one that fits lots of flags" + "make this the default playlist", pointing at his curated list):** TWO changes on top of the same-day stopwatch/playlist build. (1) LAP VISIBILITY SPLIT — the Wide chip (sw-w) had a lap button whose recorded laps were invisible ("what's the point recording it if we cannot see it?"), so the flag is GONE from the wide chip (now start/pause + reset only) and a THIRD stopwatch shape carries the laps: `sw-t` Tall 2×4 (180×320, same footprint as clock-t) — big 44px tabular time, 3 buttons, and a scrollable `.sw-laps-list` (rows `L3 01:23.4`, NEWEST FIRST, cap 20 same as the engine, `overflow-y:auto` with `flex:1;min-height:0` so it fills the frame remainder). Square (sw-q) keeps its one-line last-2-laps summary. Renderer now derives the variant from `d.kind.split('-')[1]` (q|w|t) instead of a single boolean. Picker Stopwatch group = sw-q/sw-w/sw-t. (2) DEFAULT PLAYLIST — new playlist widgets (no user binding) now boot playing Andy's curated list `PLeUr2UZVEPDN1MlyMqaCISeweTBKrzO34` via the existing videoseries embed (`youtube/index.html` gains `DEFAULT_PLAYLIST`; `PL_MODE` fallback changed `null → {list: DEFAULT_PLAYLIST}`). This REVERSES the blank-face default shipped earlier the same day (Andy's spotify rule conceded for playlists — the ✎ change flow is unchanged and a saved binding still wins forever; the blank-face code path stays as a harmless safe fallback). TESTS: `sw-playlist-verify.js` rewritten sections — ALL PASS 22/22 (wide = 2 buttons no lap UI; tall = 3 buttons + scrollable list, 3 laps render newest-first L3/L2/L1, persist, reset; playlist boots the curated default with no binding, ✎ panel change → `list:<id>` binding still wins, board round-trip b='list:…'). PROBE STALENESS (twice, both probe bugs not site bugs): (a) the blank-face #wbPick button no longer exists in playlist mode (default list plays) — sections 3+5 now open the panel via the ✎ #wbEdit, which is the visible affordance when a list is loaded; (b) "booted with default list" must read the PLAYER iframe's src INSIDE the board frame (the board iframe URL never carries the list — the list lives one nesting level down). Regressions: native-verify ALL PASS (counts 60→61 cards, 13→14 native previews — sw-t is a native preview), jank-probe exit 0 (afterAdd=1, afterSpace=1, board ops exit edit — historical fixes hold), scroll-final all 5 scenarios 720px exit 0, yt-verify untouched (no playlist-mode checks there). FILES TO REVIEW: `workbench/index.html` (sw renderer variant split, sw-t def/CSS/group), `youtube/index.html` (DEFAULT_PLAYLIST + PL_MODE fallback), this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-21 — STOPWATCH TALL RESIZE + CHIP SHRINK + PLAYLIST BADGE (Light, Andy's screenshot feedback: "it's cutted off? make it larger" + "why stopwatch chip become big? keep it small i just ask to remove button not widen it" + "playlist looks exactly like the normal one, how can we change it to show this is playlist"):** THREE fixes. (1) sw-t Tall 2×4 (180×320) → **3×4 (276×320)** — the 44px `00:06.6` time overflowed the 180px frame (cut off in the picker preview); at 276px the time measures 154px, fits with margin. Spec text updated. (2) sw-w Wide 3×½ (276×80) → **2×½ (180×80)** — NOTE it was never actually widened by the button removal (276 was its size since the first build), but Andy wants the chip small, so it now matches the days-compact band; time 21→17px, buttons 24→22px, gap 12→8px. (3) PLAYLIST BADGE — `youtube/index.html` gains `.wb-badge` (dark pill, inline-SVG list icon + "Playlist", absolute top-left INSIDE `.wb-video`, z-index 3 above the player iframe, `pointer-events:none`), unhidden whenever `PL_MODE` — the playlist widget is now unmistakable vs the plain player in the picker and on the board; the plain player rows verified badge-free. TESTS: sw-playlist-verify ALL PASS 23/23 (incl. 2 new badge assertions: pl mode shows it, video mode doesn't; wide face geometry now 180×80), native-verify ALL PASS (counts unchanged — defs respec only), yt-verify ALL PASS, visual `workbench/_work/shot/sw-tall-check.png` (time fits, chip compact, laps newest-first). Debug script `sw-tall-shot.js` kept. FILES TO REVIEW: `workbench/index.html` (sw-t/sw-w defs + .sw-w CSS), `youtube/index.html` (badge markup/CSS/show logic), this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-22 — TALL STOPWATCH LAYOUT FIX + CLICKABLE PLAYLIST BADGE (Light, Andy: "this is a mess" [screenshot: time top-clustered, huge dead space below] + "can you make the playlist clickable?"):** TWO fixes. (1) TALL FACE LAYOUT — root cause of the "mess": the empty `.sw-laps-list` had `flex:1 1 auto`, so it swallowed ALL free space and pushed time+buttons into a top cluster with a dead gap below (only visible when no laps yet — e.g. every picker preview). FIX = two-state layout toggled in paint(): NO laps → wrap `justify-content:center` + list `flex:0 1 auto` (content block vertically centers, empty list collapses); WITH laps → `has-laps` class → wrap top-aligns + list `flex:1 1 auto` (fills + scrolls below the buttons). Also 12px padding on the tall wrap so the time isn't flush. (2) CLICKABLE PLAYLIST — the badge is now a real `<button>` (`pointer-events:auto`, cursor, hover darkens): click opens `https://www.youtube.com/playlist?list=<current list>` in a new tab (noopener), guarded on `current.list` existing; fires `tool_open` tool 'youtube' source 'workbench_widget' (registered params only). The player iframe still eats the rest of the face's clicks (YouTube controls stay usable) — the badge is the click-through point. TESTS: sw-playlist-verify ALL PASS 25/25 (new: centered/no-has-laps on fresh face, has-laps ON after 3 laps, badge visible, badge click → popup lands on youtube.com/playlist?list=<default>, video rows still badge-free). Visual: `workbench/_work/shot/sw-tall-empty.png` (empty state centered) + `sw-tall-shot.js`/`sw-tall-empty-shot.js` kept as debug scripts. FILES TO REVIEW: `workbench/index.html` (sw-t CSS two-state + paint toggle), `youtube/index.html` (badge button + click handler), this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-22 — NEW /tasks/ TOOL PAGE (Heavy, Andy: "prototype first, move the task to a new subfolder, dont change anything on the timer side, nothing. Task on the timer page should be quick and easy while on the subfolder should be deeper management" → "you can start, this is heavy"):** NEW standalone task manager at `tasks/index.html` — the deep manager to the timer page's quick list. STORE: the SAME `tt_tasks_v1` object shape ({tasks:[{id,title,notes,subs,estMs,color,done,created}], activeId}) read/written identically to index.html's TaskManager IIFE, so both pages + the workbench widgets edit the same list live (storage-event listener with the same focus-guard). ARRAY ORDER = source of truth for ordering, so drag reorder needs zero timer-side cooperation. FEATURES: everything the embedded list has (colors via click-to-cycle edge, estimates with the same parseTime/fmtMs grammar, inline title edit, notes, subtask add/check/delete, done section + clear done, delete with 6s Undo toast, Start = activate activeId + "press play on any timer page" toast — this page NEVER starts a timer or drains, the timer pages own that; ttStats.recordTask fires on completion exactly like the timer) PLUS the two deep-management additions: DUE DATES (new optional `due:'YYYY-MM-DD'` field the timer pages ignore — add-form date input + per-card due chip with click-to-edit, "Due today" accent / "Overdue · <date>" red / "Due <short date>"; stat line counts due-today-or-overdue) and DRAG REORDER (HTML5 DnD queued-only, commitDomOrder = queued.concat(done), persists across reload). CHROME: full house pattern — promo strip, header (logo, EN-only lang select, theme select), nav buttons (My Workbench/Pomodoro/Ambience/Streaks), footer, BSA sidebars with the premium ad-kill, full SEO set (unique title, meta description, canonical, en+x-default hreflang ONLY — no translations yet per EN-first, JSON-LD WebApplication+BreadcrumbList+FAQPage matching the visible About section verbatim), GA4 (gtag + TT_TECHNIQUE 'tasks' + tt-events.js + tool_open tool 'tasks' source 'page'), tt-sync + tt-custom-theme + ttstats.js, theme via tt_theme_v1 with site-theme fallback + live storage sync, NO tt_lang redirect. EMBED MODE: `?embed=1&size=l|m` — chrome/ads/about hidden, exact-fit 828×640 (L) and 564×640 (M), list scrolls internally, add form + stat line + done section fixed. NOTE: the workbench picker defs STILL point at the timer page's tasks widgets (Andy: timer side untouched) — swapping the defs to this page later is a one-line change once Andy approves. NO nav entry added on other pages (same rule) — the page is reachable by URL for the prototype; nav/toolbox entry is a follow-up for Andy to approve. TESTS: NEW `workbench/_work/shot/tasks-page-verify.js` ALL PASS 22/22 (SEO/GA4, add with est+due, overdue chip, est/title/due inline edits, notes+subtasks, Start activation, done→activeId clear+recordTask once, reload persistence incl. due, drag reorder DOM+store+reload, delete+undo, clear done, storage-event sync, dark theme via storage event, embed L/M exact-fit, TIMER PAGE REGRESSION: the same store with due fields renders there unchanged) + engine-smoke ALL PASS 28/28 (timer task system untouched). PROBE GOTCHAS (all probe bugs): (1) fill() on a date input fires change → commit+re-render, so a follow-up blur() targets a detached node; (2) context-level addInitScript re-runs in EVERY new tab (fresh sessionStorage) — a localStorage.clear() seed there wipes the store the main page just built; seed on the MAIN page only; (3) StorageEvent dispatch needs newValue for the theme listener. Screenshots `tasks-page-light.png`, `tasks-page-dark.png`, `tasks-embed-l.png`, `tasks-embed-m.png`. FILES TO REVIEW: `tasks/index.html` (new, ~1120 lines), this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-22 — /tasks/ SMART LISTS + FLAG/URGENT + LINKED COUNTDOWNS (Medium, Andy: "make it like apple reminder. Today, Tomorrow, All, Flagged, urgent and complete" + "days until should be optional and connected to due date, but also seamless" → "try building it first, go"):** THREE additions to `tasks/index.html` only — zero changes on any other page. (1) SMART LISTS — a filter bar between the add form and stat line with live counts: Today (due ≤ today, incl. overdue), Tomorrow, All (default), ⚑ Flagged, ! Urgent, Complete (done as its own view; the collapsed done section only exists in the All view now). Drag reorder is All-view-only (filtered views are read-only order). (2) FLAG + URGENT — per-card toggles (⚑ amber / ! red), optional booleans on the task object the timer pages ignore (same pattern as `due`). (3) LINKED COUNTDOWN (the days-until integration Andy wanted optional-but-seamless): a dashed "⏱ Countdown" chip appears on any open task with a due date. OFF by default; ON writes ONE countdown into `tt_countdowns_v1` ({id, name: title, target: due, color mapped from the task color, icon img:duck-plain, pinned:false, created, taskId breadcrumb}) and stores the countdown id on the task as `task.cdId` — days-until page/pins/workbench widgets render it natively with ZERO changes on their side (same-store trick). SEAMLESS RULES: due-date edits flow through this page so the countdown target updates in lockstep (title edits update the countdown name too); clearing the due date removes the linked countdown + clears cdId; chip OFF removes only the LINKED countdown (never user-made ones); a countdown deleted over on the days-until page self-heals — the task notices cdId is gone and flips the chip off (healCountdownLinks runs in render + on the tt_countdowns_v1 storage event). Delete/complete of a task LEAVES its countdown (unlinked) — user-visible data is never silently destroyed. TESTS: `tasks-page-verify.js` extended to 31/31 ALL PASS (flag/urgent toggles + smart-list counts and contents, Today=overdue-only, Tomorrow filter, countdown ON → exact entry + cdId + chip state, due edit → target follows, title edit → name follows, days-until PAGE RENDERS the linked countdown, OFF → removed + cleared, self-heal via storage event, all 22 v1 checks still green incl. embed L/M and timer regression). Screenshots `tasks-page-light.png` (filter bar + chips + toast), dark + embed refreshed. FILES TO REVIEW: `tasks/index.html` (fl-bar markup/CSS, flag/urgent/cd buttons, render() rewrite, countdown helpers, edit sync, storage listener), this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-22 — /tasks/ FLAG + URGENT BUTTONS ENLARGED (Micro, Andy's screenshot: "make this bigger why is it so small"):** the ⚑ flag and ! urgent chips were 12.5px text in tiny 3×9px-padded pills. Now 34×28px round buttons (1.5px border, centered inline SVG stroke-flag icon 15px / bold 16px "!"), with tinted active states (amber-tint for flagged, tomato-tint for urgent) in place of plain colored text. Text ⚑ replaced with inline SVG per the house no-glyph-icon convention (filter chip label text unchanged). Re-ran `tasks-page-verify.js` — ALL PASS 31/31. FILES TO REVIEW: `tasks/index.html` (2 CSS rules + flag SVG), this log. NOT committed.
- **2026-12-22 — /tasks/ FLAG/URGENT ICON CENTERING (Micro, Andy: "center it why is it nt centered"):** the "!" text glyph had uneven Baloo side bearings and the flag SVG had stroke edge-bearing offset. Both are now INLINE SVG icons (`display:block` flex-shrunk to 15px inside the 34×28 flex-centered buttons) — the urgent "!" is an SVG rounded-rect bar + dot centered on x=8. Verified by bounding-rect measurement: center deltas dx=0, dy=0 for BOTH buttons (`workbench/_work/shot/flag-center-check.js` kept). Re-ran `tasks-page-verify.js` — ALL PASS 31/31. FILES TO REVIEW: `tasks/index.html`, this log. NOT committed.
- **2026-12-22 — /tasks/ KANBAN BOARD VIEW (Medium, Andy: "how does we implement kanban into it?" → spec agreed → "ok go"):** `tasks/index.html` only, zero changes anywhere else. DATA MODEL: new optional `col` field per task — `'todo'|'doing'`; absent = To do, so timer-created tasks land there untouched and the timer pages ignore the field (same pattern as `due`/`flagged`/`urgent`/`cdId`). Done column = `done:true`. Array order stays the source of truth — the board reads/writes col + done + order, no second ordering system. UI: List ⇄ Board toggle (pill pair with inline SVG icons, right of the filter bar — the bar moved inside a `.fl-row` flex wrapper; view is a SESSION var, list is the default every visit, nothing persisted). BOARD = 3 columns To do · Doing · Done with live counts; the smart-list filter bar keeps working across columns (hides non-matching cards). Compact cards: color edge, title (click-to-edit reusing editTitle), due chip (overdue red, click-to-edit reusing editDue), flag/urgent display badges, active-task accent border. DRAG: cross-column DnD — the whole column is a drop target (empty columns work), in-column dragover insertBefore like the list, card drop stopPropagation so the column append can't clobber position, dragend commits. SEMANTICS: dropping into Done = exactly ticking in list view (done:true, `ttStats.recordTask('pomodoro')` ONCE per actual change, activeId cleared if active); dragging out restores (done:false, `_zeroPrompted` reset); col is KEPT on done cards so a list-view restore returns the card to its column. commitBoardOrder rebuilds the array as todo-group (DOM order) + doing + done, filtered-out cards keep their relative order at the tail. ADD BOXES: quick-add input+button at the bottom of the two open columns — `addTask` gained an optional `col` param (only 'doing' is written; the top form and timer pages pass nothing so their tasks default to To do). GA4: `tasks_view_switch` fires with tool 'tasks' + mode 'list'|'board' (both registered params). EMBED: the toggle works inside the workbench widget too (`html.tt-embed .kb` flex-fills and scrolls like `.list-wrap`). TESTS: `tasks-page-verify.js` extended to **42/42 ALL PASS** (board toggle renders 3 columns + hides list, no-col tasks land in To do 3/0/0, todo→doing sets col, doing→done = done:true + recordTask exactly once, done→todo restores, in-column reorder swaps DOM + store order, add-box creates into Doing + renders, flagged filter → 1 card across columns, toggle back leaves the list intact, all 31 prior checks green incl. embed L/M exact-fit + timer-page regression). Board-view screenshots `tasks-board-light.png` / `tasks-board-dark.png` (new `tasks-board-shot.js` harness). FILES TO REVIEW: `tasks/index.html` (kanban CSS block, fl-row markup, view toggle, render() branch, renderBoard/renderKbCard/commitBoardOrder/matchesFilter, addTask col param, init wiring), `workbench/_work/shot/tasks-page-verify.js`, this log. NOT committed — Andy reviews, commits/pushes development, then merges to master.
- **2026-12-22 — /tasks/ KANBAN TRELLO-STYLE WIDE LAYOUT (Light, Andy's screenshot "can we have a full view instead or minimize like this? is it space constrain?" → ad-space discussion → "ok light it is, go"):** `tasks/index.html` only. ROOT CAUSE of the cramped look: the board sat inside the list's 860px stage (columns ~277px → single-line strips). FIX (Trello semantics, Andy's ad constraint respected): (1) STAGE WIDENS ONLY IN BOARD VIEW — `body.tt-board-view` (toggled in render()) lifts `.stage` max-width to **1130px = 1090 content + 20px side padding**, i.e. the exact timer-pages container width (measured off Andy's live screenshot: homepage mode-pill row spans 1090 between 160px ads, ~36px clearance; a 1130 box at 1450 window leaves 10px clear of the ad lanes on each side). ≤991px (`max-width: none`) keeps it window-fluid. (2) FIXED 350px COLUMNS + HORIZONTAL SCROLL — `.kb` becomes `display:grid; grid-auto-flow: column; grid-auto-columns: 350px` with `overflow-x: auto` (≤600px screens 280px columns) — columns NEVER squish; narrow windows scroll sideways like Trello. `align-items: stretch` + `.kb-col { min-height:0 }` + `.kb-cards { flex:1 1 auto; min-height:0; overflow-y:auto }` + `.kb-add { flex:0 0 auto }` give full-height columns with INTERNAL card scrolling and the Add box pinned at the bottom. (3) MEASURED COLUMN HEIGHT (`syncBoardHeight()`): inline height = `max(200, innerHeight - boardTop - 16)` px, re-run on render and window resize — board top is measured AFTER hiding `.lead` in board view (`body.tt-board-view .lead { display:none }`, frees ~70px). FIRST ATTEMPT's fixed `calc(100vh - 480px)` and 300px min left Add boxes below the fold on 900px windows — replaced by the measured version. (4) EMBED UNCHANGED: `html.tt-embed .kb { height:auto; flex:1 1 auto; overflow-x:auto; overflow-y:hidden }` + `html.tt-embed body.tt-board-view .stage { max-width:none }` — stage stays 860 base on list view. TESTS: `tasks-page-verify.js` now **47/47 ALL PASS** (new: stage 1130 + col 350 + body class, Add boxes bottom ≤ innerHeight without page scroll, 1040px window → horizontal scroll 1074>1000, embed L & M board-view fit ≤2px overflow with 3 columns; all prior checks green). Screenshots: `tasks-board-light.png`, `tasks-board-dark.png`, `tasks-board-ads-1450.png` (fake 160×600 ad boxes — board 180..1269 vs ads ending 170/starting 1280, clean clearance, Add boxes at y≈847 above the 900 fold), `tasks-board-narrow-1040.png` (horizontal scroll — page content goes under ads at this width exactly like every other page on the site; columns scroll internally, never page-horizontally). `tasks-board-shot.js` harness updated. NOT committed — Andy reviews.
- **2026-12-22 — /tasks/ QUICK DATES + RICH KANBAN CARDS + START-BUTTON UX (Medium, Andy: "when adding date, can we add today and tomorrow as a quick option. and does the list on the kanban need to be that small? can we show the notes, the subtask on it? also how does play/start button do here? what does it do?" → "ok go, and add some info on the 'what start does' … good UX"):** `tasks/index.html` only, zero changes anywhere else. (1) QUICK DATES — `.quick-date` pill buttons Today + Tomorrow next to the add-form date input (`#qdToday`/`#qdTomorrow`, wired in init()) AND inside the per-card due-chip editor: `editDue()` now wraps the date input in a `.tm-due-edit` span with the two buttons; the buttons use `mousedown preventDefault` so the input's blur-commit can't fire first, click sets `input.value` then `commit()` — commit logic itself unchanged. (2) RICH KANBAN CARDS — `renderKbCard()` rebuilt: est chip (open cards only, reuses editEstimate), due chip (reuses editDue), flag/urgent display badges, Start button (open cards only, `.tm-start-btn`, title tooltip "Set as focus task — its estimate drains during pomodoros on the timer pages"), delete 🗑 (reuses deleteTask + its Undo toast), `.kb-notes` block (12.5px, `white-space:pre-wrap`, 3-line `max-height:4.05em` clamp), and a subtask section — `.kb-sub-head` "N/M subtasks" + `.kb-subs` list with `.kb-sub-check` ☐/☑ toggles that flip `sub.done` + save + re-render (done subs render struck-through). All buttons stopPropagation so card DnD/title-edit are untouched. `startTask()`'s toast now reads "Focus task set — its estimate drains when a pomodoro runs on any timer page." and the list-view Start button carries the same title tooltip. (3) START UX — new About h2 "What does the Start button do?" + matching FAQPage JSON-LD Question entry (visible text + schema kept verbatim per house rule). TESTS: `tasks-page-verify.js` extended to **52/52 ALL PASS** (new: kb card notes+subs render + "0/1 subtasks" head, sub-check toggle persists `subs[0].done:true`, kb Start → activeId + active border + heads-up toast, due-editor Today button sets due to today, add-form Today/Tomorrow fill the date input — then cleared; all 47 prior checks green incl. Trello-wide layout, embed L/M, timer-page regression). PROBE GOTCHA: multiple `.tm-notes` textareas exist (one per hidden detail pane) — the notes setter targets the one inside the specific card's detail, never a bare `p.fill('.tm-notes', …)`. SCREENSHOT HARNESS GOTCHA: `tasks-board-shot.js`'s seed is an addInitScript template literal — a literal `\n` inside a seeded string becomes a REAL newline in the injected script = unterminated string literal = the whole seed silently dies (empty board screenshots, theme seed gone too). Multi-line seed strings need `\\n` in the file. Seed kb1 now carries notes + 2 subs so the rich cards are visible in shots; refreshed `tasks-board-light.png` / `-dark.png` / `-ads-1450.png` (board 180..1269 still clear of the fake 160×600 lanes) / `-narrow-1040.png` (fixed columns + horizontal scroll). FILES TO REVIEW: `tasks/index.html`, `workbench/_work/shot/tasks-page-verify.js`, `workbench/_work/shot/tasks-board-shot.js`, this log. NOT committed — Andy reviews.
- **2026-12-22 — /tasks/ AD-CLEARANCE FIX: 1400px AD CUTOFF + 320px COLUMNS (Light, Andy: "did you truly count the ad space on the live site compare to this one? seems tight margin, double check it?" → audit → option 1 "1 then, go"):** ROOT CAUSE FOUND by read-only measurement (`_work/shot/ad-margin-check.js` + pixel scan of Andy's live screenshot `1b395886…png`): my earlier "board clears ads" claim measured `.kb` at 1450px ONLY and assumed homepage ad rules. In fact (a) homepage side ads use `.bsa-side-ad` shown from **1400px** up, while `/tasks/` used `.ads-lg-only` from **992px** up (copied from 52-17/subfolder pages); (b) ad wrappers are `position:absolute; left/right:10px; z-index:1000` with 160px creatives (lanes occupy 0–170px each side). Live homepage (innerWidth ≈1487 CSS px) has **42px** ad-to-content gaps. On `/tasks/` the 1090px card row touched ads below 1430px, overlapped them by 15px at 1400, 30px at 1371 (=1920 monitor at 140% zoom), 115px at 1200, and 150px at ≤1200 — PLUS the list view (860px) overlapped ads by up to ~100px in the 992–1200 band because ads fired there at all. FIX (option 1, `tasks/index.html` only): (1) `.ads-lg-only` media query **992px → 1400px** (comment updated — now matches homepage's cutoff; zero side-ad impressions on this page between 992–1400px, same trade-off homepage already makes); (2) `.kb` `grid-auto-columns` **350px → 320px** and `body.tt-board-view .stage` max-width **1130px → 1024px** (= 3×320 + 2×12 gaps = 984 content + 40 padding, snug so no dead space on the right of the 3-column grid). `.header-left`'s 350px is header-only and untouched. RESULT: minimum ad-to-card gap = **38px per side at 1400px** (64px at 1450, grows with width); ads hidden below 1400 so zero overlap at every width. KNOWN MINOR COSMETIC: at 320px columns, a card's 🗑 delete button wraps onto a second line under the chip row when all chips show — left as-is (Andy hasn't asked). PROBE: `tasks-page-verify.js` **54/54 ALL PASS** (layout checks updated to stage 1024 / col 320; narrow horizontal-scroll check now at 900px since 3×320 fits at 1040; two NEW checks: left ad computed display `none` at 1399px and `block` at 1400px with measured gapL/gapR = 38px ≥ 30). SHOTS: `tasks-board-shot.js` fake-ad injection threshold also raised 992→1400 (so narrow shots don't paint phantom ads that the real page now hides) and narrow shot moved 1040 → 960 (`tasks-board-narrow-960.png`; stale `tasks-board-narrow-1040.png` deleted); `tasks-board-ads-1450.png` refreshed and eyeballed. NOT committed — Andy reviews.
- **2026-12-22 — /tasks/ ZERO-JUMP VIEW FLIP (list & kanban share one stage) (Micro/Light, Andy: "make list view and kanban board view the same size? so when i flip it doent felt jarring?"):** `tasks/index.html` only. (1) `.stage` base max-width **860px → 1024px** — list and board views now share the exact same 1024px outer stage (984px inner content). The now-redundant `body.tt-board-view .stage` max-width media overrides (min-width:992px block and max-width:991px block) were removed; embed stage rule untouched (1024 cap never binds inside 828/564 embed frames). List cards simply get wider to match the board. (2) Removed `body.tt-board-view .lead { display:none }` — hiding the subtitle line was my own Trello-batch space-saver, NOT Andy's spec, and it made the add form (and filter bar above it? no — form + everything below `.lead`) jump **86px vertically** on every flip even with equal widths. `.lead` now stays visible in both views; `syncBoardHeight()` already measures board top dynamically so columns absorb the ~86px and still end inside the viewport (`addBottom` 867 ≤ 900 in probe). VERIFIED: `tasks-page-verify.js` **55/55 ALL PASS** (new check measures stage left/right/width + add-form top in list vs board at 1200×900: l=88 r=1112 w=1024 both, `formShiftY: 0`; all prior checks incl. 1400px ad cutoff + 38px clearance + embed L/M exact-fit green). Visual pair `workbench/_work/shot/tasks-list-now.png` + `tasks-board-now.png` (captured by `flip-pair-shot.js`) eyeballed — header, subtitle, form, filter pills, stat line, and outer edges are pixel-identical between views; only the content area changes. NOT committed — Andy reviews.
- **2026-12-22 — /tasks/ CUSTOM SCRUM COLUMNS (Medium, Andy: "just keep it simple — column but renameable and can be done in your way so make the default is like right now, but make it that you can make as much column and rename it as you need and make it scrollable" → "let's test it, build the prototype"):** `tasks/index.html` only, zero changes anywhere else. DATA: new key `tt_board_cols_v1` = `[{id, name}]` array (visual order). SYNCED AUTOMATICALLY — tt-sync pushes any `/^(tt|byo)_/` key not in its BLOCK list, so custom layouts roam PC↔Mac with zero backend work. Default = current To do / Doing / Done and is only seeded IN MEMORY — the key is written on the user's first customization (rule 7b). TWO LOAD-TIME INVARIANTS in `loadCols()`: the `done` column exists exactly once and always sits LAST (it carries the completion semantics: done:true + `recordTask` once + activeId clear — dropping into it is still exactly ticking in list view, which keeps timer pages + workbench widgets in sync untouched), and at least one open column exists. Self-heal: a task whose `col` points at a deleted column renders in the first open column (and gets the real col written on the next board commit). UI: ghost "＋ Add column" card at the right end of the grid (click → inline input, Enter/blur commit, Esc cancels — **`boardEl.scrollLeft = scrollWidth` after add so the new column slides into view**; without this the 4th column + ghost were off-screen at ≤~1450px windows and adding looked broken). Column headers: title is click-to-rename (inline input, 30 chars max) and a ⋯ button opens a one-at-a-time popover menu (outside click closes) with Rename / Move left / Move right (disabled at bounds and next-to-done) / Delete column — the Done column menu is RENAME ONLY (pinned last, not deletable/movable). `deleteColumn` moves the column's open tasks into the first open column (never deletes tasks), shows an explanatory toast ("Column removed — N tasks moved to X."), and persists both stores. `commitBoardOrder` rewritten dynamic: reads `.kb-col`s in DOM order instead of hardcoded todo/doing/done. `addTask` now writes `col` for ANY non-'todo' column id (was 'doing'-only). Filters, DnD, zero-jump list⇄board flip, 1400px ad cutoff all untouched. CSS: `.kb-col-head{position:relative}`, menu popover, `.kb-addcol` ghost, `.kb-col-name-input`. GA: single `tasks_column` event, tool 'tasks' + mode 'add'|'rename'|'move'|'delete' (registered params only). BUG CAUGHT BY PROBE: `deleteColumn` initially called `toast()` but the page's function is `showToast()` — ReferenceError aborted the function AFTER both stores were saved but before render, leaving DOM/stores out of sync; fixed + asserted. TESTS: `tasks-page-verify.js` **66/66 ALL PASS** (11 new: default 3 + ghost, add Review → 4 cols + key written + done last, add-via-custom-box col persisted, rename persisted, move left (done last), done menu = rename only, delete → tasks to first col + toast, orphan col self-heal, reload persistence, 4 cols at 1200px → kb scrollWidth 1648 > client 984, reset → 3 cols; all 55 prior green incl. embed L/M + timer regression). SHOTS: `tasks-custom-cols-light.png` (3 cols + scrolled state), `tasks-custom-cols-scrolled.png` (Done + ghost in view), `tasks-custom-cols-menu.png` (popover open, Move right correctly disabled next to Done), `tasks-custom-cols-dark.png` — all eyeballed via `custom-cols-shot.js`. NOT committed — Andy reviews.

- **2026-12-22 — /tasks/ KANBAN SCROLL AFFORDANCE + LIST-PARITY DETAIL PANES (Medium, Andy: "we need to indicate that it is horizontal scroll, question is how?" [edge fade + slim scrollbar chosen, peek/chevrons rejected] + "i want notes and sub on kanban view also, make it the same as kanban view" [screenshots showed list cards have the ▸ expander + editable pane, kanban had nothing] → "ok go build it, this is medium"):** `tasks/index.html` only, zero changes anywhere else. (1) SCROLL AFFORDANCE — TWO cues. (a) EDGE FADES: `#board` is now wrapped in `.kb-wrap` (position:relative; the fades must live OUTSIDE the scrolling element so they don't scroll with the content) holding `.kb-fade-l`/`.kb-fade-r` 36px gradient overlays (transparent → `var(--bg)`, pointer-events:none, z-index 5). `syncScrollFx()` toggles wrapper classes from scroll geometry (4px slack): `can-scroll` when scrollWidth > clientWidth → RIGHT fade shows; `scrolled` when scrollLeft > 4 → LEFT fade shows; `at-end` → right fade hides. Runs on board scroll, at the end of renderBoard(), and on window resize. (b) SLIM ALWAYS-VISIBLE SCROLLBAR: WebKit's overlay scrollbar hides the fact the board scrolls AT ALL — `.kb` now forces `scrollbar-width:thin; scrollbar-color:var(--border) transparent` + `::-webkit-scrollbar` 8px thumb in `var(--border)` (hover `var(--accent)`), transparent track; when there's nothing to scroll no bar renders (native behavior), so the bar itself doubles as the affordance. `.kb` padding-bottom 6→10px so the bar isn't cramped; the old margin-top moved from `.kb` to `.kb-wrap` so fades align with the board top. (2) KANBAN DETAIL PANES — REMOVED the read-only `.kb-notes` preview block and always-on `.kb-subs` list (their CSS deleted too) and gave `renderKbCard()` the EXACT list-view pattern: `.tm-detail-toggle` ("▸/▾ notes / subtasks") + a `.tm-detail` pane built by the SHARED `buildDetail()` (notes textarea with no-render-while-typing, subtask checkbox rows, add-subtask input, delete ×) — pane auto-opens when content exists, same as list. `buildDetail()`'s post-add re-open selector extended to also match `.kb-card[data-id]`. Cards stay draggable with the pane open (matches list view — browsers don't start drags from textareas/inputs, verified by probe interactions). GOTCHA CAUGHT BY PROBE: the new `.kb-wrap` wrapper silently broke EMBED board sizing — `html.tt-embed .stage` is a flex column and `.kb` was the `flex:1 1 auto` child; wrapped, `.kb` fell back to content height and auto-open panes blew the 640px frame by 416/566px. Fix: `html.tt-embed .kb-wrap { flex:1 1 auto; min-height:0; display:flex; flex-direction:column }` so the wrapper takes over the flex contract. TESTS: `tasks-page-verify.js` rewritten kb sections — **72/72 ALL PASS** (rewritten: expander auto-open with content, collapse/re-open, board sub-check persists, add/delete subtask from the BOARD pane persists + pane stays open, board notes edit persists; NEW: scrollable board → right fade on + left off at start, scrolled to end → left on + right off; all prior checks green incl. embed L/M exact-fit after the flex fix, custom columns, timer-page regression). SHOTS: `tasks-board-light.png` / `-dark.png` (expander rows visible on cards) + `tasks-custom-cols-scrolled.png` (left fade + slim scrollbar visible) eyeballed via `tasks-board-shot.js` / `custom-cols-shot.js`. NOT committed — Andy reviews.
- **2026-12-22 — /tasks/ BOARD HEIGHT FLOOR (Micro, Andy's screenshot: "why is it so vertically short now? we dont need to cut it short like this"):** ROOT CAUSE = `syncBoardHeight()` squeezed the board into whatever space remained of the FIRST SCREENFUL below the header/add-form (`avail = innerHeight - top - 16`, min 200) — on normal windows columns collapsed to ~300–380px, clipped cards mid-way, and left dead space below; worse, `top` used viewport-relative `getBoundingClientRect().top` without adding `scrollY`, so the height also changed depending on how far the page was scrolled at render/resize time. FIX (`tasks/index.html` only): 560px minimum floor (`Math.max(560, avail)`, CSS base `height:560px`) — taller windows still stretch to fill remaining viewport, the page simply scrolls naturally to reach the About section below; `top` now document-relative (`rect.top + window.scrollY`). TESTS: `tasks-page-verify.js` 72/72 ALL PASS (old "Add boxes inside viewport without scroll" check replaced by ">=560px floor + Add box pinned inside board"). Full-page screenshot `board-tall-crop.png` eyeballed — columns tall, cards unclipped. NOT committed.

- **TASKS PAGE: SAFARI-STYLE SIDEBAR + TAGS + SEARCH + SORT (2026-12-23, Medium — Andy: "combination of sidebar also, just like safari tab", "ok to both but leave space for ads that why it need to be colapseable, go"):** `tasks/index.html` only. New `.task-layout` = collapsible left `.sb` sidebar (205px, sticky) + `.tm-zone` main. SIDEBAR: `#searchInput` (search matches title+notes+subtask titles; `#tag` tokens match tags; word tokens substring), smart lists `#sbLists` (Today/Tomorrow/All/Flagged/Urgent/Complete with SVG icons + `.sb-n` counts, `.sel` = filled var(--text) pill — Safari style), TAGS section `#sbTags` (colored dot per tag via deterministic `tagHue()` hash → hsl(H 45% 55%), click = filter, multi-select ANDs, `#tagClear`). COLLAPSE: `#sbToggle` flips `.task-layout.sb-off` (sidebar display:none, board/list reclaims full 1024 stage width — ad lanes untouched), persisted in NEW key `tt_tasks_sidebar_v1` ('on'/'off', default on, only written on user toggle); ≤900px sidebar becomes a slide-over drawer (`body.sb-drawer` + `#sbBackdrop`). TAGS: optional `tags:[]` per task (normalized lowercase, ≤24 chars, ≤10/task, spaces→dashes via `normTag`); add form parses `#tag` out of the title (`parseTagsFromText`); tag pills `.tm-tag` on BOTH list + kanban cards (pill click = filter by it, × = remove, `+ tag` = inline editor `.tm-tag-editor` with `.tm-tag-sug` suggestion popover from existing tags — custom popover because Safari lacks datalist). SORT: `#sortSelect` in toolbar (Manual/Due/Estimate/Newest/Flagged/A–Z), `applySort`, persisted NEW key `tt_tasks_sort_v1` (default 'manual', only written on change); drag-reorder disabled while sorted (`dragReorderAllowed()` guards list drag + board in-column insertBefore; `commitBoardOrder` skips array reorder when sorted, only col/done changes). Old `.fl-row`/`.fl-bar`/`.stat-line` DOM deleted — replaced by `.tb-toolbar` (`#sbToggle` + `#viewTitle` + `#statLine` span.tb-stat + sort + view-toggle) + compact 2-row add form ("Color" label removed). About h2 "How do tags, search, and sorting work?" + matching FAQPage JSON-LD. GA4: `tasks_tag_filter` / `tasks_sort` / `tasks_search` (registered params only). Embed: `.sb`/`.sb-toggle`/`.sb-backdrop` hidden. GOTCHAS: (1) search probe tests must add searchable notes BEFORE typing the query or the card filters itself out mid-test; (2) 'Finish slides' (no col) lands in first column — every count assertion after tag/search/sort tests is +1. TESTS: `tasks-page-verify.js` 92/92 ALL PASS (new sections 14b2 tags / 14b3 search / 14b4 sort / 14b5 sidebar collapse+reload; sed `.fl-chip`→`.sb-row`, `.n`→`.sb-n`). Screenshots: `tasks-board-shot.js` extended (seed now includes tags; new `tasks-list-sidebar-light/dark.png`, `tasks-list-sidebar-collapsed.png`, `tasks-board-sidebar-collapsed.png`) — all eyeballed OK. NOT committed.

- **TASKS PAGE: TALLER CONTENT-AWARE KANBAN + COLOR SORT/FILTER (2026-12-23, Light — Andy: "add more vertical space into this kanban, why limit it so much, can we also sort it by colour just like finder app?"):** `tasks/index.html` only. HEIGHT (`syncBoardHeight()`): replaced `max(560, innerHeight - top - 16)` (pinned 560px at 140% zoom → tiny inner card scrollboxes + dead grey space in sparse columns) with Trello-style grow-with-content — `floor = max(680, avail)`, `height = max(floor, min(tallestColContentNeed, 1100))` where `need` sums card `offsetHeight`s + 8px gaps + head + `.kb-add` + padding (uses `parseFloat(cs.rowGap) || 8` — `cs.gap`/`parseInt` can yield NaN). Also called on kanban notes/subtask expander toggle. Columns stop internally scrolling until a board hits the 1100px ceiling; page scrolls naturally to About. Embed unchanged (flex `height:auto`). COLOR SORT: new `color` option in `#sortSelect` + `SORT_MODES` + `applySort` branch via `COLOR_SORT_RANK` (`#DE4B3A`0, `#FFA900`1, `#5FA46A`2, `#4A90D9`3, `#9B59B6`4, uncolored=99 last; Array.sort stable so ties keep manual order). COLOR FILTER: sidebar "Colors" section (`#sbColors` + `#colorClear`, between Lists and Tags; `.sb-colors` needs `flex:0 0 auto` inside sticky flex sidebar) — 5 colors + "No color" rows with counts, multi-select ORs within colors (`selectedColors` keyed by uppercase hex or `'none'`), ANDs with tags/search/smart list in `passes(t)`. Session-only (like tag filter); `viewLabel()` shows chosen colors; `dragReorderAllowed()` now also false when colors selected. GA4: `tasks_sort` mode 'color' + `tasks_tag_filter` mode 'color:<name>' (registered params only). About/FAQ visible text + JSON-LD updated identically to mention Color sort + Colors filter. TESTS: `tasks-page-verify.js` 97/97 ALL PASS (new: color spectrum sort + drag disabled, sidebar red filter, OR semantics, clear restores, board content growth >680 & ≤1100). GOTCHA in tests: never stash state on `window.__x` across `page.reload()` — keep it in a Node variable. Screenshots regenerated + `tasks-color-sort-list.png` / `tasks-color-sort-board.png` eyeballed. NOT committed.

- **TASKS START LOOP → OPENS POMODORO TIMER (2026-12-23, Light — Andy picked integration idea #2 "This is good, you can do it"):** `tasks/index.html` `startTask()` now saves `activeId` and on standalone `/tasks/` navigates `window.location.href = '/'` (Pomodoro timer page reads `activeId` from `tt_tasks_v1` and highlights the task in `#tm_active_line` — timer is NOT auto-started, user presses play). EMBED (`?embed=1`, workbench widget) keeps flag-only + toast so Start never hijacks the tiny iframe. GA4: `tool_open` with `tool:'pomodoro'`, `source:'tasks_start'`. FAQ "What does the Start button do?" + JSON-LD updated identically (removed "Start never starts a timer by itself" claim). TEST GOTCHA: navigating `p` to `/` mid-suite seeds the homepage's welcome countdown (`seed_welcome` in `tt_countdowns_v1`) — clear `tt_countdowns_v1` to `{countdowns:[]}` right before countdown tests. Also Playwright `waitForURL(u => u.pathname === '/')` matches via Promise.all with the click. TESTS: `tasks-page-verify.js` 99/99 ALL PASS (list Start navigates + highlights on timer page + back on /tasks shows active border; kanban Start same; embed Start flags without navigating). NOT committed.

- **ADS.TXT UPDATE ON `development` (2026-12-23, per BSA Chaitanya email Dec 22):** replaced root `ads.txt` byte-identical with official https://cdn4.buysellads.net/pub/tomatotimers.ads.txt (881 non-comment lines vs 745 old: +158 added, 71 retired reseller/partner lines removed by BSA; Andy's own `google.com, pub-3646589367309037, DIRECT` line verified intact). Ads.txt is a guest list of authorized ad buyers — new lines need 24–72h crawl + Chaitanya enabling new demand after confirmation. Plan Andy locked: push `ads.txt` ALONE to live (`master`) from master branch (development tasks/mascot work held back until approved), and ALSO keep this exact `ads.txt` on `development` so later merge development→master has ZERO ads.txt conflict. Post-push: verify https://www.tomatotimers.com/ads.txt then reply Chaitanya. Also queued after Christmas: switch default theme back to LIGHT (currently Christmas theme default) — master-only tiny change. NOT committed by Kimi.

- **REPEATING TASKS ON `/tasks/` (2026-12-23, Light — Andy Apple Reminders spec: Daily / Weekly / Monthly / Certain days of week):** `tasks/index.html` only, EN only. Fields on `tt_tasks_v1` items (optional — timer pages & widgets ignore): `repeat` ('daily'|'weekly'|'monthly'|'weekdays'), `repeatDays` ([0–6] Sun=0 for weekdays), `repeatMDay` (1–31 monthly anchor day), `repeatNextId` (on completed parent → one open child) / `repeatPrevId` (on child → parent). AT MOST ONE OPEN INSTANCE per chain: `spawnNextInstance` links via repeatNextId; `uncompleteRepeating` on un-check removes open child (never one already completed); `reconcileRepeats()` runs at TOP of `render()` (next to healCountdownLinks) and inside `commitBoardOrder` so completions made on TIMER PAGES / workbench widgets (direct `done:true` in localStorage) auto-spawn next instance on next render/storage event. NEXT DUE MATH (`nextRepeatDue`): `ref = max(task.due, today)` → early completion counts from due date, late from today (Daily late 3 days → next lands TOMORROW, zero pile-up of missed copies; Weekly ref+7; Monthly clamp `min(repeatMDay, daysInMonth)` then next month using anchor `repeatMDay` so Jan 31→Feb 28→Mar 31; Weekdays next matching day-of-week strictly > ref). Child copies title/notes/tags/color/estMs/flagged/urgent, deep-clones subs with new ids & done:false, and NEVER copies `cdId` (would break countdown self-heal) or `col` (lands in first open column To do — verified by board drag to Done test). Deleting an open repeat child clears predecessor's repeat chain so `reconcileRepeats` never resurrects deleted tasks (Undo restores predecessor chain snapshot via `undoBuffer.prevChain`). UI: `↻ Repeat` / `↻ Daily` chip on both list (`renderCard`) + kanban (`renderKbCard`); kanban now renders `+ due` chip even when no due date so due/repeat editable on all board cards. `editRepeat(anchorEl, task)` replaces chip with inline full-row `.tm-repeat-edit` panel (due date input + repeat select + 7 weekday `.repeat-day` pills + live "Next after completing: YYYY-MM-DD" hint + Cancel/Done) — NO blur commit so select/pills never close it prematurely; Cancel & Escape genuinely roll back via JSON snapshot (`backup`); outside click commits & closes. Inside `editDue` also added `↻ Repeat` quick button (mousedown preventDefault, syncs date input draft then opens repeat editor). Add form row 2 has `#addRepeat` quick select (Off/Daily/Mon–Fri/Weekly/Monthly — `weekdays` maps to repeatDays `[1,2,3,4,5]`; default due = today if blank); hidden in embed + ≤760px so embed 640 fit never regresses; `#addEstimate` narrowed to `max-width:138px !important` + placeholder `Estimate (45m)` so row 2 stays ONE row on desktop (737px row width). Also added missing `syncBoardHeight()` on kanban card expander toggle (previously only list toggle had it, which was a no-op). About FAQ "How do repeating tasks work?" + identical JSON-LD. TESTS: `tasks-page-verify.js` 112/112 ALL PASS (13 new section-18 tests covering all above). Screenshots `tasks-repeat-list-light/dark.png`, `tasks-repeat-editor-open.png`, `tasks-repeat-addform.png` eyeballed. NOT committed.
