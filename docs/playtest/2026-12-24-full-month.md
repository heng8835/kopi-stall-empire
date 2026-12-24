# Full 30-day playthrough (2026-12-24)

A bot played the month from the title screen to the ending with real presses, drags, holds and taps
(`tools/playtest/month.js`), no day jumps. It knows every recipe and never gets tired, but its pours miss like a hand's.
**It finds freezes, dead ends and wrong numbers. It can't tell us if the game is fun, clear or comfortable on a phone.**

## Result
Five full months, all reached Day 30. No freeze, no dead end, no bad number. A reload mid-month carried on correctly.

| Month | Perfect cups | Empire fame reached | Shop bought out | Money left on Day 30 | Ending |
|---|---|---|---|---|---|
| 1 Sharp, before fixes | about 9 in 10 | Day 22 (goal 200) | Day 22 | $500 | Empire |
| 2 Clumsy, before fixes | 64% | Day 25 (goal 200) | not checked | $121 | Empire |
| 3 Sharp, first fixes | about 9 in 10 | Day 25 (goal 220) | Day 25 | $319 | Empire |
| 4 Clumsy, first fixes | about 6 in 10 | Day 26 (goal 220) | Day 28 | $118 | Empire |
| 5 Sharp, final code | about 9 in 10 | Day 24 (goal 220) | Day 21 | $606 | Empire |

Also Days 16-30 once more on the final code. A day takes about 2 minutes 10 seconds, so a month is a bit over an hour of play.

## Bugs found and fixed
1. **A story could vanish.** Midday episodes wait for a quiet moment. On a busy day it never came, and Month 2 never saw
   EP4 (Oyen's Double Life). Missed ones now play at closing, before the evening story.
2. **A cup changed owner while you were making it.** A half-made "Kopi peng tapau" for the rider was relabelled for
   someone wanting plain "Kopi peng", and the coach switched with it. Sharp Month 3 lost 3-4 customers on a day from this.
   A cup now only changes hands when it can't be saved. Walkouts in Month 5: none.
3. **"Tips" included price upgrades** (Cup Warmer, Ice Machine, heatwave), so tips beat sales on some late days. They
   count as sales now: tips are 38% of a sharp player's pay and 29% of a clumsy one's.
4. **After the ending** the title said only "Open stall", which quietly began a new month. It now shows your ending and
   says "New month 再来一次".

## Tuned
Empire goal 200 -> 220: even 64% perfect reached 200 by Day 25, and the plan was Day 27-30 for a steady player.

## Not fixed: for the owner to decide
- **The last week has nothing to buy.** A sharp player owns the whole shop by about Day 21-25 and ends with $300-600.
- **The Empire ending is still generous.** Everyone the bot played got it, even at about 6 in 10 perfect. Nobody saw "Our Stall".
  Real thumbs will do worse than the bot, so wait for real players before making it harder.
- **Goals complete themselves:** the sharp player met nearly every daily goal.
- Seen once in about 150 days: the Sugar Scoop's dial didn't open on the first drop. The next cup was fine. Not reproduced.
