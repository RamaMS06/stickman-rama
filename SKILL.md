---
name: stickman-amar
description: Make a short vertical film (TikTok / Reels / Shorts, 1080×1920) in the creator's own art style "Stickman Amar" (formerly Stickman Rama / Stickman Ketenangan) for the Hi Amar channel, entirely in code. One stick figure, drawn everyday objects, Islamic everyday psychology ending in calm (du'a, falling light, shining Arabic ayah card), cinematic set pieces for one-person-vs-one-force scenes, word-synced caption cards, voice, score, two thumbnails and post copy. Use when the user asks for a video / film / short / reel / "buat video" in Stickman Amar or about an Islamic / self-reflection / akhirat topic for Hi Amar; also to revise the style or its kits. Self-contained: does not need the lemo-opuscar library.
---

# Stickman Amar: from idea to post

`SR=~/.claude/skills/stickman-amar`. Everything is here; no other library or style needs to be opened.

| Path | What |
|---|---|
| `style/STYLE.md` | **The style (law).** §1 essence, §3 colour, §4 type + captions, §6 camera, §6b cinematic, §8 native moves, §8b thumbnails, §8b-2 ending, §8c post copy, §9 pitfalls, §10b hooks. Read the sections the step needs, not the whole file every time. |
| `style/CHANGES.md` | Why each rule exists (creator decisions). Only read it when a rule is in question. |
| `template/` | A film project: `index.html` (rig), `core.js` (timing, camera, ayah card, living titles), `people.js`, `icons.js`, `ending.js`, `cinematic.js`, `subtitle.js`, `sc.js` + `full.js` (stubs), `mix.py`, `build.sh`, brand, fonts |
| `engine/` | Renderer (Playwright → mp4), `mux.sh`, Kokoro TTS, Whisper ASR check, `sfx.py` |
| `examples/` | Proven films to copy pieces from (`what-if-night`, `demo-cinematic`, `demo-cinematic-2`). Read only the piece you need. |
| `scripts/` | `new-film.sh <slug>`, `setup.sh` (once per machine), `standalone.sh` |

Talk to the creator in their language (usually Indonesian). Films are in English.

## Workflow (every film)

1. **Research.** Who relates, in which exact moments, in their words. Real viral hooks for the topic (web search). Verified sources: Tanzil Arabic plus a named translation (Sahih International); flag any weak hadith; don't overstate studies.
2. **Hooks + script for review. Stop here.** Show 3 hooks, each with a different formula (§10b): first frame + first line ≤ 10 words, a real punch, no "maybe". Line 2 doubles down. Then the full script table: line · VO · visual · title key words · cinematic? Arc (§11): lived-moment cold open → confession → 2–3 concrete examples → self-aware twist → one metaphor object → source (one ayah card, ≤ 1 hadith) → reframe → small action → ending pays off the opening. Voice: a friend talking, contractions, ≤ 1 slang word per line, written out ("not gonna lie"). Mark the 1–2 cinematic scenes (§6b: the person alone vs one force only; comparisons and lists stay detailed). Series: an A/B choice question. **No TTS or render until the creator approves.**
3. **Treatment** (short `TREATMENT.md`): mood script (≤ 4 changes, never end dark), heart or not and why (§1), per scene the place + 3–6 details or the cinematic force, camera moves (§6: ≤ 2 zooms per 10 s), key caption word per line.
4. **Build.**
   - `sh $SR/scripts/new-film.sh <slug>` creates `~/Documents/video/<slug>/`.
   - Write `voice/lines.json`. Use a `"say"` field for phonetic fixes ("Allaah"), which `tts_say.py` re-voices. Use an `"asr"` field for the expected transcript.
   - `VOICE_ONLY=1 sh build.sh` makes the voice + `voice/words.js`. Fix any ASR DIFF line by ear.
   - Write `sc.js` (scenes), and in `full.js` fill `SCRIPT`, `SCENES_`, `TITLES`, `CAP_KEYS`, `END`, thumbnails and extra events. Set `GAPS` in `core.js` (pauses before each line; long ones before the turn and the ayah).
   - Check stills before the full render: `node $SR/engine/render/still.mjs <film> 1 5 9 … --size 1080x1920 --out /tmp/x`. Then tile them with ffmpeg `xstack` and look.
5. **Render:** `sh build.sh` writes `<slug>.mp4`, `thumbnail-1.jpg` (light), `thumbnail-2.jpg` (lit-dark), `poster.jpg`, `subtitles_en.srt`.
6. **Check once, fix once:** a frame per scene from the final mp4. Captions never cover the subject (subject above y 1380). One reading point. Green only for what comes from Allah. Watermark visible. Arabic verified. Ending = choice card (series) + Hi Amar banner.
7. **Post copy** `POST.md` (§8c): 3 titles ≤ 60 chars, caption (hook line ≤ 80 chars, ayah + citation, one action, soft CTA), care note when it touches mental health, sources, 4–6 hashtags, pinned question. Add `CREDITS` (sources, fonts OFL, Kokoro Apache-2.0, original score).

## Non-negotiables (details in STYLE.md)

- One person; objects are things, not people. Never draw Allah, prophets, angels, or the punished's face; no fire on the person.
- Ayah: its own shining card, Arabic (Amiri Quran) + meaning + citation, verbatim from a verified source.
- Green #35CD89 = only what comes from Allah (light, ayah card, caption bar, a 'sig' key word). Red/amber = the worry, small.
- Captions: `subtitle.js` on every spoken line (cards, ≤ 4 words, the spoken word pops, one key word). Living title top left on key words, timed to the voice.
- Vertical safe zones: top 240 px empty, watermark at y 250, titles from y 380, subject y 500–1380, captions ≈ 1450, nothing below 1540, right 140 px free of text.
- Calm tempo; at least one near-silence before the turn; SFX low (`FX_GAIN` .45).

## Setup (once per machine)

`sh $SR/scripts/setup.sh` needs node ≥ 20, python 3.11–3.13 and ffmpeg. It links an existing lemo install when present, otherwise installs. After that, `sh $SR/scripts/standalone.sh` copies the linked pieces in, so the old library can be deleted.

## Growing the style

When a film proves a new piece (icon, scene recipe, cinematic force), copy it back: icons into `template/icons.js`, kits into `template/*.js`, rules into `style/STYLE.md` + a row in `style/CHANGES.md`. Keep `~/lemo-my-styles/stickman-amar/` as an archive only; this skill is the source of truth.

Licences and credits: `NOTICE.md` (engine code adapted from Lemo-Opuscar, MIT).
