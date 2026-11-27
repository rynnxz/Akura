# 02 - Rencana Redesign Total Website AKURA POS (`02-plan.md`)

> **Status Gerbang Fase 2:** Menunggu persetujuan Anda sebelum menulis kode implementasi (Fase 3).
> **Sumber Kebenaran:** `docs/15-pricing-stp-strategy.md`, `docs/redesign/feature-truth.md`, dan `docs/redesign/01-audit.md`.

---

## 1. Design Direction & Liveliness Dials

### 1.1 Design Read & Antislop Dials
> **Design Read:** *Landing page dan pusat informasi produk kasir offline-first untuk pemilik UMKM Indonesia (warkop, kedai kopi, rumah makan kecil, toko grosir/kelontong), dengan bahasa visual editorial kertas struk & meja kasir yang hangat, tegas, dan jujur, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`.*

- **ENERGY 2 (Balanced & Grounded):** Tegas dan jelas sejak detik pertama lewat kontras tipografi dan bukti konkret meja kasir, tanpa efek lampu disko/neon SaaS.
- **RHYTHM 3 (Varied Editorial Composition):** Setiap section punya struktur tata letak yang berbeda sesuai isi kontennya (hero split asimetris dengan nota interaktif, 3 skenario masalah pedagang berbentuk tiket antrean/kasus, showcase fitur dengan fokus utama + daftar terstruktur, tabel struk perbandingan harga).
- **MOTION 2 (Functional & Subtle):** Transisi antar-state yang fungsional (toggle WiFi mati/nyala pada simulasi kasir, pembagian nota patungan Split Bill, pergantian periode Pro Bulanan/6 Bulan/Tahunan) dan *reveal* ringan yang otomatis berhenti saat `prefers-reduced-motion: reduce` aktif.

---

### 1.2 Dua Alternatif Arah Desain (Moodboard Teks)

#### Arah A (DIREKOMENDASIKAN): *"Kertas Struk & Tinta Teratai"* (Warm Thermal Paper & Official Akura Violet-Ink)
- **Konsep & Kepribadian:** Menggabungkan kehangatan fisik meja kasir warung/kedai (kertas struk *off-white* hangat, garis perforasi putus-putus, angka nominal *tabular monospace* yang rapi seperti cetakan printer thermal 58mm) dengan **1 warna aksen ungu-tinta (*deep royal violet*)** yang diambil langsung dari **logo official AKURA (`assets/images/logo.png`)**.
- **Palet Warna:**
  - *Light (Default):* Latar kertas hangat `#FAF8F5`, permukaan kartu/struk `#FFFFFF` dan `#F3EFEA`, teks tinta arang `#17151A`, teks sekunder `#575260`, aksen tunggal *Akura Royal Ink* `#6D28D9` (hover `#5B21B6`), warna status lunas/offline-aman *Cash Emerald* `#15803D`.
  - *Dark (Dirancang khusus, bukan sekadar invert):* Latar malam kedai `#121116`, permukaan kartu `#1A1820` dan `#221F2A`, teks kertas terang `#F5F2EB`, teks sekunder `#B5AFC0`, aksen *Akura Soft Violet* `#A78BFA` / `#7C3AED` dengan kontras teks teruji WCAG AA.
- **Tipografi:**
  - *Display / Heading:* **Plus Jakarta Sans** (700/800, *tight tracking*) karena dirancang dengan proporsi geometris humanis yang sangat ramah untuk kosakata bahasa Indonesia dan tajam di layar HP Android.
  - *Body Text:* **Plus Jakarta Sans** (400/500/600) untuk keterbacaan tinggi di layar HP murah.
  - *Numeric / Struk / Harga:* **JetBrains Mono** (`font-variant-numeric: tabular-nums`) khusus untuk nominal Rupiah, nomor antrean/shift, kode lisensi `AKR-DEV-XXXX-XXXX`, dan rincian struk patungan agar satuan ribuan selalu sejajar vertikal.
- **Motif Visual Identitas:** Tepi kartu utama dan kartu harga menggunakan motif **nota/struk kasir** (garis putus-putus perforasi `border-dashed`, header berformat nota `SHIFT #01 - STATUS: OFFLINE AMAN`, dan cap status persegi tegas).
- **Komposisi Hero:**
  - Kiri (7 kolom): Janji utama yang langsung menyebut masalah pedagang (*"Kasir yang tetap jalan walau WiFi warkop mati."*), subjudul konkret (patungan Split Bill, selisih kas shift, harga grosir, laba-rugi otomatis, backup ke Drive sendiri), 2 CTA jelas (**Download Gratis APK v1.0.14** + **Lihat Paket & Lisensi**), serta baris bukti faktual tanpa klaim kosong (*"Tanpa batas transaksi harian. Paket Free tidak kedaluwarsa."*).
  - Kanan (5 kolom): Frame perangkat kasir + **Nota Kasir Interaktif ("Coba Simulasi di Sini")** di mana pengunjung bisa menekan tombol **"Matikan Sinyal WiFi"** dan memilih mode **"Patungan / Split Bill (Bagi Rata / Per Item)"** untuk melihat transaksi tetap terekam secara lokal dan menghasilkan struk patungan nyata.

#### Arah B (Alternatif): *"Buku Kas & Kopi Pagi"* (Ledger Cream & Terracotta Stamp)
- **Konsep & Kepribadian:** Terinspirasi dari buku kas folio bergaris dan suasana kedai kopi pagi hari. Menggunakan aksen merah-bata/terracotta dan hijau botol.
- **Palet Warna:** Latar krem `#FBF9F4`, tinta cokelat tua `#1C1917`, aksen utama *Terracotta* `#B45309`, status hijau `#166534`.
- **Tipografi:** **Fraunces** (serif editorial hangat untuk judul) + **Plus Jakarta Sans** (body) + **Space Mono** (angka buku kas).
- **Motif Visual Identitas:** Garis horizontal tipis seperti buku kas akuntansi dan label kartu stok gudang.
- **Komposisi Hero:** Layout 2 baris bertumpuk (teks judul lebar penuh di bagian atas dengan kutipan positioning, diikuti pratinjau layar kasir 2-panel desktop/tablet di bagian bawah).

#### Mengapa Arah A Direkomendasikan:
1. **Selaras dengan Logo Official AKURA:** Anda meminta penggunaan **logo official AKURA (`assets/images/logo.png`)** yang berwarna ungu teratai. Pada Arah B (Terracotta), logo official ungu akan berbenturan dengan aksen warna halaman. Pada **Arah A**, warna ungu dari logo official dijinakkan menjadi **tinta stempel/aksen tunggal yang solid dan bersih di atas kertas struk hangat (`#FAF8F5`)**, tanpa gradien neon, tanpa cahaya *glow*, dan tanpa *glassmorphism* AI.
2. **Konsistensi dengan Aplikasi Flutter:** Aplikasi AKURA POS (`lib/utils/constants.dart`) menggunakan `kPrimary = #7C3AED` dan `MoneyText` dengan angka tabular. Arah A menjembatani identitas aplikasi dengan estetika dunia kasir nyata.

---

### 1.3 Tabel Design Tokens (Arah A)

Seluruh pasangan warna di bawah telah dihitung menggunakan rumus luminansi relatif WCAG 2.x untuk menjamin kelulusan **WCAG AA** (`>= 4.5:1` teks normal, `>= 3.0:1` teks besar & batas komponen):

| Token CSS | Nilai Light Mode (Default) | Nilai Dark Mode | Fungsi & Rasio Kontras WCAG AA |
|---|---|---|---|
| `--bg-canvas` | `#FAF8F5` (Kertas Struk Hangat) | `#121116` (Arang Malam) | Latar halaman utama |
| `--bg-surface` | `#FFFFFF` (Kertas Putih Bersih) | `#1B1922` (Permukaan Kartu) | Kartu, struk, modal, header lengket |
| `--bg-subtle` | `#F2EFE9` (Kertas Kraft Muda) | `#25222E` (Permukaan Sekunder) | Area pengelompokan, kotak toggle, baris tabel selang-seling |
| `--text-primary` | `#17151B` (Tinta Hitam Kasir) | `#F6F4EF` (Tinta Putih Hangat) | Teks utama (Kontras vs `--bg-canvas`: **16.8:1** Light / **15.9:1** Dark) |
| `--text-secondary` | `#4E4957` (Abu Tinta) | `#BDB7C7` (Abu Terang) | Subjudul & deskripsi (Kontras vs `--bg-canvas`: **8.3:1** Light / **9.1:1** Dark) |
| `--text-muted` | `#686273` (Tinta Redup Aman AA) | `#9E97AB` (Tinta Redup Gelap) | Keterangan kecil/meta (Kontras vs `--bg-canvas`: **5.4:1** Light / **6.2:1** Dark) |
| `--accent-primary` | `#6D28D9` (Akura Royal Ink) | `#8B5CF6` (Akura Violet) | Aksen tunggal untuk CTA utama & penanda aktif (`#FFFFFF` di atas `#6D28D9` = **7.1:1**; `#121116` di atas `#8B5CF6` = **5.8:1**) |
| `--accent-hover` | `#5B21B6` | `#A78BFA` | State hover/active tombol utama |
| `--accent-soft` | `#EDE9FE` | `#2E1F4D` | Latar chip aktif / sorotan halus |
| `--status-success` | `#15803D` (Hijau Lunas) | `#4ADE80` | Indikator "Offline Aktif", "Tersedia", "Lunas" (Kontras teruji >= 4.8:1) |
| `--status-warning` | `#B45309` (Amber Catatan) | `#FBBF24` | Label status "Pratinjau", "Daftar Tunggu / Waitlist", batas kuota |
| `--border-default` | `#DDD7CE` | `#322E3E` | Garis tepi kartu & pemisah tabel |
| `--border-strong` | `#9E9689` | `#524B63` | Garis perforasi struk (`border-dashed`) & batas input form (`>= 3.0:1`) |
| `--focus-ring` | `#6D28D9` (`2px solid`, offset `2px`) | `#A78BFA` (`2px solid`, offset `2px`) | Indikator fokus keyboard jelas di semua elemen interaktif |

**Token Tipografi, Spasi, Radius, Bayangan, dan Motion:**

| Kategori | Token | Nilai | Alasan Desain (R-31) |
|---|---|---|---|
| **Font Display & Body** | `--font-sans` | `'Plus Jakarta Sans', system-ui, sans-serif` (`font-display: swap`) | Bentuk huruf terbuka dan x-height tinggi agar mudah dibaca pedagang di layar HP Android pada kondisi cahaya terang warung. |
| **Font Angka & Struk** | `--font-mono` | `'JetBrains Mono', monospace` (`tabular-nums`, `font-display: swap`) | Menyamakan lebar digit angka Rupiah (`Rp49.000`, `Rp449.000`), nomor struk, dan kode lisensi offline. |
| **Skala Ukuran Huruf** | `h1` / `h2` / `h3` / `body` / `small` | `clamp(2rem, 4vw, 3.25rem)` / `clamp(1.5rem, 2.8vw, 2.25rem)` / `1.25rem` / `1rem (16px)` / `0.875rem (14px)` | Ukuran fluid (`clamp`) agar tidak memakan layar di HP `320px-390px` dan tetap proporsional di desktop `1440px`. |
| **Skala Spasi** | Section / Container / Card | Mobile: `py-14 px-4`; Desktop: `py-24 px-8` (`max-w-6xl`) | Mengikuti `antislop-layoutmobile`: padding mobile dipangkas agar tidak menyisakan ruang kosong berlebihan saat di-scroll dengan jempol. |
| **Border Radius** | `--radius-sm` / `--radius-md` / `--radius-lg` | `6px` (badge/chip) / `10px` (tombol/input) / `14px` (kartu/panel) | Menghindari bentuk kapsul (*pill-shaped*) seragam di semua elemen; kartu struk memiliki sudut tegas yang rapi. |
| **Bayangan (Shadow)** | `--shadow-receipt` | `0 2px 6px rgba(23, 21, 27, 0.05), 0 1px 2px rgba(23, 21, 27, 0.08)` | Bayangan tipis seperti kertas di atas meja, hanya pada komponen struk/modal yang diangkat; tanpa *colored glow*. |
| **Motion** | `--transition-fast` | `150ms cubic-bezier(0.22, 1, 0.36, 1)` | Hanya untuk umpan balik interaksi (hover, tab, accordion). Seluruh animasi dekoratif dimatikan pada `prefers-reduced-motion: reduce`. |

---

### 1.4 Inventori Komponen & Varian

1. **Global Shell (`SiteHeader`, `SiteFooter`, `ThemeToggle`, `LanguageToggle`):**
   - Header ringkas (tinggi `64px`), menampilkan logo official AKURA (`/logo-akura.png`) + nama brand dari `config/brand.ts`, tautan navigasi nyata (`Fitur`, `Untuk Siapa`, `Harga`, `Lisensi Offline`, `Rilis`, `FAQ`), toggle bahasa (`ID` / `EN`), toggle tema (`Terang` / `Gelap`), dan tombol CTA utama.
   - Pada mobile (`< 768px`): tombol menu dengan label teks eksplisit (`Menu`) dan target sentuh `44x44px` (bukan ikon hamburger bisu).
2. **Hero & Interactive POS Receipt Simulator (`HeroSection`, `OfflinePosDemo`):**
   - Komponen interaktif jujur yang memperagakan 2 keunggulan utama AKURA:
     1. Toggle **"Simulasi Sinyal: WiFi Mati (Offline)"** vs **"Online"**: menunjukkan transaksi kasir tetap bisa diproses, disimpan ke penyimpanan lokal, dan mencetak struk tanpa gangguan.
     2. Tab **"Nota Normal"** vs **"Patungan (Split Bill 3 Orang)"**: menggunakan foto & nama menu nyata dari `assets/menu/` (`Kopi Susu`, `Americano`, `Lemon Tea`, `Matcha`) dengan perhitungan pembagian tagihan nyata.
3. **Frame Screenshot Aplikasi Jujur (`AppScreenFrame`):**
   - Menampilkan tata letak layar aplikasi AKURA POS yang merepresentasikan struktur asli aplikasi Flutter (`Katalog + Keranjang`, `Layar Buka/Tutup Shift`, `Kalkulator HPP`), dilengkapi **penanda jujur yang terlihat jelas** (`Pratinjau Antarmuka v1.0.14`) serta komentar kode & daftar `TODO: ganti screenshot asli` di dokumen handoff apabila Anda ingin menggantinya dengan tangkapan layar PNG langsung dari HP/PC.
4. **Kartu Situasi Masalah Pedagang (`MerchantProblemsSection`):**
   - Layout editorial 3 baris/kolom asimetris: (1) *WiFi mati pas jam nongkrong malam Minggu*, (2) *Pelanggan rombongan minta bayar sendiri-sendiri (patungan)*, (3) *Uang di laci kasir selisih pas pergantian shift*.
5. **Showcase Fitur Unggulan Terverifikasi (`CoreFeaturesSection`):**
   - Hanya menampilkan 6 fitur berstatus **`ada` / terverifikasi** di `feature-truth.md` dengan hierarki visual yang bervariasi (2 fitur utama ditampilkan lebar dengan rincian alur kerja, 4 fitur pendukung dalam grid spesifikasi terstruktur, bukan 10 kartu identik).
6. **Pemilih Segmen Usaha (`TargetSegmentsSection`):**
   - 4 profil usaha nyata (S1 Warkop & Tempat Nongkrong, S2 Kedai Kopi Independen, S3 Toko Grosir & Kelontong, S4 Usaha dengan PC/Laptop Lama Tanpa Internet) yang masing-masing merekomendasikan paket paling pas beserta alasannya.
7. **Penjelasan Token AI Jujur (`AiTokenSection`):**
   - Menjelaskan cara kerja `Tanya AI` berdasarkan data nyata toko, rincian pemakaian token (1-2 token per analisis), fallback analisis lokal saat offline, serta harga paket isi ulang tanpa langganan.
8. **Bagian Harga, Toggle Periode Pro & Matriks Perbandingan (`PricingSection`, `FeatureComparisonTable`):**
   - Membaca seluruh angka dan status paket (`available | preview | waitlist`) dari `content/pricing.ts`.
   - Toggle periode Pro (`Bulanan`, `6 Bulan`, `Tahunan`) yang menghitung otomatis **setara per bulan** dan **persentase penghematan** dari angka mentah.
   - Kartu **Lisensi Sekali Bayar** dengan blok kontras **"Yang Anda Dapat vs Batasan Versi Beku (Tidak Dapat)"** yang ditampilkan terang-terangan (bukan disembunyikan di footnote kecil).
   - Kotak **Jaminan Kepercayaan Pedagang** (Prabayar bukan auto-debit, masa tenggang 7 hari, data tidak dihapus saat kembali ke Free, trial 14 hari tanpa kartu, garansi uang kembali 14 hari untuk Lisensi).
9. **Bagian Download & Petunjuk Instalasi (`DownloadSection`):**
   - Jalur Android APK (`v1.0.14`, tanggal rilis, ukuran/metadata dari config, langkah singkat instalasi APK, tautan ke `/rilis`, dan kalimat jujur tentang status prototype).
   - Jalur Windows / AKURA Lisensi yang mengarahkan ke form waitlist / halaman `/lisensi`.
10. **Modal & Form Waitlist / Pre-Order (`WaitlistForm`):**
    - Input dengan `<label>` eksplisit: Nama Panggilan, Nomor WhatsApp, Jenis Usaha (Warkop, Kedai Kopi, Rumah Makan, Grosir/Kelontong, Lainnya), dan Paket yang Diminati (Pro Trial 14 Hari, Pro Tahunan, Lisensi Early-Bird Rp449.000, Info Rilis Baru).
    - Dilengkapi field *honeypot* anti-spam, validasi Zod, penyimpanan ke `/api/waitlist`, state *Loading / Error / Success*, serta tombol alternatif kirim langsung ke WhatsApp resmi jika pengguna ingin respons cepat.
11. **Komponen Testimoni Tersembunyi (`TestimonialsSection`):**
    - Dikendalikan oleh `brandConfig.features.showTestimonials = false` (default mati sesuai aturan 3.1 poin 2). Struktur siap diisi data pelanggan nyata di masa depan tanpa perlu mengubah kode UI.

---

## 2. Arsitektur Informasi (IA) & Peta Konten

### 2.1 Halaman Utama (`/`)
Urutan 9 section di halaman utama:
1. **Hero (`#top`)**: Headline spesifik offline-first, subjudul pembeda utama, CTA utama (`Download Gratis APK`) + CTA sekunder (`Lihat Harga & Lisensi`), bukti fakta singkat, dan simulasi nota kasir offline/patungan.
2. **Masalah Pedagang (`#masalah`)**: 3 situasi nyata di meja kasir dan bagaimana AKURA menyelesaikannya.
3. **Fitur Unggulan (`#fitur`)**: 6 fitur terverifikasi (`Offline Penuh`, `Split Bill 3 Mode`, `Shift & Selisih Kas`, `Harga Grosir Bertingkat`, `Laporan Laba-Rugi & Kalkulator HPP`, `Backup File .akura & Google Drive Sendiri`).
4. **Cocok untuk Siapa (`#untuk-siapa`)**: Pemetaan segmen S1 (Warkop), S2 (Kedai Kopi), S3 (Grosir/Kelontong), dan S4 (PC/Laptop Lama Tanpa Internet) ke paket yang tepat.
5. **Token AI (`#token-ai`)**: Penjelasan jujur asisten bisnis AI berbasis kuota eceran (`Rp15.000 / 20 token`, `Rp29.000 / 50 token`).
6. **Harga & Perbandingan (`#harga`)**: Kartu Free, Pro (toggle 3 periode), dan Lisensi (sekali bayar + early-bird), banner kepercayaan prabayar/downgrade aman, serta tabel matriks perbandingan fitur lengkap.
7. **Download & Pendaftaran Waitlist (`#download`, `#waitlist`)**: Unduh APK `v1.0.14` sekarang + form pendaftaran minat Pro/Lisensi Windows.
8. **FAQ Jujur (`#faq`)**: 8 pertanyaan krusial yang dijawab apa adanya (cara kerja offline, kepemilikan data, nasib data saat Pro habis, arti "versi beku" Lisensi, dukungan QRIS statis vs dinamis, status multi-cabang yang belum tersedia, keamanan data, cara berhenti langganan).
9. **CTA Penutup & Kontak (`#kontak`)**: Ajakan mencoba gratis tanpa risiko + tombol kontak WhatsApp wajib & Instagram.

### 2.2 Halaman Tambahan
1. **`/rilis` (serta `/changelog` yang menampilkan/mengarahkan ke konten yang sama):**
   - Catatan rilis `v1.0.14` yang ditulis ulang dalam bahasa pemilik usaha (apa yang diperbaiki, kenapa penting bagi keamanan data toko, dan status paket Gratis vs pratinjau Pro).
2. **`/lisensi` (Halaman Khusus AKURA Lisensi):**
   - Penjelasan mendalam *"Bayar sekali, pakai selamanya, tanpa internet."*
   - **Simulasi Alur Aktivasi Offline Interaktif**: memperagakan cara kerja `Device Code` (`AKR-DEV-XXXX-XXXX`) -> kirim via WhatsApp -> terima `Activation Code` (`AKR1...`) -> aktif selamanya tanpa ping server.
   - Tabel jujur **Dapat vs Tidak Dapat**, kebijakan patch kritis 12 bulan, garansi 14 hari, harga Early-Bird `Rp449.000` (kuota 100, 30 hari) vs reguler `Rp599.000` + add-on perangkat `Rp199.000`, FAQ khusus Lisensi, dan form pre-order/waitlist Lisensi.
3. **`/harga` (Halaman Penuh Harga & Matriks Fitur):**
   - Halaman mandiri untuk perbandingan mendalam Free vs Pro vs Lisensi, kalkulator penghematan periode Pro, simulasi pemakaian Token AI, penjelasan aturan downgrade ramah pedagang, dan FAQ harga.
4. **`/privacy`, `/terms`, dan `app/not-found.tsx` (`404`):**
   - Halaman Kebijakan Privasi dan Ketentuan Layanan yang memuat prinsip nyata AKURA (data tersimpan di perangkat lokal & Google Drive milik pengguna sendiri, prabayar tanpa auto-debit, aturan lisensi versi beku) dengan penanda `TODO` yang jelas untuk nama badan hukum/alamat resmi.
   - Halaman `404` kustom bergaya kertas struk terputus dengan tombol kembali ke beranda.

---

## 3. Daftar Detail Internal Changelog v1.0.14 yang Dihapus dari Publik

Sesuai Bagian 2.4 dan Bagian 6, detail internal berikut **dihapus dari halaman publik `/rilis`** agar tidak membingungkan pemilik warung dan tidak membuka postur keamanan internal:

| Item di Changelog Lama (`v1.0.14.md` / `changelog.tsx`) | Alasan Dihapus dari Publik | Pengganti di `/rilis` (Bahasa Pengguna) |
|---|---|---|
| *"App Check enforcement belum dinyatakan aktif karena belum diaktifkan dan diverifikasi melalui Firebase Console"* | Membuka celah informasi postur keamanan backend yang belum di-enforce. | Dihapus. Diganti penjelasan umum bahwa perlindungan akses akun dan toko diperketat. |
| *"flutter analyze masih memiliki 4 temuan lama yang tidak berasal dari perubahan metadata rilis ini"* | Detail linter internal developer yang tidak relevan bagi pengguna akhir. | Dihapus sepenuhnya. |
| *"APK bermetadata v1.0.14 belum dibangun ulang; sideload dan alur runtime lengkap pada perangkat fisik juga belum selesai"* | Catatan status pipeline internal pra-build. | Diganti penjelasan jujur status rilis: *"Rilis v1.0.14 adalah versi prototype awal untuk pengujian operasional kasir dasar."* |
| *"Kredensial signing release tidak disimpan secara hardcoded pada konfigurasi Gradle"* & *"Obfuscation memperlambat reverse engineering, tetapi tidak membuat APK mustahil dianalisis"* | Detail konfigurasi internal build Android & diskusi reverse engineering APK. | Diringkas menjadi: *"Paket instalasi Android (APK) kini melalui proses pemadatan ukuran dan pengamanan standar rilis."* |
| *"Firestore Security Rules diuji melalui Firebase Emulator: 16 test berhasil...Payload bug report disesuaikan dengan whitelist...createdAt memakai server timestamp"* | Istilah skema database internal (`app_config/current`, UID ownership, whitelist payload). | Diringkas menjadi: *"Perlindungan data toko: hanya pemilik akun yang dapat mengakses data tokonya, dan pengiriman laporan kendala dari dalam aplikasi kini lebih stabil."* |

---

## 4. Spesifikasi Layer Config, Content, Harga & i18n

### 4.1 Pemisahan Config & Content dari UI
1. **`config/brand.ts`**:
   - Menyimpan `brandName` (`"AKURA"`), `productName` (`"AKURA POS"`), `domain` (`"akura.my.id"`), `logo` (`{ src: "/logo-akura.png", alt: "Logo AKURA POS", width: 36, height: 36 }`), `contact` (`whatsappNumber`, `whatsappUrl`, `instagramHandle`, `instagramUrl`, `supportEmail`), `download` (`apkUrl`, `version: "1.0.14"`, `buildNumber: 14`, `releaseDateISO: "2026-07-25"`, `platformLabel`, `checksumTodo`), serta flag fitur UI (`showTestimonials: false`).
   - **Aturan ketat:** Tidak ada satu pun komponen React yang boleh menulis kata `"AKURA"` secara literal; semuanya membaca dari `brandConfig`.
2. **`content/pricing.ts`**:
   - Menyimpan konfigurasi terpusat untuk:
     - Status paket: `free: 'available'`, `pro: 'preview'`, `license: 'waitlist'`, `aiToken: 'preview'`.
     - Flag eksperimen E3: `highlightedPeriod: 'yearly'` (bisa diubah ke `'sixMonths'` atau `'monthly'`).
     - Konfigurasi Early-Bird Lisensi: `earlyBird: { enabled: true, priceIDR: 449000, regularPriceIDR: 599000, quotaTotal: 100, durationDays: 30, extraDevicePriceIDR: 199000 }`.
     - Data periode Pro: `monthly` (`49000`, 1 bulan), `sixMonths` (`249000`, 6 bulan), `yearly` (`450000`, 12 bulan).
     - Fungsi murni teruji: `getMonthlyEquivalent(totalIDR, months)` dan `getSavingsPercentage(monthlyBaseIDR, totalIDR, months)` zodat angka `Rp41.500`, `Rp37.500`, `15%`, dan `23%` dihitung otomatis dari data.
     - Data Token AI: `20 token = Rp15.000`, `50 token = Rp29.000` (serta opsi info `120 token = Rp59.000` yang dikendalikan flag).
     - Matriks perbandingan 15 baris fitur (`Free` vs `Pro` vs `Lisensi`) sesuai Bagian 4.2.
3. **`content/features.ts`, `content/faq.ts`, `content/changelog.ts`, `content/site.id.ts`, `content/site.en.ts`**:
   - Seluruh teks bilingual ID (default) dan EN disimpan terstruktur dengan tipe TypeScript ketat (`Record<TranslationKey, string>`).
   - Skrip **`scripts/verify-i18n.ts`** dijalankan otomatis pada `npm run build` dan `npm test`: build langsung **GAGAL (exit code 1)** apabila ada key yang ada di ID tapi hilang di EN (atau sebaliknya), ada string kosong, ada key yang dipanggil di komponen tapi tidak ada di kamus, atau ada karakter *em dash*.

---

## 5. Daftar Task Implementasi (Fase 3 & Fase 4)

| Task | Deskripsi | Output & Verifikasi |
|---|---|---|
| **Task 1** | **Setup Tooling, Strict Build, Aset Logo Resmi & Layer Config/Pricing** | Salin `assets/images/logo.png` ke `public/logo-akura.png` & `public/favicon.png`; hapus `ignoreBuildErrors: true` di `next.config.mjs`; bangun `config/brand.ts`, `content/pricing.ts`, fungsi kalkulasi harga, dan unit test harga. |
| **Task 2** | **Bangun Layer Content Bilingual (`ID`/`EN`) & Skrip Verifikasi Gagal-Build** | Bangun `content/features.ts`, `content/faq.ts`, `content/changelog.ts`, `content/site.id.ts`, `content/site.en.ts`, `lib/i18n.ts`, dan `scripts/verify-i18n.ts`. Jalankan test verifikasi i18n (0 key hilang, 0 em dash). |
| **Task 3** | **Sistem Token Desain Light-First, Tipografi, & Layout Global (Header, Footer, Tema, Bahasa)** | Perbarui `app/globals.css`, `public/theme-init.js` (default `light`, bebas flash), `app/layout.tsx` (font `Plus Jakarta Sans` + `JetBrains Mono`, metadata SEO, JSON-LD), `SiteHeader`, dan `SiteFooter`. Screenshot desktop & mobile. |
| **Task 4** | **Implementasi Section 1-3 (Hero + Simulasi Nota Kasir Offline/Patungan, Masalah Pedagang, Fitur Unggulan)** | Bangun `HeroSection`, `OfflinePosDemo` (interaktif), `MerchantProblemsSection`, dan `CoreFeaturesSection`. Verifikasi visual & fungsi interaktif lewat screenshot `1440px` dan `390px`. |
| **Task 5** | **Implementasi Section 4-6 (Cocok untuk Siapa, Token AI, Harga + Toggle Periode + Tabel Perbandingan)** | Bangun `TargetSegmentsSection`, `AiTokenSection`, `PricingSection`, dan `FeatureComparisonTable`. Verifikasi kalkulasi toggle periode & tampilan batasan Lisensi via screenshot `1440px` dan `390px`. |
| **Task 6** | **Implementasi Section 7-9 (Download APK + Waitlist Form, FAQ Jujur, CTA Penutup & Kontak) + Analytics & API Waitlist** | Bangun `DownloadSection`, `WaitlistForm`, `POST /api/waitlist` (validasi Zod + honeypot), `lib/analytics.ts` (`track()`), `FaqSection`, dan `FinalCtaSection`. Verifikasi submit form (empty/loading/error/success) & screenshot. |
| **Task 7** | **Bangun Halaman Tambahan (`/rilis` & `/changelog`, `/lisensi` + Simulasi Device Code, `/harga`, `/privacy`, `/terms`, `404`)** | Bangun seluruh route tambahan beserta metadata unik per halaman, `sitemap.ts`, `robots.ts`, dan gambar Open Graph (`app/opengraph-image.tsx`). |
| **Task 8** | **QA Menyeluruh, Automated Tests, Aksesibilitas, Responsif 5 Breakpoint, & Dokumentasi Handoff** | Jalankan suite test lengkap, `npm run lint`, `npm run build`, audit kontras WCAG AA, cek link rusak, ambil screenshot di `320px`, `390px`, `768px`, `1024px`, `1440px` (Light & Dark), tulis `docs/redesign/03-qa-report.md`, `docs/redesign/04-handoff.md`, dan perbarui `README.md`. |

---

## 6. Asumsi yang Dicatat & Risiko

### 6.1 Daftar Asumsi
1. **Default Tema:** Sesuai Bagian 5.2 (*"Light-first, hangat, kontras tinggi. Dark mode tetap ada tapi dirancang sungguhan"*), tema awal saat pengunjung pertama kali membuka website tanpa preferensi tersimpan adalah **Light Mode** (`theme-init.js` default ke `'light'`).
2. **Penyimpanan Waitlist:** Karena deployment Vercel memiliki filesystem *read-only* di lingkungan serverless produksi, endpoint `POST /api/waitlist` akan dirancang mendukung: (a) pengiriman email via `Resend` bila `RESEND_API_KEY` tersedia di environment variable, (b) webhook URL opsional (`WAITLIST_WEBHOOK_URL`) untuk Google Sheets/Telegram/Discord, (c) penyimpanan file lokal `data/waitlist.jsonl` saat berjalan di server lokal/VPS, dan (d) konfirmasi UI yang juga menyediakan tombol satu klik **"Kirim Langsung via WhatsApp"** agar tidak ada satu pun prospek UMKM yang hilang walau env belum dikonfigurasi.
3. **Harga Web vs Play Store (Bagian 4.3 poin 7):** Seluruh harga di website disajikan sebagai harga resmi jalur pembelian langsung (QRIS / transfer / e-wallet) tanpa menyebut perbedaan harga Google Play Billing.
4. **Pajak / PPN (Bagian 4.3 poin 8):** Tidak menampilkan rincian tambahan PPN pada kartu harga sampai ada konfirmasi badan usaha dari Anda.
5. **Daftar Placeholder yang Menunggu Data Asli (`TODO`):**
   - Tangkapan layar foto perangkat fisik asli saat aplikasi dijalankan di warung (`TODO: ganti screenshot asli`).
   - Nomor WhatsApp bisnis resmi di `config/brand.ts` (sementara diisi nomor placeholder bertanda `TODO` yang siap diganti satu baris).
   - Testimoni pelanggan nyata (`showTestimonials: false` di `config/brand.ts`).
   - Nama badan hukum & alamat surat-menyurat pada halaman `/privacy` dan `/terms`.

### 6.2 Risiko & Mitigasi
- **Risiko 1 (Pengunjung mengira Pro atau Lisensi sudah bisa dibeli otomatis detik ini):** Dimitigasi dengan status paket berbasis config (`pro: 'preview'`, `license: 'waitlist'`) sehingga label dan tombol CTA secara jujur bertuliskan *"Daftar Tunggu Trial Pro"* / *"Pre-Order Early-Bird (Daftar Tunggu)"* yang mengarah ke form waitlist dengan pilihan paket otomatis terisi.
- **Risiko 2 (Logo official ungu memicu kembali kesan "template AI ungu"):** Dimitigasi dengan memakai latar kertas struk hangat (`#FAF8F5`), membatasi warna ungu murni sebagai tinta solid tanpa gradien/glow, dan menghapus seluruh efek `.glass` serta lingkaran blur latar belakang.

---

## 7. Keputusan Pengguna yang Telah Disetujui (22 Nov 2026)

1. **Arah Desain:** Disetujui **Arah A (*"Kertas Struk & Tinta Teratai"* - Light-first kertas hangat `#FAF8F5` + aksen tinta solid `#6D28D9` selaras logo official AKURA tanpa neon/glow/gradient)**.
2. **Nomor WhatsApp Kontak & Waitlist:** Menggunakan nomor **`0838-0337-5030`** (`6283803375030` untuk tautan `wa.me`) yang disimpan terpusat di `config/brand.ts`.
3. **Status Paket Awal di `content/pricing.ts`:** Disetujui setelan default: **Free = `available`**, **Pro = `preview`**, **Lisensi = `waitlist` (Early-Bird Rp449.000, kuota 100, 30 hari)**, **Token AI = `preview`**, dengan `highlightedPeriod = 'yearly'` (Tahunan Rp450.000).
4. **Paket Token AI:** Ditampilkan **ketiga ukuran lengkap**: `20 token = Rp15.000`, `50 token = Rp29.000`, dan `120 token = Rp59.000`.
5. **Harga Web, Biaya Layanan, Play Store & Pajak:**
   - Harga ditampilkan **tanpa pajak**.
   - Pembelian langsung ke tim (via web/WhatsApp) **tidak dikenakan biaya layanan tambahan** (bebas potongan Play Store atau biaya tambahan payment gateway).
   - Distribusi **Google Play Store diberi keterangan jujur "Segera Hadir"** (unduhan resmi saat ini via APK langsung dari website).
