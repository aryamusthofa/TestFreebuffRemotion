#!/usr/bin/env python3
"""SFX kustom untuk proyek ini: amblong.wav (39 s) dan type.wav (2,5 s).
Sintesis numpy, deterministik (seed tetap), 44,1 kHz mono.
Pakai: python scripts/make_extra_sfx.py   (jalankan sebelum make_audio.py)
"""
import os
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'sfx')
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(11)


def norm(y, pk=.9):
    return y / max(np.max(np.abs(y)), 1e-9) * pk


def amblong(d=39.0):
    t = np.arange(int(SR * d)) / SR
    noise = rng.uniform(-1, 1, len(t))
    sos = signal.butter(2, 380, btype='low', fs=SR, output='sos')
    bed = signal.sosfilt(sos, noise) * (.42 + .18 * np.sin(2 * np.pi * .08 * t))
    hum = .10 * np.sin(2 * np.pi * 55 * t) + .05 * np.sin(2 * np.pi * 82.5 * t) + .03 * np.sin(2 * np.pi * 110 * t)
    air = signal.sosfilt(signal.butter(2, [2200, 6000], btype='band', fs=SR, output='sos'), noise) * .05
    y = bed + hum + air
    fade = np.ones_like(t)
    n_in, n_out = int(1.5 * SR), int(2.5 * SR)
    fade[:n_in] = np.linspace(0, 1, n_in)
    fade[-n_out:] = np.linspace(1, 0, n_out)
    return norm(y * fade, .55)


def type_(d=2.5):
    t = np.arange(int(SR * d)) / SR
    y = np.zeros_like(t)
    at = .02
    while at < d - .1:
        i = int(at * SR)
        n = int(.035 * SR)
        burst = rng.uniform(-1, 1, n) * np.exp(-np.linspace(0, 12, n))
        click = np.sin(2 * np.pi * rng.uniform(1800, 3200) * np.arange(n) / SR) * np.exp(-np.linspace(0, 30, n)) * .5
        seg = (burst * .8 + click) * rng.uniform(.5, 1.0)
        y[i:i + n] += seg[:min(n, len(y) - i)]
        at += rng.uniform(.055, .14)
    return norm(signal.sosfilt(signal.butter(2, 5200, btype='low', fs=SR, output='sos'), y), .7)


for name, y in (('amblong', amblong()), ('type', type_())):
    wavfile.write(os.path.join(OUT, name + '.wav'), SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    print('OK', name, f'{len(y)/SR:.2f}s')
