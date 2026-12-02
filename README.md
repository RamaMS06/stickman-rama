# Stickman Amar

A Claude Code skill that makes short vertical films (1080×1920, TikTok / Reels / Shorts) entirely in code, in **Stickman Amar**, the art style of the Hi Amar channel. One stick figure, the concrete things of their day, Islamic everyday reflections that end in calm (du'a, falling light, a shining Arabic ayah card), cinematic set pieces for "one person against one force", word-synced caption cards, synthesised voice and score, two thumbnails and post copy.

## Install

```sh
git clone https://github.com/RamaMS06/stickman-amar ~/.claude/skills/stickman-amar
sh ~/.claude/skills/stickman-amar/scripts/setup.sh   # node ≥ 20, python 3.11–3.13, ffmpeg; fetches the voice model (~340 MB) and headless Chromium
```

## Use

In Claude Code: `/stickman-amar <topic>` or "make a Stickman Amar video about …". The skill researches, shows 3 hooks and a script for review, then builds, renders and writes `POST.md`.

By hand: `sh scripts/new-film.sh my-film` → write `voice/lines.json`, `sc.js`, `full.js` → `sh ~/Documents/video/my-film/build.sh`.

## Layout

`SKILL.md` workflow · `style/` the style rules · `template/` a film project · `engine/` renderer, TTS, ASR, SFX · `examples/` proven films · `scripts/` setup and new film.

Licences: see `NOTICE.md`. The Hi Amar brand files are not licensed for reuse.
