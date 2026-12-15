# LAPORAN 05 — Risiko, Keputusan, dan Kepemilikan Aset

## 1. Risiko klaim

| Risiko | Dampak | Tindakan yang sudah diambil |
|---|---|---|
| Dituduh overclaim "setara model pro" | Kredibilitas hilang di komentar | VO memakai "katanya" + batas "buat harian, cukup" |
| Dituduh menyembunyikan batas kuota | Komentar negatif, laporan spam | Satu beat penuh (5 detik) untuk batas kuota dan data |
| Angka kuota berubah | Video jadi salah | Tidak ada angka di layar; angka hanya di komentar yang bisa diedit |
| Tautan referral tidak diungkap | Melanggar etika + bisa ditandai platform | Caption wajib menyebut "link referral" |

## 2. Keputusan desain dan alasannya

1. **Nama brand lain tidak muncul di layar maupun VO.** Hanya di caption. Alasan:
   risiko takedown iklan dan fokus penonton pecah.
2. **CTA berupa QR, bukan teks "ketik BUFFY".** Alasan: satu gerakan, tidak perlu
   mengingat apa pun. Teks `freebuff.com` tetap ada untuk yang menolak scan.
3. **Durasi 37,5 detik.** Cukup untuk delapan baris narasi + tiga detik QR, masih di
   bawah titik orang bosan (45 detik) untuk konten yang belum punya audiens.
4. **Kejujuran ditaruh sebelum CTA, bukan sesudah.** Orang harus mendengar batas
   sebelum melihat tautan.
5. **Foto pembuat video masuk di detik 18.** Wajah menaikkan kepercayaan, tapi
   jangan di awal: di awal penonton belum peduli siapa yang bicara.

## 3. Kepemilikan dan izin

- Foto acara: pastikan pemilik foto mengizinkan. Kalau foto diambil orang lain,
  minta izin atau ganti dengan foto sendiri. Video yang menampilkan wajah orang
  tanpa izin bisa dilaporkan.
- Wajah orang lain di latar (peserta acara) sebaiknya tidak jadi fokus. Crop rapat
  ke satu orang mengurangi masalah itu.
- Musik: video ini tidak memakai musik. Kalau menambah musik trending dari TikTok,
  musik itu berlisensi untuk platform tersebut, bukan untuk diunggah ke Reels/Shorts
  dengan file yang sama.
- Font Anton: lisensi SIL OFL, boleh dipakai komersial. File ada di
  `public/fonts/anton.woff2`.

## 4. Data pribadi di dalam proyek

- `scripts/make_qr.py` berisi tautan referral pemilik akun. Jangan diubah tanpa izin.
- Jangan pernah menaruh API key, `.env`, atau token di folder ini. Proyek ini
  dijalankan di cloud sandbox pihak ketiga.
- `out/` berisi file besar (ratusan MB). Jangan di-commit ke git.

## 5. Batas laporan ini

Laporan ini disusun dari dokumen pemilik akun dan dari isi proyek. Tidak ada
pengujian langsung ke aplikasi Freebuff di sesi ini, tidak ada data penonton, dan
tidak ada pengukuran konversi referral. Semua angka di dokumen sumber dianggap
benar sampai pemilik memverifikasi ulang.
