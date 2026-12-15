# LAPORAN 00 — Peta Proyek dan Serah Terima

Baca file ini dulu kalau proyek ini dilanjutkan di chat atau sesi lain.
Isinya: apa yang ada, di mana, dan apa langkah berikutnya.

**Tanggal kerja:** 14 Desember 2026 · **Durasi video:** 37,5 detik · **Format:** 1080×1920, 30 fps, 1125 frame

---

## 1. Daftar laporan

| File | Isi |
|---|---|
| `SKRIP_ELEVENLABS.md` | Naskah final 8 baris, jendela waktu per baris, setelan ElevenLabs, cara pasang file VO |
| `LAPORAN_01_FAKTA_DAN_KLAIM.md` | Fakta yang boleh/tidak boleh disebut, kalimat pengganti, jawaban komentar |
| `LAPORAN_02_TIMELINE_DAN_AUDIO.md` | Peta frame, aturan teks layar, struktur audio, ducking |
| `LAPORAN_03_VISUAL_DAN_RENDER.md` | Adegan 3D, kartu QR, slot foto, perintah render |
| `LAPORAN_04_DISTRIBUSI_FYP.md` | Strategi hook, caption, komentar pin, rencana 7 hari |
| `LAPORAN_05_RISIKO_DAN_KEPUTUSAN.md` | Risiko klaim, alasan desain, kepemilikan aset |
| `CAPTION.md` | Caption siap tempel + zona aman TikTok |
| `README.md` | Cara menjalankan proyek |
| `naskah_suara.md` | Dihasilkan otomatis: tabel narasi dan SFX |

## 2. Struktur file

```
story.json            SUMBER KEBENARAN: shot, transisi, cue SFX, 8 baris VO, 17 teks layar
src/timeline.json     dihasilkan make_audio.py
src/words.json        dihasilkan make_words.py
src/creator.ts        dihasilkan crop_creator.py (HAS_CREATOR)
src/scene.ts          dihasilkan port_scene.py dari ../scene.buffy.html
src/{Main,Words,QrCard,CreatorCard,Overlay,Captions,Root,config,fonts}.tsx|ts
public/qr.png         QR tautan referral (742×742, EC level H)
public/creator.png    foto pembuat video (BELUM ADA)
public/sfx/*.wav      whoosh, boom, riser, chime, type, amblong
public/vo/*.wav       rekaman ElevenLabs (BELUM ADA)
out/buffy-promo.mp4   hasil render
out/arsip/            render versi sebelumnya
```

## 3. Alur kerja lengkap

```bash
cd buffy-promo

# 1. ubah naskah / teks layar
#    -> story.json (bagian vo dan words)

# 2. turunkan timeline + audio + tabel naskah
../.venv/bin/python scripts/make_audio.py story.json --out .
../.venv/bin/python scripts/make_words.py
../.venv/bin/python scripts/verify_audio.py .

# 3. (opsional) pasang foto pembuat video
../.venv/bin/python scripts/crop_creator.py foto.jpg --preview

# 4. render (hapus segmen yang berubah dulu)
rm -f out/seg*.mp4
bash scripts/render_all.sh
```

## 4. Status sekarang

| Bagian | Status |
|---|---|
| Naskah v2 (hook "Stop bayar AI coding tiap bulan") | Selesai, sudah masuk `story.json` |
| 17 teks layar | Selesai, sudah masuk `src/words.json` |
| Audio SFX + ambience | Selesai, peak 0,890 |
| Narasi ElevenLabs | **Belum direkam** — ini pekerjaan pemilik akun |
| Foto pembuat video | **Belum ada file** — slot dan skrip crop sudah siap |
| Render v2 | Sedang berjalan / lihat `out/render3.log` |
| Musik latar | Tidak ada; ditambahkan di aplikasi TikTok |

## 5. Langkah berikutnya, berurutan

1. Rekam 8 baris di ElevenLabs (`SKRIP_ELEVENLABS.md`), simpan ke `public/vo/01..08.wav`.
2. Isi `file` di `story.json` bagian `vo`, jalankan `make_audio.py` lalu `verify_audio.py .`.
3. Simpan foto acara, jalankan `crop_creator.py`, cek `out/creator_preview.png`.
4. `rm -f out/seg*.mp4 && bash scripts/render_all.sh`.
5. Tonton hasilnya di `index.html` (server: `python3 -m http.server 3001`).
6. Unggah dengan caption dari `CAPTION.md`, pin komentar berisi tautan + keterangan referral.
7. Setelah 48 jam, catat angka di `LAPORAN_06_DATA.md` sebelum memutuskan versi berikutnya.

## 6. Jebakan yang sudah pernah kena (jangan diulang)

- **Tidak ada font di sistem.** Teks jadi kosong. Font Anton disimpan lokal di `public/fonts`.
- **Chrome butuh pustaka tambahan.** `libnspr4.so` tidak ada; sudah diambil ke `.chromelibs`,
  render wajib memakai `LD_LIBRARY_PATH` (sudah diatur `render_all.sh`).
- **`CapsuleGeometry` tidak ada** di three.js r128. Pakai `CylinderGeometry`.
- **Blok kode transparan** membuat kuad besar menutupi kamera. Sudah dimatikan.
- **Render 1080×1920 tanpa GPU hanya ±1 frame/detik.** Selalu bagi per segmen.
- **`make_audio.py` mengabaikan baris VO yang filenya belum ada** (muncul `PERINGATAN`),
  dan ducking tidak jalan. Itu normal sebelum rekaman masuk.

## 7. Hal yang belum diverifikasi

- Audio belum pernah didengar manusia di sesi ini; hanya diukur secara numerik.
- Posisi aman UI TikTok dihitung dari panduan, bukan dari tangkapan layar perangkat.
- Klaim model "nyaris kelas pro" berasal dari dokumen pemilik akun, bukan uji mandiri.
- Tidak ada data penonton atau konversi referral.
