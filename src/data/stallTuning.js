// All the numbers that decide how the stall feels. Tune these from playtest notes.

export const TUNING = {
  // Day pacing
  // Chill pacing (playtest 2026-10-23): ~3 real minutes, then closing time waits for the
  // customers already at the counter (closingGraceMs at most).
  dayMs: 120_000, // 2 real minutes, 7am -> 7pm
  closingGraceMs: 90_000, // after 7pm everyone already here still gets served, this long at most...
  closingGracePerQueuedMs: 15_000, // ...plus this per person still in line at 7pm
  firstSpawnMs: 1800, // the first customer walks in as the shutter goes up
  lastSpawnBeforeEndMs: 18_000,
  spawnJitter: 0.35, // each arrival lands within +-35% of its even share of the day
  queueRetryMs: 3000, // queue full: try that arrival again this much later
  rushGapMs: 2500, // walk-ins come in little rushes of 1-3, this far apart (queue.js bunch)
  rushGapHardMs: 1800, // ...from Day 4, closer together, and up to 4 at once (systems/difficulty.js)
  emptyClockSpeed: 4, // nobody at the stall: the clock runs this much faster (no dead air)...
  emptyWaitMs: 3000, // ...once it has been empty this long (round 5: one cup jumped 2:45 to 4pm)
  emptyCloseSpeed: 15, // ...and nobody left to come today: this fast, on to 7pm
  comeBackMs: 20_000, // a walk-in who just left isn't the next one in again for this long
  regularVariety: 0.25, // chance a regular orders something other than their usual

  // Fame (名气, 0-300) decides how many arrivals a day brings (a group counts as one), and the month's ending.
  // Tuned so the Empire takes the month (round 6: Fame 70 came on Day 7): tests/monthCurve.test.js.
  fameStart: 10,
  fameMax: 300,
  empireFame: 220, // finish the month here: the Empire ending and a second stall
  ourStallFame: 80,
  fameDelta: { perfect: 0.1, close: 0.05, oops: -0.1, timeout: -0.5 },
  fameForStars: [0, 2, 4, 4], // the day-end bonus for 1 / 2 / 3 stars (a day's work counts, even a rough one)
  closePay: 0.6, // a close cup pays this share of the price (a wrong drink pays nothing)
  streakTipStep: 10, // cents: each perfect cup in a row adds this to the tip...
  streakTipMax: 30, // ...up to this
  comboEvery: 5, // every 5th perfect in a row...
  comboBonus: 50, // ...pays this bonus (cents) with a big COMBO pop
  // Few customers at first; upgrades make you faster before the crowd grows.
  customersMin: 8,
  customersMax: 15,
  famePerExtraCustomer: 20, // 8 + floor((fame - 10)/20): fame 10 -> 8, 50 -> 10, 90 -> 12, 150+ -> 15

  // Walking in from the street opening on the left, and the queue by the rope posts.
  queueMax: 3,
  walkSpeed: 70, // logical px per second
  walkFarScale: 0.62, // size at the door (far away) vs 1 at the counter
  patienceScale: 1.9, // customer.patience (seconds) x this: chill, but a long wait shows (round 3: 2.2 had no tension)
  patienceScaleHard: 1.45, // ...easing down to this by Day 10 (round 5: after Day 1 nobody's patience dropped below 76%)
  groupCupBonusMs: 8000, // patience given back after each cup of a group order

  // Pour speeds, in "units per second" while holding a tool over a cup.
  // 1.0 = a full cup of base / a normal amount of sugar or milk.
  pourPerSec: { kopi: 0.9, teh: 0.9, milo: 0.9, horlicks: 0.9, sugar: 1.0, gula: 0.8, condensed: 1.0, evap: 1.0, water: 0.9 },

  stirWigglesNeeded: 6,
  tarikPullsNeeded: 4, // up-and-down pulls of the tarik mugs until it's frothy
  autoTarikMs: 1600, // dropping the mugs on a cup pulls it by itself in this long
  autoStirMs: 1000, // dropping the spoon on a cup stirs it in this long
  dialSweepMs: 1400, // Sugar Scoop / Milk Pump / gula: the timing dial's needle crosses the bar in this long
  minDose: 0.3, // a sugar / milk drag let go over a cup before it poured still adds this much (SIEW DAI)
  tarik: { riseMs: 900, band: [0.6, 1], good: 0.34, half: 0.17 }, // the pull: hold to lift, let go in the band (systems/tarik.js)
  tarikMasterTip: 10, // cents for a teh tarik pulled three times in the green
  iceVolume: 0.25, // ice raises the level: peng = pour to the ¾ line, then ice
  // The Sifu pour (round 6: every pour solved in about 10 cups): optional, a perfect cup landed in the middle of its zones.
  hugeHeapTip: 20, // cents: a HUGE powder mountain on a Dinosaur (cup.heap 3+)
  sifu: { fromDay: 3, tip: 20, fill: 0.05, dose: 0.1 }, // tip in cents; fill / dose = how far from the middle still counts
};

// Amount zones (shared by the meters and the grading).
// The pour bar draws exactly these zones and gradeCup judges exactly these, with no gaps,
// so "the marker is in NORMAL" always means NORMAL. Each zone is [from, to).
export const ZONES = {
  // Sweetness: sugar for O and C drinks; for Kopi / Teh the condensed milk IS the sweetener.
  sugar: { none: [0, 0.19], less: [0.19, 0.675], normal: [0.675, 1.1], more: [1.1, 1.45], tooMuch: 1.45 },
  milk: { none: [0, 0.415], normal: [0.415, 1.175], tooMuch: 1.175 },
  // FULL for hot drinks; peng = pour into the ¾ zone, the ice adds iceVolume (0.25) into FULL
  fill: { peng: [0.55, 0.8], good: [0.8, 1.08], spill: 1.12 },
  trace: 0.08, // less than this of milk / sugar counts as "none added"
  // Strength = hot water's share of the drink (before ice). Gao: no water. Normal: a splash is fine.
  // Poh: pot to about half, hot water to FULL.
  water: { gao: 0.08, poh: [0.28, 0.65] },
  pohPot: [0.35, 0.65], // where the pot should stop for a poh drink
};

// Liquid colours (for drawing cups): base colours, lightened by milk.
export const LIQUID = {
  kopi: 0x3b2416,
  teh: 0x9a4a1e,
  milo: 0x5a3a28,
  horlicks: 0xd6bc93,
  cham: 0x6a3a1e, // kopi + teh mixed by accident
  condensed: 0xf3e2c0,
  evap: 0xf7efe2,
  gula: 0x5c3216, // gula melaka (palm sugar syrup)
};
