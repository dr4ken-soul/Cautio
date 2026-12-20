#!/usr/bin/env python3
"""Synthesize the sound-effect set for the Cautio demo video.

Original synthesis, no sampled or third-party material (see CREDITS.md).
Thin, warm, UI-scale sounds that sit under the narration.

usage: python3 make_sfx.py assets/sfx
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np

SR = 48000


def t_axis(dur: float) -> np.ndarray:
    return np.arange(int(dur * SR)) / SR


def save(path: Path, x: np.ndarray, peak: float = 0.6) -> None:
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    import wave
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("wrote", path.name)


def lp(x: np.ndarray, cutoff: float) -> np.ndarray:
    n = len(x)
    freqs = np.fft.rfftfreq(n, 1 / SR)
    spec = np.fft.rfft(x)
    spec *= 1.0 / (1.0 + (freqs / cutoff) ** 4)
    return np.fft.irfft(spec, n)


def hp(x: np.ndarray, cutoff: float) -> np.ndarray:
    n = len(x)
    freqs = np.fft.rfftfreq(n, 1 / SR)
    spec = np.fft.rfft(x)
    spec *= (freqs / cutoff) ** 4 / (1.0 + (freqs / cutoff) ** 4)
    return np.fft.irfft(spec, n)


def main() -> int:
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "assets/sfx")
    out.mkdir(parents=True, exist_ok=True)
    rng = np.random.default_rng(11)

    # 1. thud: low body plus a click, for a verdict or a name landing
    t = t_axis(0.5)
    thud = np.sin(2 * np.pi * (70 * np.exp(-t * 12) + 45) * t) * np.exp(-t * 14)
    thud += np.exp(-t * 120) * rng.standard_normal(len(t)) * 0.15
    save(out / "thud.wav", thud, 0.7)

    # 2. click: dry UI press
    t = t_axis(0.12)
    click = hp(rng.standard_normal(len(t)) * np.exp(-t * 900), 2500) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 220) * 0.4
    save(out / "click.wav", click, 0.35)

    # 3. key: mechanical keystroke, several takes
    for i in range(4):
        t = t_axis(0.09)
        body = lp(rng.standard_normal(len(t)) * np.exp(-t * 260), 3200)
        tick = np.sin(2 * np.pi * (900 + 130 * i) * t) * np.exp(-t * 400) * 0.5
        save(out / f"key-{i + 1}.wav", body + tick, 0.3)

    # 4. tick: field landing, soft and high
    t = t_axis(0.15)
    tick = np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 90) + np.sin(2 * np.pi * 3300 * t) * np.exp(-t * 140) * 0.3
    save(out / "tick.wav", tick, 0.3)

    # 5. pop: a card or row landing
    t = t_axis(0.2)
    pop = np.sin(2 * np.pi * (420 * np.exp(-t * 18) + 180) * t) * np.exp(-t * 25)
    save(out / "pop.wav", pop, 0.5)

    # 6. chime: the Clear verdict
    t = t_axis(0.9)
    chime = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * (3 + i)) * 0.4 for i, f in enumerate((880, 1320, 1760)))
    save(out / "chime.wav", chime, 0.35)

    # 7. impact: the Stop verdict, heavier
    t = t_axis(0.8)
    imp = np.sin(2 * np.pi * (55 * np.exp(-t * 6) + 30) * t) * np.exp(-t * 7)
    imp += lp(rng.standard_normal(len(t)) * np.exp(-t * 60), 1200) * 0.3
    save(out / "impact.wav", imp, 0.75)

    # 8. swish: panel or page move, air with a soft tail
    t = t_axis(0.45)
    swish = lp(rng.standard_normal(len(t)) * np.exp(-((t - 0.12) ** 2) * 60), 5000)
    save(out / "swish.wav", swish, 0.35)

    # 9. riser: 2s build into a cut
    t = t_axis(2.0)
    riser = lp(rng.standard_normal(len(t)), 1200) * (t / 2.0) ** 2.4
    riser += np.sin(2 * np.pi * (200 + 600 * (t / 2.0) ** 2) * t) * (t / 2.0) ** 3 * 0.2
    save(out / "riser.wav", riser, 0.45)

    # 10. whoosh-band: the gradient wipe
    t = t_axis(0.6)
    band = lp(rng.standard_normal(len(t)) * np.exp(-((t - 0.3) ** 2) * 30), 3500)
    save(out / "band.wav", band, 0.4)

    # 11. stamp: the verdict stamp landing
    t = t_axis(0.35)
    stamp = np.sin(2 * np.pi * 120 * t) * np.exp(-t * 40) + hp(rng.standard_normal(len(t)), 1800) * np.exp(-t * 500) * 0.4
    save(out / "stamp.wav", stamp, 0.65)

    # 12. term: terminal data blip
    t = t_axis(0.12)
    term = np.sin(2 * np.pi * 1400 * t) * np.exp(-t * 160) + np.sin(2 * np.pi * 2100 * t) * np.exp(-t * 220) * 0.4
    save(out / "term.wav", term, 0.28)

    # 13. lock: the final logo thunk
    t = t_axis(1.2)
    lock = np.sin(2 * np.pi * (65 * np.exp(-t * 5) + 40) * t) * np.exp(-t * 5)
    lock += np.sin(2 * np.pi * 196 * t) * np.exp(-t * 4) * 0.3
    save(out / "lock.wav", lock, 0.7)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
