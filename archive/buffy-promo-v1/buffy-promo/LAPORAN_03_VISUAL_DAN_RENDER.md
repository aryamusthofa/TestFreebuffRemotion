# LAPORAN 03 — Visual, Kartu QR, dan Render

## 1. Adegan (Three.js di dalam Remotion)

Satu kanvas 1080×1920, digerakkan murni oleh nomor frame. Tidak ada jam dinding,
tidak ada animasi CSS — hasil render selalu sama.

| Shot | Frame | Kamera | Isi |
|---|---|---|---|
| 1 | 0–105 | statis, rendah | kota neon, ledakan cahaya di hook |
| 2 | 105–240 | dekat meja | laptop menyala, blok kode keluar layar |
| 3 | 240–390 | naik dari meja | gedung menyusun diri |
| 4 | 390–540 | fly-by gang | dinding kode, lampu neon |
| 5 | 540–690 | orbit meja | maskot + kartu foto pembuat |
| 6 | 690–870 | crane naik | seluruh kota menyala |
| 7 | 870–1020 | dekat maskot | satu gedung padam = batas |
| 8 | 1020–1125 | pull back tinggi | kartu QR |

Kamera dan geometri ditulis di `../scene.buffy.html`, lalu dihasilkan ke
`src/scene.ts` oleh `scripts/port_scene.py`. **Jangan edit `scene.ts` langsung** —
perubahan akan hilang saat port berikutnya.

```bash
../.venv/bin/python scripts/port_scene.py ../scene.buffy.html src/scene.ts
```

## 2. Kartu QR (CTA)

- Ukuran 620 px di layar 1080 px, `top: 470 px` (`src/config.ts`).
- Alasan posisi: UI TikTok menutup 340 px bawah dan 140 px kanan. Kartu di tengah
  atas tetap terlihat penuh, termasuk saat tombol "suka/komentar" muncul.
- Isi: `qr.png` (742×742, error correction H = tahan walaupun logo menutupi),
  label `freebuff.com`, sub-label `LINK DI BIO`.
- Muncul frame 1040, hilang 1125. Ada 85 frame (2,8 detik) untuk memindai. Cukup
  untuk orang yang sudah siap, **tidak cukup** untuk yang baru sadar. Karena itu
  link juga wajib ada di bio dan komentar yang dipin.

```bash
../.venv/bin/python scripts/make_qr.py   # QR dari link referral
```

## 3. Kartu foto pembuat (slot yang menunggu file)

`src/CreatorCard.tsx` menampilkan `public/creator.png` di frame 552–688.
Selama file itu belum ada, `src/creator.ts` bernilai `HAS_CREATOR = false` dan
video render tanpa kartu (hanya siluet 3D). Tidak ada render yang gagal.

Cara memasang foto:

```bash
# 1. simpan foto asli (bebas nama), lalu:
../.venv/bin/python scripts/crop_creator.py foto.jpg --preview
# 2. lihat hasil crop
#    out/creator_preview.png
# 3. render ulang
```

`crop_creator.py` mencari area ungu terbesar (baju), memperluas ke atas untuk
kepala, memotong kotak 4:5, menajamkan sedikit, menyimpan `public/creator.png`,
lalu menulis `src/creator.ts` dengan `HAS_CREATOR = true`. Kalau crop kurang pas,
ubah `--margin` (0,25 lebih rapat, 0,5 lebih longgar) atau potong manual di editor
gambar dan simpan langsung sebagai `public/creator.png` lalu set flag manual.

## 4. Render

Mesin: Remotion 4, headless Chrome dengan `--gl=swangle`, tanpa GPU.
Kecepatan ±1 frame/detik. 1125 frame ≈ 19 menit, karena itu dibagi 5 segmen.

```bash
cd buffy-promo
bash scripts/render_all.sh        # seg1 + 4 segmen, lalu concat
```

Segmen disimpan di `out/seg_*.mp4`. Skrip **melewati** segmen yang sudah ada;
hapus file segmen yang mau dirender ulang saja. Contoh: hanya CTA yang berubah →
`rm out/seg_938-1124.mp4`.

Di VM ini butuh pustaka Chrome lokal:

```bash
export LD_LIBRARY_PATH="$PWD/.chromelibs/usr/lib/x86_64-linux-gnu"
```

## 5. Hasil yang harus dicek setelah render

- [ ] `ffprobe out/buffy-promo.mp4` → h264, 1080×1920, 1125 frame, 30 fps, ada audio.
- [ ] Frame 30: teks hook tidak terpotong.
- [ ] Frame 600: kartu foto (kalau sudah ada) tidak menutupi teks.
- [ ] Frame 1100: QR utuh, tidak tertutup `SCAN`.
- [ ] Ukuran file di bawah 60 MB supaya unggah TikTok cepat.

## 6. Batasan yang jujur

- Tidak ada musik latar. Video hanya berisi SFX. Musik trending ditambahkan di
  aplikasi TikTok saat unggah; kalau musiknya keras, narasi bisa tenggelam —
  turunkan volume musik di editor TikTok ke 20–30.
- Siluet 3D di shot 5 masih placeholder selama foto belum masuk.
- Video tidak diuji di aplikasi TikTok. Posisi aman dihitung dari panduan UI,
  bukan dari tangkapan layar perangkat.
