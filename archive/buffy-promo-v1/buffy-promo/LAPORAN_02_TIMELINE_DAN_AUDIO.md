# LAPORAN 02 — Timeline, Teks Layar, dan Audio

Semua waktu dihitung dari `story.json`. File ini **ringkasan manusia**; sumber
kebenaran tetap `story.json`. Setelah mengubah `story.json`:

```bash
cd buffy-promo
../.venv/bin/python scripts/make_audio.py story.json --out .
../.venv/bin/python scripts/make_words.py
```

---

## 1. Peta waktu

| Waktu | Frame | Beat | Isi layar | Narasi |
|---|---|---|---|---|
| 0:00.0–0:03.5 | 0–105 | HOOK | `AI CODING` → `MASIH BAYAR?` → `TIAP BULAN.` | Stop bayar AI coding tiap bulan. |
| 0:03.5–0:08.0 | 105–240 | KENALAN | `INI BUFFY` → `TERMINAL PENUH` | Ini Buffy. Terminal Linux penuh, langsung di browser. |
| 0:08.0–0:13.0 | 240–390 | BUKTI RINGAN | `TANPA LAPTOP` → `TANPA KARTU` | Nggak perlu laptop. Nggak perlu kartu kredit. |
| 0:13.0–0:18.0 | 390–540 | BUKTI KERJA | `1 PERINTAH` → `LANGSUNG JADI` | Tulis satu perintah. File-nya langsung jadi. |
| 0:18.0–0:23.0 | 540–690 | KARAKTER | `GUE YANG BIKIN` → `VIDEO INI` + kartu foto | Video ini gue bikin pakai dia. |
| 0:23.0–0:29.0 | 690–870 | KLAIM JUJUR | `KATANYA` → `NYARIS KELAS PRO` | Model gratisnya katanya nyaris kelas pro. Buat harian, cukup. |
| 0:29.0–0:34.0 | 870–1020 | BATAS | `JUJUR AJA` → `ADA BATAS` → `DATA BUAT IKLAN` | Tapi jujur: kuota harian ada batasnya. Jangan taruh kode rahasia. |
| 0:34.0–0:37.5 | 1020–1125 | CTA | `SCAN` + kartu QR | Kalau cocok, scan. Kalau nggak, skip aja. |

## 2. Aturan teks layar

- Maksimal **3 kata** per baris. Lebih dari itu, `Words.tsx` mengecilkan font
  otomatis sampai susah dibaca di HP.
- Setiap baris punya jeda tumpang tindih ±6 frame dengan baris berikutnya, supaya
  tidak ada frame kosong. Lihat `f0`/`f1` di `words.json`.
- Warna: `#B6FF3C` untuk kata kunci (hijau lime), `#FFFFFF` untuk kata pendukung.
- Posisi `y` dihitung dari atas. Batas aman atas 0,06 dan bawah 0,80 (UI TikTok).
  Kartu QR melanggar aturan ini dengan sengaja: `top: 470 px` = bagian tengah atas,
  jauh dari tombol bawah dan ikon kanan.
- Jangan menaruh teks di `y > 0.62` pada 0–0,8 detik pertama: judul video TikTok
  menutupi area itu.

## 3. Audio

Struktur `master_audio.wav` (44,1 kHz, mono):

1. **amblong** — ambience 39 detik, volume 0,42, jalan dari frame 0.
2. **boom** — tiga kali di hook (frame 8, 30, 60), lalu di setiap transisi.
3. **whoosh** — masuk/keluar kamera di transisi.
4. **riser** — 45 frame sebelum transisi besar.
5. **chime** — penanda CTA dan momen "selesai".
6. **type** — ketikan keyboard di shot meja.

**Ducking:** selama narasi berbunyi, ambience dan SFX turun ke 0,48. Diatur di
`Main.tsx` (`duckAt`) memakai `f1` dari timeline. Kalau file VO tidak ada, `f1`
tidak ada, ducking tidak jalan — itu normal sebelum rekaman masuk.

**Peak master 0,890.** Jangan menaikkan volume di editor setelah render; TikTok
akan menormalkan sendiri dan hasilnya bisa pecah.

## 4. Cek sebelum unggah

- [ ] `naskah_suara.md` kolom File tidak lagi bertuliskan "(belum direkam)".
- [ ] `../.venv/bin/python scripts/verify_audio.py . .` (argumen titik = folder proyek) melaporkan `MASALAH: 0`.
- [ ] Dengar 10 detik pertama di speaker HP: narasi harus menang dari ambience.
- [ ] Dengar bagian 0:29–0:34: baris "jujur" tidak tertimpa boom transisi.

## 5. Kalau ingin versi 45 detik

Ubah `duration` menjadi 1350, geser `shots` terakhir dan baris `vo` 5–8 masing-masing
+75 frame, tambah satu beat (misal demo terminal 5 detik). Jangan lupa
`cues` transisi ikut digeser, lalu jalankan ulang kedua skrip di atas. Setelah itu
hapus `out/seg*.mp4` sebelum render.
