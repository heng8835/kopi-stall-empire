# ChatGPT art prompts: everything still to make (2026-12-24)

This is the only prompt file you need. **33 images.** The picture sheet that shows each gap in the game is
[gap-sheet.html](gap-sheet.html). The numbers there are the image numbers here.

| Group | Images | What it fixes |
|---|---|---|
| A. Replace everything drawn in code | 1–15 | Do these first. After this group there are no flat shapes or emoji left on the stall, in the shop or in the story. |
| B. Sharper people | 16–21 | These sprites are blurry, or drawn with bigger pixels than everybody else. It shows most when they stand beside the newer people. |
| C. Pictures for the story | 22–26 | Right now the story TELLS you things ("Oyen grabs a kaya toast", "smoke pours out") while the screen shows people just standing there. |
| D. People feel alive | 27–31 | Nice to have. Reactions and sitting guests. |
| E. For the launch | 32–33 | After group B. |

## How to use
1. Start a **new chat for each image** (unless it says "same chat").
2. **Attach** the files listed. They are all in this project folder.
3. **Paste** the grey box. Each one is complete, there is nothing to fill in.
4. **Save** the result into `art/source/` with the exact file name shown.
5. Tell me the file name while I'm idle. I cut it out, size it and put it in the game.

**Do image 1 first and send it to me before the others.** The bright magenta background is untested. If it leaves
pink edges, I'll change the prompts before you make the rest.

If one item comes out wrong: *"Keep everything the same, only redo item 3: …"*
If the background isn't flat magenta: *"Same image, but make the background one flat solid magenta #FF00FF."*

---

# A. Replace everything drawn in code
Do these first. After this group there are no flat shapes or emoji left on the stall, in the shop or in the story.

### Image 1 → `art/source/counter-machines.png`
**Six counter machines**
Attach: `art/source/stall-comfort.png`

```text
Pixel-art game props in exactly the same style as the attached image: clean thick dark outline, soft 2-3 tone shading, warm light from the top-left. SIX small kopitiam counter items in one row, wide clear gaps, all upright on the same base line:
1) a squat glass bottle of dark brown palm-sugar syrup with a cork and a plain cream label with no writing; 2) a small brown clay pot with its lid tilted open, slices of pale yellow ginger peeking out; 3) a white enamel bowl of small round green calamansi limes, one cut in half showing orange flesh, a little metal squeezer beside it; 4) a small white saucer with a block of pale yellow butter, one corner cut off; 5) a small open white tub of vanilla ice cream with a metal scoop standing in it; 6) a short stack of clear plastic takeaway bags with red string handles.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 2 → `art/source/bin-hand-powder.png`
**Bin, powder bowl, pointing hand**
Attach: `art/source/stall-comfort.png`

```text
Pixel-art game props in exactly the same style as the attached image: clean thick dark outline, soft 2-3 tone shading. FIVE items in one row, wide clear gaps:
1) a small grey metal kitchen bin with a pedal, lid closed; 2) the SAME bin with its lid open; 3) a cute cartoon hand pointing down with the index finger, light skin tone, for a tutorial; 4) the SAME hand pressing, finger slightly bent; 5) a small wooden bowl heaped with brown malt powder with a little scoop in it.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 3 → `art/source/kettle-tarik.png`
**Brass kettle and tarik mugs**
Attach: `art/source/stall-comfort.png`

```text
Pixel-art game props in exactly the same style as the attached image: clean, unbroken, thick dark outline, soft 2-3 tone shading, warm light from the top-left. FIVE items in one row with wide clear gaps:
1) a big old-fashioned brass kettle, round body, long curved spout on the left, black wooden handle on top, standing upright; 2) the SAME kettle tilted about 40 degrees, spout pointing down to the LEFT, no water stream; 3) two steel tarik mugs side by side with simple handles, one slightly taller; 4) ONE of those steel mugs on its own, upright, handle on the right; 5) the SAME single mug tipped over to pour downwards, empty, no liquid.
Landscape image. The background is one flat solid magenta (#FF00FF), also visible through the handles. No magenta on the objects, no hands, no shadow, no text, no logos.
```

### Image 4 → `art/source/tools-rail-hd.png`
**Ice bucket, spoon, cup rack, glass mug, loose spoon, ice scoop**
This one also fixes four blurry sprites. The glass mug is the picture seen most in the whole game.
Attach: `art/source/ref-tools-rail.png`, `art/source/stall-comfort.png`

```text
Redraw the objects in the first attached image as clean, high-resolution pixel-art game props, in the crisp style of the second attached image: one clean, unbroken, thick dark outline all the way round, soft 2-3 tone shading, warm light from the top-left. No white specks, no fuzzy edges. SIX items in one row, left to right:
1) steel ice bucket full of clear ice cubes with a metal scoop in it; 2) small steel cup of water with a stirring spoon in it; 3) wood-and-metal rack holding upside-down clear drinking glasses; 4) one empty clear glass mug with a handle on the right, drawn in pale grey with white shine lines, the glass itself filled with a flat pale grey so the background does not show through it; 5) the stirring spoon on its own: long, thin, steel, small round bowl, at a slight diagonal; 6) the metal ice scoop on its own, heaped with ice cubes, handle to the right.
Wide clear gaps, each one large. Landscape image. The background is one flat solid magenta (#FF00FF), also visible through the mug's handle. No magenta on the objects, no shadow, no text, no logos.
```

### Image 5 → `art/source/drink-toppings.png`
**Toppings that go on the drinks**
Attach: `art/source/stall-comfort.png`, `public/sprites/cupGlass.png`

```text
Pixel-art game props in exactly the same style as the attached image: clean, unbroken, thick dark outline, soft 2-3 tone shading, warm light from the top-left. SIX small items in one row, wide clear gaps, all drawn to the same scale as the glass mug in the second attached image:
1) one round scoop of vanilla ice cream with a wavy bottom edge, side view; 2) half a calamansi lime, cut side up, seen slightly from above, bright orange flesh with segments and a green rind; 3) two thin round slices of fresh ginger, slightly overlapping, seen slightly from above; 4) one small cube of butter, melting a little at the bottom; 5) a dry heap of dark brown malt powder, like a little mountain, side view, flat bottom; 6) the SAME heap in pale cream malt powder.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 6 → `art/source/drink-extras.png`
**Saucer, foam, ice, takeaway bag, spill (same chat as image 5)**
Also attach: `public/sprites/cupGlass.png`

```text
Same style and scale as before. SIX items, 3 columns and 2 rows, wide clear gaps:
Top row: 1) a plain white saucer, seen slightly from above, empty; 2) a round cap of creamy pale-brown milk-tea foam with little bubbles, seen slightly from above, no cup; 3) three clear ice cubes floating together, pale blue-white.
Bottom row: 4) an EMPTY clear plastic takeaway drink bag, tied at the top with a red string loop, just wide and tall enough to hold the attached glass mug, the bag itself filled with one flat pale grey so the background does not show through; 5) a splash of brown milk tea, drops flying up; 6) a small flat puddle of spilled brown milk tea.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 7 → `art/source/tray-4.png`
**Four-plate tray**
Attach: `art/source/stall-bg.webp`

```text
Look at the wooden counter ledge with three square steel tray plates in the lower middle of the attached image. Draw ONLY that ledge as a separate wide strip, in exactly the same style, colours and straight-on camera, but with FOUR identical square steel tray plates in a row instead of three, evenly spaced, filling the whole width. Nothing on the plates. Wide landscape strip. Above and below the strip is one flat solid magenta (#FF00FF). No shadow, no text.
```

### Image 8 → `art/source/tin-oyen.png`
**Uncle Tan's tin (closed, with Oyen asleep, open)**
The tin is the star of the whole story and today it is my rectangle.
Attach: `art/source/owner-jun-mei.webp`, `public/sprites/oyen.png`

```text
Pixel-art game props in exactly the same style as the first attached image: clean thick dark outline, soft 2-3 tone shading. THREE items in one row, wide clear gaps:
1) an old round biscuit tin, red with gold bands, a little dented, lid on, a cream paper note taped to the front with a few scribbled lines and no readable words; 2) the SAME tin with the SAME fat orange tabby cat as in the second attached image, red collar and small bell, curled up on the lid, eyes CLOSED, fast asleep; 3) the same tin with its lid off, warm golden light glowing from inside.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 9 → `art/source/shop-icons-a.png`
**Shop pictures 1**
These also become things you can SEE at the stall after buying. Today some purchases change nothing on screen.
Attach: `art/source/stall-comfort.png`

```text
Pixel-art game props in exactly the same style as the attached image. SIX items in one row, wide clear gaps, all the same size, front 3/4 view:
1) a small metal stand holding two cloth coffee socks side by side over a pot; 2) a compact stainless-steel ice machine, its small door showing clear ice cubes; 3) a tall steel coffee pot with an extra-long thin curved spout; 4) a small steel sugar scoop with a short handle; 5) a little countertop pump bottle for milk; 6) a shiny brass teaspoon.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 10 → `art/source/shop-icons-b.png`
**Shop pictures 2 (same chat as image 9)**
Attach: nothing new

```text
Same style. SIX items, 3 columns and 2 rows, wide clear gaps, all the same size:
Top row: 1) a white kitchen towel with thin blue stripes, folded over a hook; 2) three small packets of pocket tissues in pastel colours, stacked; 3) a round white marble kopitiam table with a dark metal base and one red plastic stool beside it.
Bottom row: 4) a long steel tray with four square plates; 5) a clear glass mug with two thin red level lines on it, no numbers, the glass filled with a flat pale grey; 6) a small empty kopitiam stall with its shutter half down and a blank cream sign hanging on it.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 11 → `art/source/status-icons.png`
**Small icons that replace the emoji**
Attach: `art/source/hud-icons.png`

```text
Small pixel-art game icons in exactly the same style as the attached image: clean thick dark outline, bold simple shapes that still read when tiny. TWELVE icons in a grid of 6 columns and 2 rows, all the same size, wide clear gaps:
Top row: 1) a red and white target with a dart in the middle; 2) a closed golden padlock; 3) a grey rain cloud with blue drops; 4) a blazing orange sun; 5) a brown office briefcase; 6) a clipboard with a tick list, no readable words.
Bottom row: 7) a night-market stall with a red lantern; 8) a shiny gold star; 9) the same star empty, dull grey-brown; 10) a warm red heart; 11) the same heart empty, pale grey; 12) two upright cream bars, a pause sign.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 12 → `art/source/ui-kit-a.png`
**Card, buttons, speech bubble**
Attach: `art/source/title-sign.png`, `art/source/stall-comfort.png`

```text
A set of blank user-interface panels for a cosy pixel-art kopitiam game, matching the outline and warm colours of the attached images. SIX panels in a grid of 3 columns and 2 rows, wide clear gaps, straight-on front view, perfectly straight horizontal and vertical edges, softly rounded corners. The middle of every panel is one flat plain colour, because I stretch it and put words on it. All decoration stays in the corners and the thin border.
Top row: 1) a cream paper card, thin brown border, slightly worn corners; 2) a cream wooden button; 3) the same button in soft mint green.
Bottom row: 4) the same button in warm orange; 5) a white speech bubble, no tail, thick dark outline; 6) a dark brown wooden dialogue box with a thin gold line inside the border.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the panels, no shadow, no text, no icons, no logos.
```

### Image 13 → `art/source/ui-kit-b.png`
**Small interface parts (same chat as image 12)**
Attach: nothing new

```text
Same style and same rules: flat plain middles, straight edges, decoration only in the corners and border. SIX items in a grid of 3 columns and 2 rows, wide clear gaps:
Top row: 1) a long dark teal wooden bar for the top of the screen; 2) a small dark brown name plate; 3) a small gold name plate.
Bottom row: 4) a long empty progress bar frame, dark wood outside, pale inside; 5) a small white bubble tail pointing down; 6) a strip of pale yellow masking tape.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the items, no shadow, no text, no icons, no logos.
```

### Image 14 → `art/source/shutter.png`
**The roller shutter at opening and closing**
A full picture: no magenta here.
Attach: `art/source/stall-bg.webp`

```text
Draw a closed metal roller shutter of a Singapore kopitiam stall, in the same pixel-art style and warm light as the attached image. Straight-on front view, the shutter fills the WHOLE image from edge to edge. Horizontal steel slats, a little worn and dented, a few scratches and old sticker marks, a heavier bottom bar with a handle in the middle and a small lock. The middle third is calm, because I put big words there.
Tall portrait image, 2:3. No people, no text, no letters, no logos.
```

### Image 15 → `art/source/phone.png`
**Uncle Tan's chat phone (opening story)**
Attach: `art/source/bg-office.png`

```text
A smartphone held up to the viewer by one hand from below, in the same pixel-art style as the attached image: thick dark outline, soft shading. Straight-on front view, perfectly upright. The phone is large, with a dark case, and the screen is one flat pale mint colour, completely empty, because I put the chat on it. Only a thumb and fingertips are visible at the bottom edge, light skin tone.
Tall portrait image, 2:3. The background is one flat solid magenta (#FF00FF). No magenta on the phone or hand, no shadow, no text, no icons, no logos.
```

---

# B. Sharper people
These sprites are blurry, or drawn with bigger pixels than everybody else. It shows most when they stand beside the newer people.

### Image 16 → `art/source/owners-marcus-hd.png`
**Jun, Mei, Marcus**
The softest people in the game: their original picture is smaller than the size they are shown at.
Attach: `art/source/ref-owners-marcus.png`, `art/source/walkins-a.png`

```text
Redraw the three characters in the first attached image as high-resolution chibi pixel-art game characters in the style of the second attached image. Keep exactly the same people, faces, hair, outfits and colours, but crisp and detailed, with a clean thick dark outline, soft 2-3 tone shading and pink blush.
Left to right: 1) Jun, young man in a brown kopitiam apron, a towel over one shoulder, holding a metal mug in one hand and an iced kopi in the other; 2) Mei, young woman with a high ponytail in the same apron, holding a metal mug and a small tray of drinks; 3) Marcus, office worker in a white shirt and tie with a lanyard, on a phone call, laptop bag on his shoulder, his other hand empty and raised as if ordering. Marcus is NOT holding a drink.
Full body, one row, wide clear gaps, same scale, feet on the same line, nothing touching the image edges. Landscape image. The background is one flat solid magenta (#FF00FF), also visible between arms and bodies. No magenta on the characters, no shadow, no text, no logos.
```

### Image 17 → `art/source/kids-hd.png`
**The four school kids**
Jia Hui also stops sitting on a concrete block with grass at your counter.
Attach: `art/source/ref-kids.png`, `art/source/walkins-a.png`

```text
Redraw the four secondary school kids in the first attached image as high-resolution chibi pixel-art game characters in the style of the second attached image. Keep exactly the same kids, faces, hair, uniforms and bags, but crisp and detailed, with a clean thick dark outline and soft 2-3 tone shading. NONE of them is holding a drink.
Left to right, all standing: 1) Darren, spiky brown hair, big open grin, green backpack, one fist pumped in the air; 2) Wei Ling, high ponytail, black glasses, lavender backpack, counting coins in her palm with a small pink purse; 3) Hafiz, backwards navy cap, winking, doing a finger-gun; 4) Jia Hui, short dark bob with a straight fringe, pink backpack with a bunny keychain, hugging a sketchbook, shy smile.
Full body, one row, wide clear gaps, same scale, feet on the same line. Landscape image. The background is one flat solid magenta (#FF00FF), also visible between arms and bodies. No magenta on the characters, no shadow, no text, no logos, no school crest.
```

### Image 18 → `art/source/auntylim-hands.png`
**Aunty Lim, three moods, no drink**
Today she holds a teh while still ordering one, and her pixels are chunkier than everybody else's.
Attach: `public/sprites/auntyLim.png`, `art/source/walkins-a.png`

```text
The SAME woman as in the first attached image, in the pixel-art style of the second: same face, big curly brown hair, floral blouse, gold earrings, red handbag, dark pants, red slippers. High-resolution chibi pixel-art game character, fine small pixels like the second image, clean thick dark outline, soft 2-3 tone shading. THREE full-body versions of her in one row, same scale, feet on the same line, wide clear gaps, all in 3/4 view facing right. In all three she holds only a plastic bag of takeaway food in one hand, and NO drink:
1) smiling, free hand raised with one finger up, ordering; 2) delighted, eyes closed, both cheeks pink, giving a thumbs-up; 3) unimpressed, one eyebrow up, hand on her hip.
Landscape image. The background is one flat solid magenta (#FF00FF), also visible between arms and body. No magenta on the character, no shadow, no text, no logos.
```

### Image 19 → `art/source/ahgong-poses.png`
**Ah Gong, three poses**
Same chunky-pixel problem as Aunty Lim, and he already has a kopi on his table when he orders one.
Attach: `public/sprites/ahGong.png`, `art/source/walkins-a.png`

```text
The SAME old man as in the first attached image, in the pixel-art style of the second: same face, grey hair, moustache, black glasses, beige shirt, brown trousers, black slippers. High-resolution chibi pixel-art, fine small pixels like the second image, clean thick dark outline. THREE versions in one row, same scale, wide clear gaps:
1) standing and walking slowly, a folded newspaper under one arm, 3/4 view facing right; 2) sitting on a red stool reading his open newspaper, legs crossed, no table and no drink; 3) the same sitting pose, looking over the top of the newspaper with a small rare smile.
Landscape image. The background is one flat solid magenta (#FF00FF), also visible between the legs and the stool. No magenta on the character, no shadow, no readable text, no logos.
```

### Image 20 → `art/source/guests-hands.png`
**Sophie and Taxi Uncle without drinks**
Both order while already carrying drinks.
Attach: `public/sprites/sophie.png`, `public/sprites/taxiUncleStand.png`

```text
The SAME two people as in the attached images: same faces, hair, clothes, bags and pixel-art style, clean thick dark outline, soft 2-3 tone shading. TWO full-body characters in one row, same scale, feet on the same line, wide clear gaps, 3/4 view facing right. Nobody holds a drink:
1) Sophie, the tourist in the sun hat and red floral shirt, camera round her neck, plain tote bag, her free hand waving; 2) the taxi uncle, grey hair, cream shirt, towel on his shoulder, car keys in one hand, the other hand pointing.
Landscape image. The background is one flat solid magenta (#FF00FF), also visible between arms and bodies. No magenta on the characters, no shadow, no text, no logos.
```

### Image 21 → `art/source/tools-shelf-hd.png`
**The six shelf tools, redrawn**
Lower priority now: my repair made them sharp enough, but the pot outlines are still a bit rough.
Attach: `art/source/ref-tools-upright.png`, `art/source/stall-comfort.png`

```text
Redraw the six objects in the first attached image, in the crisp style of the second attached image, as clean, high-resolution pixel-art game props. Keep exactly the same objects, shapes, colours, angle and order. Make them crisp, with one clean, unbroken, thick dark outline all the way round, soft 2-3 tone shading and warm light from the top-left. No white specks, no fuzzy or broken edges.
Left to right: 1) steel kopi pot with a brown cloth coffee sock hanging inside the top, handle on the right; 2) steel teh kettle, spout on the left, handle on the right; 3) glass sugar jar with a steel rim and a spoon standing in the sugar; 4) open cream-coloured milk can with one red stripe; 5) open blue-and-white milk can; 6) open green powder tin with brown malt powder and a spoon.
One row, all standing upright on the same base line, wide clear gaps, each one large, nothing touching the image edges. Landscape image. The background is one flat solid magenta (#FF00FF), also visible through the gaps in the handles. No magenta on the objects, no shadow, no text, no letters, no logos.
```

---

# C. Pictures for the story
Right now the story TELLS you things ("Oyen grabs a kaya toast", "smoke pours out") while the screen shows people just standing there.

### Image 22 → `art/source/oyen-poses.png`
**Oyen: awake, asleep, pushing a cup, stealing toast**
Episodes 1, 4, 7, 15, and the cat bed.
Attach: `public/sprites/oyen.png`

```text
The SAME fat orange tabby cat as in the attached image: same grumpy face, markings, red collar and small bell, same pixel-art style with a clean thick dark outline. No box, no food, just the cat. FOUR poses in one row, wide clear gaps, same scale:
1) lying down awake, front paws tucked, grumpy; 2) curled up asleep, eyes closed; 3) sitting, one paw stretched out to the right, about to push something off a table; 4) running to the right with a slice of kaya toast in his mouth, looking guilty.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the cat, no shadow, no text, no logos.
```

### Image 23 → `art/source/story-props-a.png`
**Story objects 1**
Episodes 3, 5, 8, 11, 12, 13.
Attach: `art/source/stall-comfort.png`

```text
Pixel-art game props in exactly the same style as the attached image: clean, unbroken, thick dark outline, soft 2-3 tone shading, warm light from the top-left. SIX items in a grid of 3 columns and 2 rows, wide clear gaps, all large:
Top row: 1) a faded old tissue packet from the 1980s, pale green, plain; 2) a small red notebook with a pencil tucked in it; 3) a wet navy-blue umbrella, closed, hanging by its hooked handle, a small blank name tag tied on.
Bottom row: 4) a folded newspaper crossword with a pen, squares only, no readable letters; 5) a red fire extinguisher; 6) a mobile phone lying face up with a cracked, dark lock screen.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 24 → `art/source/story-props-b.png`
**Story objects 2 (same chat as image 23)**
Episodes 9, 11 and the finale (what is inside the tin).
Attach: nothing new

```text
Same style. SIX items in a grid of 3 columns and 2 rows, wide clear gaps, all large:
Top row: 1) an old silver coin taped to a small cream card; 2) a child's crayon drawing of a little coffee stall with two stick people, on creased paper; 3) a folded handwritten note with scribbled lines, no readable words.
Bottom row: 4) a white business contract torn in two pieces, scribbled lines only; 5) a hand-painted cardboard poster of a smiling kopi stall with hearts, no words; 6) an open wooden cash drawer with the SAME kind of fat orange tabby cat, red collar, asleep inside it.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the objects, no shadow, no text, no logos.
```

### Image 25 → `art/source/story-fire.png`
**The fire next door (Episode 12)**
A full picture: no magenta here.
Attach: `art/source/stall-bg.webp`

```text
The same kopitiam as in the attached image, same pixel-art style. Looking across to the food stall next door: thick grey smoke rolling out from it, a warm orange glow and a few small cartoon flames behind the counter, red stools pushed aside. Funny and cosy, not scary, nobody hurt, no people in the picture. The bottom third is calm and dark, because words go there.
Tall portrait image, 2:3. No text, no letters, no logos.
```

### Image 26 → `art/source/story-forrent.png`
**The empty stall next door (your future second stall)**
A full picture: no magenta here. Episode 3 and the shop card.
Attach: `art/source/stall-bg.webp`

```text
The same kopitiam as in the attached image, same pixel-art style, evening light. The empty corner stall next door: a dusty counter, shelves bare, one old stool, a half-closed shutter, a warm ray of light falling on it as if it is waiting for somebody. A blank faded cream sign hangs on the shutter. The bottom third is calm and dark, because words go there.
Tall portrait image, 2:3. No people, no text, no letters, no logos.
```

---

# D. People feel alive
Nice to have. Reactions and sitting guests.

### Image 27 → `art/source/marcus-reactions.png`
**Marcus happy / sad**
Needs image 16 first.
Attach: `art/source/owners-marcus-hd.png`

```text
Use only the office worker on the right of the attached image. Same man, same face, clothes, lanyard, bag, phone and style. TWO full-body versions in one row, same scale, feet on the same line, wide clear gaps, 3/4 view facing right, NOT holding a drink:
1) very happy, eyes sparkling, free fist pumped, phone lowered; 2) disappointed, shoulders dropped, sad eyebrows, a small sigh.
Landscape image. The background is one flat solid magenta (#FF00FF), also visible between arms and body. No magenta on the character, no shadow, no text, no logos.
```

### Image 28 → `art/source/kids-reactions.png`
**The kids disappointed**
Needs image 17 first.
Attach: `art/source/kids-hd.png`

```text
The SAME four school kids as in the attached image, same order, same clothes, same style and scale, but all four now look disappointed and a bit dramatic about it: 1) Darren, arms hanging, mouth wide open in horror; 2) Wei Ling, pushing up her glasses, frowning; 3) Hafiz, cap pulled down, pretending to cry; 4) Jia Hui, hiding half her face behind her sketchbook.
Full body, one row, wide clear gaps, feet on the same line, nobody holding a drink. Landscape image. The background is one flat solid magenta (#FF00FF), also visible between arms and bodies. No magenta on the characters, no shadow, no text, no logos.
```

### Image 29 → `art/source/sitting-guests.png`
**Guests sitting down**
Attach: `art/source/walkins-a.png`, `art/source/walkins-c.png`

```text
Use these people from the attached images, same faces, clothes and pixel-art style. FOUR characters sitting, each on their own red plastic stool, in one row, same scale, stool legs on the same line, wide clear gaps, 3/4 view facing right, hands resting as if on a table, nobody holding a drink, no table:
1) the neighbourhood uncle in the striped polo tee; 2) the auntie in the floral blouse, no trolley; 3) the old man with the black songkok and batik shirt; 4) the tiny grandmother with the white bun, her cane leaning on the stool.
Landscape image. The background is one flat solid magenta (#FF00FF), also visible between legs and stools. No magenta on the characters, no shadow, no text, no logos.
```

### Image 30 → `art/source/kopi-cups.png`
**Old-style kopitiam cups**
Attach: `art/source/stall-comfort.png`

```text
Pixel-art game props in exactly the same style as the attached image. THREE items in one row, wide clear gaps, same scale, straight front view, slightly from above:
1) an old-style thick white kopitiam coffee cup with a plain green line near the rim, handle on the right, on a matching saucer, EMPTY; 2) the same cup with a plain red line; 3) the saucer on its own.
No pattern, no picture and no writing on the cups. Landscape image. The background is one flat solid magenta (#FF00FF), also visible through the handles. No shadow, no logos.
```

### Image 31 → `art/source/story-faces.png`
**Big-moment faces**
Attach: `public/sprites/auntyLim.png`, `public/sprites/kenneth.png`, `public/sprites/uncleTan.png`, `public/sprites/marcus.png`

```text
Head-and-shoulders portraits of the four people in the attached images. Same faces, hair, clothes and pixel-art style, clean thick dark outline. A grid of 4 columns and 2 rows, all portraits the same size, wide clear gaps, 3/4 view facing right.
Top row: 1) the curly-haired woman, shocked, hand over her mouth; 2) the man in sunglasses and cream suit, sunglasses pushed up, eyes wet, about to cry; 3) the old man in the white singlet, laughing with happy tears; 4) the office worker, exhausted, forcing a smile.
Bottom row: 5) the same woman, soft proud smile; 6) the same man in the suit, smug grin; 7) the same old man, gentle and serious; 8) the same office worker, truly relaxed and happy, tie loosened.
Landscape image. The background is one flat solid magenta (#FF00FF). No magenta on the characters, no shadow, no text, no logos.
```

---

# E. For the launch
After group B.

### Image 32 → `art/source/cover.png`
**itch.io cover**
Attach: `art/source/owner-jun-mei.webp`, `art/source/stall-bg.webp`, `public/sprites/oyen.png`, `public/sprites/auntyLim.png`

```text
Cover art for a cosy pixel-art game about running a kopi stall in a Singapore kopitiam, in exactly the same style as the attached characters: thick dark outlines, big round heads, soft 2-3 tone shading, warm pastel colours. Full scene, landscape image.
The young man and the young woman in brown aprons stand behind a wooden kopi stall counter. She pulls teh between two steel mugs with a long stream of tea in the air, he holds out a steaming glass mug to the viewer, grinning. The fat orange cat lies on the counter, grumpy. The curly-haired auntie leans in from the right, judging the kopi. Mint wall tiles, red stools and hanging lanterns behind them, soft morning light.
Leave the top quarter calm and simple, because I add the title there. Keep every face away from the image edges. No text, no letters, no logos, no flags, no landmarks.
```

### Image 33 → `art/source/app-icon.png`
**App icon (same chat as image 32)**
Attach: nothing new

```text
A square game icon in the same style: the grumpy orange cat's face close up, a steaming glass mug of kopi in front of him, plain warm mint background, very bold and simple so it reads when tiny. Fill the whole square, no border, no rounded corners, no text, no logos.
```

---

# What stays drawn in code, on purpose
- **The liquid inside the glass, the pour stream and the steam.** The level and colour follow exactly what you pour, so
  a fixed picture can't do it. The glass, saucer, foam, ice, toppings and bag around it all become pictures.
- **The pour bar's coloured zones and the target line on the glass.** They move with every order. Only the frame becomes a picture.
- **Rain streaks and dark overlays.** They are effects, not objects.

# Not on this list, on purpose
- **Walk cycles.** ChatGPT doesn't keep 4 walking frames consistent, and today's waddle works. This needs a video tool.
- **A new stall background.** All the tools line up with the current one, and a redraw moves things.
- **Second stall (Month 2) art.** Wait until we've decided what that is: see `docs/ROADMAP.md`.
