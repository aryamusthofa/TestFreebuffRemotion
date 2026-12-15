# LAPORAN 04 — Distribusi, Hook, dan Rencana FYP

Tidak ada jaminan FYP. Yang bisa dikendalikan: 1,5 detik pertama, tingkat
penyelesaian tonton, dan jumlah komentar. Laporan ini isi rencana, bukan janji.

---

## 1. Tiga detik pertama menentukan segalanya

Algoritma TikTok menguji video ke beberapa ratus orang. Yang diukur: berapa lama
mereka bertahan, apakah mereka menonton ulang, apakah mereka berinteraksi.
Karena itu hook versi 2 tidak menyebut nama produk.

- Frame 0–8: layar sudah berisi teks besar `AI CODING`. Suara boom di frame 8.
- Frame 8–52: `MASIH BAYAR?` masuk dengan hentakan.
- Frame 34–78: `TIAP BULAN.` menyusul sementara narasi menyebut kerugian.

Aturan yang dipakai: **jangan pernah membuka video dengan logo, intro, atau
"halo guys"**. Penonton memutuskan dalam 1,5 detik.

## 2. Retensi: kenapa isinya disusun begitu

| Detik | Yang menjaga orang tetap menonton |
|---|---|
| 0–3 | Kerugian yang dia rasakan (tagihan bulanan) |
| 4–8 | Nama + bentuk produk yang tidak biasa (terminal di browser) |
| 8–13 | Menghapus alasan menolak (laptop, kartu kredit) |
| 13–18 | Bukti gerak: satu perintah, file jadi |
| 18–23 | Wajah pembuat: "ini orangnya, bukan akun anonim" |
| 23–29 | Klaim, tapi jelas dikutip |
| 29–34 | Kejujuran: batas kuota + peringatan data |
| 34–37 | CTA tenang: scan atau lewati |

Bagian 29–34 adalah yang membuat komentar positif. Orang membagikan video yang
jujur, bukan video yang menjual.

## 3. Caption (pilih satu, jangan gabung)

1. `AI coding gratis tanpa laptop. Batasnya gue sebut di video, jadi lu tahu sebelum daftar. Link referral di bio.`
2. `Gue stop bayar AI coding bulan ini. Ini yang gue pakai sekarang — plus jujur soal kuotanya.`
3. `Alternatif gratis buat ngoding dari HP. Kuota harian ada batasnya, dan datanya dipakai buat iklan. Baca dulu sebelum daftar.`

Wajib ada kalimat **"link referral"** di caption. Ini bukan formalitas: tanpa itu,
penonton merasa ditipu saat tahu, dan TikTok bisa menandai konten afiliasi yang
tidak diungkap.

Hashtag: `#AI #coding #fyp #teknologi #indonesia` (4–5 saja).

## 4. Komentar yang dipin

```
Link: freebuff.com (di bio juga). Ini link referral gue, gue dapat XP kalau lu daftar.
Gratis tanpa kartu kredit. Kuota harian: 5 jam Efficient / 2 jam Flash, reset 00.00.
Kalau habis, colok API key sendiri (BYOK). Jangan taruh .env atau kode kantor.
```

Komentar yang dipin mengerjakan tiga hal: memberi link untuk yang tidak bisa scan,
mengungkap afiliasi, dan menampilkan batasan lebih awal. Ini menurunkan komentar
marah dan menaikkan kepercayaan.

## 5. Rencana unggah 7 hari

| Hari | Isi | Tujuan |
|---|---|---|
| 1 | Video utama (37,5 detik) | uji hook |
| 2 | Potongan 12 detik: hook + CTA saja | uji apakah hook berdiri sendiri |
| 3 | Video layar: terminal + satu perintah nyata | bukti, bukan animasi |
| 4 | Jawab komentar terbanyak jadi video | menaikkan interaksi |
| 5 | Video "batasnya": kuota + privasi, tanpa animasi | membangun kepercayaan |
| 6 | Video utama versi caption lain | uji caption |
| 7 | Rekap: apa yang ditanyakan orang | bahan konten berikutnya |

Jangan unggah dua video dalam satu jam. Jarak minimal 20 jam.

## 6. Angka yang perlu dicatat (supaya keputusan tidak menebak)

Setelah 48 jam, catat di `LAPORAN_06_DATA.md` (buat baru):

- penonton total, rata-rata waktu tonton, persentase selesai
- jumlah komentar, jumlah yang bertanya "link?"
- jumlah klik link (dari dashboard referral, bukan perkiraan)

Kalau rata-rata tonton di bawah 8 detik, masalahnya di hook. Kalau di atas 20 detik
tapi klik sedikit, masalahnya di CTA.

## 7. Yang tidak boleh dilakukan

- Beli views atau komentar. Rasio interaksi akan rusak dan akun bisa dibatasi.
- Menaruh link di kolom komentar berkali-kali. Satu komentar dipin cukup.
- Mengklaim hasil ("sudah ratusan orang daftar") sebelum ada data nyata.
- Memakai musik trending yang liriknya kasar: bisa menurunkan jangkauan akun baru.
