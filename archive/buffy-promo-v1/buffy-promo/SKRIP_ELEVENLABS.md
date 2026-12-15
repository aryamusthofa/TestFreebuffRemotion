# SKRIP ELEVENLABS — Buffy "Stop Bayar AI Coding Tiap Bulan"

Versi 2. Durasi video **37,5 detik** (1125 frame, 30 fps, 1080×1920).
Skrip ini yang dibacakan. Teks di layar, timing, dan SFX sudah disesuaikan dengan
kalimat di bawah — jangan ubah urutan kalimat tanpa menjalankan ulang pipeline.

---

## 1. Naskah final (8 baris, dibaca berurutan)

| # | Frame mulai | Waktu | Jendela maks | Teks yang dibaca | Fungsi |
|---|---|---|---|---|---|
| 1 | 8 | 0:00.3 | 3,4 detik | Stop bayar AI coding tiap bulan. | HOOK — kerugian langsung |
| 2 | 120 | 0:04.0 | 4,0 detik | Ini Buffy. Terminal Linux penuh, langsung di browser. | Perkenalan + bukti bentuk produk |
| 3 | 255 | 0:08.5 | 4,2 detik | Nggak perlu laptop. Nggak perlu kartu kredit. | Hapus dua alasan menolak |
| 4 | 405 | 0:13.5 | 4,2 detik | Tulis satu perintah. File-nya langsung jadi. | Bukti kerja, bukan janji |
| 5 | 555 | 0:18.5 | 4,1 detik | Video ini gue bikin pakai dia. | Bukti sosial + wajah pembuat |
| 6 | 705 | 0:23.5 | 5,0 detik | Model gratisnya katanya nyaris kelas pro. Buat harian, cukup. | Klaim, tapi dikutip |
| 7 | 885 | 0:29.5 | 4,2 detik | Tapi jujur: kuota harian ada batasnya. Jangan taruh kode rahasia. | Transparansi = kepercayaan |
| 8 | 1035 | 0:34.5 | 2,8 detik | Kalau cocok, scan. Kalau nggak, skip aja. | CTA tanpa memaksa |

Hentian di antara baris **bukan satu tarikan napas panjang**. Baca seperti orang
bicara ke teman: tempo sedang, tegas di akhir kalimat, tanpa nada iklan TV.

**Kenapa hook ini:** penonton tidak peduli nama produk. Yang dia rasakan adalah
tagihan bulanan. Kalimat 1 menyebut kerugian yang dia sudah bayar; kalimat 2 baru
menyebut solusi. Ini urutan "sakit → obat", bukan "produk → fitur".

---

## 2. Aturan baca (penting, bukan hiasan)

1. **Jangan menambah angka.** Tidak ada "20 dolar", "5 jam", "1 juta token" di VO.
   Semua angka kecuali yang ada di tabel akan memicu komentar koreksi.
2. **Kata "katanya" wajib.** Di baris 6. Itu pemisah antara klaim vendor dan
   klaim pribadi. Tanpa kata itu, video jadi overclaim.
3. **Baris 7 dibaca lebih pelan** dan turun nadanya. Ini bagian yang membuat orang
   percaya. Jangan diburu-buru.
4. **Baris 8 santai.** "skip aja" harus terdengar seperti orang, bukan ajakan sales.
5. **Nama brand lain tidak diucapkan.** Claude, ChatGPT, Gemini: tidak ada di VO
   dan tidak ada di layar. Hanya boleh di caption atau balasan komentar.

---

## 3. Setting ElevenLabs

| Setelan | Nilai | Alasan |
|---|---|---|
| Model | `Eleven Multilingual v2` | Bahasa Indonesia paling stabil; `Turbo v2.5` boleh, hasilnya lebih datar |
| Language | Indonesian (`id`) | Jangan biarkan auto-detect: sering jadi Melayu |
| Stability | 0,40 | Cukup yakin, tidak monoton |
| Similarity | 0,80 | Menjaga karakter suara |
| Style / Style exaggeration | 0,30 | Sedikit, supaya tidak terdengar iklan |
| Speaker boost | ON | Kejernihan konsonan di HP |
| Speed | 1,00 (maks 1,05) | Di atas 1,05 terdengar dikejar waktu |
| Output | MP3 192 kbps **atau** WAV 44,1 kHz | WAV lebih aman untuk mixing |

Kalau suara hasilnya terlalu "penyiar berita", naikkan Style ke 0,45 dan turunkan
Stability ke 0,35. Kalau terlalu naik-turun, lakukan sebaliknya.

Kata yang perlu dicek pengucapannya: **Buffy** (baca: *Ba-fi*), **Freebuff**
(*fri-baf*), **coding** (*ko-ding*, bukan *ko-ding* Inggris), **file** (*fail*).

---

## 4. Ekspor dan pemasangan file

Baca **per baris**, ekspor 8 file terpisah. Ini wajib: satu file panjang tidak
bisa dipotong otomatis dan ducking SFX akan salah tempat.

```
public/vo/01.wav   -> baris 1
public/vo/02.wav   -> baris 2
...
public/vo/08.wav   -> baris 8
```

Lalu buka `story.json`, isi `file` di setiap baris `vo`:

```json
"vo": [
  {"f": 8,    "text": "Stop bayar AI coding tiap bulan.", "file": "vo/01.wav", "v": 1.0},
  {"f": 120,  "text": "Ini Buffy. Terminal Linux penuh, langsung di browser.", "file": "vo/02.wav", "v": 1.0}
]
```

Jalankan:

```bash
cd buffy-promo
../.venv/bin/python scripts/make_audio.py story.json --out .
../.venv/bin/python scripts/verify_audio.py
```

`make_audio.py` mengukur panjang tiap file, menghitung `f1` (akhir narasi), lalu
menurunkan volume ambience/SFX selama narasi berbunyi (ducking 0,48).

## 5. Cek durasi sebelum render

Buka `naskah_suara.md`, kolom File sekarang berisi nama file. Kalau ada baris yang
panjangnya melewati jendela di tabel bagian 1, potong kalimatnya — jangan percepat
audio. Batas jendela sudah dihitung supaya baris tidak saling menimpa.

Aturan cepat: **1 baris maksimal 10 kata**. Lebih dari itu, pecah jadi dua baris
dan geser frame `f` baris berikutnya.

---

## 6. Alternatif satu tarikan (kalau malas memotong)

Baca seluruh naskah sekaligus, jeda 0,5 detik antar kalimat, ekspor satu file
`public/vo/full.wav`, lalu isi hanya baris pertama `vo` dengan `file: "vo/full.wav"`.
Kekurangannya: ducking menyala sepanjang 22 detik dan SFX boom di hook akan
terdengar jauh. Pakai cara ini hanya untuk versi uji, bukan versi unggah.
