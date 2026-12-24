import { describe, it, expect } from 'vitest';
import { recipeHint } from '../src/systems/hints.js';
import { parseOrder } from '../src/systems/order.js';

const h = (o) => recipeHint(parseOrder(o));

describe('recipe hints under orders', () => {
  it('spells out each order in pour-bar words', () => {
    expect(h('Kopi O kosong')).toBe('Kopi FULL · no milk · no sugar');
    expect(h('Kopi')).toBe('Kopi FULL · condensed NORMAL · stir');
    expect(h('Teh siew dai')).toBe('Teh FULL · condensed SIEW DAI · stir');
    expect(h('Kopi O')).toBe('Kopi FULL · sugar NORMAL · no milk · stir');
    expect(h('Teh C siew dai peng')).toBe('Teh ¾ · evap C · sugar SIEW DAI · stir · ice');
    expect(h('Kopi C kosong')).toBe('Kopi FULL · evap C · no sugar · stir');
    expect(h('Kopi ga dai')).toBe('Kopi FULL · condensed GA DAI · stir');
  });

  it('Milo drinks', () => {
    expect(h('Milo')).toBe('Milo FULL');
    expect(h('Milo peng')).toBe('Milo ¾ · ice');
    expect(h('Milo Dinosaur')).toBe('Milo ¾ · ice · powder on top');
    expect(h('Horlicks peng')).toBe('Horlicks ¾ · ice');
    expect(h('Cham O')).toBe('Kopi + teh FULL · sugar NORMAL · no milk · stir');
  });
});

import { nextStep } from '../src/systems/hints.js';
import { newCup, pour, addIce, stirStep } from '../src/systems/cup.js';
import { TUNING } from '../src/data/stallTuning.js';

const hold = (ing, amt) => (amt * 1000) / TUNING.pourPerSec[ing];
const step = (cup, order) => nextStep(cup, parseOrder(order), 'Aunty Lim').text;

describe('the coach (next step)', () => {
  it('walks through a Teh siew dai', () => {
    const cup = newCup();
    expect(step(cup, 'Teh siew dai')).toBe('Hold the teh pot over the cup till FULL'); // teh first, then the milk (the owner, 2026-11-09)
    pour(cup, 'teh', hold('teh', 0.95));
    expect(step(cup, 'Teh siew dai')).toBe("Condensed milk till SIEW DAI (it's the sweetness)");
    pour(cup, 'condensed', hold('condensed', 0.45));
    expect(step(cup, 'Teh siew dai')).toBe('Drop the spoon on the cup to stir');
    for (let i = 0; i < 6; i++) stirStep(cup);
    expect(step(cup, 'Teh siew dai')).toBe('Done! Slide it up to Aunty Lim');
  });

  it('Kopi O kosong is just the pot', () => {
    const cup = pour(newCup(), 'kopi', hold('kopi', 0.95));
    expect(step(cup, 'Kopi O kosong')).toBe('Done! Slide it up to Aunty Lim');
  });

  it('peng: ¾ then ice; too full says bin it', () => {
    const cup = pour(newCup(), 'kopi', hold('kopi', 0.7));
    pour(cup, 'condensed', hold('condensed', 0.9));
    for (let i = 0; i < 6; i++) stirStep(cup);
    expect(step(cup, 'Kopi peng')).toBe('Drop the ice in (it tops up to FULL)');
    addIce(cup);
    expect(step(cup, 'Kopi peng')).toBe('Done! Slide it up to Aunty Lim');
    expect(nextStep(pour(newCup(), 'kopi', hold('kopi', 0.95)), parseOrder('Kopi peng'), 'X').bin).toBe(true);
  });

  it('a half-made cup is never past saving, so its label stays with its customer', () => {
    const spec = parseOrder('Kopi peng tapau');
    const cup = newCup();
    const going = () => expect(nextStep(cup, spec, 'Rider').bin).toBeFalsy();
    pour(cup, 'kopi', hold('kopi', 0.69));
    going();
    pour(cup, 'condensed', hold('condensed', 0.89));
    going();
    for (let i = 0; i < 6; i++) stirStep(cup);
    going();
    addIce(cup);
    going();
    // but a finished Kopi O for a Kopi customer is
    const wrong = pour(pour(newCup(), 'kopi', hold('kopi', 0.95)), 'sugar', hold('sugar', 0.89));
    expect(nextStep(wrong, parseOrder('Kopi'), 'Uncle').bin).toBe(true);
  });

  it('C drinks: evap then sugar; wrong milk says bin it', () => {
    const cup = pour(newCup(), 'kopi', hold('kopi', 0.95));
    expect(step(cup, 'Kopi C')).toBe('Evap milk till C · NORMAL');
    pour(cup, 'evap', hold('evap', 0.9));
    expect(step(cup, 'Kopi C')).toBe('Sugar till NORMAL');
    expect(nextStep(pour(pour(newCup(), 'kopi', hold('kopi', 0.95)), 'condensed', 500), parseOrder('Kopi C'), 'X').bin).toBe(true);
  });

  it('milk first still works: the coach says the pot goes on top', () => {
    const cup = pour(newCup(), 'condensed', hold('condensed', 0.45));
    expect(step(cup, 'Teh siew dai')).toBe('Milk in first also can! Now the teh pot till FULL');
  });

  it('cham: kopi, then teh, then the milk', () => {
    const cup = newCup();
    expect(step(cup, 'Cham')).toBe('Cham: kopi pot first, about half the cup');
    pour(cup, 'kopi', hold('kopi', 0.5));
    expect(step(cup, 'Cham')).toBe('Now the teh pot on top, till FULL');
    pour(cup, 'teh', hold('teh', 0.45));
    expect(step(cup, 'Cham')).toMatch(/^Condensed milk till/);
  });
});

describe('sugar first (the uncles\' way)', () => {
  it('sugar before the pot is fine: the coach says pour on top, and it grades perfect', async () => {
    const { gradeCup, formatCup } = await import('../src/systems/cup.js');
    const cup = pour(newCup(), 'sugar', hold('sugar', 0.85));
    expect(step(cup, 'Kopi O')).toBe('Sugar in first also can! Now the kopi pot till FULL');
    expect(formatCup(cup)).toBe('sugar so far');
    pour(cup, 'kopi', hold('kopi', 0.95));
    expect(step(cup, 'Kopi O')).toBe('Drop the spoon on the cup to stir');
    for (let i = 0; i < 6; i++) stirStep(cup);
    expect(gradeCup(cup, parseOrder('Kopi O')).tier).toBe('perfect');
  });
});

describe('Done only for a cup that grades well (round 5)', () => {
  it('a Kopi gu you sweetened with sugar instead of condensed is never "Done"', async () => {
    const { addExtra } = await import('../src/systems/cup.js');
    const cup = pour(newCup(), 'kopi', hold('kopi', 0.95));
    pour(cup, 'sugar', hold('sugar', 0.85));
    addExtra(cup, 'butter');
    for (let i = 0; i < 6; i++) stirStep(cup);
    expect(step(cup, 'Kopi gu you')).not.toMatch(/^Done/);
  });
});
