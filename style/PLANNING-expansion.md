# Planning: Expansion — Akhirat Scenes & Kesehatan Variant

Two additions to Stickman Amar. Both reuse the existing camera system
(`camAt`/`shot`/`toScreen`), `inset`, and `callout` — no new mechanism needed,
only new icons + scene recipes.

## A. Akhirat scenes (core Islamic content, not a separate variant)

Alam kubur / neraka / surga are core Islamic concepts, so these live in the
main style (STYLE.md), not a spin-off. Keep the existing rules: one person,
symbolic not literal, no depicting Allah or angels' form — represent their
*effect* (light, question, record) same as du'a is drawn as light, not a
figure.

### New icons (icons.js)
- `grave` — plain mound + headstone slab, no name/text (alam kubur)
- `scale` — simple balance/mizan, two pans
- `bridge` — thin line over a dark gap (shirat), can narrow/widen via param
- `book2` — closed book with a ribbon (catatan amal), vs `bookOpen` version
- `gateLight` — arch filled with light (pintu surga) — reuse `lightFall` glow
- `gateDark` — arch filled with smoke/dark texture (pintu neraka)
- `garden` — a few simple trees + water line (surga glimpse)
- `flame` — simple flame shape, used sparingly, never on the person

### Scene recipes
1. **Alam kubur (intro)**: wide shot, figure lying still, `grave` icon settles
   over them as scene turns dark (`mood: night`); callout = the verse/fact
   being taught (e.g. first question). No gore, no literal body — the figure
   just fades under the mound outline.
2. **Mizan (timbang amal)**: medium shot, figure stands beside `scale`;
   `book2` icons drop into each pan one at a time, pan tips — visualize
   "berat" by tilt angle, not by number.
3. **Shirat (jembatan)**: `bridge` drawn thin over dark gap, figure mid-step,
   camera push to close on the footing; light (`lightFall`) ahead = guidance,
   not literal fire shown under — keep the drop implied by darkness, not flame.
4. **Neraka (warning beat, not the subject)**: single `gateDark` + small
   `flame` inset, held briefly (1–2s), mood `heavy`/dark palette, red only on
   the heart if the beat is about a specific sin. Never a full "scene" wallow
   — this style's job is ketenangan, so neraka is a brief consequence-beat,
   not the visual centerpiece.
5. **Surga (closing hope beat)**: `gateLight` + `garden`, same device as the
   existing du'a+light ending — treat it as an extension of `lightFall`,
   not a new ending device. Mood `calm`, green accent.

### Rule to keep
Afterlife beats stay **brief and symbolic** — same "concrete but not
graphic" logic already used for money/anxiety scenes. The fix/turn is still
du'a + light; neraka/kubur are motivation beats, not dwelt on.

## B. Kesehatan variant (new icon set, same skeleton)

Same person/object/zoom rules as Islami/Psikologi; new domain = physical
health instead of inner state. Du'a+light ending still applies if the script
ties recovery/comfort to Allah; otherwise close on a calm practical beat
(rest, water, doctor visit) — no heart unless script names a feeling.

### New icons (icons.js)
- `bloodDrop` — single teardrop, line-art, red only when `mode:'low'/'high'` needs it
- `pressureGauge` — tensimeter dial + needle, `rot` param for needle angle
- `heartRateLine` — short EKG squiggle, can animate via `rot`/phase param
- `thermometer` — simple tube + bulb, fill level param
- `pillBottle` — small bottle + a couple pills beside it
- `bandage` — crossed strip, for injury topics
- `stethoscope` — loop + two earpieces (doctor visit scenes)

### Scene recipes
1. **Symptom beat**: figure holds chest/head (existing pose system), inset
   zooms to `heartRateLine` or `pressureGauge` — callout shows the number
   (e.g. "140/90") same as money callouts show totals.
2. **Diagnosis/checkup**: medium shot, `stethoscope`/doctor prop, figure
   seated; no need to draw a second person unless script names the doctor
   (then it's the one allowed "other" per existing one-person rule).
3. **Treatment/recovery**: `pillBottle`/`bandage`/water glass, calm tempo,
   mood shifts toward `calm`.
4. **Closing**: du'a+light if script frames health as rizq/trust in Allah;
   otherwise a plain calm close (figure resting, light through window) —
   don't force a heart or du'a where the script doesn't call for it.

### Explicitly not doing
No anatomical diagrams, no realistic organs/vessels — stays line-art/paper
style. If a script ever needs real anatomy (e.g. explaining an organ's
function in detail), that's a different style, not this one.

## Build order
1. Add the 4 akhirat icons used most often first: `grave`, `bridge`,
   `gateLight`, `scale` (covers most common topics: kubur, shirat, mizan).
2. Add health icons as a topic actually needs them (don't pre-build the
   whole set) — `bloodDrop` + `pressureGauge` first since those are the
   most requested (darah/tensi).
3. Update STYLE.md with the "akhirat beats stay brief" rule once the first
   akhirat film is made and the pacing is validated in practice.
