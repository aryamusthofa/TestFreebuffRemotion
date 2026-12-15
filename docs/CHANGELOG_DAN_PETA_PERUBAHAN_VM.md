# Peta Perubahan Lengkap: `buffy-promo-project.zip` (v1) → `buffy-promo-v3` (State Terakhir di VM)

Dokumen ini mencatat seluruh perubahan kode, aset, konfigurasi, dan dokumentasi di VM dibandingkan isi awal `buffy-promo-project.zip`.

---

## 1. Ringkasan Evolusi Proyek

| Aspek | Zip Awal (`buffy-promo` v1) | State Terakhir di VM (`buffy-promo-v3`) |
| --- | --- | --- |
| **Durasi & Frame** | `37,5 detik` (`1.125 frame` @ 30fps) | **`62,0 detik` (`1.860 frame` @ 30fps)** |
| **Struktur Beat** | 8 beat iklan langsung (`HOOK` "Stop bayar AI coding...") | **6 beat storytelling** (Underdog + Upgrade Loop + Kejujuran BYOK) |
| **Ambient Audio** | `amblong` (file eksternal) | **`2× amb` bawaan `make_audio.py`** (`f: 0` dan `f: 880`) agar portabel |
| **VO & Subtitle** | 8 baris VO tanpa file rekaman (`f1` fallback 90 frame) | **6 baris VO** terpetakan ke `vo/01.wav`–`06.wav` agar `make_audio.py` hitung `f1` presisi |
| **Karakter & Foto** | Tanpa foto cutout user yang disesuaikan | **`public/creator.png`** (`517×428` RGBA cutout piksel asli + caping `ARYA`, tanpa AI replace) |
| **Scene 3D (`scene.ts`)** | Kota neon + meja standar | **Meja kos charcoal + lampu hangat `#FFD699`, cangkir, buku, protagonis bercaping berpita hijau + kacamata + pegang HP, teman ekspresif** |
| **Safe-Zone & Bug UI** | `Captions` 13% bawah, `Words` pakai `COLORS.navy` (`undefined`) | **`Captions` 20% bawah**, **`Words` pakai `COLORS.charcoal` + `maxW: 0.40`** (anti-tabrak `CreatorCard`) |

---

## 2. Daftar Lengkap File di VM (Baru, Diubah, Tetap)

### A. File Baru yang Dibuat di Proyek
1. `AGENTS.md` — Aturan wajib anti-halusinasi, *Single Source of Truth* (`story.json`), larangan ubah `creator.png`/`qr.png`, dan aturan safe-zone TikTok untuk agen AI (Freebuff).
2. `HANDOFF_CHECKPOINT.md` — Panduan eksekusi 5 langkah (`splice_vo.py` → `make_words.py` → `make_audio.py` → `verify_audio.py` → `tsc` → `render:draft` → audit 6 frame kunci → `render`).
3. `SPEC_VISUAL_3D_DETAIL.md` — Peta koordinat 6 beat (`0–1860`), posisi UI, dan spesifikasi karakter/properti 3D.
4. `README.md` — Ringkasan struktur proyek dan perintah CLI cepat.
5. `scripts/splice_vo.py` — Skrip `ffmpeg` untuk memotong & menggabungkan 2 MP3 Rafandra menjadi `public/vo/01.wav`–`06.wav`.
6. **Komponen React baru di `src/`**:
   - `src/PhoneMockup.tsx` — Mockup HP interaktif (`freebuff.com (Cloud Sandbox)` + terminal Linux + animasi daftar file).
   - `src/StatusBadges.tsx` — Badge progresif ala `@bimojabrik` (`WAJIB LAPTOP? ✕`, `LANGGANAN MAHAL? ✕`, `CLOUD SANDBOX ✓`, `KONEK GITHUB + AGENTS.MD ✓`).
   - `src/WarningCard.tsx` — Kartu kejujuran kuota resmi Indonesia (`5j Efficient / 2j Flash / 1j Fast`), solusi `BYOK`, dan larangan `.env` / kode rahasia kantor.
7. `public/creator.png` — Cutout foto asli user + caping `ARYA` hasil OpenCV GrabCut (murni piksel asli, wajah tidak diubah AI).

### B. File yang Diubah dari Zip Awal
1. **`story.json`**:
   - `duration`: `1125` → `1860` (`62.0s`).
   - `shots`: `[0, 105, 240, 390, 540, 690, 870, 1020, 1125]` → `[0, 150, 330, 645, 975, 1575, 1860]`.
   - `trans`: diselaraskan ke 5 titik transisi (`150` whip, `330` black, `645` white, `975` dusk, `1575` black).
   - `cues`: `amblong` diganti `2× amb` (`f: 0` & `f: 880`), cue SFX disesuaikan dengan 6 beat baru.
   - `vo`: dirombak menjadi 6 narasi storytelling + properti `"file": "vo/01.wav"` s/d `"vo/06.wav"`.
   - `duck`: `0.48` → `0.42`.
   - `words`: disederhanakan menjadi 10 *slam text* terarah, dengan `"maxW": 0.40` di Beat 4 (`f655–890`) agar tidak menimpa `CreatorCard`.
   - `verify`: ditambah poin eksplisit solusi `BYOK` dan larangan `.env` / kode rahasia kantor.
2. **`src/Main.tsx`**:
   - Memasang komponen baru: `<PhoneMockup />`, `<StatusBadges />`, `<WarningCard />` bersama `<CreatorCard />`, `<Words />`, `<QrCard />`, `<Captions />`, `<Overlay />`.
3. **`src/scene.ts`**:
   - Menghapus nuansa grid neon generik; memakai lantai matte slate `#141923` + lampu meja hangat `#FFD699`.
   - Menambahkan properti meja kos (lampu meja, cangkir kopi, buku catatan).
   - Menambahkan lengan pada karakter, kacamata (`BoxGeometry`), **caping kerucut berpita hijau** pada protagonis (`protag`), dan smartphone bercahaya.
   - Menambahkan animasi teman kos (`friend`): tertawa memantul (`f < 330`), diam terpaku (`f645–975`), lalu bergeser mendekat & mengangguk antusias (`f >= 1575`).
4. **`src/Words.tsx`**:
   - Memperbaiki bug `COLORS.navy` (`undefined`) → `COLORS.charcoal` agar `WebkitTextStroke` aktif.
   - Menambahkan dukungan opsional `maxW` per item teks agar auto-fit tidak menabrak komponen lain.
5. **`src/Captions.tsx`**:
   - Menaikkan `paddingBottom` dari `0.13 * height` ke `0.20 * height` agar masuk *safe-zone* bawah TikTok.
6. **`src/config.ts`**:
   - `LINK_SUB`: diperbarui menjadi `'LINK REFERRAL DI BIO'`.
   - `COLORS`: palet Charcoal/Lime/Cyan/WarmLamp/Danger/White/Muted.
   - `QR`: `{f0: 1580, f1: 1860, width: 420, top: 380}`.
7. **`src/creator.ts`**:
   - `HAS_CREATOR = true`, `CREATOR = {f0: 650, f1: 970, x: 0.48, y: 0.16, w: 0.45}`.
8. **`src/QrCard.tsx`**:
   - Menambahkan pill header `LINK REFERRAL DI BIO` dan footer comment bait `TES BIKIN APA LAGI? KOMEN 👇` di sekitar `qr.png` & `freebuff.com`.
9. **`src/Overlay.tsx`**:
   - Mendukung tipe transisi `whip` (clip-path cepat) di samping `wipe`, `iris`, `black`, `white`, `dusk`.

### C. File dari Zip Awal yang Tidak Diubah
- `package.json`, `src/Root.tsx` (sudah dinamis membaca `tl.duration` & `tl.fps`), `src/index.ts`, `src/fonts.ts`, `public/qr.png`, `scripts/make_audio.py`, `scripts/make_words.py`, `scripts/verify_audio.py`.

---

## 3. Status Eksekusi di VM (Jujur & Transparan)
- **Sudah selesai di VM**: seluruh penulisan/edit file kode `src/*.tsx`, `src/scene.ts`, `story.json`, `scripts/splice_vo.py`, `public/creator.png`, dan dokumentasi `.md`.
- **Belum dijalankan di VM** (karena akses shell/terminal dibatasi policy environment setelah sesi compaction):
  1. Eksekusi `scripts/splice_vo.py` (membuat `public/vo/01.wav`–`06.wav` dari 2 MP3 Rafandra).
  2. Eksekusi ulang `make_words.py`, `make_audio.py`, dan `verify_audio.py` untuk `story.json` versi `1860` frame.
  3. `npm install`, `npx tsc --noEmit`, dan `npm run render` (render MP4 final).
