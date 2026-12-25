// The opening cutscene, the month's prologue: plays once, the first time a new month starts
// (scenes/OpeningScene.js). Panels play in order; each line is one tap.
// Plan + art: docs/specs/opening-and-art-plan.md §1. Story: docs/story/month-1.md (Prologue).
//   bg      background key (public/bg/<key>.webp, loaded by the scene)
//   title   optional episode-style title card before the panel { ep, zh, en }
//   lines   one per tap: a string is narration; { who, text } a spoken line (who: 'kid' = little
//           Jun / Mei, 'uncleTan' = heard, never seen: he must stay a secret until Day 28);
//           { chat: 'them' | 'me', text } a message on the phone
//   phone   true = a phone is held up in this panel (chat lines appear on it)
//   owner   true = the player's owner walks in
//   day     optional big caption with the last line
// Line text: {name} = Jun / Mei, {owner} = Ah Boy / Ah Girl.
// Ten taps from the title to the stall (the owner, 2026-12-25; it was 18): tests/opening.test.js holds it there.
export const OPENING = [
  {
    bg: 'openingDawn',
    title: { ep: '序章 · Prologue', zh: '一个月的约定', en: 'One Month to Try' },
    lines: ['Every estate has one: a corner kopitiam, and an uncle who knows your order before you say it.'],
  },
  {
    bg: 'openingFlashback',
    lines: [
      'Twenty years ago. {name} grew up at this back table: homework, kaya toast, and Uncle Tan\'s teh.',
      { who: 'kid', text: 'Uncle Tan! One day I also want my own kopi stall. Like you!' },
      { who: 'uncleTan', text: 'Wah, big dream. Can lah. But study hard first, {owner}.' },
    ],
  },
  {
    bg: 'openingOffice',
    lines: ['Years later: an office job. The kopi there tasted like sadness. Then, one night, a message.'],
  },
  {
    bg: 'openingOffice',
    phone: true,
    lines: [
      { chat: 'them', text: '{owner}, Uncle retire liao. Knee pain, cannot stand whole day already.' },
      { chat: 'them', text: 'You still want your own stall? Come try one month lah. 30 days, then you decide.' },
      { chat: 'me', text: 'Uncle… OK! I try!' },
      { chat: 'them', text: 'Good. Tomorrow 6am. Must feed Oyen ah, the stall cat. Orange one. He come with the stall.' },
    ],
  },
  {
    bg: 'openingSunrise',
    owner: true,
    day: 'Day 1 · 开档',
    lines: ['Next morning, 5:58am. {name} rolls up the shutter. One month. Thirty days.'],
  },
];

// What Skip shows instead of the panels: the one thing you need to know before Day 1.
export const OPENING_SUMMARY = 'Uncle Tan, who made your teh when you were small, has retired. He gave you his kopi stall for one month: 30 days, then you decide. And there is a stall cat called Oyen.';
