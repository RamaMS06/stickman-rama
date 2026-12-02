# Stickman Amar — Style Prompt

The creator's own art style for the Hi Amar channel. Rendering engine and figure rig adapted from Lemo-Opuscar's open-source code (MIT); the style, rules and kits here are original.
Default size: 1080×1920 (vertical 9:16 for TikTok, YouTube Shorts, Reels), 60 fps. Brand: Hi Amar (green accent, watermark top right).

> One person and the concrete things of their day, drawn as detailed illustrations. Stick figure on warm paper, objects and places in the same ink with real detail, one green accent (Hi Amar #35CD89) that means only one thing: what comes from Allah (the light, the way out, and the heart when the film has one). Islamic, everyday-psychology reflections whose goal is calm (ketenangan): restlessness and emptiness are drawn as concrete objects, places and poses (heart states only when the script speaks of the heart); calm arrives through du'a, falling light and the Qur'an on a shining card.
> Influences (only the grammar, never the look): long-form stick-figure essays where one character's inner life becomes objects you can see; Islamic reminder channels that teach adab and du'a through simple drawings; clean Swiss-style editorial type. Borrow none of their characters, layouts, fonts or music, and never name them on screen.

## 1. Essence, and what it is not

- **One person is the film.** The viewer follows "you": one stick figure. Others appear only when the line names them (a spouse, a parent, the ummah). Never use people to stand for things (work, money, health are objects, not people).
- **The heart only when the script is about the heart.** A small heart inside the chest shows the inner state (dashed hollow = empty, red trembling = anxious, amber = attached, green glow = connected) **only when the narration speaks of the heart or a feeling it names** (empty, restless, at peace, "hearts find rest"). When the script is about something concrete (money, work, family, time), there is **no heart**: the inner state is carried by pose, objects, the place and the mood colour, and the turn is drawn from the verse's own image (a way out, a door of light, rain, a path). Decide per film, in the treatment, and write why.
- **Things are drawn, concretely and in detail.** Every noun the narration says gets an object that shows the *situation*, not just the word: money worry = an empty wallet turned inside out, a few coins, banknotes, a bill with a red total, a phone screen with the balance; rent = a house with a due notice; tiredness = a cold cup of tea, a lamp still on. Objects can be bigger (120–260 px) and have inner detail (stitching, numbers, folds, a sticky note). No label under an object whose meaning is plain; a one-word label only when the icon alone would be misread, one at a time.
- **Each scene is its own illustration.** Not a figure on an empty line: give each scene a place with 3–6 details that tell the story (bedroom at 2 AM: bed, lamp on, curtain, crescent, cold tea, wallet on the blanket; dawn: sun at the window, a prayer mat). The look may change per scene within the style (heavier ink for a crowded worry, sparse for the calm, a close-up inset of a detail, a little flat tint fill on objects in the mood's tint): the agent is free to go further per scene as long as the ink line, the paper and the colour logic stay.
- **Calm comes from above, received with the hands.** Connection to Allah = the figure raises its hands in du'a, soft warm light falls onto them, small motes fall into the open hands (and into the heart, only in a film that has one). Never a line drawn from the head or chest, never a symbol floating unattached at the top of the frame.
- **The Qur'an is honoured.** Any ayah appears on its own shining card in Arabic with its meaning and citation.

What this style is not: a diagram made of people (crowds holding hands appear only when the line names many), a whiteboard video (no hand drawing on screen), a pictogram animation (figures are lines, not solid icons), or a lecture (no text walls, no sermon tone).

## 2. Materials & rendering

- **Paper**: a single warm off-white surface with a barely visible grain (about ±3 levels), generated once per mood and reused. No vignette and no paper fibres.
- **Figure**: drawn with Canvas 2D, rounded line ends and corners. A small skeleton (hip, bending spine, two-part arms, legs solved by IK, a head that turns around the neck) drives each limb as one curved stroke bent at its joint. The head is a paper-filled circle with an ink outline. One stroke width per figure (≈ 8 px at 380 px tall, scaled by the square root of size, clamped 0.6–1.05).
- **Heart**: drawn on top of the spine, below the shoulders, ≈ 0.16 × figure height, arms in front of it. Hollow = paper fill, dashed mute outline. Filled = accent fill with a soft accent glow.
- **Objects (icons)**: line art in ink, round caps, stroke ≈ 6–7 % of the icon size, paper-filled where they overlap. Sized 60–120 px. A prop the figure uses is held, touched, or tied to it by a thin thread (≈ 3 px), never floating alone.
- **Light**: a soft trapezoid shaft from above the figure to the ground under it, pale mint (from the accent) fading to transparent, blurred; 6–9 small four-point motes fall inside it into the open hands (or the heart, in a heart film).
- **Ayah card**: rounded rectangle on a lighter paper (#FBFAF7), accent border plus a thin inner border, eight-point stars at the corners, soft accent glow (breathing), two light sweeps across it, small sparkles around it. Contents: citation small-caps → Arabic → star divider → English meaning.
- **Places** (only when the line needs one): a bedroom (bed, window), a desk, a mosque silhouette (dome, minaret), a night sky with a crescent: drawn in the same thin ink as the icons, behind the figure, sparse.
- **World and camera**: everything in world coordinates under one camera (centre, zoom). Screen space only for titles, subtitles and the ayah card.

## 3. Colour logic — a colour script

Colour follows what is happening inside the person. Each act has a **mood** (paper, ink, mute, tint) and the heart has a **state colour**. The film darkens toward its lowest point and returns to light at the turn, so the arrival of green is the climax.

**Moods** (`MOOD` in `demo/index.html`; `mood(t)` + `SCRIPT` in `full.js` crossfade them):

| Mood | Paper | Ink | Use for |
|---|---|---|---|
| `calm` | #F6F4F1 Hi Amar cream | #24242C | connected, the turn and after; the base |
| `empty` | #EDEFEE pale, a little cold | #24242C | "fine but hollow", the hook |
| `attached` | #F7EDDA warm amber cream | #24242C | held by things: work, money, phone, likes |
| `heavy` | #DCE0E7 blue-grey | #24242C | sadness, tiredness, grief, "not enough" |
| `night` | #232838 navy | #EDE9E2 cream | the lowest point, a sleepless night, lost direction |

**Heart states** (`chestHeart(..., col, glow)`):

| State | Colour | Look |
|---|---|---|
| empty | — | hollow, dashed mute outline |
| anxious / hurt / lost | `C.red` #E0524A | filled, trembling (`tremble`), no glow |
| tied to things | `C.amber` #E8A23A | filled, threads glint amber, no glow |
| connected to Allah | `C.sig` #35CD89 Hi Amar green | filled, soft green glow; the only state that glows |

Rules:
- **Green keeps one meaning**: what comes from Allah and what carries it (the light shaft, the motes, the way out, the ayah card's frame, the subtitle bar, the connected heart when the film has one). Never for success, money or nature. Its rarity is what makes the turn land.
- **Green budget (calm comes from restraint, not a paler green)**: `sig` covers ≤ 10 % of any frame (the demo peaks at ≈ 2 %, on the ayah card + light). Large green areas use `soft` or the `light0 → light1` gradient, never solid `sig`. Glow alpha stays ≤ .45 with breathing ≥ 2.5 s; never a hard neon edge. `sig` on cream is ≈ 1.9 : 1, so never use it for text (the subtitle bar and title underlines are strokes, not type); green type only on a dark mood.
- **Red and amber stay small and short**: a heart, a thread, a number, a line, never a fill larger than the heart, never on screen for more than one act. Restlessness is carried first by the mood, the pose and the ink; red is the last resort. Strong red (fire, punishment) only in akhirat films.
- **Red and amber are for the worry and what pulls it** (the heart in a heart film, a thread's glint, a bill's total, an empty balance), never for titles, labels or backgrounds.
- **Mood changes only between acts**: at most 4 changes per film, crossfaded over 1.2–2.2 s, never cut. One mood per act, one strong colour on screen at a time.
- **On `night`** the ink turns cream and the watermark switches to `hi-amar-cream.png` (automatic in `watermark(night)`). The ayah card stays light paper with dark type (`CARD_INK`) in any mood.
- The usual arc: `empty` → `attached` / `heavy` → `night` (near-silence) → `calm` with the light. Lighter films may skip `night`; never end on a dark mood.
- Greys come from the current mood: mute for labels, sources and things that lost their pull; tint for the ground line, the hollow heart and fallen objects.
- **Gradients only for light**: the falling light shaft, glows, the card's light sweeps. Nothing else.

Palette (tokens in `demo/index.html` → `C` and `MOOD`; change the brand there only): accent `sig` #35CD89 (Hi Amar green), `soft` #BFEFD8, `glow` rgb(53,205,137), light rgb(214,247,231) → rgb(190,239,216), card #FBFAF7, `red` #E0524A, `amber` #E8A23A.

## 4. Type & subtitles

- **Jost** (OFL) for Latin: titles 600 at 60–92 px, tracking −2; one-line meanings 500 at 34–40 px; small-caps labels 500 at 18–22 px, +3 tracking.
- **Amiri Quran** (OFL) for any Arabic ayah, 56–64 px, right-to-left, centred on the card. Arabic for du'a/dhikr phrases may also use Amiri Quran, smaller and without a card.
- **Left-aligned** to an 80 px margin (vertical frame); type inside the card centres in it. Titles may break over 2–3 lines; keep each line ≤ ~16 characters at 80–96 px.
- **Vertical safe zones** (1080×1920): top 0–240 px stays empty (platform header: TikTok tabs and search, Reels/Shorts top bar); the watermark sits at y ≈ 250–316; titles and the ayah card start at y ≈ 380 (first title baseline ≈ 440); the subject lives in y ≈ 500–1400; subtitles sit at y ≈ 1420–1500; keep y > 1540 empty (platform caption, buttons, progress bar). Keep the right 140 px free of key text (like/comment buttons).
- **Watermark**: Hi Amar wordmark (`demo/brand/hi-amar-green.png`, transparent), top right, ≈ 150 px wide (small: a signature, not a logo slide; `WM_W`), 250 px from the top (below the platform header; `WM_Y` in `full.js`), 70 px from the right edge, 90 % opacity, on every frame. On a dark or green scene use `hi-amar-cream.png`. Never cover it with the subject or a title.
- **Hierarchy**: one statement, one line of meaning, one small source line.
- **Subtitles are mandatory.** Every spoken line has its subtitle, every frame it is spoken; never hidden, never skipped, whatever else is on screen.
- **One reading point per moment.** Besides the subtitle, only ONE text is on screen at a time: the scene title, OR a callout, OR a label, OR the card. When a new one arrives, the old one has already gone. A close-up inset goes in a moment without a title.
- **Every scene has a living title (top left).** 1–3 short lines (≤ ~16 characters each, Jost 600 at 88–96 px, baselines 440 / 548 / 656) carrying the scene's key words: its value, its question, its turn. It is part of the art style, not a caption: each word arrives **on the word the voice says** (word timestamps), and then the title **reacts** to the story: a hand-drawn strike-through when an idea is overturned (the struck words grey out), a hand-drawn underline on the word that matters (ink; green only for what comes from Allah), a new line swapped in below. Examples: "Every way in…" struck as the doors lock → "…locked."; "Do your part." + "Work · Plan · Ask" word by word; "You are / ~~the provider.~~ / provided for." with a green underline. The title leaves (fade 0.4 s) before the next scene's arrives; the top zone stays free while the ayah card is on.
- **Key words, not the sentence.** The title takes 2–5 words from the line (or names its idea), never the whole sentence the voice is saying; the subtitle stays anyway.
- **Arrival**: each line rises 12–22 px as it fades in (~0.4 s), lines one after another; it leaves with a fade.
- **Subtitles (captions)** (`subtitle.js`, 2026-12-02; replaces the flat line): short word-synced chunks (≤ 4 words, no orphan word) on a **light floating card** (paper #FBFAF7, radius 22, soft shadow, short green bar), centred in the left 860 px at y ≈ 1450. Same card in every mood, so it reads over any drawing, water or night and never merges with the art. The word being said pops (lift 4 px, scale 1.06); spoken words ink, upcoming words faint. **Key words** per line (`key: { word: 'amber'|'red'|'sig' }`): a highlighter swipe (amber/red, worry) or a green underline (only what comes from Allah). One key word per line at most. API: `CAPS = makeCaptions(lines)` once, `caption(t, CAPS)` per frame; words from `voice/words.json`. Subjects stay above y ≈ 1380.

## 5. Motion quality

- 60 fps. **Calm tempo**: one idea per screen, long holds, few things moving at once.
- Poses blend with eased keyframes; breathing idle per person (no unison). Anticipation small and soft.
- **Pose library** (emotion lives in the body, there is no face): standing still (pause), head bowed (heavy, ashamed), slumped shoulders (tired), hands holding threads (attached), hands raised in du'a (cupped before the chest), looking up (hope), a step forward (return), sitting on the edge of a bed (night), prostration is not shown; prayer is shown by the mat and the du'a pose.
- Objects pop in with a small overshoot; things let go fall with gravity and grey out, or stay and dim (blessings are not bad: they just stop being the source).
- Light fades in over ~1 s; motes fall slowly; the heart fills over ~0.6 s, then glows.
- What never moves: paper, margins, subtitles.

## 6. Camera grammar

| Move | Expresses | Can serve |
|---|---|---|
| Locked frame | a question, reading time | the hook; the ayah card; the verdict |
| Push in to the heart | the inner state | "and yet you feel empty" |
| Through the heart | going inside | the thoughts that pull you everywhere |
| Slow pan | small steps in order | pause · pray · return |
| Slow pull back | calm returning, space opening | after the heart fills |
| Slow drift / tilt up | looking to Allah | following the light up |
| Push in to an object | this thing, now | the phone at night, the bill, the clock |
| Push in → hold → pull back | a moment of change, then calm | the heart filling, then the room around it |

**Zoom scale** (`camAt` keyframes, zoom eased in log space so it feels steady):

| Shot | Zoom | Frames |
|---|---|---|
| Wide | 0.95–1.05 | whole figure, its things, the ground |
| Medium | 1.3–1.5 | figure from the knees up |
| Close | 1.7–2.0 | chest and heart, or the held object |
| Detail | use an inset (below), not the camera | a needle, a screen, a number |

- **Every push earns its pull.** A push to Close is followed, in the same shot, by a hold of ≥ 0.7 s and a slow pull back (≥ 1.5 s), or by a cut on a breath. Never two pushes in a row.
- **Speed**: in ≥ 1.2 s, out ≥ 1.5 s; never faster than ×1.6 per second. No zoom on the ayah card, the verdict or the care note (locked).
- **At most two zoom moves per 10 s.** Calm films die on restless cameras.
- Titles, subtitles, callouts, insets and the watermark are screen space: they never zoom.

Keep the subject inside the vertical safe zone (§4); text beside the figure, never on it. Cut on a breath or move through something; no wipes, no zoom-blur.

## 6b. Cinematic scene (one person vs one force)

Use **only** when the line is the person *alone* against *one* big thing (people's verdict, fear, debt, loneliness, the night). Comparisons, lists, steps, before/after stay in the detailed style (§1, §8). The ayah card and du'a stay calm, never cinematic. **1–2 per film**: usually the cold open and the lowest point (creator, 2026-12-02).

- **Space**: 1-point perspective hall (`hall`): floor lines to the vanishing point, thin rays in the air. Camera is a real dolly in Z (`cam3`, `proj`): pillars rush past and blur near the lens.
- **Mass**: solid ink pillars (`pillar`) frame the figure; the figure is small (5–15 % of frame height) in the wide.
- **The force**: one giant object 3–8× the figure, in red/amber (people, the worry), never green. One per scene. (`gavel`/`gavelSwing`; add others the same way.)
- **Shots (3, not 1)**: medium on the person with the label/force near → pull back through the space (alone) → the force arrives, wind-up, hit → **aftermath**: near-silence, debris settled, the figure still standing, the living title flips (strike + new line).
- **Impact**: `hitStop` (≈ 5 frames), `shakeAt` (≤ 30 px, decays in < 1 s), `burst` (radial lines), `makeShards`/`drawShard` (debris that lands and stays), `makeCracks`, `dust`, broken pillars (`pillar(..., {brk})`). Once per scene.
- **Type over mass**: `cineText` (paper knockout behind ink) so titles stay readable over pillars.
- **Akhirat / azab** in cinematic: the force is a natural sign named in the Qur'an (the sea closing, 26:63–66; wind, flood, earthquake), never fire on the person, never a face of the punished. Show the moment, then cut to the verse; the verse is the payoff, not the suffering. Never draw Musa, prophets, angels; a story's believers stay off-screen.
- Kit: `cinematic.js` (copy into the film like `ending.js`): `hall`, `cam3`/`proj` (with `ey` low/high angle), `pillar`, `ornateFrame3`, `gavelSwing`, `waterWall` (sea walls that curl and close), `crown`, impact tools. Tests: `demo-cinematic/` ("The verdict", 13.5 s), `demo-cinematic-2/` (Pharaoh and the sea, 10:91, 12.7 s, with voice, captions and `mix.py`: rumble, impact, underwater, bubbles).

## 7. Sound palette

- Soft and sparse: kalimba for things appearing, vibraphone for meaning, a low warm pad under the verdict; no drums. Tempo ≈ 60–72 BPM.
- Foley: rounded pop for an icon, a soft tap when a thread is taken, a tiny falling pluck when it is let go, a dull soft thump when something drops, a breath of air when the hands rise, a glassy descending shimmer for the light, a high shimmer for the card's sweep, faint ticking for a restless object (clock, compass).
- **At least one real near-silence** right before the ayah or the turn; the first sound after it is the most important one.
- **Sound effects sit low**: the foley bus is mixed at `FX_GAIN` ≈ 0.45 (≈ 7 dB down) so no effect rises near the voice; felt, not heard.
- **Script voice: a friend talking, not a poster.** Conversational English with contractions, everyday words and light slang (≤ 1 slang word per line, written out so the TTS reads it: "not gonna lie", not "ngl"). No stiff quote-style one-liners. Qur'an on the card stays verbatim; prophets and the Prophet ﷺ are named respectfully; a hadith paraphrase keeps its meaning.
- Voice: warm and unhurried (≈ 2.1–2.6 words per second), at least 0.6 s between lines, sitting about 10 dB over the music, which dips under every line. Master at −14 LUFS, true peak no higher than −1 dB.

## 8. Native moves

- **The heart states.** Hollow → trembling → heavy → tied → filled. *Fits:* emptiness, anxiety, grief, attachment, contentment.
- **Threads of the dunya.** One person holds thin threads to their things; a glint runs down every thread and stops at the hands, never reaching the heart. Letting go = threads slacken one by one, things stay but dim. *Fits:* "everything is fine but…", busyness, comparison.
- **Falling through the heart.** Things dropped into the hollow heart fall straight through and grey out. *Fits:* "more won't fill it", shopping, likes, success.
- **Du'a and light.** Hands rise, light falls, motes enter the heart, the heart fills. *Fits:* remembrance, salah, tawakkul, the turn of any episode.
- **The ayah card.** The Qur'an speaks on its own card while the figure receives the light. *Fits:* every verse.
- **The empty wallet.** A wallet turned inside out, a moth or a single coin falling out; banknotes counted down to none; a phone screen whose balance ticks down in red. Draw it big and in detail, with a close-up inset. *Fits:* money worry, debt, rizq.
- **The way out (makhraj).** Locked doors on either side; above or between them, a new opening of light appears where there was no door, from an unexpected direction; the figure turns toward it. Green, from above. *Fits:* 65:2–3, hardship and ease (94:5–6), any "from where you don't expect".
- **Heavy bag.** The figure carries a bag of worries labelled with small icons; sets it down; the shoulders rise. *Fits:* stress, overthinking, tawakkul.
- **The restless compass / clock.** A held compass whose needle wanders, a clock ticking fast; it settles when the heart fills. *Fits:* lost direction, rushing, overthinking at night.
- **The living title.** Key words top left, written on the spoken word, then struck, underlined or swapped as the story turns (§4). *Fits:* every scene.
- **Callout.** A small ink dot on the thing, a thin mute leader with one elbow that draws itself (~0.5 s), then a small-caps label (one or two words) and optionally one mute line of note. Points at the heart, a hand, an object: names *what* the viewer is looking at when the voice is about to explain it. Screen space, beside the figure, never over the face-less head or the title. Ink and mute only (never the accent). It replaces the scene title, never sits beside one: one callout per scene; it stays until its idea has been said (≥ 1.9 s for the label, ≥ 2.9 s with a note). *Fits:* "notice this", the moment a state changes, labelling the heart.
- **Close-up inset.** A paper disc (r ≈ 110–150 px, ink ring) shows a detail at ×2.5–4: a dashed ring marks the source, a dashed leader joins them; the source keeps moving in sync inside the disc. For details too small to read at Wide (a wandering needle, a phone screen, a clock face) while keeping the whole figure in frame. One at a time, without a callout (the close-up explains itself); place it in empty space, never over subtitles. One focus tool per scene: a push-in OR an inset, not both. *Fits:* restless objects, "look closer".
- **Heart by thirds.** The heart fills from the bottom in steps (`chestHeart(..., level)`): one third per small habit, full only at the last. *Fits:* "begin small", three steps, building a routine.
- **Step diagram.** Small steps stacked top to bottom (vertical frame), each row = figure in its pose + its object + one word, the heart one level fuller per row. *Fits:* any "first, then, then" list.
- **The crowd, only when named.** A chain of people holding hands, or a ring, only when the line is about many (ummah, family, comparing yourself to others).

## 8b. Thumbnails (every film): two, never all dark, always a light source

- **Two thumbnails per film**, both their own scene (`?scene=thumb&v=1`, `?scene=thumb&v=2` in `full.js` → `thumbnail()`), never a frame of the film. `build.sh` writes `thumbnail-1.jpg` and `thumbnail-2.jpg` (1080×1920) so the creator can A/B them.
  - **v1 = light**: `thumbBackdrop('light')` (warm paper + sunrise wash). The default for the feed.
  - **v2 = lit-dark**: `thumbBackdrop('dark')` (night) but never flat: a strong light source carries it.
- **A light source in every thumbnail, subtle and from the story** (`glowSpot(x, y, r, a, rgb, rays)` in `ending.js`): the light must come from a real object in that scene and make sense there: the phone screen, the desk lamp, the laptop, daylight through a drawn window, a door left open. Draw the source (the window, the lamp), then a small pool of light around it: `r` ≈ 1–1.5× the source's size, default alpha, **no rays** except sun through a window. Never a bloom bigger than the figure, never a starburst behind a laptop or a phone, never a glow with no source (creator, 2026-12-01, film `unseen-work`: "terlalu lebay cahayanya dan gak sesuai konteks"). The eye should go to the story's object because it's lit, not because it shines.
- Pitfall: a thumbnail glow that's brighter than anything in the film, or warm light on a scene where nothing gives light, reads as a filter, not a story. Check it next to a frame of the film: the light should look like the same world.
- **Its own hook line**, 2 short lines at ~118–124 px (`thumbTitle([[line, highlight?], ...], y, size, kicker)`): a contradiction or a confession the viewer recognises ("Typed it. / Never sent."). One line gets a **highlighter swipe** (`highlight`, warm amber): the only colour block on the text. One small-caps kicker under it (series: "ABOUT YOU · PART 2"). Never the film's first title or a sentence the film says.
- **One image of the topic's core**: the figure(s) large with the topic's concrete objects; the heart only in a heart film. No subtitle, no callout, no ayah card. Green stays reserved (Islamic films: the calm is the payoff).
- Keep the vertical safe zones (§4); text in the top half, the subject in the middle. Watermark: green on v1, cream on v2.
- Islamic films keep the same two-thumbnail rule; their v2 may use the `night` mood with the du'a light as its source.

## 8b-2. Ending (every film): choice, then the Hi Amar banner

Shared module `ending.js` (copy into the film, load after `people.js`/`core.js`, before `full.js`). In `full.js`:
`const END = { choice?: { q, A, B }, next?, handle? }; const T_END = DUR; window.DUR = DUR + endingLength(END);` and in `render`: `if (ending(t, T_END, END)) return;` after the subtitle, watermark after that.

- **Series films (Part 1, 2, …): a choice card** (`END.choice`, ≈ 4.2 s) right after the last line: the question ("What would you do?", "Would you go?") + two answer cards **A / B** that pop in, and "COMMENT A OR B". Always on a light card in any mood. The two answers are real, opposite and both defensible (that's what makes people comment); no "obviously right" answer. Not for one-off films unless the story is a dilemma.
- **Every film: the Hi Amar banner** (≈ 3.8 s, last frames): the Hi Amar logo large, **FOLLOW** (green) and **SUBSCRIBE** (ink) buttons, then `END.next` ("Part 3 — the café") and `END.handle` (small caps). Light paper, a soft green glow; a three-note chime (`banner` event).
- Islamic films: the care note and sources come before the ending (they are part of the film); the banner closes. `POST.md` pinned comment repeats the choice question.
- Sound events: `choice` (two soft pops for A / B), `banner` (rising three-note chime); in `mix.py`, quiet like all foley.

## 8c. Post copy (every film): `POST.md`

Written by the agent with the treatment (it needs the film's context), saved in the film folder next to the mp4. Language = the film's language.

- **Titles**: 3 options, ≤ 60 characters. The first echoes the thumbnail hook; the others: a question the viewer asks themselves, and a contradiction ("fine, yet empty"). Curiosity, never a false promise; no ALL CAPS, no "you won't believe".
- **Caption**: line 1 is the hook, ≤ 80 characters (the only line shown before "more"). Then 3–5 short lines that follow the film's arc; the ayah quoted with its citation (same verified translation as the card); one small action; a soft CTA (save it, send it to someone). Never promise a cure.
- **Care note** whenever the topic touches mental health (same wording as the film's end).
- **Sources** line (Qur'an citations).
- **Hashtags**: 4–6, topic first, then niche (#islamicreminder), then brand (#hiamar). No hashtag stuffing.
- **Pinned comment**: one open question that invites a personal answer.

## 9. Pitfalls

- **People as things.** Drawing work, money or health as extra people: the viewer reads "friends". Use objects.
- **The lonely line.** A vertical line from the head or chest reads as an antenna or puppet string. Use du'a + light.
- **Floating symbols.** A compass or icon hanging alone at the top of the frame connects to nothing. Hold it, tie it, or remove it.
- **Pasted heart.** A big heart over the neck and shoulders looks stuck on. Keep it small, inside the chest, arms in front.
- **Heart by habit.** A heart in a film whose script never mentions the heart or a feeling reads as decoration (creator, 2026-11-30, film `rizq`). Leave it out; draw the situation.
- **Bare lines.** A figure on an empty ground line with small generic icons tells nothing. Each scene needs a place and concrete details (money = wallet, notes, coins, a balance; not just a line to an icon).
- **Drawing the unseen.** Never draw Allah, prophets, angels, or the Kaaba's interior; never show a face for the Prophet's companions. Light, text and direction only.
- **Green elsewhere.** Green for anything that doesn't come from Allah breaks its meaning (no green for "success", "money", "nature"); green before the turn spoils the climax.
- **Colour ping-pong.** Changing the mood every scene, or cutting between moods, reads as busy, not dramatic. One mood per act, slow crossfades, ≤ 4 changes.
- **Red as decoration.** Red/amber on titles, labels or backgrounds turns into alarm. They belong to the worry and what pulls it.
- **Dark ink on dark paper.** On `night`, draw with `C.ink` (cream), never a hard-coded dark colour; check the watermark switched.
- **Platform UI.** On TikTok/Shorts the bottom ~380 px and the right edge are covered by buttons and captions: nothing important there.
- **Landscape habits.** Wide rows of objects don't fit 1080 px: stack vertically (two columns, or top-to-bottom steps).
- **Walls of text / preaching.** One statement per screen; the voice carries the argument.
- **Unverified Arabic.** Take each ayah's Arabic from a verified source (Tanzil text) and a named translation; never type it from memory.
- **Hands through bodies.** Du'a forearms must sweep outward, not through the torso; check at 0.2 s steps.
- **Too fast.** Calm films die when cut on every beat; hold.
- **Zoom ping-pong.** Push in, push out, push in again within seconds feels seasick. One move, a hold, then the release.
- **Callout clutter.** Labels on everything turn the film into a diagram sheet. Only what the voice is about to explain; one or two words.
- **Title echoes subtitle.** The same sentence as a big title and as a subtitle splits the eye for no gain. Cut the title to key words; never remove the subtitle.
- **Dead titles.** A title that just fades in and sits there is a caption. Time each word to the voice and give it one reaction (strike, underline, swap).
- **Stacking tools.** Title + callout + inset + labels in one frame = nowhere to look. One reading point, one focus tool.
- **Zoomed type.** Text drawn inside the camera grows and blurs with the zoom. Titles, callouts and insets are screen space (`toScreen`).
- **Things under the title.** A push-in moves world objects up toward the title zone; start falling objects and props below y ≈ 560 on screen.

## 10. Engine

> Skill layout (2026-12-02): the film template is `$SR/template/` (copy with `scripts/new-film.sh`), proven films in `$SR/examples/`. Paths below that say `demo/…` mean the matching file in `template/` (`demo/icons.js` → `template/icons.js`, `demo/full.js` pieces → `template/core.js` / `people.js`).

- `demo/index.html`: colour tokens `C`, canvas 1080×1920, paper, skeleton (`joints`), figure drawer (`figure`), springs, text (`text`).
- `demo/brand/`: Hi Amar originals (`hi-amar-dark.png`, `hi-amar-light.png`) and the transparent watermarks cut from them (`hi-amar-green.png`, `hi-amar-cream.png`).
- `demo/icons.js`: the line-art icon set (`icon(name, x, y, size, {a, k, col, lw, mode, rot, rot0, solid})`): heart, briefcase, sofa, people, calendar, health, coins, house, phone, bag, arrow, trophy, clock, gift, hourglass, mat, ret, compass, talk, star8, door, lock, bill (mode 'due' = red total), clock2 (moving hands), wallet (mode 'empty' = pockets out), banknote, lamp, cup (mode 'hot' = steam), laptop, notebook (from film `rizq`). Copy new icons back here when a film proves them. Add new icons here as scripts need them.
- `ending.js`: shared ending (`choiceCard`, `followBanner`, `ending`, `endingLength`) and thumbnail pieces (`thumbBackdrop`, `glowSpot`, `highlight`, `thumbTitle`). Copy into every film (§8b, §8b-2).
- `tts_gemini.py`: optional Gemini TTS (same interface as tts.py; needs GEMINI_API_KEY; free tier = 10 requests/day per model; use `--tag` on newer models so the style isn't read aloud; ask for a normal, calm voice, never whisper).
- `demo/full.js`: the film; reusable pieces: `chestHeart` (hollow/filled + glow), `dua(pose, k)`, `holdPose`, `lightFall(...)`, `thread(...)`, `ayahCard(t, x, y, w, h, t0, a)` (edit `AYAH_AR` and the meaning lines per verse), `sparkle`, `drawJoined` (only for named crowds), camera `camAt(t, [[t, cx, cy, z], ...])` + `shot(cam, fn)` + `toScreen(cam, x, y)`, `callout(t, t0, ax, ay, lx, ly, LABEL, {note, a})`, `inset(t, t0, cam, wx, wy, zoom, sx, sy, r, draw, a)`, `chestHeart(x, gy, S, a, fill, k, level)` (level 0–1 for thirds), `subtitle` (wrapped, vertical), `hText`, `hLines`, `wrap`, `watermark`; layout constants `M` (margin) and `SUB_Y`.
- `examples/rizq/full.js` (film `rizq`, no heart, living titles): copy these pieces into a new film: `living(t)` + `TITLES` (living titles: per-word timing, `strike`, `under` with `'sig'` for green) and `handLine` (hand-drawn strike/underline); `wayOut` (arch of light = the way out); `door` (framed door, with `lock` icon and chain); `bedroom(t, clockRot, n)` (2 AM ↔ dawn: curtains, moon/sun, lamp glow, cup, nightstand, clock); `seat` + `seatedPose` + `duaSide` (sitting on a bed edge, du'a while seated); `handsOf`; `ayahCard` for several clauses arriving with the voice (`AYAH` list + `fitSize`). `examples/rizq/mix.py` adds `tick`, `door`, `lock`, `pen`, `drop` sounds.
- `demo/mix.py`: synthesised score and foley driven by `events.json` (`ipop`, `clasp`, `release`, `drop`, `raise`, `light`, `card`, `shine`, `fill`, `heart`, `spin`, `north`, `verdict`).
- Proven films to copy pieces from: `examples/`.

## 10b. Hooks (every film): controversial, then paid off

The first line decides the film (50–60 % of drop-offs happen in the first 3 s; aim ≥ 70 % still watching at 3 s). A description of a moment is not a hook (creator, 2026-12-02: "terlalu kaku… harus menampar, kontroversial, atau relate"; "Maybe Allah keeps you broke on purpose" was still too soft).

**Formulas** (from viral money/rizq hooks; offer 3 different ones per film, ≤ 10 words, no "maybe", no hedging):
1. **Contrarian rule**: "[Normal good habit] will keep you [bad outcome]." ("Payments will keep you broke." — Dave Ramsey)
2. **Belief flip**: "[What everyone believes] is a lie." / "[Safe value] is actually [opposite]."
3. **Callout**: "You're not [label]. You're [harder truth]." ("You're not broke. You're distracted.")
4. **Hidden reason**: "The real reason your [X] is [blocked]." (dominant format in Muslim rizq content)
5. **Fairness question**: "Why does [he] get [X] and not you?" (Omar Suleiman, *Why Me*: "Why are some Muslims so poor and some so rich?")
6. **Insider secret**: "Nobody at the masjid will tell you this."
7. **Relate in their own words**: the exact sentence they think ("Paid on the 25th. Broke by the 28th.")

Line 2 doubles down, never softens ("I said what I said." / "And it's not your fault.").

**Red lines** (controversy must be true and paid off by the source on screen): never imply Allah is unjust, stingy or punishing; never "hard work is useless" or "being poor is better"; never "your poverty is because of your sins"; never promise wealth for a du'a or dhikr; never present a weak narration as hadith (e.g. the Tabarani "only poverty suits some of My servants"). A harsh claim like "Allah is holding your money back on purpose" is allowed only when the film shows the verse that makes it true (42:27) and reframes "on purpose" as mercy, not punishment.

## 11. Variation space

Free in every film: structure, whether there is a heart at all, which objects and how detailed, the setting and its props per scene, the look per scene (density, fills, insets, close-ups), the cast (by the script), pacing within the calm tempo, the verse(s). Go further per scene when the script asks for it.

- **Default storytelling arc** (creator-approved, film `not-everything`, 2026-12-01): research who relates first → **cold open on a lived moment** (a dreaded text, a question; ≤ 8 words). The moment is the *picture*; the first line must **punch**: a slap that calls the viewer out, a controversial claim the source later pays off truthfully, or the exact words they think ("Paid on the 25th. Broke by the 28th."). Never a neutral caption of the scene (creator, 2026-12-02: "terlalu kaku… tidak akan hook"); line 2 keeps the pressure → first-person **confession** → 2–3 **specific everyday examples**, each an object → a self-aware truth with a light twist → **one metaphor drawn as a concrete object** that carries the argument → the source as support (one ayah card, at most one hadith in plain words) → a **reframe** ("It's not about X. It's about Y.") → a small action → an **ending that pays off the opening frame**. Use it unless the topic clearly needs another shape.
- **Three structures**: one restless day that ends in calm; before/after on the same object; three small habits, each filling a third of the heart.
- **Three openings**: the hollow heart close-up; the person surrounded by their things; a sleepless night (bed, clock, phone glow).
- **Three endings**: du'a under the light with the heart full; the person sets the bag down and walks on lighter; the same opening frame, now calm.
- Always close with the care note when the topic touches mental health: if it stays heavy, talk to someone you trust or a professional.
