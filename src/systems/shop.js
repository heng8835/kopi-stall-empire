// Night-shop rules: what can be bought, buying, and what everything owned adds up to. Pure.
import { SHOP } from '../data/shop.js';
import { formatMoney, cupPay } from './economy.js';
import { parseOrder } from './order.js';

export const itemById = (id) => SHOP.find((i) => i.id === id) ?? null;

// 'owned' | 'soon' | 'gift' | 'fame' (not famous enough yet) | 'money' (can't afford) | 'buy'
// (soon = not in stock yet: item.soon, or its fromDay hasn't come; run.day = the day it would be used)
export function shopState(item, run) {
  if (run.owned?.includes(item.id)) return 'owned';
  if (item.soon || (item.fromDay && (run.day ?? 1) < item.fromDay)) return 'soon';
  if (item.gift) return 'gift';
  if (run.fame < item.tier) return 'fame';
  if (run.money < item.price) return 'money';
  return 'buy';
}

// What the new drink earns, for a machine's card: "Teh tarik: about $2.35 a cup" (null for the rest).
// Round 6: machines showed no prices, so nothing could be worked out before buying.
export const samplePay = (item) => (item.sample ? `${item.sample}: about ${formatMoney(cupPay(parseOrder(item.sample)))} a cup` : null);

// Switch a tool on or off (round 6: Long-Spout changed hold times with no way back).
export const toggleTool = (run, id) => ({ ...run, off: run.off?.includes(id) ? run.off.filter((x) => x !== id) : [...(run.off ?? []), id] });

// Buy an item: a new run with the money spent and the item owned (machines get a recipe
// card next morning). Returns null if it can't be bought.
export function buy(run, item) {
  if (shopState(item, run) !== 'buy') return null;
  return {
    ...run,
    money: run.money - item.price,
    owned: [...(run.owned ?? []), item.id],
    newItems: item.unlocks ? [...(run.newItems ?? []), item.id] : run.newItems ?? [],
    bought: [...(run.bought ?? []), item.id], // shown off at the stall next morning ("New at your stall!")
  };
}

// A story gift (Uncle Tan's towel): owned without paying.
export const gift = (run, id) => (run.owned?.includes(id) ? run : { ...run, owned: [...(run.owned ?? []), id] });

// Everything owned, added up into one set of modifiers for the stall.
export function perks(owned = [], off = []) {
  const p = {
    pourMult: 1, stirMs: null, sugarScoop: false, milkPump: false, marked: false, autoCup: false, towel: false,
    plates: 3, tables: 1,
    patienceMult: 1, famePerDay: 0, hotTip: 0, icedTip: 0, tipMult: 1, queueBonus: 0, menuBoard: false, extraCustomers: 0,
    features: [],
  };
  for (const id of owned) {
    const item = itemById(id);
    if (!item || off.includes(id)) continue; // a tool switched off in the shop
    const e = item.effect ?? {};
    if (e.pourMult) p.pourMult *= e.pourMult;
    if (e.patienceMult) p.patienceMult *= e.patienceMult;
    if (e.tipMult) p.tipMult *= e.tipMult;
    if (e.stirMs) p.stirMs = Math.min(p.stirMs ?? Infinity, e.stirMs);
    for (const k of ['famePerDay', 'hotTip', 'icedTip', 'queueBonus', 'extraCustomers']) p[k] += e[k] ?? 0;
    if (e.plates) p.plates = Math.max(p.plates, e.plates);
    if (e.tables) p.tables = Math.max(p.tables, e.tables);
    for (const k of ['sugarScoop', 'milkPump', 'marked', 'autoCup', 'towel', 'menuBoard']) p[k] ||= !!e[k];
    p.features.push(...(item.unlocks ?? []));
  }
  p.famePerDay = Math.round(p.famePerDay * 100) / 100;
  return p;
}

// The next thing to save up for (the day-end card and the night shop show it): the cheapest machine
// (a new drink) the player is famous enough for, else the cheapest anything. { item, short } with
// short = cents still to go (0 = can buy tonight), or { tier, unlocks } when everything in reach is owned.
const WISH_SHORT = 300; // cents
export function nextGoal(run) {
  const open = SHOP.filter((i) => !i.gift && !i.soon && !(i.fromDay && (run.day ?? 1) < i.fromDay) && !run.owned?.includes(i.id));
  const reach = open.filter((i) => run.fame >= i.tier);
  const cheapest = (list) => list.reduce((a, b) => (b.price < a.price ? b : a));
  const machines = reach.filter((i) => i.aisle === 'machine');
  // the fun things on the counter (item.wish), bought tonight or a few dollars away: say those first
  // (kid playtest 2026-12-25: 55 cents short of the cat bed, and the card said "Tissue Packets")
  const wishes = reach.filter((i) => i.wish && i.price - run.money <= WISH_SHORT);
  if (wishes.length) {
    const item = wishes.reduce((a, b) => (b.price > a.price ? b : a));
    return { item, short: Math.max(0, item.price - run.money) };
  }
  if (reach.length) {
    const item = cheapest(machines.length ? machines : reach);
    // something you can buy tonight beats a machine you can't afford yet (round 5: night 1 looked empty)
    const now = reach.filter((i) => i.price <= run.money);
    if (item.price > run.money && now.length) return { item: cheapest(now), short: 0 };
    return { item, short: Math.max(0, item.price - run.money) };
  }
  const later = open.filter((i) => i.tier > run.fame);
  if (!later.length) return null;
  const tier = Math.min(...later.map((i) => i.tier));
  return { tier, unlocks: later.filter((i) => i.tier === tier).length };
}

// The aisle the night shop opens on: the one with the cheapest thing you can buy tonight (else machines).
export function openingAisle(run) {
  const goal = nextGoal(run)?.item;
  if (goal?.wish) return goal.aisle; // the hint points at it: show it
  const now = SHOP.filter((i) => shopState(i, run) === 'buy').sort((a, b) => a.price - b.price);
  return now[0]?.aisle ?? 'machine';
}

// nextGoal as one line for the day-end card and the night shop.
export function goalText(goal) {
  if (!goal) return null;
  if (goal.tier) return `Fame 名气 ${goal.tier} unlocks ${goal.unlocks} more in the shop`;
  const { item, short } = goal;
  return short ? `Next: ${item.name} ${formatMoney(item.price)}, ${formatMoney(short)} to go` : `You can buy ${item.name.includes("'s ") ? '' : 'the '}${item.name} tonight!`;
}
