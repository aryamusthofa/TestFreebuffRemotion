# Data Lengkap 7 Referensi TikTok Viral + Bedah Mekanik "Yang Bikin Rame" (`buffy-promo-v3`)

Dokumen ini melengkapi file JSON mentah (`tiktok_7_pola_referensi.json` dan `story.json`) dengan bedah detail setiap pola yang membuat 7 video referensi tembus **2,7 juta – 12,1 juta views**.

---

## 1. Rekap Metrik Lengkap 7 Referensi TikTok

| # | Akun | Judul / Tema | ID Video | Durasi | Views | Likes (Rate) | Shares (Rate) | Comments |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `@kacaurus` | Seblak Hamba Allah | `7705198977251020052` | `1:05` | `12.100.000` | `858.000` (`7,09%`) | `98.200` (`0,81%`) | `2.691` |
| 2 | `@kacaurus` | Rank Naik Sendiri | `7704005097566588180` | `3:15` | `3.900.000` | `330.200` (`8,47%`) | `23.800` (`0,61%`) | `1.222` |
| 3 | `@dramatiskus` | Gudang Tengah Malam | `7715357470813687060` | `2:26` | `2.800.000` | `208.400` (`7,44%`) | `23.900` (`0,85%`) | `476` |
| 4 | `@kacaurus` | Nunggu Reda / Ponco | `7713110419325439238` | `0:52` | `3.300.000` | `286.100` (`8,67%`) | `26.400` (`0,80%`) | `6.285` |
| 5 | `@pemburuhartakarun67` | Empang Pak Sukri | `7709830097653468437` | `1:27` | `2.700.000` | `120.300` (`4,46%`) | `12.400` (`0,46%`) | `152` |
| 6 | `@nutritoon_id` | Mina Padi / Sawah | `7713141121928531218` | `1:15` | `9.900.000` | `594.800` (`6,01%`) | `46.500` (`0,47%`) | `1.460` |
| 7 | `@bimojabrik` | Upgrade Payung Jadi Mobil | `7704624831005871367` | `1:02` | `6.900.000` | `598.400` (`8,67%`) | `133.800` (`1,94%`) | `17.500` |

### Tautan Sumber Lengkap
1. `https://www.tiktok.com/@kacaurus/video/7705198977251020052?_r=1&_t=ZS-9CE18eshjCG` (`https://vm.tiktok.com/ZSGDUMQkF/`)
2. `https://www.tiktok.com/@kacaurus/video/7704005097566588180?_r=1&_t=ZS-9CE1Ckq2bpe` (`https://vm.tiktok.com/ZSGDUYSHL/`)
3. `https://www.tiktok.com/@dramatiskus/video/7715357470813687060?_r=1&_t=ZS-9CE1HCHRYnZ` (`https://vm.tiktok.com/ZSGDUN8N8/`)
4. `https://www.tiktok.com/@kacaurus/video/7713110419325439238?_r=1&_t=ZS-9CE1NF6TUvM` (`https://vm.tiktok.com/ZSGDUqUfp/`)
5. `https://www.tiktok.com/@pemburuhartakarun67/video/7709830097653468437` (`https://vm.tiktok.com/ZSGDU7Rck/`)
6. `https://www.tiktok.com/@nutritoon_id/video/7713141121928531218` (`https://vm.tiktok.com/ZSGDUT71k/`)
7. `https://www.tiktok.com/@bimojabrik/video/7704624831005871367` (`https://vm.tiktok.com/ZSGDyjNQe/`)

---

## 2. Bedah Detail "Yang Bikin Rame" per Pola & Penerapannya di `story.json`

1. **Pola #1 (`@kacaurus` Seblak, `12.1M` views — UI Mockup + Misteri Lokal)**:
   - **Pemicu rame:** Angka spesifik membumi (*"Sepuluh ribu seporsi, modal celengan, 50 porsi, Gang Kuburan No. 13"*) + tampilan UI HP/Maps di tengah cerita + *cliffhanger* bagian 2.
   - **Dipakai di `buffy-promo-v3`:** Detail angka nyata (`Rp 0`, `5 jam Efficient / 2 jam Flash / 1 jam Fast`, `reset jam 12 malam`) + `PhoneMockup.tsx` (`freebuff.com (Cloud Sandbox)` + file muncul bertahap).
2. **Pola #2 (`@kacaurus` Rank Game, `3.9M` views — UI RPG/Dompet + Twist)**:
   - **Pemicu rame:** Kontras antara benda fisik sederhana (*HP dikunci di keranjang*) dengan sistem UI game/inventory, memancing rasa penasaran *"kok bisa?"*.
   - **Dipakai di `buffy-promo-v3`:** Kontras *"cuma modal HP, nol rupiah"* vs *"terminal Linux penuh + Cloud Sandbox"* tanpa makan memori HP.
3. **Pola #3 (`@dramatiskus` Gudang, `2.8M` views — Sound-Driven Pacing)**:
   - **Pemicu rame:** *Audio-visual sync* yang rapat—setiap geseran kamera dan ketegangan dikunci dengan *riser*, *whoosh*, dan *boom*.
   - **Dipakai di `buffy-promo-v3`:** `story.json` mengunci 17 cue SFX + 5 transisi (`whip`, `black`, `white`, `dusk`) dengan `duck: 0.42` agar suara Rafandra tetap dominan.
4. **Pola #4 (`@kacaurus` Nunggu Reda, `3.3M` views, `6.285` komen — Self-Promo lewat Layar HP)**:
   - **Pemicu rame:** Promosi tidak terasa seperti iklan TV; diselipkan lewat layar HP di dalam cerita dengan nada santai.
   - **Dipakai di `buffy-promo-v3`:** Beat 4 (`TWIST_REACTION`) mengungkap meta-proof: *"Video yang lagi lu tonton ini, gue rakitnya pakai itu."*
5. **Pola #5 (`@pemburuhartakarun67` Empang, `2.7M` views — Cutout 2.5D di Dunia 3D)**:
   - **Pemicu rame:** Karakter foto/cutout khas tampil berdampingan dengan dunia 3D sehingga punya identitas visual yang langsung dikenali.
   - **Dipakai di `buffy-promo-v3`:** Foto cutout asli `creator.png` (wajah asli + caping `ARYA`) di kanan layar, dipasangkan dengan protagonis 3D bercaping berpita hijau + kacamata di `scene.ts`.
6. **Pola #6 (`@nutritoon_id` Mina Padi, `9.9M` views — Underdog Diejek → Bukti Nyata)**:
   - **Pemicu rame:** Emosi penonton langsung terpancing di 3 detik pertama karena protagonis diremehkan/ditertawakan, lalu dibalas dengan bukti kerja nyata tanpa banyak bacot.
   - **Dipakai di `buffy-promo-v3`:** Beat 1 (`HOOK_EJEKAN`) teman tertawa memantul → Beat 2 (`WAJIB LAPTOP? ✕`) → Beat 6 (`PAYOFF_CTA`) teman yang tadi tertawa berbalik mengangguk minta link.
7. **Pola #7 (`@bimojabrik` Payung → Mobil, `6.9M` views, `1.94%` share, `17.500` komen — Upgrade Loop + Status Badge)**:
   - **Pemicu rame:** Setiap masalah langsung dijawab solusi + **badge status centang hijau** di layar, lalu ditutup dengan pertanyaan tantangan terbuka di kolom komentar.
   - **Dipakai di `buffy-promo-v3`:** `StatusBadges.tsx` (`WAJIB LAPTOP? ✕` → `CLOUD SANDBOX ✓` → `KONEK GITHUB + AGENTS.MD ✓`), solusi `BYOK` saat kuota habis, dan penutup *"Mau gue tes bikin project apa lagi? Tulis di komentar."*
