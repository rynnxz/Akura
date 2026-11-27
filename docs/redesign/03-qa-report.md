# 03 - Laporan QA Menyeluruh & Verifikasi Definition of Done (`03-qa-report.md`)

Dokumen ini mencatat hasil verifikasi otomatis (`npm test`, `npm run build`) serta inspeksi visual dan klik interaktif langsung di browser (`http://localhost:3005`) pada Fase 4.

---

## 1. Hasil Verifikasi Otomatis (Automated Tests & Production Build)

| Pemeriksaan | Perintah | Hasil | Bukti / Catatan |
|---|---|---|---|
| **Verifikasi Kelengkapan i18n & Konten** | `node scripts/verify-i18n.ts` | **LULUS (Exit 0)** | **204 keys** identik 100% antara `content/site.id.ts` dan `content/site.en.ts`, **1.038 string konten** terverifikasi tidak kosong dan **0 karakter em-dash**, **40 file sumber** (`app/`, `components/`) dipindai tanpa satu pun key `t('...')` yang hilang. |
| **Unit Test Kalkulasi Harga & Brand Config** | `node --test tests/pricing-and-brand.test.ts` | **LULUS (4/4)** | Memverifikasi `calculateMonthlyEquivalent` (`49000`, `41500`, `37500`), `calculateSavingsPercentage` (`0%`, `15%`, `23%`), `getProPeriodSummary`, struktur 3 tier + 3 paket Token AI (`20`, `50`, `120`), dan `brandConfig` (logo `/logo-akura.png`, WhatsApp `0838-0337-5030`). |
| **Unit Test Kejujuran Konten & Redaksi Changelog** | `node --test tests/i18n-and-content.test.ts` | **LULUS (4/4)** | Memverifikasi tidak ada istilah internal keamanan/linter (`app check enforcement`, `flutter analyze`, `reverse engineering`, `proguard`, `cleartext`, `firebase emulator`) di halaman rilis publik. |
| **Unit Test Validasi Waitlist & Honeypot** | `node --test tests/waitlist-validation.test.ts` | **LULUS (3/3)** | Memverifikasi normalisasi nomor WhatsApp, penolakan input tidak valid, dan penyaringan spam via field *honeypot*. |
| **Unit Test Analytics & Simulasi Lisensi Offline** | `node --test tests/analytics-and-license.test.ts` | **LULUS (2/2)** | Memverifikasi pembungkus `track()` dan pembangkitan deterministik `AKR-DEV-XXXX-XXXX` serta `AKR1.<payload>.<sig>`. |
| **Unit Test Rute, Tautan Internal & Kontras WCAG AA** | `node --test tests/routes-and-links.test.ts` | **LULUS (3/3)** | Memverifikasi seluruh tautan `href` mengarah ke rute/anchor yang nyata dan seluruh 18 pasangan warna utama pada tema Terang maupun Gelap lulus rasio kontras **WCAG AA (`>= 4.5:1`)**. |
| **Production Build & Strict TypeScript** | `npm run build` | **LULUS (Exit 0)** | `typescript.ignoreBuildErrors: false`. Seluruh **13 rute** (`/`, `/_not-found`, `/api/waitlist`, `/changelog`, `/harga`, `/lisensi`, `/opengraph-image`, `/privacy`, `/rilis`, `/robots.txt`, `/sitemap.xml`, `/terms`) berhasil dikompilasi oleh Next.js 16.2.6. |

---

## 2. Bukti Inspeksi Visual & Klik Interaktif di Browser (R-35)

Seluruh pengujian di bawah dijalankan pada build produksi nyata di `http://localhost:3005` menggunakan browser:

### 2.1 Daftar Klik Interaktif yang Diverifikasi Satu per Satu
1. **Logo & Header Navigasi:** Logo official AKURA non-pixel (`/logo-akura.png`, `36x36`) tampil tajam di kiri atas; seluruh tautan navigasi mengarah ke section/halaman nyata.
2. **Hero POS Simulator - Toggle Sinyal WiFi:**
   - Status awal: `Sinyal WiFi: MATI (100% Offline)`.
   - Klik `Nyalakan WiFi Kembali` -> status berubah ke `Sinyal WiFi: Terhubung`; klik `Coba Matikan WiFi` -> kembali ke `Sinyal WiFi: MATI (100% Offline)`.
3. **Hero POS Simulator - Harga Grosir Otomatis (`+` pada Kopi Susu Gula Aren):**
   - Klik tombol `+` 3 kali (kuantitas naik dari `2` ke `5`) -> harga satuan otomatis turun dari `Rp18.000 / pcs` menjadi `Rp16.000 / pcs`, lencana `Harga Grosir Aktif (>=5)` muncul, subtotal baris menjadi `Rp80.000`, dan Total Tagihan Meja menjadi `Rp122.000`.
4. **Hero POS Simulator - Tab Mode Patungan (Split Bill):**
   - Klik tab `Patungan Bagi Rata (3 Orang)` -> menampilkan pembagian rata `Rp40.667` per orang untuk 3 orang.
   - Klik tab `Patungan Per Item` -> menampilkan rincian per orang (`Rian Rp80.000 Lunas Tunai`, `Damar Rp10.000 Lunas QRIS Statis`, `Sinta Rp32.000 Lunas QRIS Statis`).
5. **Section 3 (`#fitur`) - Tab Pratinjau Struktur Layar Aplikasi:**
   - Klik `Rekonsiliasi Laci Shift` dan `Kalkulator HPP & Grosir` -> isi panel pratinjau berpindah sesuai tab yang aktif.
6. **Section 6 (`#harga`) - Toggle Periode Langganan Pro:**
   - Klik `Bulanan` -> menampilkan `Rp49.000 / 1 Bulan`, `Setara Rp49.000 / bulan`.
   - Klik `6 Bulan` -> menampilkan `Rp249.000 / 6 Bulan`, `Hemat 15%`, `Setara Rp41.500 / bulan`.
   - Klik `Tahunan` -> menampilkan `Rp450.000 / 1 Tahun`, `Hemat 23%`, `Setara Rp37.500 / bulan`.
7. **Section 7 (`#waitlist`) - Validasi & Submit Formulir Daftar Tunggu:**
   - Klik `Simpan ke Daftar Tunggu` saat kosong -> muncul pesan error eksplisit dengan ikon: `Mohon isi nama panggilan Anda (minimal 2 huruf).`
   - Isi Nama = `Bang Hendra`, WhatsApp = `081234567890`, klik `Simpan ke Daftar Tunggu` -> data tersimpan melalui `POST /api/waitlist`, tampilan berubah ke state sukses `Pendaftaran Anda Sudah Tercatat!` dengan tombol konfirmasi WhatsApp ke `6283803375030` (`0838-0337-5030`).
8. **Toggle Bahasa (`ID` <-> `EN`):**
   - Klik `EN` -> seluruh teks halaman berubah ke bahasa Inggris alami dengan **0 key mentah yang bocor** (`filteredRawKeys: []`). Klik `ID` -> kembali ke bahasa Indonesia.
9. **Toggle Tema (`Mode Terang` <-> `Mode Gelap`):**
   - Default awal: **Light Mode** (`#FAF8F5` kertas struk hangat).
   - Klik `Mode Terang` -> beralih ke **Dark Mode** (`#121116` arang malam) dengan kontras teks terang yang tajam.
10. **Halaman `/lisensi` - Simulator Aktivasi Offline (`Device Code` -> `Activation Code`):**
    - Ketik `Warung Kopi Nusantara` pada input nama toko -> `Device Code` berubah langsung menjadi `AKR-DEV-4732-90F3` dan `Activation Code` terverifikasi menjadi `AKR1.eyJsaWQiOiJMSUMtMDY2ODdGI...6346902A80D255A3`.
11. **Halaman `/rilis` dan `/harga`:**
    - Keduanya merender penuh dengan HTTP `200` dan `0` error konsol.
12. **Menu Navigasi Mobile (`390x844`):**
    - Klik tombol `Menu` -> panel navigasi mobile terbuka menampilkan ke-7 tautan, toggle tema, dan CTA `Download Gratis`; klik `Tutup Menu` -> panel tertutup rapi.

### 2.2 Verifikasi Responsif 5 Breakpoint (`320px`, `390px`, `768px`, `1024px`, `1440px`)

| Breakpoint | Lebar Konten (`body` / Elemen) | Horizontal Overflow | Status & Temuan |
|---|---|---|---|
| **`1440px` (Desktop)** | `body` right `1425px`, `tableRegion` right `1256px` | `0` (`overflows: []`) | **LULUS** (Layout 12-kolom proporsional, Light & Dark mode terverifikasi) |
| **`1024px` (Laptop Kecil / Tablet Lanskap)** | `body` right `1009px`, `tableRegion` right `977px` | `0` (`overflows: []`) | **LULUS** |
| **`768px` (Tablet Potret)** | `body` right `753px`, `tableRegion` right `729px` | `0` (`overflows: []`) | **LULUS** |
| **`390px` (HP Android Umum)** | `body` right `375px`, `h1` right `359px`, `tableRegion` right `359px` | `0` (`overflows: []`) | **LULUS** (Setelah perbaikan `min-w-0` dan tumpukan tab vertikal pada `<640px`) |
| **`320px` (HP Layar Sempit)** | `body` right `305px`, `h1` right `289px`, `tableRegion` right `289px` | `0` (`overflows: []`) | **LULUS** (Seluruh teks, tombol CTA, dan baris struk membungkus tanpa terpotong) |

---

## 3. Checklist Definition of Done (Bagian 11)

- [x] **Tidak ada string i18n mentah, typo, atau teks placeholder yang tampil di UI.** (`features.repostDesc`, `features.oparationalDesc`, `Segara Hadir`, dan `Paling Popular` telah dibersihkan; dijaga oleh `scripts/verify-i18n.ts`).
- [x] **Tidak ada klaim, angka, testimoni, atau fitur yang tidak bisa ditelusuri ke sumber (`feature-truth.md` konsisten dengan website).** (`Rp 84.250.000`, `357+ waitlist`, `2x / 24/7 / 100%`, testimoni fiktif, dan klaim Multi-Cabang telah dihapus).
- [x] **Harga, periode, status paket, early-bird, versi, dan tautan semuanya berasal dari config dan bisa diubah tanpa menyentuh komponen.** (`config/brand.ts` dan `content/pricing.ts`).
- [x] **Pesan offline-first, Split Bill, Shift, HPP, Lisensi, dan Token AI terbaca jelas dalam 10 detik pertama scroll.** (Langsung hadir di judul Hero, subjudul, 3 poin bukti Hero, dan simulator struk kasir di sebelah kanan Hero).
- [x] **Tampilan lolos "uji tidak terlihat seperti template AI" menurut daftar di 5.1.** (Light-first kertas struk hangat `#FAF8F5`, tanpa gradien ungu-biru neon, tanpa glow latar, tanpa glassmorphism massal, tanpa floating mockup dashboard palsu, tanpa logo pixel).
- [x] **Light dan dark mode sama-sama rapi, kontras lolos AA.** (Seluruh 18 pasangan warna diuji matematis di `tests/routes-and-links.test.ts` dengan rasio `>= 4.5:1`).
- [x] **Performa & gambar optimal, tanpa layout shift mencolok.** (Gambar di-render dengan `width` & `height` eksplisit, gambar pertama di Hero memakai `fetchPriority="high"`, font memakai `display: 'swap'`, dan tanpa library animasi berat di jalur kritis).
- [x] **Bahasa ID dan EN lengkap, build gagal bila ada key hilang.** (`npm run build` menjalankan `node scripts/verify-i18n.ts && next build`).
- [x] **Responsif dan terverifikasi lewat screenshot di 320, 390, 768, 1024, 1440 px.**
- [x] **Form waitlist, tautan download, tautan WhatsApp (`0838-0337-5030`), dan semua tautan internal berfungsi.**
- [x] **Changelog dipindah ke halaman sendiri (`/rilis` & `/changelog`) dengan bahasa pengguna.**
- [x] **Dokumentasi handoff lengkap:** `README.md` dan `docs/redesign/04-handoff.md`.
