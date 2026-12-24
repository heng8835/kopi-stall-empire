// Plays the whole month by hand (dev server only): real presses, drags, holds and taps on the canvas, from the
// title screen to the Day 30 ending, no day jumps. For finding freezes and dead ends and for the real pace of
// fame and money. Reading an order and knowing a recipe come from the game's own data; everything else is touch.
//   await import('/tools/playtest/harness.js'); await pt.start('m1', { fresh: true });
//   const m = await import('/tools/playtest/month.js'); m.run({ sigma: 0.06 });   (runs on by itself)
//   window.__month                { days, shop, stories, problems, done, now }
//   after a reload: pt.start('m1') and m.run(...) again: it carries on from the save
// sigma = how far each pour misses its mark (0.06 = steady hand, 0.12 = beginner). seed = repeatable luck of the bot.
import { demoSteps, MEASURE } from '/src/systems/demo.js';
import { gradeCup } from '/src/systems/cup.js';
import { zoneAt } from '/src/systems/dial.js';
import { EVENTS } from '/src/data/events.js';
import { SHOP } from '/src/data/shop.js';
import { shopState } from '/src/systems/shop.js';
import { TUNING } from '/src/data/stallTuning.js';

const FRAME = 16.7;
const LIFT = 36; // StallScene LIFT
const channel = new MessageChannel();
const breathe = () => new Promise((r) => { channel.port1.onmessage = r; channel.port2.postMessage(0); });

export async function run({ name = 'm1', sigma = 0.06, seed = 7, untilDay = 31, stopAt = Infinity, buyAll = true } = {}) {
  const g = window.__game;
  const KEY = `pt.month.${name}`; // one record per player, so two tabs can run side by side
  const M = (window.__month = JSON.parse(localStorage.getItem(KEY) ?? 'null') ?? { days: [], shop: [], stories: [], problems: [], done: false });
  M.stopped = false;
  M.running = true;
  const keep = () => localStorage.setItem(KEY, JSON.stringify(M));
  const problem = (what, extra = {}) => {
    M.problems.push({ day: window.__stall?.day, clock: window.__stall?.hudDay?.text, what, ...extra });
    keep();
  };
  let s0 = seed * 7919 + M.days.length * 104729;
  const rand = () => ((s0 = (s0 * 1664525 + 1013904223) >>> 0) / 4294967296);
  const gauss = () => Math.sqrt(-2 * Math.log(rand() || 1e-9)) * Math.cos(2 * Math.PI * rand());

  // ---------- hands ----------
  let count = 0;
  async function frames(n) {
    for (let i = 0; i < n; i++) {
      window.__t += FRAME;
      try {
        g.step(window.__t, FRAME);
      } catch (e) {
        problem('ERROR in a frame', { stack: String(e.stack).slice(0, 500) });
        throw e;
      }
      if (++count % 3 === 0) for (let j = 0; j < 6; j++) await Promise.resolve();
      if (count % 60 === 0) await breathe();
    }
  }
  const wait = (sec) => frames(Math.max(1, Math.round((sec * 1000) / FRAME)));
  const mouse = (type, x, y, buttons) => {
    const r = g.canvas.getBoundingClientRect();
    g.canvas.dispatchEvent(new MouseEvent(type, { clientX: r.left + (x / 360) * r.width, clientY: r.top + (y / 640) * r.height, bubbles: true, cancelable: true, button: 0, buttons }));
  };
  async function tap(x, y) {
    await frames(14);
    mouse('mousemove', x, y, 0);
    mouse('mousedown', x, y, 1);
    await frames(4);
    mouse('mouseup', x, y, 0);
    await frames(6);
  }
  // Press, carry, hold while `during` says so, let go.
  async function drag(x1, y1, x2, y2, during = null) {
    await frames(14);
    mouse('mousemove', x1, y1, 0);
    mouse('mousedown', x1, y1, 1);
    await frames(3);
    for (let i = 1; i <= 14; i++) {
      mouse('mousemove', x1 + ((x2 - x1) * i) / 14, y1 + ((y2 - y1) * i) / 14, 1);
      await frames(1);
    }
    for (let i = 0; during && i < 400 && during(); i++) {
      mouse('mousemove', x2, y2 + (i % 2 ? 0.3 : -0.3), 1);
      await frames(1);
    }
    mouse('mouseup', x2, y2, 0);
    await frames(8);
  }

  // ---------- eyes ----------
  const on = (k) => g.scene.isActive(k);
  const stall = () => window.__stall;
  const texts = (scene) => {
    const out = [];
    const walk = (o) => (o.visible && o.alpha > 0 && (o.type === 'Text' && o.text?.trim() && out.push(o.text.replace(/\s+/g, ' ')), (o.list ?? []).forEach(walk)));
    scene.children.list.forEach(walk);
    return out;
  };
  // Buttons on top of a scene: interactive rectangles with their label, topmost first.
  function buttons(scene, minDepth = -1) {
    const all = [];
    const labels = [];
    const walk = (o, dx = 0, dy = 0) => {
      if (!o.visible) return;
      if (o.type === 'Text' && o.text?.trim()) labels.push(o);
      if (o.input?.enabled && o.depth >= minDepth) all.push(o);
      (o.list ?? []).forEach((c) => walk(c));
    };
    scene.children.list.forEach((o) => walk(o));
    return all.map((o) => {
      const b = o.getBounds();
      const label = o.text ?? labels.find((t) => t.depth >= o.depth && b.contains(t.getBounds().centerX, t.getBounds().centerY))?.text ?? '';
      return { o, label: label.replace(/\s+/g, ' '), x: b.centerX, y: b.centerY, w: b.width, h: b.height, depth: o.depth };
    }).filter((b) => b.w < 350).sort((a, b) => b.depth - a.depth);
  }

  // What a finger would land on at a point (topmost first).
  function topAt(x, y) {
    const s = stall();
    const cam = s.cameras.main;
    const r = g.canvas.getBoundingClientRect();
    const p = { x: (x / 360) * g.canvas.width, y: (y / 640) * g.canvas.height };
    const hits = s.input.manager.hitTest({ ...s.input.activePointer, ...p, worldX: x, worldY: y, camera: cam }, s.input._list, cam);
    return s.input.sortGameObjects(hits, s.input.activePointer).slice(0, 3).map((o) => `${o.type}:${o.tool?.id ?? o.text ?? o.name ?? ''}@${o.depth}`);
  }

  // ---------- making drinks ----------
  async function makeCup(slot) {
    const s = stall();
    const cup = slot.cup;
    const { spec, c } = slot.ticket;
    const alive = () => slot.cup === cup && slot.ticket?.c === c && !s.ended && !s.paused && !on('Drama');
    for (const step of demoSteps(spec)) {
      if (step.do === 'cup' || step.do === 'serve') continue;
      if (!alive()) return false;
      const tool = s.tools[{ stir: 'stir', tarik: 'tarik', ice: 'ice', powder: 'powder' }[step.do] ?? step.tool];
      if (!tool) return problem('asked for a drink the stall has no tool for', { order: c.orderText, step: step.do, tool: step.tool }), false;
      const y = 334 + LIFT - tool.tool.h / 2; // the tool floats over the cup
      // picking a half-made cup up again (a card came up): what's in stays in
      const inIt = { ice: cup.ice, powder: cup.powder, stir: cup.stir >= 1, tarik: cup.froth >= 1, drop: cup[step.extra] }[step.do];
      if (inIt || (step.do === 'pour' && MEASURE[step.measure](cup) - (step.measure === 'fill' && cup.ice ? TUNING.iceVolume : 0) >= step.until - 0.05)) continue;
      const from = [tool.x, tool.y];
      const was = JSON.stringify(cup);
      const top = topAt(...from);
      if (step.do === 'pour' && !s.dosed(tool.tool)) {
        // a hand's miss is in time, so quicker pots miss by more
        const speed = ['kopi', 'teh', 'milo', 'horlicks'].includes(step.tool) ? s.perks.pourMult : 1;
        const goal = Math.max(0.05, step.until + gauss() * sigma * speed);
        await drag(...from, slot.x + 6, y, () => alive() && MEASURE[step.measure](cup) < goal);
      } else {
        await drag(...from, slot.x + 6, y);
        if (step.do === 'pour') {
          if (!s.dial) return problem('the dial did not open', { tool: step.tool }), false;
          const want = zoneAt(s.dial.zones, step.until);
          for (let i = 0; i < 600 && s.dial && zoneAt(s.dial.zones, s.dial.value) !== want; i++) await frames(1);
          await frames(Math.round(Math.abs(gauss()) * sigma * 60));
          mouse('mousedown', 180, 440, 1);
          await frames(3);
          mouse('mouseup', 180, 440, 0);
          await frames(4);
        } else if (step.do === 'stir') await wait((s.perks.stirMs ?? TUNING.autoStirMs) / 1000 + 0.1);
        else if (step.do === 'tarik') {
          for (let i = 0; i < 14 && s.tarik; i++) {
            await frames(10);
            mouse('mousedown', 180, 440, 1);
            const ms = 720 + gauss() * sigma * 1500;
            await frames(Math.max(3, Math.round(ms / FRAME)));
            mouse('mouseup', 180, 440, 0);
            await frames(4);
          }
          if (cup.froth < 1) problem('tarik never got frothy');
        }
      }
      if (alive() && JSON.stringify(cup) === was) {
        problem('a step did nothing', { step: step.do, tool: tool.tool.id, order: c.orderText, slot: slot.i, from: from.map(Math.round), home: [tool.home.x, tool.home.y].map(Math.round), top, now: topAt(...from), stirring: !!slot.stirring, held: s.dragging });
      }
    }
    return alive();
  }

  async function serve(slot) {
    const s = stall();
    const c = slot.ticket?.c;
    if (!c || !slot.cup) return;
    const before = c.served;
    const grade = gradeCup(slot.cup, c.spec);
    if (grade.tier === 'oops') return drag(slot.x, 350, s.tools.bin.x, s.tools.bin.y);
    await drag(slot.x, 350, s.centerX(c), 262);
    if (c.served === before && c.state === 'waiting' && !s.paused && slot.cup) {
      M.missed = (M.missed ?? 0) + 1;
      await drag(slot.x, 350, s.centerX(c), 285);
      if (c.served === before && c.state === 'waiting' && slot.cup && !s.paused) problem('a cup would not serve', { who: c.def.name, order: c.orderText, held: c.held, slot: slot.i });
    }
  }

  // ---------- screens ----------
  async function story() {
    const d = g.scene.getScene('Drama');
    const id = d.d.ep.id;
    let rec = M.stories.at(-1);
    if (rec?.id !== id) M.stories.push((rec = { id, day: stall()?.day, fame: Math.round(stall()?.econ.fame), lines: 0 }));
    for (let i = 0; i < 160 && on('Drama') && !d.finished; i++) {
      if (d.waitingChoice) {
        await wait(1.2);
        const opts = d.d.ep.choice.options;
        const pick = Math.floor(rand() * opts.length);
        rec.choice = opts[pick].label;
        await tap(180, 310 + pick * 70 + 29);
        await wait(0.6);
        if (d.waitingChoice && !d.finished) problem('a choice did not answer', { id });
        continue;
      }
      if (d.ending) rec.ending = d.ending.id;
      rec.lines += 1;
      await wait(0.5);
      await tap(180, 215);
    }
    for (let i = 0; i < 40 && on('Drama') && d.finished; i++) await wait(0.1);
    if (on('Drama')) problem('a story did not end', { id, texts: texts(d).slice(0, 6) });
    keep();
  }

  async function shop() {
    const sc = g.scene.getScene('Shop');
    await wait(1.4);
    const day = sc.run.day - 1;
    const bought = [];
    for (const aisle of ['machine', 'comfort', 'decor', 'tool']) {
      const tab = buttons(sc).find((b) => b.label === { machine: 'Machines', comfort: 'Comfort', decor: 'Decor', tool: 'Tools' }[aisle]);
      if (tab) await tap(tab.x, tab.y);
      for (let guard = 0; guard < 12; guard++) {
        // "New stock" and other cards first
        const card = buttons(sc).find((b) => /Let me see|Got it/.test(b.label));
        if (card) { await wait(0.6); await tap(card.x, card.y); await wait(0.4); continue; }
        if (sc.aisle !== aisle) { await tap(tab.x, tab.y); continue; }
        const item = SHOP.filter((i) => i.aisle === aisle && shopState(i, sc.run) === 'buy').sort((a, b) => b.price - a.price)[0];
        if (!item || !buyAll) break;
        const y = () => sc.buttons[item.id].btn.bg.getBounds().centerY;
        for (let k = 0; k < 14 && (y() > 520 || y() < 140); k++) await (y() > 520 ? drag(60, 480, 60, 300) : drag(60, 200, 60, 380));
        const had = sc.run.money;
        await tap(300, y());
        await wait(0.3);
        if (sc.run.money === had) { problem('Buy did nothing', { item: item.id, y: y() }); break; }
        bought.push(item.id);
        await wait(1.6);
      }
    }
    // now and then, a look at the Regulars
    if (day % 5 === 0) {
      const b = buttons(sc).find((x) => /Regulars/.test(x.label));
      await tap(b.x, b.y);
      await wait(0.6);
      if (!on('Regulars')) problem('Regulars did not open');
      else {
        const back = buttons(g.scene.getScene('Regulars')).find((x) => /Back/.test(x.label));
        await tap(back.x, back.y);
        await wait(1);
      }
    }
    M.shop.push({ day, bought, left: sc.run.money, owned: sc.run.owned.length });
    keep();
    const open = buttons(g.scene.getScene('Shop')).find((b) => /Open stall/.test(b.label));
    await tap(open.x, open.y);
    for (let i = 0; i < 40 && on('Shop'); i++) await wait(0.1);
    if (on('Shop')) problem('the shop would not close');
  }

  async function dayEnd() {
    const s = stall();
    for (let i = 0; i < 120 && !on('Drama') && !buttons(s, 60).some((b) => /Night shop|Good night|Month 1 complete/.test(b.label)); i++) await wait(0.25);
    if (on('Drama')) return;
    const b = buttons(s, 60).find((x) => /Night shop|Good night|Month 1 complete/.test(x.label));
    if (!b) return problem('no way out of the day-end card', { texts: texts(s).slice(-14) });
    const e = s.econ;
    const lines = texts(s).filter((t) => /Sales|Fame 名气|Aunty Lim rates/.test(t));
    const n = (type, tier) => s.log.events.filter((x) => x.type === type && (!tier || x.tier === tier)).length;
    M.days.push({
      day: s.day, fame: e.fame, money: e.money, earned: e.earnedToday, tips: e.tipsToday, bonus: e.bonusToday ?? 0,
      cups: n('serve'), perfect: n('serve', 'perfect'), close: n('serve', 'close'), oops: n('serve', 'oops'), left: n('timeout'), sifu: e.sifu ?? 0, combo: e.bestStreak ?? 0,
      goal: s.goal ? !!e.goalDone : null, twist: s.twist?.id ?? null, secs: Math.round((window.__t - (M.dayAt ?? window.__t)) / 1000), card: lines,
    });
    keep();
    await tap(b.x, b.y);
    await wait(1.2);
    if (/Month 1 complete/.test(b.label)) {
      const missed = EVENTS.filter((ev) => !M.stories.some((x) => x.id === ev.id)).map((ev) => ev.id);
      if (missed.length) problem('stories never shown', { missed });
      M.done = true;
      keep();
    }
  }

  // Cards, books and pauses on top of the stall.
  async function clearCard() {
    const s = stall();
    const b = buttons(s, 60).filter((x) => x.label && !/Skip|Watch|Pause|^Recipes$/.test(x.label));
    const pick = b.find((x) => /▸|Got it|Close|OK/.test(x.label)) ?? b[0];
    await wait(0.6);
    if (pick) await tap(pick.x, pick.y);
    else await tap(180, 330);
    await wait(0.4);
  }

  // ---------- the loop ----------
  let quiet = 0;
  let wasted = 0;
  const served0 = new Map();
  let last = '';
  let day = null;
  try {
    while (!M.done && !M.stopNow) {
      const s = stall();
      M.now = `${g.scene.getScenes(true).map((x) => x.scene.key)} ${s?.hudDay?.text ?? ''}`;
      if (on('Title')) {
        if (s && M.days.at(-1)?.day >= 30) { M.done = true; break; }
        const b = buttons(g.scene.getScene('Title')).find((x) => /Open stall|Continue/.test(x.label));
        await wait(0.5);
        if (b) await tap(b.x, b.y);
        await new Promise((r) => setTimeout(r, 1500)); // backgrounds load in real time
        await wait(0.5);
      } else if (on('Drama')) await story();
      else if (on('Opening')) {
        await wait(0.6);
        await tap(180, 560);
      } else if (on('Shop')) await shop();
      else if (on('Day') && s) {
        if (s.day !== day) {
          day = s.day;
          if (day >= untilDay || day > stopAt) break;
          M.dayAt = window.__t;
        }
        if (s.ended) await dayEnd();
        else if (s.paused) await clearCard();
        else if (s.demo) await wait(0.5);
        else {
          for (const slot of s.slots) if (slot.cup?.demo && slot.ticket?.c?.state === 'waiting') await serve(slot);
          const ready = s.slots.find((sl) => sl.cup && sl.ticket?.c.state === 'waiting' && !sl.cup.demo);
          const stale = s.slots.find((sl) => sl.cup && !sl.ticket && !sl.cup.demo);
          const need = s.waitingCustomers().some((c) => s.cupsOwed(c) > 0);
          if (ready) {
            const mine = ready.ticket.c;
            const made = await makeCup(ready);
            wasted = ready.cup && !mine.wasServed && mine.served === served0.get(mine) ? wasted + 1 : 0;
            served0.set(mine, mine.served);
            if (wasted === 4) problem('the same drink over and over', { made, who: mine.def.id, order: mine.orderText, state: mine.state, held: mine.held, cup: ready.cup && { ...ready.cup, poured: undefined }, ticketNow: ready.ticket?.c.def.id, ticketOrder: ready.ticket?.c.orderText, paused: s.paused, slot: ready.i, all: s.allCustomers().map((c) => `${c.def.id}:${c.orderText}:${c.state}:${c.held}:${c.served}/${c.n}:owed${s.cupsOwed(c)}`), slots: s.slots.map((x) => x.cup && `${x.ticket?.c.def.id}:${x.cup.base}:${x.cup.demo ? 'demo' : ''}`) });
            if (made) await serve(ready);
            else if (ready.cup && !s.paused && !on('Drama') && !s.ended && (ready.cup.base || ready.cup.condensed || ready.cup.sugar)) await drag(ready.x, 350, s.tools.bin.x, s.tools.bin.y);
          } else if (stale && (stale.cup.base || s.slots.every((x) => x.cup))) await drag(stale.x, 350, s.tools.bin.x, s.tools.bin.y);
          else if (need && s.freeSlot()) await tap(s.tools.rack.x, s.tools.rack.y);
          else await wait(0.3);
        }
      } else await wait(0.3);
      // nothing at all changing for a long while = stuck
      const sig = [M.now, s?.clockMs | 0, s?.econ?.served, s?.econ?.money, M.stories.length, M.stories.at(-1)?.lines, g.scene.getScene('Opening')?.line, !!s?.demo, s?.demo?.say].join('|');
      quiet = sig === last ? quiet + 1 : 0;
      last = sig;
      if (quiet === 60) problem('STUCK', { scenes: M.now, paused: s?.paused, coach: s?.coachText?.text, customers: s?.allCustomers?.().map((c) => `${c.def.name}:${c.state}:${c.held}:${c.orderText}`), buttons: buttons(g.scene.getScenes(true).at(-1), 0).slice(0, 8).map((b) => b.label), texts: texts(g.scene.getScenes(true).at(-1)).slice(-8) });
      if (quiet > 120) { M.stopped = 'stuck'; break; }
      if (M.problems.length > 60) { M.stopped = 'too many problems'; break; }
      const e = s?.econ;
      if (e && (![e.money, e.fame, s.clockMs].every(Number.isFinite) || e.fame < 0 || e.fame > TUNING.fameMax || e.money < 0)) { problem('bad numbers', { money: e.money, fame: e.fame }); M.stopped = 'bad numbers'; break; }
    }
  } catch (e) {
    M.stopped = String(e.stack).slice(0, 600);
  }
  M.running = false;
  keep();
  return M;
}
