# Buffy promo — 37,5 detik, 9:16

Video promo dengan Three.js (kota neon + meja kerja + maskot) di dalam Remotion.
Satu sumber waktu: `story.json`. Semua teks layar ada di `words.json` (dibuat dari `story.json`).

**Mulai dari sini:** `LAPORAN_00_RINGKASAN_DAN_HANDOFF.md` — peta proyek dan langkah berikutnya.

## Isi folder

```
story.json            timeline: shot, transisi, cue SFX, 8 baris narasi, 17 teks layar
src/timeline.json     dihasilkan make_audio.py
src/words.json        dihasilkan make_words.py
src/creator.ts        dihasilkan crop_creator.py (HAS_CREATOR)
src/scene.ts          dihasilkan port_scene.py dari ../scene.buffy.html
src/{Main,Words,QrCard,CreatorCard,Overlay,Captions,Root,config,fonts}.tsx|ts
public/sfx/*.wav      SFX sintesis (whoosh, boom, riser, chime, type, amblong)
public/qr.png         QR dari link referral (scripts/make_qr.py)
public/creator.png    foto pembuat video (belum ada)
public/vo/*.wav       rekaman ElevenLabs (belum ada)
public/fonts/         font Anton (OFL)
master_audio.wav      mix 37,5 detik, acuan timing
naskah_suara.md       sound script + narasi (dihasilkan make_audio.py)
```

Laporan lengkap: `SKRIP_ELEVENLABS.md`, `LAPORAN_01` … `LAPORAN_06`, `CAPTION.md`.

## Jalankan

```bash
npm install
npm run dev            # studio untuk preview
npm run render:draft   # setengah resolusi
npm run render         # 1080x1920 penuh ke out/buffy-promo.mp4
bash scripts/render_all.sh   # cara yang dipakai di VM ini (per segmen)
```

Tanpa GPU (VM/headless): `--gl=swangle` plus `LD_LIBRARY_PATH="$PWD/.chromelibs/usr/lib/x86_64-linux-gnu"`.

## Ubah isi

| Mau ubah | Edit | Lalu jalankan |
|---|---|---|
| Narasi / teks layar | `story.json` > `vo`, `words` | `make_audio.py story.json --out .` lalu `make_words.py` |
| Timing shot / SFX | `story.json` | `python scripts/make_audio.py story.json --out .` |
| Link QR | `scripts/make_qr.py` | `python scripts/make_qr.py` |
| Warna, label CTA | `src/config.ts` | render ulang |
| Foto pembuat video | foto asli | `python scripts/crop_creator.py foto.jpg --preview` |
| Kamera / kota / meja | `../scene.buffy.html` | `python scripts/port_scene.py ../scene.buffy.html src/scene.ts` |

## Catatan

- `scene.buffy.html` bisa dibuka di browser (butuh internet untuk three.js r128 dari CDN).
- Blok kode melayang sengaja dimatikan: material transparannya menutupi kamera.
- Segmen render lama dilewati otomatis; hapus `out/seg_*.mp4` untuk memaksa render ulang.
- Foto pembuat video opsional: tanpa `public/creator.png`, video tetap render (hanya siluet 3D).
