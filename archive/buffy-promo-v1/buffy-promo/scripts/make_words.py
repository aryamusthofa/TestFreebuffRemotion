#!/usr/bin/env python3
"""Salin daftar teks (story.json > words) ke src/words.json agar Remotion membacanya.
Satu sumber waktu: ubah story.json, jalankan ulang skrip ini (tanpa perlu make_audio).
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
story = json.load(open(os.path.join(OUT, 'story.json')))
json.dump({'words': story.get('words', [])}, open(os.path.join(OUT, 'src', 'words.json'), 'w'), indent=1, ensure_ascii=False)
print('OK: %d teks -> src/words.json' % len(story.get('words', [])))
