# Buffy Promo v3 — Proyek Remotion + Three.js (9:16, 62 Detik)

Proyek video promo referral `freebuff.com` berbasis **Remotion + Three.js** (`1860` frame @ `30` fps = `62,0` detik) dengan audio VO hybrid Rafandra (`01_28_51 (1)` + punch-in `01_29_58`).

## Struktur Repositori
```text
.
├── AGENTS.md                         # Aturan wajib anti-halusinasi & safe-zone TikTok untuk agen AI
├── HANDOFF_CHECKPOINT.md             # Checklist eksekusi 5 langkah dari splice VO hingga render MP4
├── README.md
├── SPEC_VISUAL_3D_DETAIL.md          # Spesifikasi kamera 3D, properti meja kos, dan bounding-box UI
├── story.json                        # Single Source of Truth (1860 frame, 30fps, 6 beat, SFX, words, vo)
├── archive/
│   └── buffy-promo-v1/               # Arsip lengkap versi awal (v1) untuk perbandingan akhir
├── audio/
│   ├── vo_hybrid.mp3                 # Master preview VO hybrid
│   └── raw/                          # 2 file MP3 mentah ElevenLabs Rafandra (BASE + PUNCH)
├── docs/
│   ├── ALL_EDITED_SRC_V3.md          # Dokumentasi seluruh pembaruan kode src/ v3
│   ├── CHANGELOG_DAN_PETA_PERUBAHAN_VM.md
│   ├── HANDOFF_AUDIO_GEMINI.md
│   └── REFERENSI_7_POLA_DAN_DATA_JSON_LENGKAP.md
├── public/
│   └── vo/
│       └── 01.wav .. 06.wav          # Potongan VO per-beat siap pakai (hasil splice_vo.py)
├── references/
│   └── tiktok_7_pola_referensi.json  # Data JSON lengkap 7 video referensi TikTok viral
├── scripts/
│   └── splice_vo.py                  # Skrip FFmpeg pemotong & penggabung VO per-beat
└── src/
    ├── Captions.tsx                  # Subtitle safe-zone bawah TikTok (paddingBottom 20%)
    ├── Words.tsx                     # Slam text dengan fix COLORS.charcoal & maxW anti-tabrak
    ├── config.ts                     # Palet warna, label CTA, dan koordinat QrCard
    ├── creator.ts                    # Konfigurasi posisi CreatorCard (x: 0.48, y: 0.16)
    └── scene.ts                      # Scene 3D Three.js v3 (meja kos, protag bercaping, friend, Buffy)
```

> **Catatan Kelengkapan:** Folder utama memuat aset v3 dari `FreebuffRemotionALL.zip`, sedangkan `archive/buffy-promo-v1/` menyimpan seluruh isi `buffy-promo-project.zip` (`buffy-promo/`, `scene.buffy.html`, `skills-reference/`, `stories/buffy.json`) sebagai arsip versi awal sekaligus bahan perbandingan akhir.

## Perintah Cepat
```bash
python3 scripts/splice_vo.py && python3 scripts/make_words.py && python3 scripts/make_audio.py story.json --out . && python3 scripts/verify_audio.py .
npm install && npx tsc --noEmit && npm run render
```
