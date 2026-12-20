# Credits and licences

Every asset in the Cautio demo video, with its source and licence.

## Music

`assets/music/music-bed.wav`: **"Cautio bed"**, an original composition synthesised by
`scripts/make_music.py` for this project. No samples, no third-party material.
Licence: owned by the project owner, free to use in the hackathon submission and public
sharing. Approved by the owner on 20 December 2026.

## Sound effects

`assets/sfx/*.wav`: all 16 effects are original synthesis by `scripts/make_sfx.py`.
No sampled or third-party material. Licence: owned by the project owner.

## Voice-over

`assets/vo/*.ogg` and `assets/vo-processed/*.wav`: generated with the Edge neural TTS
voice through the Hermes `text_to_speech` tool, approved by the owner on 20 December 2026.
The narration script is original (`VOICEOVER.md`).

## App UI

`assets/ui/*.png`: real captures of the owner's own Cautio application, taken with
Playwright Chromium (UI-SOURCES.md). `pre-send-opay-100.jpg` is the owner's own OPay
pre-send screenshot, supplied and approved by the owner.

## Fonts

`assets/fonts/InstrumentSans-var.ttf` (Instrument Sans, SIL Open Font License 1.1) and
`assets/fonts/IBMPlexMono-Regular.ttf` (IBM Plex Mono, SIL Open Font License 1.1), copied
from the Cautio app, which already ships them.

## Logo

`assets/cautio-logo.png`: the owner's Cautio mark, from the app's `public/`.

## Software used (not redistributed)

Node.js 26, Playwright 1.66.1 with its Chromium build, FFmpeg, Python 3.14 with numpy,
and the Hermes `text_to_speech` tool (Edge provider).
