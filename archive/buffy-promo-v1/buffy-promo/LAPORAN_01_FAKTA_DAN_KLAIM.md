# LAPORAN 01 — Fakta, Klaim, dan Batas yang Boleh Disebut

Sumber: tiga dokumen pemilik akun (`Freebuff Kit Promosi Referral Jujur`,
`Freebuff Panduan User Free Only`, `Freebuff Audit Lengkap Indonesia 2026`),
ditambah isi skrip video versi 2. Semua angka di laporan ini berasal dari dokumen
tersebut, **bukan** dari pengukuran baru di sesi ini.

---

## 1. Yang boleh dikatakan (aman, sudah sesuai dokumen)

| Pernyataan | Status | Dipakai di mana |
|---|---|---|
| Ada cloud sandbox + terminal Linux yang jalan di browser dan di HP | Aman | VO baris 2, teks layar `TERMINAL PENUH` |
| Gratis tanpa kartu kredit | Aman | VO baris 3, teks `TANPA KARTU` |
| Tulis perintah, agent mengedit banyak file dan menjalankan terminal | Aman | VO baris 4 |
| Akun Indonesia dapat kuota harian terbatas (5 jam Efficient / 2 jam Flash / 1 jam Fast) | Aman | VO baris 7 (tanpa angka) |
| Kuota bisa disambung dengan API key sendiri (BYOK: Gemini, Groq, OpenRouter, dll.) | Aman | laporan, caption |
| Data prompt bisa dipakai untuk iklan/pelatihan di wilayah terbatas | Aman, ada di kebijakan privasi | VO baris 7 (tanpa detail) |
| Model gratis diposisikan vendor sebagai "mendekati Opus 5" | Aman **hanya** jika dikutip | VO baris 6 dengan kata "katanya" |
| Rewards: tema kustom 1.000 XP atau ajak 3 teman | Aman | caption/komentar, tidak di video |

## 2. Yang tidak boleh dikatakan

| Klaim | Kenapa dilarang |
|---|---|
| "Unlimited tanpa batas" | Akun `ID` masuk Limited Mode. Mudah dibantah, langsung mati kredibilitas. |
| "Lebih pintar dari model pro" | Uji independen menempatkan model gratis di bawah model berbayar untuk refactor besar. |
| Angka harga langganan di layar ("$20/bulan") | Bukan angka dari dokumen ini dan berubah-ubah. VO memakai "tiap bulan" tanpa nominal. |
| "100% aman, data tidak dipakai" | Kebijakan privasi menyatakan sebaliknya di wilayah terbatas. |
| Nama Claude/ChatGPT/Gemini di layar | Kebijakan platform + risiko takedown iklan. Hanya caption. |
| "Gue bikin video ini cuma dari HP" | Tidak diverifikasi di sesi ini. VO hanya berkata "video ini gue bikin pakai dia". |
| Jumlah penonton/pendaftar | Belum ada datanya. Jangan dikarang di laporan mana pun. |

## 3. Kalimat pengganti yang aman

| Kalau ingin bilang | Tulis begini |
|---|---|
| "Setara Opus" | "Katanya nyaris kelas pro. Buat kerja harian, cukup." |
| "Gratis tanpa batas" | "Gratis, dengan kuota harian. Reset tiap tengah malam." |
| "Ganti Claude sepenuhnya" | "Bisa jadi pengganti untuk prototipe, belajar, dan konten. Bukan untuk refactor raksasa." |
| "Aman buat semua kode" | "Aman untuk proyek pribadi dan publik. Jangan untuk kode kantor atau `.env`." |

## 4. Jawaban siap pakai untuk komentar (jangan copy-paste mentah, sesuaikan nada)

**"Katanya unlimited, kok dibatasi?"**
> Betul, itu untuk wilayah dengan tarif iklan tinggi. Akun Indonesia dapat kuota
> harian: 5 jam di Efficient, 2 jam di Flash, reset jam 12 malam. Habis? Bisa
> colok API key sendiri.

**"Ini iklan ya?"**
> Iya, ini link referral gue. Kalau lu daftar lewat situ gue dapat XP. Tools-nya
> tetap gratis buat lu, dan gue sebut batasnya di video.

**"Datanya aman?"**
> Nggak. Makanya di video gue bilang jangan taruh kode rahasia. Pakai buat proyek
> belajar atau publik saja.

**"Modelnya sebagus apa?"**
> Untuk bikin komponen, halaman, skrip, dan prototipe: cukup. Untuk refactor
> sepuluh file sekaligus: masih di bawah yang berbayar.

## 5. Sisa pekerjaan verifikasi

- [ ] Cek ulang kuota harian di aplikasi sebelum unggah. Kalau angkanya berubah,
      VO baris 7 tetap aman karena tidak menyebut angka.
- [ ] Kalau ingin menyebut benchmark, ambil dari halaman rilis vendor dan tulis
      tanggal akses di caption atau komentar pertama.
- [ ] Jangan pernah menaruh tautan referral di deskripsi video tanpa kalimat
      "ini link referral gue".
