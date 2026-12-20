# Cautio demo video

A 150 second hackathon demo for Cautio, built with the motion design skill
(Motion-Design-Studio) as a deterministic HTML timeline rendered frame by frame.

Deliverable: `out/cautio-demo.mp4`, 1920x1080, 30 fps, H.264 with AAC audio.

## What is here

```
demo-video/
  STORYBOARD.md        scene-by-scene plan (purpose, composition, animation, timing)
  VOICEOVER.md         narration script with scene timings
  CREDITS.md           every asset, its source and licence
  assets/
    fonts/             the app's own Instrument Sans + IBM Plex Mono
    ui/                real captures of the running Cautio app (UI-SOURCES.md)
    vo/                raw generated voice-over (one file per scene)
    vo-processed/      48 kHz mono, loudness-normalised narration
    music/             the composed music bed
    sfx/               16 synthesised sound effects
    mix/               final mixed soundtrack (wav + mp3)
  src/
    demo.html          the stage: type, palette, panels, caption plate
    timeline.js        the timeline: every scene as a pure function of time
  scripts/
    capture.cjs        captures the real app UI with Playwright
    make_music.py      composes the music bed
    make_sfx.py        synthesises the sound effects
    mix_audio.py       mixes voice, music (ducked) and SFX
    render_stills.cjs  renders individual stills (the review gate)
    render_frames.cjs  renders every frame as a PNG
    encode.sh          encodes frames + mix into the final MP4
  out/                 stills, frames and the final video (not committed)
```

## Tool versions

- Node.js 26.12.1, npm 12.2.2
- Playwright 1.66.1 (from the Cautio app's devDependencies) with its bundled Chromium
- FFmpeg (system), Python 3.14.9 with numpy

## Render again

```bash
cd demo-video
# 1. real UI captures (needs the Cautio app running on http://127.0.0.1:3100)
node scripts/capture.cjs
# 2. audio
python3 scripts/make_music.py assets/music/music-bed.wav
python3 scripts/make_sfx.py assets/sfx
python3 scripts/mix_audio.py
# 3. stills for review
node scripts/render_stills.cjs --all
# 4. all frames (about 30 minutes), then encode
node scripts/render_frames.cjs
bash scripts/encode.sh
```

The timeline is deterministic: `window.__setTime(t)` puts the stage in the exact state
for time `t`, so any frame can be rendered alone and the output is reproducible.
