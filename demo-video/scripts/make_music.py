#!/usr/bin/env python3
"""Compose the 150s music bed for the Cautio demo video.

120 BPM, 4/4, so every cut of the edit lands on a bar line (bar = 2s, 75 bars).
Original composition, synthesized here: no sampled or third-party material,
so the licence is clean by construction (see CREDITS.md).

Structure follows the scene map:
  0:00 intro (sparse, warm)          0:06 groove A (setup)
  0:20 groove A2 (live app)          0:44 lift (the match)
  0:58 tension (stop)               1:10 release (review)
  1:20 dark pulse (terminal)        1:32 groove B (history)
  1:42 deep pad (architecture)      2:10 resolve (endcard)

usage: python3 make_music.py out.wav
"""
from __future__ import annotations

import sys

import numpy as np

SR = 48000
BPM = 120
BEAT = 60.0 / BPM          # 0.5 s
BAR = 4 * BEAT            # 2.0 s
TOTAL = 150.0


def t_axis(dur: float) -> np.ndarray:
    return np.arange(int(dur * SR)) / SR


def note_hz(name: str, octave: int) -> float:
    names = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}
    semis = names[name] + (octave - 4) * 12 - 9   # relative to A4=440
    return 440.0 * 2 ** (semis / 12)


def env_adsr(n: int, a: float, d: float, s: float, r: float, sustain: float) -> np.ndarray:
    a_n, d_n, r_n = int(a * SR), int(d * SR), int(r * SR)
    s_n = max(0, n - a_n - d_n - r_n)
    env = np.concatenate([
        np.linspace(0, 1, max(1, a_n), endpoint=False),
        np.linspace(1, sustain, max(1, d_n), endpoint=False),
        np.full(s_n, sustain),
        np.linspace(sustain, 0, max(1, r_n)),
    ])
    return env[:n] if len(env) >= n else np.pad(env, (0, n - len(env)))


def pad_chord(freqs: list[float], dur: float, gain: float = 0.1) -> np.ndarray:
    t = t_axis(dur)
    out = np.zeros_like(t)
    for f in freqs:
        for detune in (-0.15, 0.0, 0.15):
            ph = 2 * np.pi * (f + detune) * t
            # soft saw: sum of harmonics with 1/n^1.6 rolloff, gentle vibrato
            vib = 1 + 0.002 * np.sin(2 * np.pi * 0.3 * t + f)
            voice = np.zeros_like(t)
            for h in range(1, 7):
                voice += np.sin(ph * h * vib) / h ** 1.6
            out += voice
    out /= (len(freqs) * 3)
    return out * env_adsr(len(t), 0.35, 0.4, 0.7, 0.9, 0.8) * gain


def sub_note(freq: float, dur: float, gain: float = 0.2) -> np.ndarray:
    t = t_axis(dur)
    body = np.sin(2 * np.pi * freq * t) * np.exp(-t * 1.6)
    click = np.sin(2 * np.pi * freq * 4 * t) * np.exp(-t * 30) * 0.25
    return (body + click) * gain


def hat(dur: float = 0.05, gain: float = 0.03, seed: int = 0) -> np.ndarray:
    rng = np.random.default_rng(seed)
    t = t_axis(dur)
    noise = rng.standard_normal(len(t))
    # crude high-pass: difference of noise
    hp = np.diff(np.concatenate([[0.0], noise]))
    env = np.exp(-t * 90)
    return hp * env * gain


def shaker(dur: float = 0.08, gain: float = 0.015, seed: int = 1) -> np.ndarray:
    rng = np.random.default_rng(seed)
    t = t_axis(dur)
    noise = rng.standard_normal(len(t))
    hp = np.diff(np.concatenate([[0.0], noise]))
    env = np.exp(-t * 40) * (1 - np.exp(-t * 300))
    return hp * env * gain


def place(buf: np.ndarray, clip: np.ndarray, at: float, gain: float = 1.0) -> None:
    i = int(at * SR)
    if i >= len(buf):
        return
    n = min(len(clip), len(buf) - i)
    buf[i:i + n] += clip[:n] * gain


def lowpass(x: np.ndarray, cutoff: float) -> np.ndarray:
    """One-pole low-pass, vectorised via cumulative-ish approximation."""
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    # scipy-free one pole: use lfilter-style loop in chunks for speed
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def lowpass_fast(x: np.ndarray, cutoff: float) -> np.ndarray:
    """Cheap FFT low-pass (zero-phase), good enough for pads and noise."""
    n = len(x)
    freqs = np.fft.rfftfreq(n, 1 / SR)
    spec = np.fft.rfft(x)
    spec *= 1.0 / (1.0 + (freqs / cutoff) ** 4)
    return np.fft.irfft(spec, n)


def main() -> int:
    out_path = sys.argv[1] if len(sys.argv) > 1 else "music-bed.wav"
    n = int(TOTAL * SR)
    music = np.zeros(n)

    # Chord progression, 4 bars each, warm A minor family: Am, F, C, G
    chords = [
        (["A", "C", "E"], 2),   # Am
        (["F", "A", "C"], 3),   # F
        (["C", "E", "G"], 3),   # C
        (["G", "B", "D"], 2),   # G
    ]
    roots = {"A": 55.0, "F": 43.65, "C": 65.41, "G": 49.0}

    # --- pads across the whole piece, section-gated ---
    sections = [
        (0.0, 20.0, 0.5, 700),     # intro, warm and quiet
        (20.0, 44.0, 0.7, 1100),   # groove A
        (44.0, 58.0, 0.85, 1600),  # lift
        (58.0, 80.0, 0.55, 800),   # tension
        (80.0, 92.0, 0.45, 500),   # dark pulse
        (92.0, 102.0, 0.7, 1100),  # groove B
        (102.0, 130.0, 0.6, 900),  # architecture
        (130.0, 150.0, 0.8, 1200), # resolve
    ]
    for start, end, level, cutoff in sections:
        t = start
        ci = 0
        while t < end:
            names, octv = chords[ci % len(chords)]
            dur = min(8.0, end - t)
            freqs = [note_hz(x, 3) for x in names]
            clip = pad_chord(freqs, dur, gain=0.12 * level)
            clip = lowpass_fast(clip, cutoff)
            place(music, clip, t)
            t += 8.0
            ci += 1

    # --- sub pulse on beats 1 and 3, from the groove onwards ---
    for bar in range(3, 75):
        start = bar * BAR
        if 58 <= start < 80:      # tension: thin it out
            beats = [0]
        elif start < 20:
            beats = [0] if bar % 2 == 0 else []
        else:
            beats = [0, 2]
        for b in beats:
            root_name = "A"
            root = roots[root_name]
            place(music, sub_note(root, 0.9, gain=0.22), start + b * BEAT)

    # --- soft kick on every bar from 6s to 130s (skip the terminal section) ---
    for bar in range(3, 65):
        start = bar * BAR
        if 80 <= start < 92:
            continue
        t = t_axis(0.35)
        kick = np.sin(2 * np.pi * (55 * np.exp(-t * 8) + 38) * t) * np.exp(-t * 9)
        place(music, kick * 0.25, start)

    # --- hats on eighths in the grooves, none in the dark section ---
    rng = np.random.default_rng(7)
    for bar in range(10, 75):
        start = bar * BAR
        if 58 <= start < 80 or 80 <= start < 92 or start >= 130:
            continue
        for e in range(8):
            g = 0.5 if e % 2 == 0 else 0.3
            place(music, hat(0.05, 0.030 * g, seed=int(rng.integers(0, 1e6))), start + e * BEAT / 2)

    # --- shaker 16ths in the lift and groove B ---
    for bar in range(22, 29):
        start = bar * BAR
        for s in range(16):
            place(music, shaker(0.06, 0.012, seed=int(rng.integers(0, 1e6))), start + s * BEAT / 4)

    # --- riser into the architecture (bars 50-51) and into the endcard (bar 64-65) ---
    for at, dur in ((50 * BAR, 4.0), (64 * BAR, 4.0)):
        t = t_axis(dur)
        noise = rng.standard_normal(len(t))
        sweep = lowpass_fast(noise, 900)
        rise = (t / dur) ** 2.2
        place(music, sweep * rise * 0.10, at)

    # --- final resolve: clean chord and tail to silence ---
    final = pad_chord([note_hz("A", 3), note_hz("C", 4), note_hz("E", 4), note_hz("A", 4)], 12.0, gain=0.16)
    final = lowpass_fast(final, 1400)
    place(music, final, 136.0)

    # --- master: gentle low end tidy, soft clip, fade out the last 2s ---
    music = lowpass_fast(music, 9000)
    music *= np.linspace(1, 0, int(2.5 * SR)).tolist() and np.concatenate([np.ones(len(music) - int(2.5 * SR)), np.linspace(1, 0, int(2.5 * SR))])
    peak = np.max(np.abs(music)) + 1e-9
    music = np.tanh(music / peak * 1.2) * 0.5
    music = music / (np.max(np.abs(music)) + 1e-9) * 0.7

    stereo = np.stack([music, music], axis=1)
    pcm = (np.clip(stereo, -1, 1) * 32767).astype(np.int16)
    import wave
    with wave.open(out_path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("wrote", out_path, f"{TOTAL:.0f}s")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
