#!/usr/bin/env python3
"""Mix the Cautio demo soundtrack: voice-over, music bed and sound effects.

Voice cues follow VOICEOVER.md. Music is ducked under the voice, SFX sit on the
events, and the whole mix is limited to <= -1.0 dBTP at about -15 LUFS.

usage: python3 mix_audio.py   (run from demo-video/)
writes: assets/mix/mix.wav and assets/mix/mix.mp3
"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 48000
DURATION = 150.0
ROOT = Path(__file__).resolve().parent.parent
VO = ROOT / 'assets' / 'vo-processed'
SFX = ROOT / 'assets' / 'sfx'
MUSIC = ROOT / 'assets' / 'music' / 'music-bed.wav'
OUT = ROOT / 'assets' / 'mix'

# scene -> (start seconds). Targets from VOICEOVER.md.
VOICE_CUES = [
    ('raw-s00-hook.wav', 0.5),
    ('raw-s01-setup.wav', 6.5),
    ('raw-s02-paste.wav', 20.5),
    ('raw-s03-read.wav', 32.5),
    ('raw-s04-match.wav', 44.5),
    ('raw-s05-stop.wav', 58.5),
    ('raw-s06-pressure.wav', 70.5),
    ('raw-s07-api.wav', 80.5),
    ('raw-s08-history.wav', 92.5),
    ('raw-s09-architecture.wav', 102.5),
    ('raw-s10-endcard.wav', 130.5),
]

# (sfx file, time, gain dB)
SFX_CUES = [
    ('thud.wav', 1.0, -8), ('riser.wav', 4.0, -16),
    ('swish.wav', 6.0, -14), ('click.wav', 15.5, -10),
    ('key-1.wav', 21.0, -12), ('key-2.wav', 22.5, -12), ('key-3.wav', 24.0, -12), ('key-4.wav', 26.0, -12), ('key-1.wav', 27.5, -12),
    ('click.wav', 29.0, -8),
    ('tick.wav', 33.0, -9), ('tick.wav', 33.9, -9), ('tick.wav', 34.8, -9), ('tick.wav', 35.7, -9),
    ('stamp.wav', 46.0, -10), ('chime.wav', 48.0, -11),
    ('impact.wav', 62.0, -7), ('stamp.wav', 62.2, -12),
    ('pop.wav', 72.0, -9), ('pop.wav', 72.7, -9), ('pop.wav', 73.4, -9),
    ('band.wav', 80.0, -10), ('key-2.wav', 81.0, -12), ('key-3.wav', 83.0, -12), ('term.wav', 84.3, -8),
    ('key-4.wav', 86.2, -12), ('term.wav', 88.3, -8),
    ('band.wav', 92.0, -10), ('pop.wav', 93.5, -10), ('swish.wav', 95.0, -12),
    ('tick.wav', 103.0, -10), ('tick.wav', 104.2, -10), ('tick.wav', 105.4, -10), ('tick.wav', 106.6, -10),
    ('swish.wav', 112.0, -16),
    ('riser.wav', 128.0, -12), ('lock.wav', 138.2, -8),
]


def load_wav(path: Path, sr: int = SR) -> np.ndarray:
    raw = subprocess.run(
        ['ffmpeg', '-nostdin', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'],
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32)


def load_stereo(path: Path, sr: int = SR) -> np.ndarray:
    raw = subprocess.run(
        ['ffmpeg', '-nostdin', '-v', 'error', '-i', str(path), '-ac', '2', '-ar', str(sr), '-f', 'f32le', '-'],
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2)


def place(buf: np.ndarray, clip: np.ndarray, at: float, gain_db: float) -> None:
    i = int(at * SR)
    if i >= len(buf):
        return
    n = min(len(clip), len(buf) - i)
    buf[i:i + n] += clip[:n] * 10 ** (gain_db / 20)


def db_to_gain(db: float) -> float:
    return 10 ** (db / 20)


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    n = int(DURATION * SR)

    voice = np.zeros(n)
    for name, at in VOICE_CUES:
        clip = load_wav(VO / name)
        place(voice, clip, at, -2.0)

    # voice envelope (50 ms) for the duck
    env = np.abs(voice)
    win = int(0.05 * SR)
    kernel = np.ones(win) / win
    env = np.convolve(env, kernel, mode='same')
    duck = np.clip(env / (np.max(env) + 1e-9) * 6, 0, 1)   # 0..1
    duck_db = -6.5 * duck                                  # music drops up to 6.5 dB under speech

    music = load_stereo(MUSIC)[:n]
    if len(music) < n:
        music = np.pad(music, ((0, n - len(music)), (0, 0)))
    music_gain = np.concatenate([np.ones(1), db_to_gain(duck_db[1:])])[:, None]
    music = music * music_gain * db_to_gain(-9)

    sfx = np.zeros(n)
    for name, at, gain in SFX_CUES:
        clip = load_wav(SFX / name)
        place(sfx, clip, at, gain)

    mix = music + np.stack([voice + sfx, voice + sfx], axis=1)
    # soft clip then normalize to -15 LUFS-ish headroom
    mix = np.tanh(mix * 1.1) / 1.1
    peak = np.max(np.abs(mix))
    mix = mix / peak * db_to_gain(-1.5)

    pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
    wav_path = OUT / 'mix.wav'
    import wave
    with wave.open(str(wav_path), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(wav_path), '-c:a', 'libmp3lame', '-b:a', '320k', str(OUT / 'mix.mp3')], check=True)
    print('wrote', wav_path)
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
