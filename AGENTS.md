# AGENTS.md — Aturan Wajib Proyek `buffy-promo-v3` (Anti-Halusinasi & Anti-Slop)

File ini dibaca otomatis oleh agen Freebuff. **Patuhi seluruh aturan di bawah ini tanpa pengecualian.**

## 1. Larangan Keras (Zero Hallucination)
- **DILARANG mengarang angka, benchmark, atau klaim produk.** Gunakan hanya fakta terverifikasi:
  - Kuota resmi akun gratis Indonesia (`ID`): **5 jam/hari Efficient**, **2 jam/hari Flash**, **1 jam/hari Fast**, reset pukul **00.00** waktu perangkat.
  - Klaim performa model gratis wajib dibingkai sebagai kutipan (`"katanya"`) dan dibatasi untuk **harian & prototipe** (bukan *refactor* raksasa).
  - **DILARANG menyebut merek kompetitor** di layar, subtitle, maupun voice-over.
  - **Wajib menyebut `link referral`** secara jujur di VO dan kartu CTA (`QrCard`).
  - **DILARANG mengubah URL referral** atau file `public/qr.png`.
- **DILARANG memodifikasi atau mengganti wajah di `public/creator.png`** menggunakan generator gambar AI. File `public/creator.png` adalah cutout piksel asli user + caping `ARYA`.
- **DILARANG menebak hasil render.** Setiap perubahan kode wajib diuji dengan `npx tsc --noEmit`, `python3 scripts/verify_audio.py .`, dan `npm run render:draft` (atau `render:soft`) sebelum dinyatakan selesai.

## 2. Sumber Kebenaran Tunggal (Single Source of Truth)
- **Waktu & teks:** Edit `story.json` terlebih dahulu, lalu jalankan `python3 scripts/make_words.py` dan `python3 scripts/make_audio.py story.json --out .` untuk memperbarui `src/words.json`, `src/timeline.json`, `master_audio.wav`, dan `naskah_suara.md`.
- **Jangan edit manual `src/timeline.json` atau `src/words.json`** karena akan tertimpa saat skrip dijalankan.
- **Durasi & Frame:** `30 fps`, `1860 frame` (`62.00 detik`). `src/Root.tsx` membaca `durationInFrames={tl.duration}` secara dinamis.

## 3. Aturan Desain & Safe-Zone TikTok (1080×1920)
- **Palet warna (`src/config.ts`):** Charcoal `#0E1118`, Card `#151A24`, Lime `#B6FF3C`, Cyan `#3CF2FF`, Warm Lamp `#FFD699`, Danger `#FF4D5A`, White `#FFFFFF`. Tidak ada `COLORS.navy`.
- **Safe-zone TikTok:**
  - Subtitle (`Captions.tsx`): `paddingBottom: height * 0.20` (wajib ≥ 20% dari bawah agar tidak tertutup deskripsi & bar TikTok).
  - Teks besar (`Words.tsx`) di Beat 4 (`f655–890`): wajib memakai `maxW: 0.40` agar tidak menabrak `CreatorCard` (`x: 0.48`).
  - Area kanan bawah (`x > 88%`, `y: 45%–82%`) dibiarkan lega untuk tombol Like/Comment/Share TikTok.

## 4. Keamanan & Privasi
- Proyek ini murni publik/konten kreator. **Jangan pernah** menaruh file `.env`, API key pribadi, token, atau rahasia apa pun ke dalam repo ini.
