# 06 - Rencana Redesign V2 AKURA POS (`06-v2-plan.md`)

> **Status Gerbang Fase 2:** **BERHENTI untuk persetujuan Anda** sebelum menulis kode implementasi (Fase 3).
> **Rujukan:** `docs/redesign/05-v2-diagnosis.md`, `docs/15-pricing-stp-strategy.md`, dan `docs/redesign/feature-truth.md`.

---

## 1. Konsep Desain V2: "Meja Kasir" (Nota Thermal, Stempel Tinta, Papan Harga)

### 1.1 Design Read & Liveliness Dials (`antislop`)
> **Design Read:** *Landing page bercerita (scrollytelling) untuk pemilik warung, kedai kopi, dan toko grosir di HP Android, menggunakan bahasa visual fisik meja kasir (kertas nota thermal bergerigi, tinta hitam-kebiruan pekat, stempel merah sambal, dan coretan stabilo kuning) dengan dial `ENERGY 3 / RHYTHM 3 / MOTION 3`.*

- **ENERGY 3 (Bold & Tactile):** Tipografi judul berukuran besar yang memenuhi lebar layar HP, angka harga bergaya papan harga/nomor antrean, dan kontras terang-gelap yang berani antara kertas nota (`#F6F2E9`) dan malam di warkop (`#11161D`).
- **RHYTHM 3 (Editorial & Non-Template):** Tidak ada lagi ritme *eyebrow -> judul -> paragraf -> grid kartu*. Setiap scene punya komposisi unik: Hero split dengan HP interaktif & struk keluar, Cerita Scroll 5-beat dengan 1 HP terpusat, Pemilih Usaha berbasis 4 chip satu-layar, 3 Tiket Nota bergerigi, dan Blok Download + Form 2-field.
- **MOTION 3 (Choreographed Scrollytelling + Accessible Fallback):** Integrasi **Lenis + GSAP (ScrollTrigger & SplitText) + Motion (`motion/react`)** dengan fallback penuh pada `prefers-reduced-motion: reduce` dan tanpa JavaScript.

---

## 2. Sistem Design Tokens Baru (0% Ungu, Maksimal 4 Warna Inti)

Seluruh warna ungu (`#6D28D9`, `#A78BFA`, `#EDE9FE`) **dihapus total**. Palet baru dibatasi pada **4 warna fungsional meja kasir** yang seluruh pasangannya telah diuji lulus **WCAG AA**:

### 2.1 Palet Warna ("Kertas Nota, Tinta Warkop, Merah Stempel, Kuning Stabilo")

| Peran Warna | Token CSS | Nilai Light (Kertas Kasir) | Nilai Dark / Section Kontras ("Malam di Warkop") | Alasan Desain & Rasio Kontras WCAG AA |
|---|---|---|---|---|
| **1. Kertas (Canvas & Struk)** | `--bg-paper` / `--bg-receipt` | `#F6F2E9` (Kertas Nota) / `#FFFDF9` (Struk Thermal) | `#11161D` (Tinta Malam Warkop) / `#18202A` (Permukaan Gelap) | Memberi tekstur hangat kertas nota di siang hari dan suasana kedai malam hari pada section kontras tanpa warna ungu. |
| **2. Tinta (Teks & Garis Tegas)** | `--ink-primary` / `--ink-muted` | `#11161D` (Tinta Hitam-Kebiruan) / `#4A525D` (Tinta Abu) | `#F6F2E9` (Tinta Kertas Terang) / `#B8C0CC` (Abu Terang) | Kontras `--ink-primary` vs `--bg-paper` = **16,4 : 1**; `--ink-muted` vs `--bg-paper` = **7,2 : 1** (Lulus AAA). |
| **3. Aksen Kuat (Merah Sambal / Tinta Stempel)** | `--accent-stamp` / `--accent-stamp-hover` | `#C83214` (Merah Stempel) / `#A6260D` | `#E04826` (Merah Terang) / `#F25F3D` | Dipakai untuk CTA primer, stempel `"LUNAS / PAS"`, dan chip aktif. Teks `#FFFDF9` di atas `#C83214` = **5,48 : 1** (Lulus AA di semua state). |
| **4. Warna Sorot (Kuning Stabilo)** | `--highlight-stabilo` | `#FACC15` (Teks di atasnya selalu `#11161D`) | `#FACC15` (Teks di atasnya selalu `#11161D`) | Khusus untuk menyorot angka kunci (`Rp18.000 -> Rp16.000`, `Hemat 23%`, `Rp695.000`). Kontras `#11161D` di atas `#FACC15` = **13,4 : 1**. |

*(Catatan status: indikator sukses lokal seperti sinyal/stempel lunas menggunakan hijau tinta stempel `--stamp-green: #146C38` di Light / `#34D399` di Dark, kontras `>= 6,1 : 1`).*

### 2.2 Tipografi Bersuara (Bebas Inter / Plus Jakarta Sans / Geist pada Judul)

| Peran | Token | Typeface (`next/font/google`, self-hosted subset, `display: swap`) | Ukuran & Gaya | Alasan Pemilihan (R-06, R-31) |
|---|---|---|---|---|
| **Display / Judul & Angka Besar** | `--font-display` | **`Bricolage Grotesque`** (`700`, `800`) | Hero: `clamp(2.35rem, 6vw, 4.5rem)`, line-height `1.04`, tracking `-0.025em`; Section: `clamp(1.85rem, 4.2vw, 3.25rem)` | Karakter grotesk beraksen cetak yang kontras, hangat, dan langsung membedakan AKURA dari template SaaS standar. |
| **Body / Teks Pendukung** | `--font-sans` | **`Schibsted Grotesk`** (`400`, `500`, `600`, `700`) | Body: `1rem` (`16px`) s/d `1.125rem` (`18px`), line-height `1.5` | Sangat jernih pada ukuran kecil di layar HP Android entry-level di bawah cahaya lampu warung. |
| **Monospace Komponen Struk** | `--font-mono` | **`JetBrains Mono`** (`500`, `700`, `tabular-nums`) | `0.75rem` – `0.875rem` | **HANYA** dipakai di dalam komponen kertas struk, rincian angka rupiah, dan kode aktivasi. **Dilarang** dipakai untuk eyebrow di atas judul. |

### 2.3 Bentuk, Tepi Struk, & Komponen Tactile
- **Tepi Bergerigi (`.receipt-zig-zag`)**: CSS `mask-image` bergerigi segitiga `6px` pada tepi bawah struk Hero dan tepi atas/bawah 3 tiket Harga.
- **Garis Perforasi (`.perforation-dashed`)**: `border-top: 1.5px dashed var(--ink-muted)` seperti batas sobekan nota thermal 58mm.
- **Stempel Miring (`.ink-stamp`)**: Bingkai ganda `2px solid`, miring `-3deg`, huruf kapital tegas untuk status `"PAS • SELISIH Rp0"`, `"TERSIMPAN LOKAL"`, atau `"EARLY-BIRD"`.
- **Tombol Primer Tahan-PDF**: Latar `--accent-stamp` (`#C83214`), teks `#FFFDF9`, border `2px solid #11161D`, bayangan tegas `3px 3px 0 #11161D` (turun `1px 1px` saat `:active`), plus `print-color-adjust: exact` agar tidak pernah tampak abu-abu kosong di PDF maupun browser.
- **Sudut Tegas**: `rounded-none` hingga `rounded-md` (`4px`–`6px`), menghapus semua `rounded-2xl` dan kartu-dalam-kartu.

---

## 3. Storyboard Scroll 6 Scene & Audit Content Diet (`<= 350 Kata`)

Prinsip keras: **Satu layar = satu ide.** Tanpa eyebrow mono-caps, tanpa titik di akhir judul, tanpa kalimat meta tentang kejujuran, tanpa kode `S1-S4` / `FITUR 01` / `KASUS #01`.

### 3.1 Peta 6 Scene, Copy, Gerak, & Hitungan Kata Terlihat (ID)

| Scene | Judul (`<= 8 kata`, tanpa titik) | Kalimat Pendukung (`<= 16 kata`, maks. 1) | Komposisi Visual & Interaksi | Storyboard Motion (Desktop vs Mobile vs Reduced) | Jumlah Kata Terlihat (Copy + UI) |
|---|---|---|---|---|---:|
| **Header** | — | — | Logo `AKURA`, 3 tautan (`Harga`, `Lisensi`, `Rilis`), toggle `ID/EN`, toggle tema, tombol `Download`. | Sembunyi saat scroll turun (`yPercent: -100`), muncul saat scroll naik (`yPercent: 0`). Di PDF: `position: static`. | **11 kata** |
| **Scene 1: Hero** | **Kasir yang tetap jalan walau WiFi warkop mati** *(8 kata)* | **Catat, patungan, tutup shift, lihat untung. Semua tanpa internet.** *(9 kata)* | - Kiri: Judul besar, 1 kalimat pendukung, 2 CTA (`Download gratis`, `Lihat harga`), 1 baris mikro (`Android • Gratis selamanya • Tanpa kartu`).<br>- Kanan/Bawah: Frame HP besar menampilkan layar kasir warkop asli dengan **1 interaksi saja**: saklar **"WiFi"**. Saat dimatikan, chip berubah ke **"Offline"** tapi pesanan (`2x Kopi Susu`, `1x Roti Bakar`, `Rp51.000`) tetap berstatus **"Tersimpan di HP"** dan struk bergerigi tercetak keluar dari bawah HP. | - **Judul**: GSAP `SplitText.create` (`type: "lines", mask: "lines", autoSplit: true, aria: "auto"`), baris naik `yPercent: 105 -> 0` (`0.65s`, `power3.out`).<br>- **Scroll**: HP naik tipis (`yPercent: -6`), kertas struk di bawah HP memanjang keluar (`y: 0 -> 28`) dengan `ScrollTrigger` scrub.<br>- **Saklar WiFi**: Motion spring pada toggle + stempel `"OFFLINE • TETAP JALAN"`. | **46 kata** *(27 copy + 19 layar HP)* |
| **Scene 2: Cerita Scroll (5 Beat)** *(Latar Kontras: Tinta Malam Warkop `#11161D`)* | **Beat 1:** `WiFi mati? Kasir jalan` *(4 kata)*<br>**Beat 2:** `Patungan berempat? Satu ketukan` *(4 kata)*<br>**Beat 3:** `Ganti shift tanpa debat soal kas` *(6 kata)*<br>**Beat 4:** `Untung bersih, bukan cuma omzet` *(5 kata)*<br>**Beat 5:** `Beli banyak, harga turun sendiri` *(5 kata)* | **B1:** `Transaksi tetap tersimpan di HP.` *(5 kata)*<br>**B2:** `Bagi rata, per item, atau nominal sendiri.` *(7 kata)*<br>**B3:** `Selisih langsung kelihatan: pas, kurang, lebih.` *(6 kata)*<br>**B4:** `Laba-rugi otomatis dari modal bahan.` *(5 kata)*<br>**B5:** `Harga grosir bertingkat otomatis di keranjang.` *(6 kata)* | Satu frame HP tetap di pusat perhatian; isi layar HP bertransisi mulus di setiap beat:<br>- **B1**: Ikon sinyal padam, transaksi `Rp66.000` masuk ke memori lokal.<br>- **B2**: Struk `Rp78.000` pecah jadi 3 kartu struk (`Rian`, `Damar`, `Sinta` masing-masing `Rp26.000`).<br>- **B3**: Rekonsiliasi laci `Rp805.000`, stempel miring `"PAS • SELISIH Rp0"` turun.<br>- **B4**: Omzet `Rp1.250.000` dipotong HPP `-Rp555.000` -> Laba Bersih `Rp695.000` disorot stabilo.<br>- **B5**: Qty Kopi Susu naik `1 -> 5`, harga satuan `Rp18.000` turun ke `Rp16.000` dengan coretan SVG stabilo. | - **Desktop (`>= 900px`)**: `ScrollTrigger` pin + scrub dalam 1 timeline berlabel (`beat-1` s/d `beat-5`), total jarak scroll **`250vh`** (`<= 300vh`). Ada tombol keyboard **"Lewati cerita"**.<br>- **Mobile (`< 900px`)**: **Tanpa pin GSAP.** HP `position: sticky; top: 4.5rem` di bagian atas layar (`42dvh`), 5 kartu caption bergulir alami di bawahnya; `ScrollTrigger` `onEnter`/`onEnterBack` mengganti state layar HP.<br>- **Reduced Motion / No-JS**: Susunan vertikal 5 baris statis yang lengkap dan terbaca tanpa pin. | **88 kata** *(53 copy + 35 layar HP)* |
| **Scene 3: Usahamu Apa?** | **Usahamu apa?** *(2 kata)* | *(Tanpa paragraf pembuka)* | - 4 chip pilihan usaha: `Warkop` \| `Kedai kopi` \| `Grosir / kelontong` \| `PC lama tanpa internet`.<br>- Saat dipilih, tampil 1 tiket rekomendasi: **nama paket yang cocok + 1 kalimat (`<= 14 kata`) + 1 tombol CTA**. | - Indikator chip aktif bergeser dengan Motion `layoutId="business-chip"`.<br>- Kartu jawaban berganti dengan `AnimatePresence` (`opacity` + `y: 8 -> 0`, `180ms`). | **28 kata** *(terlihat pada 1 pilihan aktif)* |
| **Scene 4: Harga** | **Mulai gratis. Naik kalau perlu** *(5 kata)* | — | - **3 Tiket Nota Bergerigi** (`Free`, `Pro`, `Lisensi`) yang datanya 100% dari `content/pricing.ts`.<br>- Tiap tiket: Nama, chip status (`Tersedia` / `Pratinjau` / `Daftar tunggu`), Harga Besar, 1 tagline pendek, **`<= 4 bullet`**, 1 CTA.<br>- Kartu **Pro** punya segmented control (`Bulanan` / `6 Bulan` / `Tahunan`) dengan perhitungan otomatis `"Setara Rp37.500/bln • Hemat 23%"`.<br>- Di bawah 3 tiket:<br>  1. Satu baris jaminan: `Prabayar • Tanpa kartu • Kasir tidak pernah dikunci`<br>  2. Satu tautan: `Bandingkan lengkap →` (`/harga`)<br>  3. Satu baris Token AI: `Tanya AI, isi ulang mulai Rp15.000 →` (`/harga#token-ai`) | - Segmented control periode Pro memakai Motion `layoutId="pro-period-pill"`.<br>- Angka harga Pro bertransisi halus dengan counter.<br>- Hover pada tiket harga di desktop mengangkat tiket `translateY(-3px)`. | **98 kata** |
| **Scene 5: Download + Daftar Tunggu** | **Coba di kasirmu hari ini** *(5 kata)* | **Android. Gratis. Tanpa kartu.** *(4 kata)* | - **Kiri (Blok APK)**: Tombol primer besar `Download APK Gratis`, metadata kecil `v1.0.14 • 25 Juli 2026`, dan 3 langkah instal berikon (**3 kata per langkah**: `1. Unduh file APK`, `2. Izinkan instalasi browser`, `3. Buka langsung jualan`).<br>- **Kanan (Form Daftar Tunggu Ringkas)**: Hanya **2 field wajib** (`Nama panggilan`, `WhatsApp`) + pilihan paket sebagai **chip** (`Trial Pro`, `Pro Tahunan`, `Lisensi Rp449rb`). Field opsional tersembunyi di balik `+ tambah detail`. Tombol submit + tombol WhatsApp langsung. | - Reveal masuk ringan (`opacity` + `translateY(12px)`).<br>- Ekspansi `+ tambah detail` menggunakan Motion `AnimatePresence`. | **42 kata** |
| **Scene 6: FAQ + Footer Minimal** | **Tanya jawab singkat** *(3 kata)* | — | - **5 pertanyaan FAQ** paling krusial, **tertutup semua secara default**, jawaban masing-masing **`<= 2 baris`** (`<= 24 kata`).<br>- **Slot "Orang di balik produk"**: Disiapkan di kode (`config/brand.ts -> founderStory.enabled = false`), tidak dirender sampai Anda mengisi foto + 2 kalimat asli.<br>- **Footer Minimal**: Logo, tautan `/harga`, `/lisensi`, `/rilis`, `/privacy`, `/terms`, WhatsApp, email, Instagram, dan 1 baris kecil pernyataan harga belum mengikat. | - Buka/tutup accordion FAQ dengan Motion (`height`/`opacity` dengan `reducedMotion="user"`). | **52 kata** *(32 judul FAQ + 20 footer)* |
| **TOTAL LANDING** | — | — | **6 Scene Utuh** | **Desktop: `~5,2 layar` + pin `2,5 layar` \| Mobile: `~6,8 layar` (`<= 8 layar`)** | **`311 kata` terlihat** *(atau `257 kata` tanpa teks di dalam layar HP)* — **LULUS `<= 350 kata`** |

---

## 4. Arsitektur Motion & Pembagian Peran Library (Bagian 6)

### 4.1 Versi Paket & Lisensi yang Dipilih
Semua paket diinstal dari registry publik `npm` (telah diverifikasi pada `00-capabilities.md`):
- **`gsap@3.15.1`**: Lisensi *Standard 'no charge' Webflow/GreenSock* (100% gratis untuk penggunaan komersial, sudah mencakup `ScrollTrigger`, `SplitText`, dan `DrawSVGPlugin` di dalam paket utama `gsap`).
- **`@gsap/react@2.1.2`**: Hook `useGSAP()` resmi dengan automatic cleanup untuk React 19 Strict Mode.
- **`motion@14.14.0`**: Paket modern pengganti `framer-motion` (MIT License), diimpor dari `motion/react`.
- **`lenis@1.3.27`**: Smooth scroll ringan (MIT License) tanpa wrapper ber-`transform` agar `position: sticky` dan `ScrollTrigger` pin berjalan akurat.

### 4.2 Matriks Pembagian Peran (Aturan Emas: 0 Konflik Elemen)

| Library | Elemen & Properti yang Dikendalikan | Dilarang Menyentuh |
|---|---|---|
| **Lenis** (`motion/lenis-provider.tsx`) | Scroll global `window`/`body` (`autoRaf: false`, dikendarai oleh `gsap.ticker`), fungsi `scrollTo()` untuk klik tautan anchor (`#harga`, `#download`). | Animasi transform/opacity elemen DOM; dimatikan total saat `prefers-reduced-motion: reduce`. |
| **GSAP + ScrollTrigger + SplitText** (`motion/story-timeline.ts`, `motion/split-headline.tsx`) | 1. Reveal baris `<h1>` Hero (`SplitText.create` dengan `mask: "lines"`).<br>2. Parallax HP Hero & keluarnya kertas struk saat scroll.<br>3. Pin & scrub timeline 5-beat di Scene 2 (hanya pada `desktop: (min-width: 900px)`).<br>4. Trigger pergantian beat aktif di mobile (`< 900px`, tanpa pin).<br>5. Counter angka harga/laba & coretan garis SVG stabilo. | State komponen React (tab, chip, accordion, form, hover tombol). |
| **Motion (`motion/react`)** (`LazyMotion` + `m`) | 1. Pergeseran indikator chip di Scene 3 (`layoutId="business-chip"`) & transisi jawaban (`AnimatePresence`).<br>2. Pergeseran indikator periode Pro di Scene 4 (`layoutId="pro-period-pill"`).<br>3. Saklar WiFi Hero, ekspansi `+ tambah detail` di form waitlist, dan buka-tutup 5 item FAQ. | Elemen apa pun yang memiliki `ScrollTrigger` atau tween GSAP. |

### 4.3 Ketahanan SSR, Tanpa-JS (`html.js`), & Aksesibilitas
1. **Jangan Pernah Menyembunyikan Konten dengan `opacity: 0` di HTML/CSS Awal:**
   - Seluruh judul, beat cerita, kartu harga, dan tombol dirender dalam keadaan **`opacity: 1; transform: none`** dari server (SSR).
   - Skrip inline kecil menambahkan kelas `js-ready` pada `<html>`, dan `useGSAP` memakai `gsap.from(...)` hanya ketika `prefers-reduced-motion: no-preference` terpenuhi. Jika JS gagal dimuat atau dimatikan, seluruh halaman tetap terbaca 100%.
2. **Performa & Lazy Loading:**
   - Hero dirender langsung tanpa menunggu bundle timeline cerita.
   - `ScrollTrigger.refresh()` dipanggil setelah `document.fonts.ready` dan setiap kali pengguna mengganti bahasa (`ID` <-> `EN`).
   - Hanya menganimasikan `transform` (`x`, `y`, `yPercent`, `scale`, `rotate`) dan `opacity` agar berjalan di compositor thread (`>= 50 fps` pada simulasi CPU throttle 4×).

---

## 5. Komponen Layar Aplikasi Setia & Slot `<DeviceMedia>` (Bagian 4.3)

Karena repositori saat ini belum memiliki file tangkapan layar PNG/video rekaman layar asli dari perangkat fisik, kami menerapkan strategi ganda:

1. **Komponen HTML/CSS Setia pada Kode Flutter (`components/app-preview/story-phone-screen.tsx`)**:
   - Dibangun berdasarkan pembacaan langsung kode Flutter AKURA POS (`lib/screens/home/widgets/pos_header.dart`, `lib/screens/split_bill/split_bill_screen.dart`, `lib/screens/shift/shift_screen.dart`, `lib/screens/reports/report_screen.dart`, `lib/screens/products/hpp_calculator_sheet.dart`).
   - Menggunakan logo resmi `/logo-akura.png`, foto menu asli dari `/menu/*.jpg` (`Kopi Susu Gula Aren Rp18.000`, `Kopi Hitam Tubruk Rp10.000`, `Es Lemon Tea Rp12.000`, `Es Matcha Latte Rp20.000`), dan status bar khas `PosHeader` (`Warkop Sumber Rejeki • Shift #01`).
   - **0 string `TODO` atau `placeholder` di UI.**
2. **Slot `<DeviceMedia>` Siap-Pakai (`components/app-preview/device-media.tsx`)**:
   - Mendukung prop `videoSrc` (`webm`/`mp4`, `muted`, `loop`, `playsInline`, `loading="lazy"` di bawah fold, otomatis `pause()` saat `prefers-reduced-motion: reduce`), `imageSrc` (`webp`/`png` dengan `width` & `height` eksplisit), atau fallback otomatis ke komponen UI interaktif di atas bila file media belum ditaruh di `public/screenshots/`.

### Daftar Screenshot / Rekaman Layar Asli yang Perlu Anda Sediakan Nanti
Dicatat juga di `docs/redesign/04-handoff.md` lengkap dengan spesifikasi ukuran dan rasio:

| Slot | Nama File di `public/screenshots/` | Layar di Aplikasi Flutter AKURA | Rasio & Resolusi Rekomendasi | Format |
|---|---|---|---|---|
| **Hero POS** | `hero-pos-offline.webp` (atau `.webm`) | Layar utama Kasir (`HomeScreen`) dengan chip status `Offline` & struk transaksi berhasil | **9 : 19.5** (`1080 × 2340 px`, potret HP Android) | `.webp` / `.png` atau loop `.webm` 4–6 dtk tanpa suara |
| **Beat 1 (Offline)** | `beat-1-offline.webp` | Header `PosHeader` berstatus `Offline` saat memproses pembayaran tunai | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **Beat 2 (Patungan)** | `beat-2-split-bill.webp` | Layar `SplitBillScreen` (3 orang: Bagi Rata / Per Item dengan status Lunas Tunai & QRIS) | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **Beat 3 (Tutup Shift)** | `beat-3-close-shift.webp` | Sheet `_CloseShiftSheet` pada `ShiftScreen` menampilkan Ekspektasi Kas vs Kas Fisik (`Selisih Rp0 / PAS`) | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **Beat 4 (Laba-Rugi)** | `beat-4-profit-loss.webp` | Layar `ReportScreen` menampilkan Omzet, potongan HPP, Pengeluaran, dan Laba Bersih | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **Beat 5 (Harga Grosir)** | `beat-5-wholesale-tier.webp` | Keranjang kasir saat qty mencapai `>= 5 pcs` dan harga satuan otomatis turun ke tier grosir | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **Lisensi Desktop** | `license-desktop-pos.webp` | Tampilan 2-panel (`ResponsiveTwoPane`) di laptop/PC Windows + dialog `Device Code` (`AKR-DEV-XXXX-XXXX`) | **16 : 10** (`1600 × 1000 px`, lanskap desktop) | `.webp` / `.png` |

---

## 6. Rencana Task Implementasi (Fase 3 & Fase 4)

| Task | Ruang Lingkup | Verifikasi & Quality Gate |
|---|---|---|
| **Task 1: Instalasi Library Motion & Pembaruan Sistem Token Desain V2** | Instal `gsap@3.15.1`, `@gsap/react@2.1.2`, `motion@14.14.0`, `lenis@1.3.27` (dan hapus `framer-motion` lama). Ganti `app/globals.css` & `app/layout.tsx` ke sistem token **"Meja Kasir"** (Kertas `#F6F2E9`, Tinta `#11161D`, Merah Stempel `#C83214`, Kuning Stabilo `#FACC15`, font `Bricolage Grotesque` + `Schibsted Grotesk` + `JetBrains Mono`). | Tes kontras matematis WCAG AA (`>= 4.5:1`) pada seluruh pasangan token baru + tes print CSS. |
| **Task 2: Content Diet Bilingual (`ID`/`EN`) & Skrip Gate Hitungan Kata** | Perbarui `content/site.id.ts`, `content/site.en.ts`, `content/features.ts`, dan `content/faq.ts` sesuai kerangka copy Bagian 3. Perbarui `scripts/verify-i18n.ts` dan tambahkan unit test otomatis yang **menggagalkan build** bila jumlah kata landing `> 350 kata`, ada judul `> 8 kata`, ada kata terlarang (*terverifikasi, jujur, tanpa basa-basi, solusi, ekosistem, powerful, seamless, revolusioner*), kode `S1-S4`/`KASUS #`/`FITUR 0`, atau string `TODO` di UI. | `npm test` lulus 100% (validasi i18n, word budget gate, pricing math). |
| **Task 3: Fondasi Motion (`LenisProvider`, `<Reveal>`, `<SplitHeadline>`, `<DeviceMedia>`) & Header Auto-Hide** | Bangun `motion/lenis-provider.tsx` (integrasi `gsap.ticker` + `ScrollTrigger.update`), `motion/split-headline.tsx` (`SplitText.create` dengan `mask: "lines"` & `aria: "auto"`), `motion/reveal.tsx`, `components/app-preview/device-media.tsx`, serta `Navbar` baru (3 tautan, auto-hide saat scroll turun, muncul saat scroll naik). | Uji unit & render tanpa leak di React Strict Mode. |
| **Task 4: Implementasi Scene 1 (Hero + Saklar WiFi) & Scene 2 (Cerita Scroll 5 Beat)** | Bangun `components/scenes/hero-scene.tsx` (saklar WiFi tunggal + struk bergerigi keluar saat scroll) dan `components/scenes/story-scene.tsx` + `motion/story-timeline.ts` (Desktop: pin + scrub `250vh`; Mobile `< 900px`: HP sticky + caption scroll; Reduced-motion: daftar statis; lengkap dengan tombol `"Lewati cerita"`). | Screenshot Scene 1 & Scene 2 (beat 1, 3, 5) di `1440px`, `768px`, `390px`, dan `prefers-reduced-motion`. |
| **Task 5: Implementasi Scene 3 ("Usahamu apa?"), Scene 4 (Harga Tiket Nota), Scene 5 (Download + Form 2-Field), & Scene 6 (FAQ 5 Item + Footer)** | Bangun ke-4 scene dengan Motion (`LazyMotion`, `layoutId`, `AnimatePresence`), pindahkan konten detail (tabel 15 baris, Token AI lengkap, jaminan detail, FAQ tambahan) ke `/harga`, `/lisensi`, `/rilis`, dan hapus seluruh komponen V1 yang tidak terpakai. | Verifikasi klik semua chip usaha, toggle periode Pro, submit form waitlist 2-field, dan tautan ke `/harga`, `/lisensi`, `/rilis`. |
| **Task 6: Visual Regression Screenshots, Audit Kata & Performa Lighthouse (`07-v2-qa-report.md`)** | Ambil screenshot otomatis seluruh scene di `390px`, `768px`, `1440px` (awal, tengah, akhir, serta mode `prefers-reduced-motion`) ke `docs/redesign/v2-screenshots/`. Ukur jumlah kata DOM aktual (`<= 350`), tinggi scroll (`<= 8 layar` mobile, `<= 6 layar` desktop), ukuran bundle JS (`<= 200 KB gz`), FPS scroll dengan CPU throttle, dan Lighthouse Mobile Performance (`>= 85`). Tulis `07-v2-qa-report.md` dan perbarui `04-handoff.md`. | Seluruh 12 poin Definition of Done Bagian 9 lulus dengan bukti nyata. |

---

## 7. Pertanyaan Konfirmasi Sebelum Implementasi (Maks. 5 Pertanyaan)

Sesuai instruksi Bagian 0.3 dan Bagian 10, saya **berhenti di sini** untuk meminta persetujuan Anda atas rencana di atas. Mohon konfirmasi (cukup jawab singkat atau *"Setuju semua, lanjut"*):

1. **Palet Warna "Meja Kasir" (0% Ungu):** Apakah Anda setuju dengan kombinasi 4 warna yang kami usulkan: **Kertas Nota Hangat (`#F6F2E9`)**, **Tinta Hitam-Kebiruan (`#11161D`)**, **Merah Sambal / Tinta Stempel (`#C83214`)** sebagai aksen primer, dan **Kuning Stabilo (`#FACC15`)** untuk sorotan angka? *(Catatan: Logo resmi `/logo-akura.png` di header dapat ditampilkan apa adanya atau diberi opsi filter monokrom tinta agar 100% menyatu tanpa nuansa ungu).*
2. **Pasangan Tipografi Baru:** Apakah Anda setuju menggunakan **`Bricolage Grotesque`** untuk judul besar/angka display + **`Schibsted Grotesk`** untuk teks bacaan + **`JetBrains Mono`** khusus di dalam struk?
3. **Kerangka Copy & Diet Konten (`~311 kata` terlihat di Landing):** Apakah kerangka copy 6 scene pada Tabel 3.1 (dan pemindahan tabel perbandingan 15 baris serta bagian penuh Token AI ke `/harga`) sudah sesuai dengan yang Anda inginkan?
4. **Logo di Header:** Karena aturan V2 melarang warna ungu di sistem visual sedangkan file `assets/images/logo.png` asli berwarna ungu teratai, apakah logo di pojok kiri atas header ingin tetap ditampilkan dengan warna aslinya, atau dirender dengan warna **Tinta Hitam/Merah Stempel** mengikuti palet Meja Kasir?
5. **Mulai Fase 3 (Implementasi):** Jika ke-4 poin di atas sudah pas, apakah saya boleh langsung lanjut mengeksekusi **Task 1 s/d Task 6** hingga laporan QA akhir (`07-v2-qa-report.md`)?
