# HANDOFF CHECKPOINT — Eksekusi Final `buffy-promo-v3` di Freebuff

**Status saat ini:** Seluruh skrip (`story.json`, `src/*.tsx`, `src/scene.ts`, `scripts/splice_vo.py`) sudah disiapkan untuk durasi **62 detik (1.860 frame @ 30fps)**. Tugas Anda sebagai agen eksekutor adalah memotong/menggabungkan audio VO, menyinkronkan timeline, memverifikasi TypeScript + audio, merender MP4, dan memeriksa hasil frame kunci.

---

## Langkah 1 — Pastikan File Input Tersedia
Cek keberadaan file wajib di folder proyek:
- `public/creator.png` (cutout foto asli user + caping `ARYA` — **jangan diubah**)
- `public/qr.png` (QR link referral — **jangan diubah**)
- Dua file audio ElevenLabs Rafandra di root proyek:
  1. `ElevenLabs_2026-12-15T01_28_51_Rafandra - Young Indonesian Storyteller_pvc_s27_sim75_v4 (1).mp3`
  2. `ElevenLabs_2026-12-15T01_29_58_Rafandra - Young Indonesian Storyteller_pvc_s27_sim75_v4 (1).mp3`

Jika nama file berbeda sedikit, sesuaikan konstanta `BASE_FILE` dan `PUNCH_FILE` di `scripts/splice_vo.py` tanpa mengubah logika timestamp pemotongan.

---

## Langkah 2 — Bangun Audio Hybrid & Sinkronisasi Timeline
Jalankan berurutan:
```bash
python3 scripts/splice_vo.py
python3 scripts/make_words.py
python3 scripts/make_audio.py story.json --out .
python3 scripts/verify_audio.py .
```
**Syarat lulus Langkah 2:**
- Terbentuk `public/vo/01.wav` sampai `06.wav`.
- `verify_audio.py` keluar dengan `MASALAH: 0`, `sampel clipping 0`, dan durasi tepat `62.00s`.
- Cek `src/timeline.json`: pastikan setiap objek di array `vo` memiliki properti `f1` yang terisi otomatis.

---

## Langkah 3 — Verifikasi Kode & Render Draft
Jalankan:
```bash
npm install
npx tsc --noEmit
npm run render:draft
```
Jika environment tidak mendukung GPU/ANGLE, gunakan software renderer:
```bash
npm run render:soft
```

---

## Langkah 4 — Audit Visual Frame Kunci (Anti-Tumpuk)
Ekstrak minimal 6 frame kunci dari video hasil render menggunakan `ffmpeg` dan periksa langsung:
- `f60` (Beat 1 Hook): teks `"BIKIN APP / MODAL HP?"` jelas, karakter bercaping + kacamata terlihat di meja kos.
- `f220` (Beat 2 Masalah): badge merah `WAJIB LAPTOP? ✕` & `LANGGANAN MAHAL? ✕` tidak menutupi subtitle.
- `f480` (Beat 3 Cloud HP): `PhoneMockup` + daftar file + badge hijau `CLOUD SANDBOX ✓` rapi, tidak bertabrakan dengan `"NOL MEMORI HP"`.
- `f780` (Beat 4 Twist): `"VIDEO INI / DIBIKIN PAKE INI"` di sisi kiri, `CreatorCard` (`creator.png`) di sisi kanan **tanpa saling menimpa**.
- `f1150` (Beat 5 Batas Jujur): `WarningCard` terbaca jelas di tengah atas, `"SOLUSI: BYOK GRATIS"` di bawahnya tanpa menyentuh subtitle.
- `f1700` (Beat 6 Payoff CTA): `QrCard` + badge `"LINK REFERRAL DI BIO"` + tombol komen rapi di atas subtitle.

---

## Langkah 5 — Render Final 1080×1920
Setelah semua audit visual bersih:
```bash
npm run render
```
Output akhir: `out/buffy-promo.mp4` (`1080×1920`, `30fps`, `62.0s`).
