# Handoff Audio & Perubahan Proyek: `buffy-promo-v3` (Untuk Chat Gemini Berikutnya)

## 1. Tujuan Tugas Ini
Saya melampirkan **2 file audio ElevenLabs (suara Rafandra)** bersama dokumen ini. Tugas Anda adalah:
1. Mengedit, menyambung, dan mematangkan audio menjadi **1 file master siap dengar (`vo_hybrid.mp3`)** DAN **6 file potongan per-beat (`01.wav` s/d `06.wav`, 44100 Hz mono)** untuk proyek Remotion.
2. Menyamakan level volume (*loudness*) di titik sambungan agar transisi suara terdengar mulus tanpa jeda aneh atau *click/pop*.
3. Memverifikasi audio hasil edit secara langsung (cek durasi, puncak dB/clipping, dan dengarkan titik sambungan), lalu tampilkan file `.mp3`/`.wav` hasilnya agar bisa saya download.

---

## 2. File Input yang Dilampirkan
- **`BASE_FILE`**: `ElevenLabs_2026-12-15T01_28_51_Rafandra - Young Indonesian Storyteller_pvc_s27_sim75_v4 (1).mp3`
  - **Kelebihan**: penyampaian bersih, tegas, tanpa artifak tawa/napas AI, dan konsisten memakai `"gue"`.
  - **Kekurangan**: di `0:42–0:52`, `"API key"` terbaca `"a-pe-i kei"` dan `"env"` terbaca `"en-ve"`.
- **`PUNCH_FILE`**: `ElevenLabs_2026-12-15T01_29_58_Rafandra - Young Indonesian Storyteller_pvc_s27_sim75_v4 (1).mp3`
  - **Kelebihan**: di `0:42.80–0:52.80`, pelafalan `"API key"` (`e-pi-ai ki`) dan `"env"` (`enf`) jauh lebih bersih dengan intonasi netral yang cocok disambung ke `BASE_FILE`.

---

## 3. Peta Pemotongan & Sinkronisasi Timeline (`story.json`, 30 fps, 1.860 Frame)

| Output | Sumber | Rentang Waktu Sumber | Target Frame `story.json` | Teks VO |
| --- | --- | --- | --- | --- |
| `01.wav` | `BASE_FILE` | `0:00.00 – 0:04.90` | `f: 3` (Beat 1) | Temen gue ngakak pas gue bilang mau bikin aplikasi, cuma modal HP, nol rupiah. |
| `02.wav` | `BASE_FILE` | `0:04.90 – 0:10.90` | `f: 155` (Beat 2) | Katanya ngoding wajib laptop belasan juta, plus langganan AI ratusan ribu tiap bulan. |
| `03.wav` | `BASE_FILE` | `0:10.90 – 0:21.30` | `f: 335` (Beat 3) | Gue buka browser HP, masuk ke Buffy. Langsung dapat Cloud Sandbox dan terminal Linux penuh—gak makan memori HP, bisa konek GitHub dan pasang aturan proyek sendiri. |
| `04.wav` | `BASE_FILE` | `0:21.30 – 0:32.30` | `f: 650` (Beat 4) | Bahkan video yang lagi lu tonton ini, gue rakitnya pakai itu. Buat harian dan prototipe, katanya performanya udah mendekati kelas pro, meski bukan buat refactor raksasa. |
| `05.wav` | **Hybrid** (`BASE_FILE` + `PUNCH_FILE`) | `BASE 0:32.30 – 0:41.20` + `PUNCH 0:42.80 – 0:52.80` | `f: 980` (Beat 5) | Tapi biar jujur, akun Indonesia gak unlimited: jatahnya 5 jam Efficient, 2 jam Flash, atau 1 jam Fast per hari, reset jam 12 malam. Kalau habis? Tinggal colok API key gratis sendiri lewat fitur BYOK. Dan ingat: jangan taruh file env atau kode rahasia kantor, karena ada iklan dan data dipakai pelatihan. |
| `06.wav` | `BASE_FILE` | `0:52.30 – selesai` | `f: 1580` (Beat 6) | Temen gue yang tadi ketawa, sekarang malah minta link-nya. Link referral gratisnya udah gue taruh di bio. Mau gue tes bikin project apa lagi? Tulis di komentar. |

---

## 4. Instruksi Eksekusi `ffmpeg` untuk Mematangkan Audio
Silakan periksa titik potong di atas pada waveform/audio aktual—jika ada kata yang sedikit mepet di batas detik (misalnya jeda antar kalimat berbeda ±0.1–0.3s), haluskan titik `atrim` agar tidak memotong suku kata, lalu terapkan:
1. `afade` masuk/keluar tipis (`0.04s–0.15s`) di setiap potongan agar bebas *click/pop*.
2. Normalisasi loudness (`loudnorm=I=-16:TP=-1.5:LRA=7`) agar suara dari `BASE_FILE` dan `PUNCH_FILE` setara dan bertenaga untuk TikTok.
3. Ekspor **semua hasil berikut** ke output agar bisa langsung saya download:
   - `vo_hybrid.mp3` (1 file gabungan utuh untuk preview langsung).
   - `01.wav` sampai `06.wav` (atau dalam `vo_01_06.zip`) dengan format `44100 Hz`, mono, `pcm_s16le` untuk dimasukkan ke folder `public/vo/` proyek Remotion.

---

## 5. Ringkasan Perubahan Kode Proyek `buffy-promo-v3` (Konteks Lengkap)
Berikut perubahan yang sudah diterapkan pada kode proyek Remotion + Three.js agar sinkron dengan audio 62 detik di atas:
- **`story.json`**: durasi diperbarui menjadi `1860` frame (`62.0s`, `30 fps`), `shots: [0, 150, 330, 645, 975, 1575, 1860]`, `cues` memakai `2× amb` bawaan (`f: 0` dan `f: 880`), dan array `vo` menunjuk ke `vo/01.wav`–`vo/06.wav` agar `make_audio.py` menghitung `f1` (durasi tampil subtitle) per kalimat secara otomatis.
- **`src/scene.ts`**: ditambahkan detail meja kos (lampu meja `#FFD699`, cangkir, buku catatan), protagonis memakai **caping kerucut berpita hijau + kacamata + smartphone bercahaya**, serta animasi teman kos mengangguk antusias di Beat 6 (`f >= 1575`).
- **`src/Words.tsx`**: perbaikan bug `COLORS.navy` (`undefined`) → `COLORS.charcoal` agar outline teks aktif, serta dukungan `maxW: 0.40` di Beat 4 agar teks tidak menabrak `CreatorCard` (`x: 0.48`).
- **`src/Captions.tsx`**: `paddingBottom` dinaikkan dari `13%` ke `20%` agar subtitle aman dari deskripsi & bar navigasi bawah TikTok.
- **`src/PhoneMockup.tsx`, `src/StatusBadges.tsx`, `src/WarningCard.tsx`, `src/creator.ts`, `src/config.ts`**: seluruh window frame dan isi teks diselaraskan dengan 6 beat `story.json` (termasuk `CLOUD SANDBOX ✓`, `KONEK GITHUB + AGENTS.MD ✓`, info `BYOK`, dan larangan `.env`).
