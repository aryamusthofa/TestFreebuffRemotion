# LAPORAN 06 — Variasi Hook dan Naskah Cadangan

Tujuan: satu video tidak cukup untuk menebak. Siapkan beberapa pembuka, uji satu per
satu, catat hasilnya di `LAPORAN_07_DATA.md`.

Setiap hook harus memenuhi tiga syarat: **bisa dipahami tanpa suara**, **menyebut
kerugian atau keuntungan nyata**, dan **selesai sebelum detik ke-1**.

---

## 1. Hook yang dipakai sekarang (perbandingan)

`AI CODING / MASIH BAYAR? / TIAP BULAN.` — narasi: "Stop bayar AI coding tiap bulan."

Kekuatan: tidak butuh konteks, langsung menyentuh pengeluaran.
Kelemahan: klaim implisit "yang lain mahal" — sebagian penonton akan berkomentar
"murah kok". Jawab di komentar, jangan di video.

## 2. Enam hook cadangan (siap pakai, tinggal ganti 3 teks pertama)

Aturan: teks pertama muncul frame 8, maksimal 1,2 detik per baris. Narasi mengikuti.

| # | Sudut | Teks layar (frame 8 / 34 / 66) | Narasi baris 1 |
|---|---|---|---|
| A | Rasa penasaran | `NGGAK PAKAI` / `LAPTOP` / `SAMA SEKALI` | "Video ini gue bikin tanpa laptop." |
| B | Waktu | `3 MENIT` / `JADI` / `1 APP` | "Tiga menit. Satu perintah. Aplikasinya jadi." |
| C | Uang | `BIAYA` / `AI CODING` / `GUE: NOL` | "Biaya AI coding gue: nol." |
| D | Bantahan | `KATANYA` / `GRATIS` / `NGGAK BISA` | "Katanya gratis nggak bisa dipakai serius." |
| E | Pengakuan | `GUE` / `SALAH` / `SELAMA INI` | "Gue salah selama ini." |
| F | Bukti | `INI` / `HASIL` / `TERMINAL` | "Ini terminal Linux. Dari browser." |

Cara memakai: ganti tiga entri `words` pertama dan `vo` pertama di `story.json`,
lalu `make_audio.py` + `make_words.py`, hapus `out/seg1.mp4` dan `out/seg_188-437.mp4`,
render ulang dua segmen itu saja. Biaya render ±7 menit, bukan 19.

**Jangan** memakai hook D kalau ingin menyebut nama brand. Itu jebakan komentar.

## 3. Naskah cadangan 30 detik (kalau 37,5 terasa lambat)

Versi ini membuang beat "KARAKTER" dan "KLAIM JUJUR", menyisakan:

1. `AI CODING / MASIH BAYAR? / TIAP BULAN.` — "Stop bayar AI coding tiap bulan." (0:00)
2. `TERMINAL / DI BROWSER` — "Terminal Linux penuh, di browser." (0:03)
3. `1 PERINTAH / FILE JADI` — "Tulis satu perintah, file-nya jadi." (0:07)
4. `TANPA / KARTU KREDIT` — "Nggak perlu kartu kredit." (0:11)
5. `JUJUR / ADA BATAS` — "Jujur: kuota harian ada batasnya." (0:15)
6. `SCAN` — "Kalau cocok, scan." (0:22)

Untuk memakainya: `duration` 900, `shots` [0,90,180,300,420,600,900], lalu sesuaikan
`trans` dan `cues`. Ini pekerjaan 20 menit termasuk render.

## 4. Aturan menguji hook

- Uji satu variabel per unggahan. Kalau hook dan caption berubah bersamaan, tidak ada
  yang bisa disimpulkan.
- Ukuran yang dibaca: **rata-rata waktu tonton**, bukan jumlah suka.
- Kalau hook A mendapat rata-rata tonton di bawah 8 detik, ganti ke C (uang) atau B (waktu).
  Dua sudut itu paling cepat dipahami.
- Jangan menguji lebih dari satu video per hari dengan akun yang sama.

## 5. Kesalahan yang membuat hook bagus tetap gagal

1. Teks terlalu panjang sampai dikecilkan otomatis oleh `Words.tsx`.
2. Teks ditaruh di `y > 0.6` — tertutup judul dan tombol TikTok.
3. Suara mulai setelah 1 detik. Boom harus jatuh di frame 8, bukan nanti.
4. Membuka dengan logo atau nama produk. Penonton belum peduli.
