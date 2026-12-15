# Spesifikasi Visual & Animasi 3D (`buffy-promo-v3`)

Dokumen ini mengunci koordinat, komponen 3D, dan ritme kamera agar tidak ada elemen tumpang tindih atau animasi generik.

## 1. Peta Beat & Timeline (1.860 Frame @ 30fps = 62,0 Detik)

| Beat | Frame | Waktu | Fokus Kamera 3D | Komponen UI Aktif |
| --- | --- | --- | --- | --- |
| `HOOK_EJEKAN` | `0–150` | `0:00–0:05` | Low-angle meja kos; protagonis bercaping pegang HP, teman tertawa | `Words` (`BIKIN APP`, `MODAL HP?`, `RP 0.`) |
| `MASALAH_PENOLAKAN` | `150–330` | `0:05–0:11` | Pan kanan ke teman skeptis yang menggeleng/tertawa | `StatusBadges` (`WAJIB LAPTOP? ✕`, `LANGGANAN MAHAL? ✕`) |
| `UPGRADE_CLOUD_HP` | `330–645` | `0:11–0:21.5` | Fokus di belakang `PhoneMockup`; maskot Buffy muncul & mengambang | `PhoneMockup`, `StatusBadges` (`CLOUD SANDBOX ✓`, `KONEK GITHUB + AGENTS.MD ✓`), `Words` |
| `TWIST_REACTION` | `645–975` | `0:21.5–0:32.5` | Pull-back lebar; teman terdiam menatap ke arah protagonis | `CreatorCard` (`x: 0.48`), `Words` (`maxW: 0.40` di kiri) |
| `BATAS_JUJUR_BYOK` | `975–1575` | `0:32.5–0:52.5` | Close-up ke maskot Buffy di atas meja | `WarningCard` (kuota ID, BYOK, larangan `.env`), `Words` |
| `PAYOFF_CTA` | `1575–1860` | `0:52.5–1:02` | Pull-back penutup; teman mendekat & mengangguk antusias | `QrCard` (`qr.png`, `LINK REFERRAL DI BIO`, comment bait) |

## 2. Detail Ciri Khas 3D (`src/scene.ts`)
- **Protagonis (`protag`)**:
  - Memakai **caping kerucut khas** (`ConeGeometry`) lengkap dengan pita aksen hijau-merah agar konsisten dengan `creator.png`.
  - Memakai **kacamata bingkai gelap** (`BoxGeometry`) dan memegang **smartphone bercahaya layar** di atas meja kos.
- **Latar Meja Kos**:
  - Lampu meja hangat (`#FFD699`), cangkir kopi, dan keyboard/buku catatan minimalis di atas meja slate `#222938`.
  - Latar belakang arsitektural gelap (`#192130`) dengan kabut lembut (`Fog`), **tanpa grid neon generik**.
- **Teman Kos (`friend`)**:
  - Beat 1–2: kepala memantul dan bergoyang (tertawa mengejek).
  - Beat 4: diam terpaku.
  - Beat 6: bergeser mendekat dan mengangguk antusias (minta link).
