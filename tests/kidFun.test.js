import { describe, it, expect } from 'vitest';
import { newCup, pour, addPowder, stirStep, gradeCup, formatCup, isMystery, isYucky, MAX_HEAP } from '../src/systems/cup.js';
import { parseOrder } from '../src/systems/order.js';
import { TUNING } from '../src/data/stallTuning.js';
import { nextGoal, goalText } from '../src/systems/shop.js';
import { newRun } from '../src/systems/run.js';

// Kid playtest, 2026-12-25 (docs/playtest/2026-12-25-kid.md)
const add = (cup, what, amt) => pour(cup, what, (amt / TUNING.pourPerSec[what]) * 1000);
const cham = (third) => {
  const cup = newCup();
  add(cup, 'kopi', third ? 0.32 : 0.48);
  add(cup, 'teh', third ? 0.32 : 0.48);
  if (third) add(cup, third, 0.32);
  return cup;
};

describe('the powder mountain', () => {
  it('grows with every shake, up to the avalanche, and is right for a Dinosaur at any size', () => {
    const cup = newCup();
    addPowder(cup);
    expect(cup).toMatchObject({ powder: true, heap: 1 });
    const small = gradeCup({ ...cup }, parseOrder('Milo Dinosaur')).reasons;
    for (let i = 0; i < 9; i++) addPowder(cup);
    expect(cup.heap).toBe(MAX_HEAP);
    expect(gradeCup(cup, parseOrder('Milo Dinosaur')).reasons).toEqual(small);
  });
});

describe('the mystery drink', () => {
  it('kopi + teh + Milo is never a Cham', () => {
    const cup = cham('milo');
    expect(isMystery(cup)).toBe(true);
    expect(isYucky(cup)).toBe(true);
    expect(formatCup(cup)).toBe('Longkang Special');
    const g = gradeCup(cup, parseOrder('Cham O kosong'));
    expect(g.tier).toBe('oops');
    expect(g.reasons).toContain('a mystery mix');
  });
  it('a real Cham still is one', () => {
    const cup = cham();
    expect(isMystery(cup)).toBe(false);
    expect(gradeCup(cup, parseOrder('Cham O kosong')).tier).toBe('perfect');
  });
  it('far too sweet is yucky, a normal cup is not', () => {
    const cup = newCup();
    add(cup, 'teh', 0.95);
    add(cup, 'condensed', 1);
    for (let i = 0; i < TUNING.stirWigglesNeeded; i++) stirStep(cup);
    expect(isYucky(cup)).toBe(false);
    add(cup, 'condensed', 4);
    expect(isYucky(cup)).toBe(true);
  });
});

describe('the shop hint', () => {
  const run = (o) => ({ ...newRun(), day: 2, fame: 15, owned: [], ...o });
  it("55 cents short of the cat bed: says so, not the Tissue Packets", () => {
    const g = nextGoal(run({ money: 1445 }));
    expect(g.item.id).toBe('catBed');
    expect(goalText(g)).toContain('$0.55 to go');
  });
  it('once the cat and the bell are bought, back to machines', () => {
    expect(['catBed', 'bell']).not.toContain(nextGoal(run({ money: 500, owned: ['catBed', 'bell'] })).item.id);
  });
});
