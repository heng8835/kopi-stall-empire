import { describe, it, expect } from 'vitest';
import { OPENING } from '../src/data/opening.js';

describe('the opening', () => {
  it('is ten taps at most, and still says who, how long and which cat', () => {
    const lines = OPENING.flatMap((p) => p.lines);
    expect(lines.length).toBeLessThanOrEqual(10);
    const all = lines.map((l) => l.text ?? l).join(' ');
    for (const must of ['Uncle Tan', '30 days', 'Oyen']) expect(all).toContain(must);
  });
});
