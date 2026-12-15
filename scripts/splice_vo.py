#!/usr/bin/env python3
"""Memotong & menggabungkan 01_28_51 (1) + punch-in 01_29_58 menjadi 6 file per-beat (public/vo/01..06.wav).
Dengan 6 file terpisah, make_audio.py otomatis menghitung f1 akurat untuk Captions.tsx dan ducking SFX per kalimat."""
import subprocess
from pathlib import Path

BASE_NAME = "ElevenLabs_2026-12-15T01_28_51_Rafandra - Young Indonesian Storyteller_pvc_s27_sim75_v4 (1).mp3"
PUNCH_NAME = "ElevenLabs_2026-12-15T01_29_58_Rafandra - Young Indonesian Storyteller_pvc_s27_sim75_v4.mp3"


def resolve_audio(filename: str) -> Path:
    for candidate in (Path("audio/raw") / filename, Path(filename)):
        if candidate.exists():
            return candidate
    raise FileNotFoundError(f"Audio sumber tidak ditemukan di audio/raw/ atau root: {filename}")


BASE_FILE = resolve_audio(BASE_NAME)
PUNCH_FILE = resolve_audio(PUNCH_NAME)
OUT_DIR = Path("public/vo")
OUT_DIR.mkdir(parents=True, exist_ok=True)


def cut(src: Path, start: float, end: float | None, out_name: str):
    flt = f"atrim={start}" + (f":{end}" if end is not None else "") + ",asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.04"
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(src), "-af", flt, "-ar", "44100", "-ac", "1", str(OUT_DIR / out_name)],
        check=True,
    )


# Beat 1-4 murni dari BASE (bersih, konsisten "gue")
cut(BASE_FILE, 0.00, 4.90, "01.wav")
cut(BASE_FILE, 4.90, 10.90, "02.wav")
cut(BASE_FILE, 10.90, 21.30, "03.wav")
cut(BASE_FILE, 21.30, 32.30, "04.wav")

# Beat 5 hybrid: kuota ID dari BASE + BYOK/env bersih dari PUNCH
subprocess.run(
    [
        "ffmpeg", "-y",
        "-i", str(BASE_FILE),
        "-i", str(PUNCH_FILE),
        "-filter_complex",
        (
            "[0:a]atrim=32.30:41.20,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.04,afade=t=out:st=8.75:d=0.15[a0];"
            "[1:a]atrim=42.80:52.80,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.12,afade=t=out:st=9.88:d=0.12[a1];"
            "[a0][a1]concat=n=2:v=0:a=1[out]"
        ),
        "-map", "[out]", "-ar", "44100", "-ac", "1", str(OUT_DIR / "05.wav"),
    ],
    check=True,
)

# Beat 6 murni dari BASE
cut(BASE_FILE, 52.30, None, "06.wav")
print("OK: public/vo/01.wav .. 06.wav siap.")
