# 01 - Hasil Audit Website AKURA POS Saat Ini (`vercel/Akura-main`)

Dokumen ini merangkum hasil pemindaian menyeluruh terhadap kode sumber website landing page **AKURA POS** di `vercel/Akura-main`, aset di repositori utama, serta perbandingannya dengan sumber kebenaran produk (`docs/15-pricing-stp-strategy.md`, `audit/akura-pos/05-feature-audit.md`, dan kode sumber aplikasi Flutter di `lib/`).

---

## 1. Struktur Proyek & Stack Teknis Saat Ini

### 1.1 Lokasi dan Struktur Direktori
Project website berada di `vercel/Akura-main/` (terdapat juga arsip `vercel/Akura-main.zip`) dengan struktur:
- `app/`: Next.js App Router (`layout.tsx`, `page.tsx`, `globals.css`). Belum ada route tambahan (`/changelog`, `/lisensi`, `/harga`, `not-found.tsx`, maupun `/api/*`).
- `components/akura/`: 17 komponen spesifik landing page (`navbar.tsx`, `hero.tsx`, `trusted-by.tsx`, `features.tsx`, `preview.tsx`, `dashboard-mockup.tsx`, `benefits.tsx`, `ai-assistant.tsx`, `pricing.tsx`, `download.tsx`, `changelog.tsx`, `testimonials.tsx`, `faq.tsx`, `final-cta.tsx`, `footer.tsx`, `early-access.tsx`, `theme-toggle.tsx`, `language-toggle.tsx`, `reveal.tsx`).
- `components/ui/`: 8 primitif UI berbasis `@base-ui/react` dan `shadcn` (`accordion.tsx`, `badge.tsx`, `button.tsx`, `card.tsx`, `input.tsx`, `label.tsx`, `select.tsx`, `sonner.tsx`).
- `lib/`: `language-context.tsx` (konteks bahasa ID/EN) dan `utils.ts` (fungsi `cn`).
- `public/`: `akura-dark.png`, `akura-light.png`, `favicon.png` (ketiganya adalah versi *pixel art*), `icon.svg` (ikon bawaan v0), `placeholder*` bawaan template v0, dan `theme-init.js`.

### 1.2 Dependensi & Konfigurasi Build (`package.json`, `next.config.mjs`)
- **Framework**: Next.js `16.2.6` dengan React `19` dan TypeScript `5.7.3`.
- **Styling**: Tailwind CSS `v4.2.0` (`@tailwindcss/postcss`), `tw-animate-css`, `class-variance-authority`, `clsx`, `tailwind-merge`.
- **Komponen & Form**: `@base-ui/react` `^1.5.0`, `react-hook-form` `^7.78.0`, `zod` `^4.4.3`, `@hookform/resolvers` `^5.4.0`, `sonner` `^2.0.7`.
- **Animasi & Ikon**: `framer-motion` `^12.40.0`, `lucide-react` `^1.16.0`.
- **Layanan**: `@vercel/analytics` `1.6.1`, `resend` `^6.17.1`.

**Kesehatan Stack:** Stack inti (Next.js 16 + React 19 + Tailwind CSS v4 + TypeScript) modern dan sehat. Tidak perlu mengganti framework.

---

## 2. Temuan Utang Teknis, Bug, dan Pelanggaran Kualitas

### 2.1 Bug Kode & Konfigurasi Build
1. **Penyembunyian Error Build (`next.config.mjs:3-8`):**
   - `typescript: { ignoreBuildErrors: true }` aktif sehingga error tipe TypeScript lolos tanpa terdeteksi saat build.
   - `images: { unoptimized: true }` mematikan optimasi gambar bawaan Next.js (WebP/AVIF).
2. **Kebocoran Key i18n Mentah ke Layar Pengguna (`components/akura/features.tsx:23,28`):**
   - Baris 23 memanggil `desc: 'features.repostDesc'` (salah ketik dari `features.reportDesc`).
   - Baris 28 memanggil `desc: 'features.oparationalDesc'` (salah ketik dari `features.operationalDesc`).
   - Karena `t(key)` mengembalikan `key` mentah saat tidak ditemukan, pengunjung website melihat teks literal `features.repostDesc` dan `features.oparationalDesc` di kartu fitur.
3. **Endpoint API Pendaftaran Tidak Ada (`components/akura/early-access.tsx:89` & `SETUP.md:106`):**
   - Komponen `EarlyAccess` mengirim `POST /api/early-access`, dan `SETUP.md` mendokumentasikan endpoint tersebut beserta penyimpanan `data/submissions.txt` dan Resend.
   - Faktanya, folder `app/api/` tidak ada sama sekali. Submit form akan selalu menghasilkan `404 Not Found`. Selain itu, komponen `EarlyAccess` bahkan tidak dipasang di `app/page.tsx`.
4. **Impor Font Mati & Teks Hardcode Tidak Diterjemahkan (`components/akura/benefits.tsx:6,41-45`):**
   - Mengimpor `import { Updock } from 'next/font/google'` yang tidak pernah dipakai.
   - Array `stats` (`2x lebih cepat transaksi`, `24/7 akses data bisnis`, `100% lebih rapi pencatatan`) dan judul di `testimonials.tsx:43` (`Apa Kata Calon Pengguna?`) ditulis *hardcode* dalam bahasa Indonesia sehingga tidak berubah saat pengguna memilih bahasa Inggris (`EN`).
5. **Typo dan Campur Bahasa (`lib/language-context.tsx:100-101, 134` & `early-access.tsx:163-255`):**
   - `'pricing.popular': 'Paling Popular'` (baku: `Paling Populer`).
   - `'pricing.comingSoon': 'Segara Hadir'` (baku: `Segera Hadir`).
   - Label form `EarlyAccess` memakai bahasa Inggris (`Full Name`, `Business Name`, `Business Type`, `Business Location`, `Email Address`, `Phone Number`) sedangkan *placeholder* dan pesan error memakai bahasa Indonesia.
6. **Hardcode Brand, Versi, dan URL di Banyak Komponen:**
   - Nama `"AKURA"`, `"AKURA POS"`, `"v1.0.14"`, URL `https://download.akura.my.id/latest/akura.apk`, dan `https://instagram.com/pakeakura` tersebar langsung di `layout.tsx`, `navbar.tsx`, `hero.tsx`, `download.tsx`, `footer.tsx`, dan `language-context.tsx`. Ini menyulitkan proses rebrand satu pintu yang sedang direncanakan.

### 2.2 Masalah Aset Logo (Pixel Logo vs Official Logo)
- Di `vercel/Akura-main/public/`, file `akura-light.png`, `akura-dark.png`, dan `favicon.png` menggunakan gambar bunga teratai bergaya **pixel art** (kotak-kotak), sementara `public/icon.svg` masih berisi logo default `v0`.
- Di repositori aplikasi utama, sudah tersedia logo resmi AKURA (`assets/images/logo.png`, ukuran `1080x1080`, siluet bunga teratai/daun vektor yang bersih dan halus). Sesuai instruksi pengguna, website wajib memakai **logo official AKURA (`assets/images/logo.png`)** dan membuang versi pixel serta placeholder v0.

### 2.3 Pola Desain "Template AI" (AI Slop)
1. **Dark Mode Ungu Neon sebagai Default (`public/theme-init.js:3` & `app/globals.css:51-120`):**
   - Tema default dipaksa ke `dark` dengan warna latar `oklch(0.10 0.12 295)`, lingkaran cahaya blur raksasa (`blur-[140px]`), animasi *pulse glow* tanpa henti, dan teks bergradien (`.text-gradient`).
2. **Glassmorphism & Background Grid di Seluruh Halaman (`app/globals.css:172-215`):**
   - Kelas `.glass` (`backdrop-filter: blur(16px)`) dipasang di navbar, seluruh 11 kartu fitur, mockup dashboard, 6 kartu benefit, 4 kartu AI, 3 kartu harga, kartu download, 6 kartu changelog, 4 kartu testimoni, dan 6 item FAQ.
3. **Ritme Layout Monoton & Ikon Seragam:**
   - Hampir setiap section memiliki pola judul rata tengah + subjudul + grid kartu identik dengan ikon Lucide di dalam kotak ungu transparan (`bg-primary/15 text-primary`).
4. **Eyebrow Badge Duplikat & Animasi Mengambang (`components/akura/hero.tsx:24-32, 88`):**
   - Pil kecil dengan ikon `Sparkles` di atas H1 dan mockup dashboard yang terus melayang naik-turun (`akura-float 7s infinite`) tanpa fungsi UX.

### 2.4 Pelanggaran Kejujuran Konten & Salah Positioning
1. **Positioning Terbalik dari Produk Asli:**
   - Hero menampilkan judul generik *"Kelola Bisnis Lebih Mudah dengan AKURA POS"*.
   - Bagian Benefits menampilkan kartu **"Cloud-Based: Akses dari mana saja"** (`lib/language-context.tsx:80-81`), padahal kekuatan utama AKURA POS adalah **Offline-First** (tetap jalan tanpa sinyal, plus opsi Lisensi sekali bayar untuk PC/laptop tanpa internet).
   - Fitur pembeda utama (**Split Bill / patungan**, **Buka/Tutup Shift & selisih kas**, **Harga grosir bertingkat**, **Kalkulator HPP**, **Backup lokal `.akura` & Google Drive pribadi**, **Lisensi sekali bayar**, dan **Token AI eceran**) sama sekali tidak muncul di daftar fitur maupun hero.
2. **Angka, Testimoni, dan Klaim Fiktif:**
   - `DashboardMockup` (`dashboard-mockup.tsx:37-75`): menampilkan metrik karangan (`Total Revenue Rp 84.250.000`, `+18.2%`, `Produk Stok 1.284`, `Digital Payment 62%`, `Pelanggan 3.910`) dengan URL palsu `akura.app/dashboard`.
   - `Testimonials` (`testimonials.tsx:6-35`): menampilkan 4 ulasan bintang 5 fiktif (`Rani Putri`, `Budi Santoso`, `Dewi Lestari`, `Andi Wijaya`) dengan judul *"Apa Kata Calon Pengguna?"* dan klaim bahwa fitur multi-cabang sudah mereka pakai.
   - `Benefits` (`benefits.tsx:41-45`): statistik tanpa sumber (`2x lebih cepat transaksi`, `24/7`, `100% lebih rapi`).
   - `EarlyAccess` (`early-access.tsx:298`): klaim palsu `"357+ bisnis telah bergabung dalam daftar tunggu"`.
   - `TrustedBy` (`trusted-by.tsx:7-13`): memakai judul *"Dipercaya oleh"* tetapi isinya hanya ikon kategori generik (`Retail`, `Café`, `Restaurant`, `Minimarket`, `UMKM`).
3. **Fitur Belum Rilis Diklaim Sudah Ada:**
   - `Multi-Cabang` (`features.branch`, `faq.multiBranch`) dan `Role Staff & Admin` (`features.staff`, `download.highlight4`) dipajang sebagai fitur aktif, padahal di roadmap (`13-product-roadmap.md` P2-04 & P3-01) dan `05-feature-audit.md` fitur tersebut berstatus **belum dibangun** (direncanakan ~Bulan 9).
   - Struktur paket `Basic / Pro / Enterprise` dengan harga `"Segara Hadir"` bertentangan dengan `15-pricing-stp-strategy.md` (**Free / Pro 3 Periode / Lisensi Sekali Bayar + Token AI**).
4. **Kebocoran Detail Internal di Changelog Landing Page (`changelog.tsx` & `language-context.tsx:160-196`):**
   - Memuat seluruh log teknis internal `v1.0.14` di halaman utama, termasuk kalimat yang mengekspos postur keamanan dan status build internal: *"App Check enforcement belum dinyatakan aktif karena belum diaktifkan dan diverifikasi melalui Firebase Console"*, *"flutter analyze masih memiliki 4 temuan lama"*, *"APK bermetadata v1.0.14 belum dibangun ulang"*, dan *"Obfuscation memperlambat reverse engineering, tetapi tidak membuat APK mustahil dianalisis"*.

---

## 3. Keputusan Audit: Apa yang Dipertahankan vs Dibuang

| Elemen | Keputusan | Tindakan pada Fase 3 |
|---|---|---|
| **Next.js 16 + React 19 + Tailwind CSS v4 + TypeScript** | **Dipertahankan** | Aktifkan `typescript.ignoreBuildErrors: false`, tambahkan test runner (`vitest` atau `node:test` + `tsx`), dan skrip gagal-build untuk validasi i18n. |
| **Primitif UI (`accordion`, `select`, `sonner`, `button`, `input`, `label`)** | **Dipertahankan & Disesuaikan** | Sesuaikan styling token agar selaras dengan sistem desain baru (light-first, kontras AA, tanpa glassmorphism massal). |
| **Logo Resmi AKURA (`assets/images/logo.png`)** | **Dipakai & Dioptimalkan** | Salin logo resmi non-pixel (`assets/images/logo.png`) ke `public/logo-akura.png` dan buat favicon/apple-touch-icon dari logo resmi tersebut. |
| **Foto Menu Nyata (`assets/menu/*.jpg`)** | **Dipertahankan (Opsional Pendukung)** | Dapat dipakai sebagai thumbnail produk nyata di dalam simulasi katalog/nota kasir warkop & kedai kopi (`kopi-susu.jpg`, `kopi-hitam.jpg`, `americano.jpg`, `lemon-tea.jpg`, `macha.jpg`). |
| **Logo Pixel (`public/akura-light.png`, `akura-dark.png`, `favicon.png`) & Placeholder v0 (`icon.svg`, `placeholder*`)** | **Diganti / Diarsipkan** | Digantikan oleh logo resmi AKURA (`assets/images/logo.png`). Dicatat di audit ini sebelum diganti. |
| **Tema Ungu Neon Gelap Default (`globals.css`, `theme-init.js`)** | **Diganti Total** | Diganti sistem token desain **Light-First** yang hangat dan kontras tinggi (kertas struk / meja kasir) dengan Dark Mode yang dirancang sungguhan dan toggle bebas *flash*. |
| **Komponen `TrustedBy`, `Testimonials`, `DashboardMockup` Palsu, & Statistik `2x / 24/7 / 100%`** | **Dibuang / Dinonaktifkan** | `TrustedBy` dan statistik karangan dihapus. `Testimonials` diganti arsitektur komponen siap-pakai yang dinonaktifkan (`enabled: false` di config) sampai ada testimoni pelanggan nyata. `DashboardMockup` diganti pratinjau UI aplikasi nyata & simulasi interaktif jujur (Nota Patungan Split Bill & Simulasi Kasir Offline). |
| **Komponen `Changelog` di Landing Page** | **Dipindah & Ditulis Ulang** | Dihapus dari landing page (`/`), dipindahkan ke halaman khusus `/rilis` (dan alias `/changelog`) dengan bahasa pengguna warung/toko tanpa detail internal keamanan/build. |
| **Monolitik `lib/language-context.tsx`** | **Direstrukturisasi** | Dipisah menjadi layer `config/brand.ts`, `content/pricing.ts`, `content/features.ts`, `content/faq.ts`, `content/changelog.ts`, `content/site.id.ts`, dan `content/site.en.ts` dengan validasi kelengkapan key otomatis. |
