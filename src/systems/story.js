import { TUNING } from '../data/stallTuning.js';
// The month's story calendar: which episode plays when, which lines show, and what a choice
// changes. Pure rules; the episodes themselves are data in src/data/events.js and the
// overlay that plays them is scenes/DramaScene.js.

export const eventsFor = (events, day, when) => events.filter((e) => e.day === day && e.when === when);

// A beat's `if` is a flag name or a list of names (any one is enough).
export function shows(beat, flags) {
  if (!beat.if) return true;
  const set = flags instanceof Set ? flags : new Set(flags);
  return [].concat(beat.if).some((f) => set.has(f));
}

export const visibleBeats = (beats = [], flags = []) => beats.filter((b) => shows(b, flags));

// Who isn't on screen: at first everyone who has an `enter` line somewhere in the episode...
export function offstageAtStart(ep) {
  const options = ep.choice?.options ?? [];
  const beats = [ep.prelude, ep.beats, ...options.map((o) => o.beats), ep.after, ...(ep.endings ?? []).map((e) => e.beats), ep.epilogue].flatMap((b) => b ?? []);
  return new Set(beats.flatMap((b) => b.enter ?? []));
}

// ...then each line brings people in (`enter`) or takes them away (`leave`).
export function offstageAfter(off, beat) {
  const next = new Set(off);
  for (const who of beat.enter ?? []) next.delete(who);
  for (const who of beat.leave ?? []) next.add(who);
  return next;
}

// Apply a choice to { flags, fame, money } and return the new state (fame clamped to 0-fameMax).
export function applyChoice(state, option) {
  return {
    flags: [...new Set([...state.flags, ...(option.flags ?? [])])],
    fame: Math.max(0, Math.min(TUNING.fameMax, state.fame + (option.fame ?? 0))),
    money: state.money + (option.money ?? 0),
  };
}

// The finale's ending for this fame: the first band whose `min` the fame reaches (highest first).
export function endingFor(endings = [], fame) {
  return [...endings].sort((a, b) => b.min - a.min).find((e) => fame >= e.min) ?? null;
}

const WHEN = { start: 0, mid: 1, end: 2 };
const later = (a, b) => a.day > b.day || (a.day === b.day && WHEN[a.when] > WHEN[b.when]);

// The 下集 sting after an episode's last part shows only the next episode's number and title, so
// nothing is given away early. null = more of this episode is still to come, or nothing follows.
export function nextEpisode(events, ep) {
  if (events.some((e) => e.ep === ep.ep && later(e, ep))) return null;
  return events.filter((e) => e.ep > ep.ep).sort((a, b) => a.ep - b.ep || (later(a, b) ? 1 : -1))[0] ?? null;
}

// Episodes today that never got their quiet moment, to play at closing before tonight's: a guest who never reached
// the counter, then any morning or midday one still waiting (a busy day skipped EP4 in the 30-day run, 2026-12-24).
export function storiesOwed(events, day, done, guest = null) {
  const missed = ['start', 'mid']
    .filter((when) => !done.has(when))
    .flatMap((when) => eventsFor(events, day, when).slice(0, 1))
    .map((ep) => (ep.prelude ? { ...ep, beats: [...ep.prelude, ...ep.beats], prelude: undefined } : ep));
  return [...(guest ? [guest] : []), ...missed];
}

// Fill {owner}, {rating}, ... in a line.
export const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));

// Every beat an episode can show, in order: lines, the chosen option's reply, the lines after,
// the ending for this fame. Used by the overlay and the data tests.
export function scriptFor(ep, { flags = [], fame = 0, option = null }) {
  const out = [...visibleBeats(ep.prelude, flags), ...visibleBeats(ep.beats, flags)];
  if (option) out.push(...visibleBeats(option.beats, flags));
  out.push(...visibleBeats(ep.after, flags));
  const ending = endingFor(ep.endings, fame);
  if (ending) out.push(...visibleBeats(ending.beats, flags));
  out.push(...visibleBeats(ep.epilogue, flags));
  return out;
}
