/* tt-mascot.js — transparent WebP mascot engine v1.9 (item model + video hosts
   + 20-20-20 overrideOnly/keepBox + Christmas/Japan/Hiking/Rain/Museum/Space
   + unlock guard: locked items (tt-mascot-unlocks.js) fall back to Default)
   Replaces the fake 2-frame SVG toggle (index duck theme) and small mp4s
   with real alpha animation (animated WebP).

   VIDEO HOSTS (52-17 / flowtime / custom-timer): those pages draw the mascot
   from <video> elements fed by page JS (work/break × light/dark mp4 probes).
   Only ONE animation set per sub-page was delivered, so the engine owns the
   mascot in WORK state only and releases to the page's own mp4/SVG logic in
   BREAK state (fallback honesty). Each page exposes a tiny bridge:
     window.__ttMascot = { state: fn -> 'work'|'break'|'idle',
                           repaint: fn }   // both inside the page's IIFE

   MODEL (Andy's call 2026-12-11): the animation sets are interchangeable
   ITEMS (6 originals + Wilt Chick + 9 Christmas + 9 Japan + 16 Hiking/Rain
   + 8 Museum + 6 Space = 55 total). Each timer page is a SLOT: its dropdown offers every item
   plus "Default". Picking an item plays it on ALL of that timer's states;
   "Default" = the state-aware built-in mapping (index: work→Working,
   short→Dancing, long→Tea Time; sub-pages play their own set).

   Selection: the active custom theme may carry mascots:{pageKey:itemId} in
   tt_theme_custom_v1 (Theme Studio → Mascot selector tab). Unknown or
   missing ids → the page's default mapping (old skin-style values like
   'duck' degrade gracefully). Pages never listed in REGISTRY.pages keep
   their pre-existing mascot behavior 100% untouched.
   No new GA events here (skin changes are logged by the Theme Studio).
*/
(function () {
  'use strict';

  var REGISTRY = {
    /* ── the 6 animation items ─────────────────────────────────────── */
    items: {
      work:   { label: 'Working Duck',  file: '/assets/mascots/pomodoro-work.webp',        thumb: '/assets/mascots/thumbs/pomodoro-work.png' },
      short:  { label: 'Dancing Duck',  file: '/assets/mascots/pomodoro-short-break.webp', thumb: '/assets/mascots/thumbs/pomodoro-short-break.png' },
      long:   { label: 'Tea Time Duck', file: '/assets/mascots/pomodoro-long-break.webp',  thumb: '/assets/mascots/thumbs/pomodoro-long-break.png' },
      sprint: { label: 'Sprint Duck',   file: '/assets/mascots/52-17.webp?v=4',          thumb: '/assets/mascots/thumbs/52-17.png' },
      flow:   { label: 'Flow Duck',     file: '/assets/mascots/flowtime.webp',             thumb: '/assets/mascots/thumbs/flowtime.png' },
      custom: { label: 'Coffee Duck',    file: '/assets/mascots/custom-timer.webp',         thumb: '/assets/mascots/thumbs/custom-timer.png' },
      /* 20-20-20's chick is a 5-SVG wilt SET at home — as an interchangeable
         item it travels as the static full-energy frame (state 1) */
      wilt:   { label: 'Duck and Tomato',    file: '/assets/images/1.svg',                      thumb: '/assets/images/1.svg' },
      /* ── Christmas Series (batch 2, 2026-12-13) ── */
      'christmas-fireplace': { label: 'Christmas Fireplace', file: '/assets/mascots/christmas-fireplace.webp', thumb: '/assets/mascots/thumbs/christmas-fireplace.png' },
      'christmas-tree':      { label: 'Christmas Tree',      file: '/assets/mascots/christmas-tree.webp',      thumb: '/assets/mascots/thumbs/christmas-tree.png' },
      'delivery-present':    { label: 'Delivery Present',    file: '/assets/mascots/delivery-present.webp',    thumb: '/assets/mascots/thumbs/delivery-present.png' },
      'duck-and-friends':    { label: 'Duck and Friends',    file: '/assets/mascots/duck-and-friends.webp',    thumb: '/assets/mascots/thumbs/duck-and-friends.png' },
      'elf-factory':         { label: 'Elf Factory',         file: '/assets/mascots/elf-factory.webp',         thumb: '/assets/mascots/thumbs/elf-factory.png' },
      'making-cookies':      { label: 'Making Cookies',      file: '/assets/mascots/making-cookies.webp',      thumb: '/assets/mascots/thumbs/making-cookies.png' },
      'nice-list':           { label: 'Nice List',           file: '/assets/mascots/nice-list.webp',           thumb: '/assets/mascots/thumbs/nice-list.png' },
      'santa':               { label: 'Santa',               file: '/assets/mascots/santa.webp',               thumb: '/assets/mascots/thumbs/santa.png' },
      'winter-duck':         { label: 'Winter Duck',         file: '/assets/mascots/winter-duck.webp',         thumb: '/assets/mascots/thumbs/winter-duck.png' },
      /* ── Japan Series (batch 3, 2026-12-13) ── */
      'japan-bus-duck':      { label: 'Japan Bus Duck',      file: '/assets/mascots/japan-bus-duck.webp',      thumb: '/assets/mascots/thumbs/japan-bus-duck.png' },
      'japan-castle-duck':   { label: 'Japan Castle Duck',   file: '/assets/mascots/japan-castle-duck.webp',   thumb: '/assets/mascots/thumbs/japan-castle-duck.png' },
      'japan-cycling-duck':  { label: 'Japan Cycling Duck',  file: '/assets/mascots/japan-cycling-duck.webp',  thumb: '/assets/mascots/thumbs/japan-cycling-duck.png' },
      'japan-duck':          { label: 'Japan Duck',          file: '/assets/mascots/japan-duck.webp',          thumb: '/assets/mascots/thumbs/japan-duck.png' },
      'japan-travel-duck':   { label: 'Japan Travel Duck',   file: '/assets/mascots/japan-travel-duck.webp',   thumb: '/assets/mascots/thumbs/japan-travel-duck.png' },
      'kyoto-duck':          { label: 'Kyoto Duck',          file: '/assets/mascots/kyoto-duck.webp',          thumb: '/assets/mascots/thumbs/kyoto-duck.png' },
      'sakura-duck':         { label: 'Sakura Duck',         file: '/assets/mascots/sakura-duck.webp',         thumb: '/assets/mascots/thumbs/sakura-duck.png' },
      'shinkansen-duck':     { label: 'Shinkansen Duck',     file: '/assets/mascots/shinkansen-duck.webp',     thumb: '/assets/mascots/thumbs/shinkansen-duck.png' },
      'tokyo-duck':          { label: 'Tokyo Duck',          file: '/assets/mascots/tokyo-duck.webp',          thumb: '/assets/mascots/thumbs/tokyo-duck.png' },
      /* ── Hiking Series (batch 4, 2026-12-13) ── */
      'autumn-forest':         { label: 'Autumn Forest',         file: '/assets/mascots/autumn-forest.webp',         thumb: '/assets/mascots/thumbs/autumn-forest.png' },
      'climbing':              { label: 'Climbing',              file: '/assets/mascots/climbing.webp',              thumb: '/assets/mascots/thumbs/climbing.png' },
      'climbing-together':     { label: 'Climbing Together',     file: '/assets/mascots/climbing-together.webp',     thumb: '/assets/mascots/thumbs/climbing-together.png' },
      'dream-3':               { label: 'Taking a Break',               file: '/assets/mascots/dream-3.webp',               thumb: '/assets/mascots/thumbs/dream-3.png' },
      'hiking':                { label: 'Hiking',                file: '/assets/mascots/hiking.webp',                thumb: '/assets/mascots/thumbs/hiking.png' },
      'hiking-preparation':    { label: 'Hiking Preparation',    file: '/assets/mascots/hiking-preparation.webp',    thumb: '/assets/mascots/thumbs/hiking-preparation.png' },
      'hiking-together':       { label: 'Hiking Together',       file: '/assets/mascots/hiking-together.webp',       thumb: '/assets/mascots/thumbs/hiking-together.png' },
      'top-of-the-mountain':   { label: 'Top of the mountain',   file: '/assets/mascots/top-of-the-mountain.webp',   thumb: '/assets/mascots/thumbs/top-of-the-mountain.png' },
      'walking-in-the-forest': { label: 'Walking in the forest', file: '/assets/mascots/walking-in-the-forest.webp', thumb: '/assets/mascots/thumbs/walking-in-the-forest.png' },
      /* ── Rain and Daily Life Series (batch 4, 2026-12-13) ── */
      'eating-cookies':        { label: 'Eating Cookies',        file: '/assets/mascots/eating-cookies.webp',        thumb: '/assets/mascots/thumbs/eating-cookies.png' },
      'looking-out-a-window':  { label: 'Looking Out a Window',  file: '/assets/mascots/looking-out-a-window.webp',  thumb: '/assets/mascots/thumbs/looking-out-a-window.png' },
      'opening-umbrella':      { label: 'Opening Umbrella',      file: '/assets/mascots/opening-umbrella.webp',      thumb: '/assets/mascots/thumbs/opening-umbrella.png' },
      'rainbow':               { label: 'Rainbow',               file: '/assets/mascots/rainbow.webp',               thumb: '/assets/mascots/thumbs/rainbow.png' },
      'raining':               { label: 'Raining',               file: '/assets/mascots/raining.webp',               thumb: '/assets/mascots/thumbs/raining.png' },
      'study-duck':            { label: 'Study Duck',            file: '/assets/mascots/study-duck.webp',            thumb: '/assets/mascots/thumbs/study-duck.png' },
      'subway-duck':           { label: 'Subway Duck',           file: '/assets/mascots/subway-duck.webp',           thumb: '/assets/mascots/thumbs/subway-duck.png' },
      'playing-in-the-rain':   { label: 'Playing in The Rain',   file: '/assets/mascots/playing-in-the-rain.webp',   thumb: '/assets/mascots/thumbs/playing-in-the-rain.png' },
      'waiting-bus':           { label: 'Waiting Bus',           file: '/assets/mascots/waiting-bus.webp',           thumb: '/assets/mascots/thumbs/waiting-bus.png' },
      /* ── Museum Series (batch 5, 2026-12-14) ── */
      'art-and-portrait':  { label: 'Art and Portrait',  file: '/assets/mascots/art-and-portrait.webp',  thumb: '/assets/mascots/thumbs/art-and-portrait.png' },
      'dinosaur':          { label: 'Dinosaur',          file: '/assets/mascots/dinosaur.webp',          thumb: '/assets/mascots/thumbs/dinosaur.png' },
      'knight-and-armor':  { label: 'Knight and Armor',  file: '/assets/mascots/knight-and-armor.webp',  thumb: '/assets/mascots/thumbs/knight-and-armor.png' },
      'museum-curator':    { label: 'Museum Curator',    file: '/assets/mascots/museum-curator.webp',    thumb: '/assets/mascots/thumbs/museum-curator.png' },
      'museum-opening':    { label: 'Museum Opening',    file: '/assets/mascots/museum-opening.webp',    thumb: '/assets/mascots/thumbs/museum-opening.png' },
      'pharaoh':           { label: 'Pharaoh',           file: '/assets/mascots/pharaoh.webp',           thumb: '/assets/mascots/thumbs/pharaoh.png' },
      'seeing-stuff':      { label: 'Seeing Stuff',      file: '/assets/mascots/seeing-stuff.webp',      thumb: '/assets/mascots/thumbs/seeing-stuff.png' },
      'statue':            { label: 'Statue',            file: '/assets/mascots/statue.webp',            thumb: '/assets/mascots/thumbs/statue.png' },
      /* ── Space Series (batch 5, 2026-12-14) ── */
      'flag':              { label: 'Flag',              file: '/assets/mascots/flag.webp',              thumb: '/assets/mascots/thumbs/flag.png' },
      'floating-in-space': { label: 'Floating in Space', file: '/assets/mascots/floating-in-space.webp', thumb: '/assets/mascots/thumbs/floating-in-space.png' },
      'moon-and-duck':     { label: 'Moon and duck',     file: '/assets/mascots/moon-and-duck.webp',     thumb: '/assets/mascots/thumbs/moon-and-duck.png' },
      'riding-spaceship':  { label: 'Riding Spaceship',  file: '/assets/mascots/riding-spaceship.webp',  thumb: '/assets/mascots/thumbs/riding-spaceship.png' },
      'riding-star':       { label: 'Riding Star',       file: '/assets/mascots/riding-star.webp',       thumb: '/assets/mascots/thumbs/riding-star.png' },
      'sitting-on-moon':   { label: 'Sitting on Moon',   file: '/assets/mascots/sitting-on-moon.webp',   thumb: '/assets/mascots/thumbs/sitting-on-moon.png' },
      /* ── Farm Series (batch 6, 2026-12-18) ── */
      'duck-and-cow':    { label: 'Duck and Cow',    file: '/assets/mascots/duck-and-cow.webp',    thumb: '/assets/mascots/thumbs/duck-and-cow.png' },
      'farm-duck':       { label: 'Farm Duck',       file: '/assets/mascots/farm-duck.webp',       thumb: '/assets/mascots/thumbs/farm-duck.png' },
      'sleepin-on-cart': { label: 'Sleepin on Cart', file: '/assets/mascots/sleepin-on-cart.webp', thumb: '/assets/mascots/thumbs/sleepin-on-cart.png' },
      'sleeping-on-hay': { label: 'Sleeping on Hay', file: '/assets/mascots/sleeping-on-hay.webp', thumb: '/assets/mascots/thumbs/sleeping-on-hay.png' },
      'tea-break':       { label: 'Tea Break',       file: '/assets/mascots/tea-break.webp',       thumb: '/assets/mascots/thumbs/tea-break.png' },
      'tractor':         { label: 'Tractor',         file: '/assets/mascots/tractor.webp',         thumb: '/assets/mascots/thumbs/tractor.png' },
      /* ── Daily Series (batch 7, 2026-12-18) ── */
      'cleaning-house':    { label: 'Cleaning House',    file: '/assets/mascots/cleaning-house.webp',    thumb: '/assets/mascots/thumbs/cleaning-house.png' },
      'coffee-and-toast':  { label: 'Coffee and Toast',  file: '/assets/mascots/coffee-and-toast.webp',  thumb: '/assets/mascots/thumbs/coffee-and-toast.png' },
      'exercise':          { label: 'Exercise',          file: '/assets/mascots/exercise.webp',          thumb: '/assets/mascots/thumbs/exercise.png' },
      'laundry':           { label: 'Laundry',           file: '/assets/mascots/laundry.webp',           thumb: '/assets/mascots/thumbs/laundry.png' },
      'working-on-laptop': { label: 'Working on Laptop', file: '/assets/mascots/working-on-laptop.webp', thumb: '/assets/mascots/thumbs/working-on-laptop.png' },
      'reading-books':     { label: 'Reading Books',     file: '/assets/mascots/reading-books.webp',     thumb: '/assets/mascots/thumbs/reading-books.png' },
      'sleeping':          { label: 'Sleeping',          file: '/assets/mascots/sleeping.webp',          thumb: '/assets/mascots/thumbs/sleeping.png' },
      /* ── Airplane / Duck and Tomato Series (batch 8, 2026-12-18) ── */
      'airplane-flying':                 { label: 'Flying',                 file: '/assets/mascots/airplane-flying.webp',                 thumb: '/assets/mascots/thumbs/airplane-flying.png' },
      'airplane-landed':                 { label: 'Landed',                 file: '/assets/mascots/airplane-landed.webp',                 thumb: '/assets/mascots/thumbs/airplane-landed.png' },
      'airplane-looking-out-the-window': { label: 'Looking out the window', file: '/assets/mascots/airplane-looking-out-the-window.webp', thumb: '/assets/mascots/thumbs/airplane-looking-out-the-window.png' },
      'airplane-ticket':                 { label: 'Ticket',                 file: '/assets/mascots/airplane-ticket.webp',                 thumb: '/assets/mascots/thumbs/airplane-ticket.png' },
      'airplane-working-in-the-sky':     { label: 'Working in the Sky',     file: '/assets/mascots/airplane-working-in-the-sky.webp',     thumb: '/assets/mascots/thumbs/airplane-working-in-the-sky.png' },
      'chilling':                        { label: 'Chilling',               file: '/assets/mascots/chilling.webp',                        thumb: '/assets/mascots/thumbs/chilling.png' },
      'duck-and-tomato-brainstorming':   { label: 'Brainstorming',          file: '/assets/mascots/duck-and-tomato-brainstorming.webp',   thumb: '/assets/mascots/thumbs/duck-and-tomato-brainstorming.png' },
      'duck-and-tomato-chart':           { label: 'Chart',                  file: '/assets/mascots/duck-and-tomato-chart.webp',           thumb: '/assets/mascots/thumbs/duck-and-tomato-chart.png' },
      'duck-and-tomato-high-five':       { label: 'High Five',              file: '/assets/mascots/duck-and-tomato-high-five.webp',       thumb: '/assets/mascots/thumbs/duck-and-tomato-high-five.png' },
      'duck-and-tomato-working':         { label: 'Working',                file: '/assets/mascots/duck-and-tomato-working.webp',         thumb: '/assets/mascots/thumbs/duck-and-tomato-working.png' },
      /* ── Arcade Series (batch 9, 2026-12-18) ── */
      'crane':          { label: 'Crane',          file: '/assets/mascots/crane.webp',          thumb: '/assets/mascots/thumbs/crane.png' },
      'duck-and-dolls': { label: 'Duck and Dolls', file: '/assets/mascots/duck-and-dolls.webp', thumb: '/assets/mascots/thumbs/duck-and-dolls.png' },
      'losing-a-game':  { label: 'Losing a Game',  file: '/assets/mascots/losing-a-game.webp',  thumb: '/assets/mascots/thumbs/losing-a-game.png' },
      'the-king':       { label: 'The King',       file: '/assets/mascots/the-king.webp',       thumb: '/assets/mascots/thumbs/the-king.png' },
      'tired-duck':     { label: 'Tired Duck',     file: '/assets/mascots/tired-duck.webp',     thumb: '/assets/mascots/thumbs/tired-duck.png' },
      'tired-rabbit':   { label: 'Tired Rabbit',   file: '/assets/mascots/tired-rabbit.webp',   thumb: '/assets/mascots/thumbs/tired-rabbit.png' },
      'animation':      { label: 'Animation',      file: '/assets/mascots/animation.webp',      thumb: '/assets/mascots/thumbs/animation.png' },
      'hammer-game':    { label: 'Hammer Game',    file: '/assets/mascots/hammer-game.webp',    thumb: '/assets/mascots/thumbs/hammer-game.png' },
      /* ── Architect Series (batch 10, 2026-12-21) ── */
      'architect-celebration':       { label: 'Celebration',       file: '/assets/mascots/architect-celebration.webp',       thumb: '/assets/mascots/thumbs/architect-celebration.png' },
      'architect-coffee-break':      { label: 'Coffee Break',      file: '/assets/mascots/architect-coffee-break.webp',      thumb: '/assets/mascots/thumbs/architect-coffee-break.png' },
      'architect-crane':             { label: 'Crane',             file: '/assets/mascots/architect-crane.webp',             thumb: '/assets/mascots/thumbs/architect-crane.png' },
      'architect-making-plans':      { label: 'Making Plans',      file: '/assets/mascots/architect-making-plans.webp',      thumb: '/assets/mascots/thumbs/architect-making-plans.png' },
      'architect-material-building': { label: 'Material Building', file: '/assets/mascots/architect-material-building.webp', thumb: '/assets/mascots/thumbs/architect-material-building.png' },
      'architect-material-ready':    { label: 'Material Ready',    file: '/assets/mascots/architect-material-ready.webp',    thumb: '/assets/mascots/thumbs/architect-material-ready.png' },
      'architect-meeting':           { label: 'Meeting',           file: '/assets/mascots/architect-meeting.webp',           thumb: '/assets/mascots/thumbs/architect-meeting.png' },
      'architect-starting-to-build': { label: 'Starting to Build', file: '/assets/mascots/architect-starting-to-build.webp', thumb: '/assets/mascots/thumbs/architect-starting-to-build.png' },
      'architect-working':           { label: 'Working',           file: '/assets/mascots/architect-working.webp',           thumb: '/assets/mascots/thumbs/architect-working.png' },
      /* ── Overworked Series (batch 10, 2026-12-21) ── */
      'all-done':         { label: 'All Done',         file: '/assets/mascots/all-done.webp',         thumb: '/assets/mascots/thumbs/all-done.png' },
      'burned-out':       { label: 'Burned Out',       file: '/assets/mascots/burned-out.webp',       thumb: '/assets/mascots/thumbs/burned-out.png' },
      'creative-writing': { label: 'Creative Writing', file: '/assets/mascots/creative-writing.webp', thumb: '/assets/mascots/thumbs/creative-writing.png' },
      'omg':              { label: 'OMG',              file: '/assets/mascots/omg.webp',              thumb: '/assets/mascots/thumbs/omg.png' },
      'ramen-break':      { label: 'Ramen Break',      file: '/assets/mascots/ramen-break.webp',      thumb: '/assets/mascots/thumbs/ramen-break.png' },
      'sofa-nap':         { label: 'Sofa Nap',         file: '/assets/mascots/sofa-nap.webp',         thumb: '/assets/mascots/thumbs/sofa-nap.png' },
      /* ── Camping Series (batch 11, 2026-12-21) ── */
      'campfire':        { label: 'Campfire',        file: '/assets/mascots/campfire.webp',        thumb: '/assets/mascots/thumbs/campfire.png' },
      'cooking-lunch':   { label: 'Cooking Lunch',   file: '/assets/mascots/cooking-lunch.webp',   thumb: '/assets/mascots/thumbs/cooking-lunch.png' },
      'fishing':         { label: 'Fishing',         file: '/assets/mascots/fishing.webp',         thumb: '/assets/mascots/thumbs/fishing.png' },
      'grilling-fish':   { label: 'Grilling Fish',   file: '/assets/mascots/grilling-fish.webp',   thumb: '/assets/mascots/thumbs/grilling-fish.png' },
      'grilling-food':   { label: 'Grilling Food',   file: '/assets/mascots/grilling-food.webp',   thumb: '/assets/mascots/thumbs/grilling-food.png' },
      'preparing-tent':  { label: 'Preparing Tent',  file: '/assets/mascots/preparing-tent.webp',  thumb: '/assets/mascots/thumbs/preparing-tent.png' },
      'tent':            { label: 'Tent',            file: '/assets/mascots/tent.webp',            thumb: '/assets/mascots/thumbs/tent.png' },
      'tent-and-coffee': { label: 'Tent and Coffee', file: '/assets/mascots/tent-and-coffee.webp', thumb: '/assets/mascots/thumbs/tent-and-coffee.png' },
      'waking-up':       { label: 'Waking Up',       file: '/assets/mascots/waking-up.webp',       thumb: '/assets/mascots/thumbs/waking-up.png' }
    },

    /* ── series grouping for the Studio's series picker (chips) ────── */
    series: {
      'default':   ['work', 'short', 'long', 'sprint', 'flow', 'custom', 'wilt'],
      'christmas': ['christmas-fireplace', 'christmas-tree', 'delivery-present', 'duck-and-friends', 'elf-factory', 'making-cookies', 'nice-list', 'santa', 'winter-duck'],
      'japan':     ['japan-bus-duck', 'japan-castle-duck', 'japan-cycling-duck', 'japan-duck', 'japan-travel-duck', 'kyoto-duck', 'sakura-duck', 'shinkansen-duck', 'tokyo-duck'],
      'hiking':    ['autumn-forest', 'climbing', 'climbing-together', 'dream-3', 'hiking', 'hiking-preparation', 'hiking-together', 'top-of-the-mountain', 'walking-in-the-forest'],
      'rain':      ['eating-cookies', 'looking-out-a-window', 'opening-umbrella', 'rainbow', 'raining', 'study-duck', 'subway-duck', 'playing-in-the-rain', 'waiting-bus'],
      'museum':    ['art-and-portrait', 'dinosaur', 'knight-and-armor', 'museum-curator', 'museum-opening', 'pharaoh', 'seeing-stuff', 'statue'],
      'space':     ['flag', 'floating-in-space', 'moon-and-duck', 'riding-spaceship', 'riding-star', 'sitting-on-moon'],
      'farm':      ['duck-and-cow', 'farm-duck', 'sleepin-on-cart', 'sleeping-on-hay', 'tea-break', 'tractor'],
      'daily':     ['cleaning-house', 'coffee-and-toast', 'exercise', 'laundry', 'working-on-laptop', 'reading-books', 'sleeping', 'chilling'],
      'airplane':  ['airplane-flying', 'airplane-landed', 'airplane-looking-out-the-window', 'airplane-ticket', 'airplane-working-in-the-sky'],
      'duck-and-tomato': ['duck-and-tomato-brainstorming', 'duck-and-tomato-chart', 'duck-and-tomato-high-five', 'duck-and-tomato-working'],
      'arcade':    ['crane', 'duck-and-dolls', 'losing-a-game', 'the-king', 'tired-duck', 'tired-rabbit', 'animation', 'hammer-game'],
      'architect': ['architect-celebration', 'architect-coffee-break', 'architect-crane', 'architect-making-plans', 'architect-material-building', 'architect-material-ready', 'architect-meeting', 'architect-starting-to-build', 'architect-working'],
      'overworked': ['all-done', 'burned-out', 'creative-writing', 'omg', 'ramen-break', 'sofa-nap'],
      'camping':   ['campfire', 'cooking-lunch', 'fishing', 'grilling-fish', 'grilling-food', 'preparing-tent', 'tent', 'tent-and-coffee', 'waking-up']
    },

    /* ── pages that can host an item ───────────────────────────────── */
    pages: {
      'index':        { label: 'Pomodoro Timer',
                        byState: { work: 'work', short: 'short', long: 'long' } },
      '52-17':        { label: '52/17 Sprint',  def: 'sprint' },
      'flowtime':     { label: 'Flowtime',      def: 'flow' },
      'custom-timer': { label: 'Custom Timer',  def: 'custom' },
      /* overrideOnly: the engine stays OFF until the user picks an item —
         Default = the page's own 5-state wilt logic (hp-driven), which no
         single item can reproduce */
      '20-20-20-rule': { label: '20-20-20 Eye Break', def: 'wilt', overrideOnly: true }
    }
  };

  /* TEST DUCK start (2026-12-29, Andy): a stand-in for Cleaning House that
     unlocks after 1 minute of focus, to check the unlock card and Share. Never
     appears on tomatotimers.com. REMOVE before master: search "TEST DUCK". */
  if (window.location && !/(^|\.)tomatotimers\.com$/i.test(window.location.hostname)) {
    REGISTRY.items['test-cleaning-2'] = {
      label: 'TEST Cleaning House',
      file: REGISTRY.items['cleaning-house'].file,
      thumb: REGISTRY.items['cleaning-house'].thumb
    };
    REGISTRY.series.daily.push('test-cleaning-2');
  }
  /* TEST DUCK end */

  var PAGE_KEY = null;      // 'index' | '52-17' | ...
  var HOST = 'img';         // 'img' (index) | 'video' (sub-pages)
  var $img = null;          // mascot <img> element (index: #tomato-cartoon)
  var $vids = [];           // mascot <video> elements (video host)
  var $alt = null;          // SVG fallback img beside the video (52-17: #tomato)
  var bridge = null;        // window.__ttMascot provided by the page
  var enabled = false;      // engine currently owning the mascot
  var KEEPBOX = false;      // img host: keep the page's own CSS box (20-20-20)
  var curState = null;      // last applied state key
  var curItem = null;       // last applied item id
  var svgByState = null;    // remembered SVG pair start per state (classic restore)
  var pollTimer = null;

  /* ───────────────────────── helpers ─────────────────────────────── */

  function stateOf() {
    /* sub-pages: ask the page's bridge (its mode/phase vars live in an IIFE) */
    if (bridge && typeof bridge.state === 'function') {
      try { return bridge.state() || 'work'; } catch (e) { return 'work'; }
    }
    /* index pomodoro mode flags live on window (set by tomato.js / page JS) */
    try {
      if (window.isPomClicked) return 'work';
      if (window.isShortCliked) return 'short';
      if (window.isLongClicked) return 'long';
    } catch (e) {}
    return 'work';
  }

  function isDuckTheme() {
    /* body.theme-classic (index) or documentElement.theme-classic (sub-pages)
       — both are real sources of truth (set by applyTheme).
       NOTE: the legacy #theme-toggle checkbox is INVERTED — do not read it.
       Light AND dark are both duck-art themes. */
    return !document.body.classList.contains('theme-classic')
        && !document.documentElement.classList.contains('theme-classic');
  }

  /* ── user picks: GLOBAL key (Andy's mental model: "I change the mascot,
     the timer changes" — not buried in per-theme editing). Sparse map
     {pageKey:itemId} and, for state-aware pages, {pageKey.state:itemId}.
     Legacy picks on the active custom theme still work as fallback. ── */
  var MASCOT_KEY = 'tt_mascots_v1';

  function globalOverrides() {
    try {
      var raw = localStorage.getItem(MASCOT_KEY);
      var m = raw ? JSON.parse(raw) : null;
      if (m && typeof m === 'object') return m;
    } catch (e) {}
    return {};
  }

  /* page override: state-specific key wins, then page key. Returns a KNOWN
     UNLOCKED item id or null (= default mapping). */
  function pickAllowed(id) {
    /* unlock engine is a soft dependency: without it everything is allowed */
    try {
      var u = window.TTMascotUnlocks;
      if (u && u.isUnlocked) return !!u.isUnlocked(id);
    } catch (e) {}
    return true;
  }
  function overrideId(state) {
    try {
      var m = globalOverrides();
      var id = m[PAGE_KEY + '.' + state] || m[PAGE_KEY];
      if (id && REGISTRY.items[id] && pickAllowed(id)) return id;
    } catch (e) {}
    /* legacy fallback: picks stored on the active custom theme */
    try {
      var ct = window.TTCustomTheme;
      if (ct) {
        var st = ct.readState();
        if (st && st.activeId) {
          var t = ct.findTheme(st, st.activeId);
          if (t && t.mascots && t.mascots[PAGE_KEY]) {
            var id2 = t.mascots[PAGE_KEY];
            if (REGISTRY.items[id2]) return id2;
          }
        }
      }
    } catch (e) {}
    return null;
  }

  /* effective item for the current state (override wins, else default) */
  function itemFor(state) {
    var ov = overrideId(state);
    if (ov) return ov;
    var p = REGISTRY.pages[PAGE_KEY];
    if (!p) return null;
    if (p.byState) return p.byState[state] || p.byState.work;
    return p.def || null;
  }

  function fileFor(state) {
    /* video hosts: only the work-state set was delivered for sub-pages —
       break/idle-with-no-file falls back to the page's own mp4/SVG logic */
    if (HOST === 'video' && state === 'break') return null;
    var id = itemFor(state);
    return id ? REGISTRY.items[id].file : null;
  }

  /* ─────────────────────── index wiring ──────────────────────────── */

  /* tomato.js runs setInterval(imageDancing, 1000) which swaps the img
     between two SVGs. The interval captured the ORIGINAL function object at
     registration time, so overriding window.imageDancing cannot stop it —
     instead imageDancing early-returns on the __ttMascotOwns flag
     (see the guard at the top of imageDancing in tomato.js). */
  function disableSvgSwap() { window.__ttMascotOwns = true; }
  function restoreSvgSwap() { window.__ttMascotOwns = false; }

  /* the base stylesheet pins `.tomato-cartoon { width:100% !important;
     max-width:650px !important }` — right for the old wide SVG, fatal for
     the tall/wide animated frames (forces a squashed box). When the engine
     owns the img, release width to the aspect ratio and let max-height
     (inline 300 on index, !important embed caps) drive the size. */
  var OWN_CSS_ID = 'tt-mascot-own-css';
  function ensureOwnCss() {
    if (document.getElementById(OWN_CSS_ID)) return;
    var s = document.createElement('style');
    s.id = OWN_CSS_ID;
    s.textContent = 'img.tt-mascot-anim{width:auto!important;max-width:none!important;height:auto!important}';
    document.head.appendChild(s);
  }

  function applyEngineImg() {
    var state = stateOf();
    var webp = fileFor(state);
    /* overrideOnly pages (20-20-20): engine owns ONLY when the user picked an
       item for this page — Default is the page's own mascot logic (wilt set) */
    var p = REGISTRY.pages[PAGE_KEY];
    if (p && p.overrideOnly && !overrideId(state)) webp = null;

    if (!isDuckTheme() || !webp) {
      /* classic tomato theme, or no file for this state → legacy behavior */
      if (enabled) {
        enabled = false;
        restoreSvgSwap();
        if (!KEEPBOX) $img.classList.remove('tt-mascot-anim');
        var svg = svgByState && svgByState[state];
        if (svg) $img.setAttribute('src', svg);
        if (bridge && typeof bridge.repaint === 'function') { try { bridge.repaint(); } catch (e) {} }
      }
      curState = state;
      return;
    }

    if (!enabled) {
      /* remember the classic SVG for this state so toggling back restores it */
      var cur = $img.getAttribute('src') || '';
      if (cur.indexOf('assets/images/') === 0) {
        svgByState = svgByState || {};
        svgByState[state] = cur;
      }
      disableSvgSwap();
      /* keepBox (20-20-20): the img's page CSS already pins the box
         (235px standalone / 76-168px embed) + object-fit:contain — do NOT
         release width/height like the index sizing fix does */
      if (!KEEPBOX) { ensureOwnCss(); $img.classList.add('tt-mascot-anim'); }
      enabled = true;
    }

    var item = itemFor(state);
    if (curItem !== item || curState !== state || $img.getAttribute('src') !== webp) {
      $img.setAttribute('src', webp);
    }
    curItem = item;
    curState = state;
  }

  /* ─────────────────── video-host wiring (sub-pages) ─────────────── */

  function ensureHostImg() {
    if ($img) return;
    $img = document.createElement('img');
    $img.className = 'tt-mascot-anim';
    $img.alt = '';
    $img.style.display = 'none';
    var anchor = $vids[0];
    anchor.parentNode.insertBefore($img, anchor.nextSibling);
  }

  function measureHost() {
    /* size the webp img to the visible mascot box — embed caps (76/160/168px
       on 52-17, 76/160/180 on custom-timer) and standalone sizes differ per
       page and per widget size class, so measure, don't guess. Candidates:
       any visible video, else the SVG fallback img (52-17's #tomato is the
       visible box while its mp4 probe is still pending). */
    if (!$img) return;
    var r = null;
    for (var i = 0; i < $vids.length; i++) {
      if ($vids[i].offsetWidth > 0) { r = $vids[i].getBoundingClientRect(); break; }
    }
    if ((!r || r.width === 0) && $alt && $alt.offsetWidth > 0) r = $alt.getBoundingClientRect();
    if (r && r.width > 0) {
      $img.style.width = r.width + 'px';
      $img.style.height = r.height + 'px';
    }
    $img.style.objectFit = 'contain';
  }

  function applyEngineVideo() {
    var state = stateOf();
    var webp = fileFor(state);   /* null in break state / classic theme */

    if (!isDuckTheme() || !webp) {
      if (enabled) {
        enabled = false;
        window.__ttMascotOwns = false;
        $img.style.display = 'none';
        $vids.forEach(function (v) { v.style.display = ''; });
        if ($alt) $alt.style.display = '';
        if (bridge && typeof bridge.repaint === 'function') { try { bridge.repaint(); } catch (e) {} }
        /* flowtime's loader only re-plays when it was playing before a src
           swap — the engine paused it, so nudge playback back on release */
        $vids.forEach(function (v) {
          if (v.getAttribute('src')) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        });
      }
      curState = state;
      return;
    }

    if (!enabled) {
      enabled = true;
      window.__ttMascotOwns = true;   /* page fallbacks (embed resilience) read this */
      ensureHostImg();
      measureHost();
      $vids.forEach(function (v) { v.style.display = 'none'; try { v.pause(); } catch (e) {} });
      if ($alt) $alt.style.display = 'none';
      $img.style.display = '';        /* always re-show — the release path hid it */
    }

    /* re-assert ownership every poll: the page's async mp4 probe chain
       (loadedmetadata -> display:block) can land AFTER the takeover and
       re-show the video on top of the webp (seen live on 52-17) */
    $vids.forEach(function (v) { if (v.style.display !== 'none') v.style.display = 'none'; });
    if ($alt && $alt.style.display !== 'none') $alt.style.display = 'none';

    var item = itemFor(state);
    if (curItem !== item || curState !== state || $img.getAttribute('src') !== webp) {
      $img.style.display = '';
      $img.setAttribute('src', webp);
    }
    curItem = item;
    curState = state;
  }

  function applyEngine() {
    if (HOST === 'video') applyEngineVideo(); else applyEngineImg();
  }

  function idlePreload() {
    /* fetch the other items on idle so mode switches / overrides are
       instant; desktop-majority audience, per-state lazy load stays the rule */
    var ids = {};
    var p = REGISTRY.pages[PAGE_KEY];
    if (p) {
      if (p.byState) Object.keys(p.byState).forEach(function (k) { ids[p.byState[k]] = 1; });
      if (p.def) ids[p.def] = 1;
    }
    var m = globalOverrides();
    Object.keys(m).forEach(function (k) { if (REGISTRY.items[m[k]]) ids[m[k]] = 1; });
    var files = Object.keys(ids).map(function (id) { return REGISTRY.items[id].file; });
    if (!files.length) return;
    var done = false;
    function go() {
      if (done) return; done = true;
      files.forEach(function (f) {
        var im = new Image();
        im.src = f;
      });
    }
    function whenIdle() {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(go, { timeout: 4000 });
      } else {
        setTimeout(go, 3000);
      }
    }
    /* the duck on screen gets the whole connection first: the others start
       only once it has finished (or failed) */
    if (enabled && $img && !$img.complete) {
      var mainDone = function () {
        $img.removeEventListener('load', mainDone);
        $img.removeEventListener('error', mainDone);
        whenIdle();
      };
      $img.addEventListener('load', mainDone);
      $img.addEventListener('error', mainDone);
    } else {
      whenIdle();
    }
  }

  /* ────────────────────────── public ─────────────────────────────── */

  window.TTMascot = {
    REGISTRY: REGISTRY,

    /* pageKey: 'index' | '52-17' | 'flowtime' | 'custom-timer'
       opts.host: 'img' (default, index) | 'video' (sub-page <video> mascots)
       opts.imgSelector: mascot img selector (img host; default '#tomato-cartoon')
       opts.videoSelector: mascot video selector, string or array (video host)
       opts.altSelector: SVG fallback img beside the video (52-17: '#tomato')
       video host REQUIRES the page to expose window.__ttMascot.state/repaint */
    init: function (pageKey, opts) {
      opts = opts || {};
      PAGE_KEY = pageKey;
      HOST = opts.host === 'video' ? 'video' : 'img';
      KEEPBOX = !!opts.keepBox;
      bridge = window.__ttMascot || null;

      if (HOST === 'video') {
        var qs = opts.videoSelector || [];
        if (typeof qs === 'string') qs = [qs];
        $vids = qs.map(function (q) { return document.querySelector(q); }).filter(Boolean);
        $alt = opts.altSelector ? document.querySelector(opts.altSelector) : null;
        if (!$vids.length || !bridge || !REGISTRY.pages[pageKey]) return; /* page didn't wire → stay off */
      } else {
        $img = document.querySelector(opts.imgSelector || '#tomato-cartoon');
        if (!$img) return;
      }

      applyEngine();
      idlePreload();

      /* poll covers mode clicks + theme toggle + cross-tab theme change;
         cheap (500ms, no DOM writes unless something changed) */
      pollTimer = setInterval(applyEngine, 500);

      /* theme toggles are instant feedback — don't wait for the poll.
         (jQuery .trigger('change') on the hidden checkbox is NOT a real DOM
         event, so watch the html/body class instead.) */
      if (window.MutationObserver) {
        new MutationObserver(function () { applyEngine(); })
          .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        new MutationObserver(function () { applyEngine(); })
          .observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }

      window.addEventListener('storage', function (e) {
        if (e.key === MASCOT_KEY) applyEngine();
        if (e.key === (window.TTCustomTheme && window.TTCustomTheme.CUSTOM_KEY)) applyEngine();
      });

      if (HOST === 'video') {
        window.addEventListener('resize', function () { if (enabled) measureHost(); });
      }

      /* Clicking the mascot opens the Mascot selector in a BACKGROUND tab so
         the running timer is never interrupted. Wired on the live mascot
         elements (engine img / page video / SVG fallback) — a released
         state (e.g. 52-17 break video) keeps its listener. No visual hint,
         per Andy: the announcement banner points people here. */
      if (!/[?&]embed=1/.test(location.search)) {
        var selUrl = '/themes/?tab=mascot';
        var openSel = function (ev) {
          if (ev) { ev.preventDefault(); ev.stopPropagation(); }
          try { if (window.TTEvent) window.TTEvent('mascot_opened', {
            tool: 'mascot_click', source: 'timer_mascot'
          }); } catch (e) {}
          var w = window.open(selUrl, '_blank');
          if (w) { try { w.blur(); } catch (e) {} window.focus(); }
          else { location.href = selUrl; }  /* popup-blocked fallback */
        };
        [$img].concat($vids, [$alt]).forEach(function (el) {
          if (el) el.addEventListener('click', openSel);
        });
      }
    },

    /* data for the Mascot selector tab: {items:{id:{label,file,thumb}}, pages:{key:{label,...}}} */
    availability: function () {
      return REGISTRY;
    },

    /* default item id for a page (used by the tab's "Default" row + preview).
       Accepts 'index' or a state key like 'index.short'. */
    defaultItemId: function (pageKey) {
      var dot = pageKey.lastIndexOf('.');
      if (dot > 0) {
        var pk = pageKey.slice(0, dot), st = pageKey.slice(dot + 1);
        var ps = REGISTRY.pages[pk];
        if (ps && ps.byState) return ps.byState[st] || ps.byState.work;
      }
      var p = REGISTRY.pages[pageKey];
      if (!p) return null;
      return p.byState ? p.byState.work : p.def;
    }
  };
})();
