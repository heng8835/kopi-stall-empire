import { describe, it, expect } from 'vitest';
import { eventsFor, storiesOwed, visibleBeats, applyChoice, endingFor, fill, scriptFor, offstageAtStart, offstageAfter } from '../src/systems/story.js';
import { EVENTS, CAST } from '../src/data/events.js';

const events = [
  { id: 'a', day: 1, when: 'start' },
  { id: 'b', day: 1, when: 'end' },
  { id: 'c', day: 3, when: 'mid' },
];

describe('story', () => {
  it('finds the episode for a day and moment', () => {
    expect(eventsFor(events, 1, 'end').map((e) => e.id)).toEqual(['b']);
    expect(eventsFor(events, 2, 'mid')).toEqual([]);
  });

  it('a story the day was too busy for still plays at closing', () => {
    expect(storiesOwed(events, 3, new Set()).map((e) => e.id)).toEqual(['c']);
    expect(storiesOwed(events, 3, new Set(['mid']))).toEqual([]);
    expect(storiesOwed(events, 3, new Set(['mid']), { id: 'guest' }).map((e) => e.id)).toEqual(['guest']); // came in, never served
    expect(storiesOwed(events, 1, new Set(['start']))).toEqual([]); // tonight's own story isn't owed
    const guest = [{ id: 'g', day: 2, when: 'mid', prelude: [{ text: '1' }], beats: [{ text: '2' }] }];
    expect(storiesOwed(guest, 2, new Set())[0].beats.map((b) => b.text)).toEqual(['1', '2']);
  });

  it('shows [if] lines only when a flag is set', () => {
    const beats = [{ text: 'all' }, { text: 'owe', if: 'kidsOwe' }, { text: 'either', if: ['kidsOwe', 'kidsFree'] }];
    expect(visibleBeats(beats, []).map((b) => b.text)).toEqual(['all']);
    expect(visibleBeats(beats, ['kidsFree']).map((b) => b.text)).toEqual(['all', 'either']);
    expect(visibleBeats(beats, new Set(['kidsOwe'])).map((b) => b.text)).toEqual(['all', 'owe', 'either']);
  });

  it('a choice sets flags and changes fame and money', () => {
    const s = applyChoice({ flags: ['humble'], fame: 298, money: 1000 }, { flags: ['kidsFree', 'humble'], fame: 3, money: -980 });
    expect(s).toEqual({ flags: ['humble', 'kidsFree'], fame: 300, money: 20 });
  });

  it('picks the ending by fame band', () => {
    const endings = [{ id: 'low', min: 0 }, { id: 'top', min: 70 }, { id: 'mid', min: 40 }];
    expect(endingFor(endings, 85).id).toBe('top');
    expect(endingFor(endings, 70).id).toBe('top');
    expect(endingFor(endings, 69.9).id).toBe('mid');
    expect(endingFor(endings, 12).id).toBe('low');
  });

  it('fills placeholders', () => expect(fill('{owner}, {rating}/10 {x}', { owner: 'Ah Girl', rating: 6 })).toBe('Ah Girl, 6/10 {x}'));

  it('builds the full script for a choice and fame', () => {
    const ep = {
      beats: [{ text: '1' }],
      after: [{ text: '3' }, { text: 'x', if: 'nope' }],
      endings: [{ min: 0, beats: [{ text: 'end' }] }],
      epilogue: [{ text: 'epi', if: 'cupid' }],
    };
    const option = { beats: [{ text: '2' }] };
    expect(scriptFor(ep, { flags: ['cupid'], fame: 50, option }).map((b) => b.text)).toEqual(['1', '2', '3', 'end', 'epi']);
  });
});

describe('下集 teaser', () => {
  it('shows only the next episode, after the last part of this one', async () => {
    const { nextEpisode } = await import('../src/systems/story.js');
    const { EVENTS } = await import('../src/data/events.js');
    const byId = (id) => EVENTS.find((e) => e.id === id);
    expect(nextEpisode(EVENTS, byId('ep1-note'))).toBe(null); // ep 1 continues at closing
    expect(nextEpisode(EVENTS, byId('ep1-rating')).ep).toBe(2);
    expect(nextEpisode(EVENTS, byId('ep14-father-son')).ep).toBe(15);
    expect(nextEpisode(EVENTS, byId('ep15-the-tin'))).toBe(null);
    expect(EVENTS.filter((e) => e.caption).map((e) => e.ep)).toEqual([15]); // no spoiler captions
  });
});

// Episode 11 said "The uncle is gone" with him still at the counter, and Episode 14 showed Uncle Tan before its reveal
describe('who is on screen in an episode', () => {
  const at = (id, words) => {
    const ep = EVENTS.find((e) => e.id === id);
    let off = offstageAtStart(ep);
    for (const b of [...ep.beats, ...(ep.after ?? [])]) {
      off = offstageAfter(off, b);
      if (b.text.includes(words)) return off;
    }
    throw new Error(`no line "${words}"`);
  };
  it('the rain uncle leaves, and the kids only come in on their line', () => {
    expect([...at('ep11-rain-uncle', 'Sudden storm')].sort()).toEqual(['darren', 'weiLing']);
    expect([...at('ep11-rain-uncle', 'The kids burst in')]).toEqual([]);
    expect([...at('ep11-rain-uncle', 'The uncle is gone')]).toEqual(['rainUncle']);
    expect([...at('ep11-rain-uncle', 'name tag')]).toEqual(['rainUncle']);
  });
  it('keeps late arrivals hidden until their line', () => {
    expect(at('ep14-father-son', '…Pa?').has('uncleTan')).toBe(true);
    expect(at('ep14-father-son', 'all along').has('uncleTan')).toBe(false);
    expect(at('ep12-fire', 'Smoke pours').has('kenneth')).toBe(true);
    expect(at('ep12-fire', 'holding a bucket').has('kenneth')).toBe(false);
    expect(at('ep9-inspection', 'cash drawer').has('darren')).toBe(true);
  });
  it('only names people in the cast', () => {
    for (const ep of EVENTS) {
      const all = [ep.prelude, ep.beats, ...(ep.choice?.options ?? []).map((o) => o.beats), ep.after, ep.epilogue].flatMap((b) => b ?? []);
      for (const who of all.flatMap((b) => [...(b.enter ?? []), ...(b.leave ?? [])])) expect(CAST[who], who).toBeTruthy();
    }
  });
});
