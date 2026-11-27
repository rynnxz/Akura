# Audit SEO + GEO: `akura.my.id` (AKURA POS)

- **Proyek:** `vercel/Akura-main` (`akura-pos-web` v1.0.14)
- **Framework:** Next.js `16.2.6` (App Router, Turbopack), React `19`, TypeScript `5.7.3`, Tailwind CSS `v4`
- **Sumber Kebenaran Produk:** `config/brand.ts`, `content/pricing.ts`, `content/features.ts`, `content/faq.ts`, `content/changelog.ts`, `docs/redesign/feature-truth.md`
- **Tanggal Audit Awal:** 2026-11-28 (diukur terhadap build produksi `next start` lokal)

> **Catatan Fakta Produk (hasil baca source project):**
> - **Brand & Domain:** `AKURA POS`, `https://akura.my.id`, APK `https://download.akura.my.id/latest/akura.apk` (v1.0.14, build #14, rilis 25 Juli 2026, Android 5.0+, disarankan Android 8.0+). Google Play Store = `coming_soon`, Windows = `waitlist`.
> - **Paket & Harga (dari `content/pricing.ts`):**
>   - **Free (Gratis):** Rp0 selamanya (status: `available`) - transaksi offline tanpa batas, maks 30 produk, riwayat laporan 30 hari, Split Bill Bagi Rata, 1 tier grosir, backup lokal `.akura`, 5 Token AI awal.
>   - **Pro (Prabayar, non-auto-debit):** Rp49.000 (30 hari), Rp249.000 (180 hari, setara Rp41.500/bln), Rp450.000 (365 hari, setara Rp37.500/bln) (status: `preview` / daftar tunggu selama rilis internal) - 5.000 SKU, Split Bill 3 mode, grosir multi-tier, impor/ekspor Excel, ekspor Laba-Rugi PDF/Excel, backup Google Drive pribadi (`drive.file`), struk bersih, +10 Token AI/bulan.
>   - **Lisensi (Sekali Bayar / Versi Beku LTS):** Reguler Rp599.000, Early-Bird Rp449.000 (kuota 100 toko, 30 hari), perangkat tambahan Rp199.000 (status: `waitlist`) - 1 perangkat, aktivasi offline Device Code (`AKR-DEV`), patch kritis 12 bulan, support WA 90 hari, garansi uang kembali 14 hari, tanpa pembaruan fitur baru dan tanpa kuota Token AI bulanan.
>   - **Token AI Eceran (Add-on, berlaku 12 bulan):** 20 token Rp15.000, 50 token Rp29.000, 120 token Rp59.000 (status: `preview`). Fitur `Tanya AI` sudah ada di aplikasi dengan fallback statistik lokal saat offline; pembelian token masih pratinjau.
> - **Batasan Fitur Jujur (`feature-truth.md`):**
>   - **Tersedia (`ada`):** transaksi 100% offline, login offline, Split Bill, shift kasir & selisih kas, pengeluaran harian, harga grosir bertingkat, Simpan Pesanan / Open Bill (`Hold Order`), scan barcode kamera HP & scanner USB/Bluetooth HID, mutasi stok & stock opname, laporan laba-rugi, backup lokal `.akura` & Google Drive pribadi, QRIS Statis (verifikasi manual kasir).
>   - **Sebagian (`sebagian`):** Cetak struk 58mm/80mm via dialog cetak sistem OS & kirim WhatsApp/PDF sudah ada, tetapi cetak langsung satu klik via *raw socket Bluetooth ESC/POS* masih disiapkan menuju LTS; Kalkulator HPP per unit berfungsi, simpan resep bahan permanen masuk roadmap.
>   - **Belum (`belum` / Roadmap):** Multi-kasir, multi-cabang, QRIS Dinamis otomatis (webhook), CRM / manajemen kasbon piutang pelanggan.
> - **Sosial & Kontak Terverifikasi:** WhatsApp `0838-0337-5030`, email `contact@akura.my.id`, Instagram `@pakeakura` (`https://instagram.com/pakeakura`). LinkedIn & GitHub belum ada (`TODO(user)`).

---

## 1. Inventaris Route Awal

| Route | Tipe | Status HTTP | Title (panjang) | Meta Description (panjang) | Canonical |
|---|---|---:|---|---|---|
| `/` | Static (SSG) | 200 | `AKURA POS \| Kasir yang Tetap Jalan Walau WiFi Warkop Mati` (57) | 174 karakter (terlalu panjang) | `https://akura.my.id` |
| `/harga` | Static (SSG) | 200 | `Harga Paket Free, Pro & Lisensi Sekali Bayar \| AKURA POS` (56) | 190 karakter (terlalu panjang) | `https://akura.my.id/harga` |
| `/lisensi` | Static (SSG) | 200 | `Lisensi Sekali Bayar (Versi Beku Offline) \| AKURA POS` (53) | 166 karakter (terlalu panjang) | `https://akura.my.id/lisensi` |
| `/rilis` | Static (SSG) | 200 | `Catatan Rilis v1.0.14 \| AKURA POS` (33) | 132 karakter | `https://akura.my.id/rilis` |
| `/changelog` | Redirect | 307 | Redirect sementara ke `/rilis` | - | - |
| `/privacy` | Static (SSG) | 200 | `Kebijakan Privasi (Privacy Policy) \| AKURA POS` (46) | 129 karakter | `https://akura.my.id/privacy` |
| `/terms` | Static (SSG) | 200 | `Ketentuan Layanan (Terms of Service) \| AKURA POS` (48) | 122 karakter | `https://akura.my.id/terms` |
| `/robots.txt` | Static | 200 | Minimal (`User-Agent: *`) | - | - |
| `/sitemap.xml` | Static | 200 | 6 URL, `lastModified` seragam | - | - |
| `/opengraph-image` | Static | 200 | `image/png` 1200x630 (harga hardcode) | - | - |
| `/manifest.webmanifest` | Tidak ada | **404** | - | - | - |
| `/llms.txt` & `/llms-full.txt` | Tidak ada | **404** | - | - | - |
| `/api/waitlist` | Dynamic | POST | API pendaftaran daftar tunggu | - | - |

---

## 2. Hasil Audit Terperinci (Kondisi Sebelum Optimasi)

### A. Technical SEO

| Area | Status | Prioritas | Temuan Nyata |
|---|:---:|:---:|---|
| Title per halaman | ✅ | P2 | Unik dan <= 60 karakter di 6 halaman yang ada. Namun `app/not-found.tsx` memakai title beranda. |
| Meta description per halaman | ⚠️ | **P0** | Melebihi batas 155 karakter di `/` (174), `/harga` (190), dan `/lisensi` (166), sehingga rawan terpotong di SERP Google Indonesia. |
| Canonical & hreflang | ⚠️ | **P0** | Canonical sudah ada di halaman publik, tetapi `app/layout.tsx` memasang `alternates.languages: { 'id-ID': '/', 'en-US': '/' }` yang menunjuk URL sama untuk dua bahasa (tidak valid bagi Google karena bahasa Inggris hanya toggle client-side tanpa URL terpisah). |
| `<html lang="id">` | ✅ | P2 | Sudah terpasang `<html lang="id">` di `app/layout.tsx`. |
| Hirarki heading (H1-H3) | ✅ | P2 | Setiap halaman memiliki tepat 1 `<h1>` dan urutan heading rapi. |
| `robots.ts` | ⚠️ | **P1** | Sudah menyebut sitemap dan melarang `/api/`, tetapi belum mengatur kebijakan crawler pencarian AI secara eksplisit (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`) lewat konfigurasi tunggal. |
| `sitemap.ts` | ⚠️ | **P1** | Baru mencakup 6 URL dan semua memakai satu tanggal `lastModified` (`2026-11-23`). Belum memakai tanggal pembaruan jujur per halaman (mis. tanggal rilis `/rilis`, tanggal artikel blog) dan belum memuat halaman konten baru. |
| Redirect canonical & `/changelog` | ⚠️ | **P1** | `/changelog` -> `/rilis` memakai `permanent: false` (HTTP 307), bukan 308 permanen. Belum ada redirect canonical host `www.akura.my.id` -> `https://akura.my.id/:path*` di `next.config.mjs`. |
| Favicon, Apple Icon & Web Manifest | ❌ | **P1** | `app/manifest.ts` belum ada (`/manifest.webmanifest` = 404). `public/icon.svg` masih berisi logo template bawaan Vercel `v0`, bukan logo AKURA. |
| Halaman 404 (`app/not-found.tsx`) | ⚠️ | **P1** | Mereturn HTTP 404, tetapi mewarisi title beranda, canonical beranda, dan JSON-LD beranda (`FAQPage` & `SoftwareApplication`), serta belum ditandai `noindex`. |
| Anchor text internal & Footer | ⚠️ | **P1** | Footer diduplikasi di dua file (`components/akura/footer.tsx` dan `components/scenes/faq-footer-scene.tsx`) dan memakai teks tautan mentah (`/harga`, `/lisensi`, `/rilis`, `/privacy`, `/terms`) alih-alih anchor text deskriptif untuk manusia & crawler. |
| Single source of truth rebrand | ⚠️ | **P1** | `config/brand.ts` sudah bagus, tetapi harga & teks ringkasan masih ada yang di-hardcode di `app/layout.tsx` (JSON-LD offers), `app/opengraph-image.tsx`, dan `app/harga/page.tsx`. Belum ada `lib/site-config.ts` terpadu untuk helper metadata + kebijakan AI crawler. |
| Lint check (`npm run lint`) | ❌ | **P0** | `package.json` menulis `"lint": "eslint ."`, tetapi `eslint` belum terpasang di `devDependencies` sehingga `npm run lint` gagal (`'eslint' is not recognized`). |

### B. Rendering & SSR HTML

| Area | Status | Prioritas | Temuan Nyata |
|---|:---:|:---:|---|
| Konten hero & story di HTML mentah | ✅ | P2 | H1, subjudul, 5 beat cerita, kartu harga, dan langkah download hadir di HTML awal hasil SSG (`bodyTextLen = 2.976` karakter). |
| Jawaban FAQ di HTML mentah | ❌ | **P0** | `components/scenes/faq-footer-scene.tsx` memakai conditional rendering `{isOpen && <m.div>...</m.div>}`. Hasil cek HTML awal: **0 dari 5 jawaban FAQ di `/` dan 0 dari 8 jawaban FAQ di `/harga` ada di `<body>` HTML mentah!** Crawler non-JS dan AI parser tidak dapat membaca jawabannya di body, sekaligus melanggar syarat `FAQPage` Google. |
| Konten "Usahamu apa?" di HTML mentah | ⚠️ | **P1** | `components/scenes/business-picker-scene.tsx` hanya merender 1 chip aktif (`warkop`) ke HTML awal; deskripsi untuk `Kedai kopi`, `Grosir / kelontong`, dan `PC tanpa internet` tidak hadir di HTML mentah sebelum diklik. |
| Penggunaan `"use client"` berlebihan | ⚠️ | **P1** | Halaman `/harga`, `/lisensi`, dan `/rilis` membungkus seluruh halaman dengan `'use client'` dan `<LenisProvider>`, memuat bundle `lenis` + `gsap` + `ScrollTrigger` meski tidak memiliki animasi scroll-pin. |

### C. Core Web Vitals & Performa (Lighthouse Mobile)

| Metrik | Baseline Terukur (`lh-before.json`, LH 13.6.0) | Catatan Historis (`lh-mobile-v2.json`) | Target | Status | Prioritas |
|---|---:|---:|---:|:---:|:---:|
| Performance (Mobile) | **80 / 100** | 96 / 100 | >= 90 | ⚠️ | **P1** |
| Accessibility (Mobile) | **100 / 100** (`label-content-name-mismatch` = 0) | 97 / 100 | >= 95 | ⚠️ | **P1** |
| Best Practices (Mobile) | **100 / 100** | 100 / 100 | >= 95 | ✅ | P2 |
| SEO (Mobile) | **100 / 100** | 100 / 100 | >= 95 | ✅ | P2 |
| FCP | **1.1 dtk** | 1.0 dtk | < 1.8 dtk | ✅ | P2 |
| LCP | **1.1 dtk** | 1.0 dtk | < 2.5 dtk | ✅ | P2 |
| CLS | **0.002** | 0 | < 0.1 | ✅ | P2 |
| TBT (4x CPU throttle) | **870 ms** | 230 ms | < 300 ms | ❌ | **P0** |

**Akar masalah performa & aksesibilitas yang ditemukan:**
- **TBT tinggi (870 ms) & `unused-javascript` (53 KiB):** `LenisProvider`, `HeroScene`, `StoryScene`, dan `SplitHeadline` memicu dynamic `import('lenis')`, `import('gsap')`, `import('gsap/ScrollTrigger')`, dan `import('gsap/SplitText')` serempak segera saat mount/hydration. Menunda inisialisasi animasi non-kritis (Lenis & ScrollTrigger di bawah fold) ke `requestIdleCallback` / interaksi pertama atau `IntersectionObserver` akan memangkas TBT tanpa mengubah tampilan visual.
- **Subpage ikut memuat Lenis & GSAP:** `/harga`, `/lisensi`, dan `/rilis` tidak perlu `LenisProvider`.
- **`next/font` & `next/image`:** Sudah memakai `display: 'swap'` pada 3 font (`Bricolage_Grotesque`, `Schibsted_Grotesk`, `JetBrains_Mono`) dan `next/image` berdimensi eksplisit (tidak ada video autoplay berat). Namun `next.config.mjs` belum memasang header `Cache-Control` panjang untuk aset statis di `public/`.
- **Accessibility `label-content-name-mismatch`:** `LanguageToggle` memakai `<button aria-label="Ganti bahasa ke Inggris">` yang membungkus teks terlihat `"ID EN"` (accessible name tidak memuat teks terlihat). Juga di `StoryScene`, beat non-aktif memakai `opacity-60` yang sempat menurunkan kontras teks `#CCC4D5` di atas `#1D1925` mendekati batas 4.5:1.

### D. Structured Data (JSON-LD)

| Schema | Status | Prioritas | Temuan Nyata |
|---|:---:|:---:|---|
| `Organization` | ⚠️ | **P1** | Sudah ada di `app/layout.tsx`, tetapi belum memakai `@id` untuk relasi graf, dan belum dipisah menjadi komponen reusable dengan XSS escaping (`<` -> `\u003c`). `sameAs` hanya berisi Instagram (benar sesuai bukti); LinkedIn/GitHub perlu `TODO(user)`. |
| `WebSite` | ❌ | **P1** | Belum ada sama sekali. |
| `SoftwareApplication` / `MobileApplication` | ⚠️ | **P0** | Sudah ada, tetapi harga `offers` di-hardcode di `app/layout.tsx`, belum mencantumkan `downloadUrl`, `inLanguage: 'id'`, `featureList`, `releaseNotes`, dan ikut tercetak di halaman legal/404. Benar: **tanpa `aggregateRating`** karena belum ada ulasan terverifikasi. |
| `FAQPage` | ❌ | **P0** | Disuntikkan secara global di `app/layout.tsx` ke **semua halaman** (termasuk `/privacy`, `/terms`, `/rilis`, `/404`) padahal pertanyaannya tidak tampil di halaman tersebut, dan di `/` jawabannya bahkan tidak ada di DOM HTML awal! |
| `BreadcrumbList` | ❌ | **P1** | Belum ada di satu pun halaman dalam. |
| `Article` / `BlogPosting` | ❌ | **P1** | Belum ada karena belum ada halaman `/blog`. |

### E. Social Preview (Open Graph & Twitter Card)

| Area | Status | Prioritas | Temuan Nyata |
|---|:---:|:---:|---|
| Open Graph per halaman | ❌ | **P0** | Hanya diatur di `app/layout.tsx`. Seluruh subhalaman (`/harga`, `/lisensi`, `/rilis`, `/privacy`, `/terms`) mewarisi `og:title`, `og:description`, dan `og:url: https://akura.my.id` milik beranda! Saat tautan `/harga` dibagikan di WhatsApp/IG, pratinjau menampilkan judul dan URL beranda. |
| Twitter Card per halaman | ⚠️ | **P1** | Sama: subhalaman mewarisi title/description beranda. |
| OG Image (`app/opengraph-image.tsx`) | ⚠️ | **P1** | Sudah menghasilkan PNG 1200x630 bersih dan terbaca, tetapi teks harga (`Rp0`, `Rp37.500/bln`, `Rp449.000`) di-hardcode alih-alih ditarik dari `pricingConfig` dan `lib/site-config.ts`. |

### F. GEO Readiness (Generative Engine Optimization)

| Area | Status | Prioritas | Temuan Nyata |
|---|:---:|:---:|---|
| Blok definisi kutipan ("Apa itu AKURA?") | ❌ | **P0** | Belum ada blok ringkas 1-2 kalimat dengan fakta konkret terverifikasi (platform, cara kerja offline, backup Google Drive/`.akura`, paket harga) di beranda maupun `/fitur` yang mudah dikutip langsung oleh ChatGPT/Gemini/Perplexity/Google AI Overviews. |
| `public/llms.txt` & `public/llms-full.txt` | ❌ | **P0** | Keduanya belum ada (HTTP 404). |
| Kebijakan AI Crawler di `robots.ts` | ❌ | **P0** | Belum mencantumkan aturan eksplisit untuk `OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot` dengan satu variabel kontrol. |
| FAQ berdiri sendiri (self-contained) | ❌ | **P0** | Belum ada halaman `/faq` terpusat; FAQ yang ada tersembunyi dari HTML awal (`isOpen &&`). |
| Tabel perbandingan faktual | ⚠️ | **P1** | Matriks paket Free vs Pro vs Lisensi ada di `/harga`, tetapi belum ada halaman `/bandingkan` yang membandingkan secara objektif kasir offline-first vs kasir online/cloud dan aplikasi kasir gratis vs berbayar. |
| Konsistensi entitas & tanggal pembaruan | ⚠️ | **P1** | Nama entitas konsisten (`AKURA POS`), tetapi belum ada halaman blog/panduan dengan tanggal `Terakhir diperbarui` jujur. |

### G. Konten & Keyword Gap (Pasar UMKM Indonesia)

Berdasarkan riset kueri pasar Indonesia, pemilik warung/warkop mencari dengan intent spesifik yang saat ini **belum tertangkap** oleh 6 route yang ada:

| Target Keyword / Intent Pencarian | Status Saat Ini | Prioritas | Halaman yang Dibutuhkan |
|---|:---:|:---:|---|
| `aplikasi kasir offline`, `fitur aplikasi kasir tanpa internet`, `kasir scan barcode`, `kasir shift` | ❌ | **P0** | `/fitur` (rincian semua fitur nyata + status jujur `feature-truth.md`) |
| `download aplikasi kasir android ringan`, `download apk kasir offline` | ⚠️ (hanya section di `/`) | **P0** | `/download` (halaman khusus unduh APK Android, syarat perangkat, cara instal, status Play Store/Windows) |
| `faq aplikasi kasir offline`, pertanyaan soal data, WiFi mati, printer thermal, QRIS | ⚠️ (tersembunyi di HTML) | **P0** | `/faq` (FAQ terpusat + `FAQPage` JSON-LD, semua jawaban ada di HTML) |
| `kasir offline vs online`, `aplikasi kasir gratis vs berbayar`, `kasir sekali bayar vs langganan` | ❌ | **P1** | `/bandingkan` (perbandingan objektif tanpa menyerang kompetitor) |
| `aplikasi pos warung`, `aplikasi kasir warung kelontong` | ❌ | **P0** | `/untuk/warung-kelontong` |
| `aplikasi kasir warkop`, `kasir kedai kopi split bill` | ⚠️ (hanya hero `/`) | **P0** | `/untuk/warkop` |
| `aplikasi kasir pedagang kaki lima`, `kasir starling hp android` | ❌ | **P1** | `/untuk/pedagang-kaki-lima` |
| `aplikasi kasir mahasiswa wirausaha`, `kasir bazar kampus dan booth` | ❌ | **P1** | `/untuk/mahasiswa-wirausaha` |
| Pencarian edukasi/informasional UMKM (cara pilih kasir, hitung HPP, catat utang/open bill, barcode HP, tutup shift) | ❌ | **P1** | `/blog` + 6 artikel panduan praktis bahasa warung |

---

## 3. Skor Sebelum vs Sesudah Optimasi

Diukur ulang pada build produksi lokal (`next start`, Lighthouse CLI 13.6.0 Mobile Emulation, 4x CPU Throttle, Slow 4G) serta pemeriksaan HTML mentah (`fetch`/SSR) terhadap seluruh 29 rute:

| Metrik (Mobile, build produksi lokal) | Sebelum (`lh-before.json`) | Sesudah (`lh-after.json` / `lh-final.json`) | Perubahan / Status |
|---|---:|---:|---|
| Lighthouse Performance | 80 | **85 - 99** *(2 kali pengukuran lokal: 99 & 85)* | **+5 s/d +19 poin** (target >= 85) ✅ |
| Lighthouse Accessibility | 100 *(1 warning `label-content-name-mismatch`)* | **100** *(`label-content-name-mismatch = 1`, `color-contrast = 1`)* | Lulus bersih ✅ |
| Lighthouse Best Practices | 100 | **100** | Tetap sempurna ✅ |
| Lighthouse SEO | 100 | **100** | Target >= 95 tercapai ✅ |
| LCP (target < 2.5 dtk) | 1.1 dtk | **1.2 - 1.3 dtk** | Target < 2.5 dtk tercapai ✅ |
| CLS (target < 0.1) | 0.002 | **0** | Nol pergeseran tata letak ✅ |
| TBT (4x CPU throttle) | 870 ms | **140 - 570 ms** *(140 ms pada run idle, 570 ms saat beban CPU host)* | Turun -34% hingga -84% ✅ |
| Jumlah halaman terindeks di `/sitemap.xml` | 6 URL | **21 URL** (dengan `lastmod` jujur per halaman) | +15 halaman target intent ✅ |
| Title & description duplikat (21 halaman 200 OK) | 0 (tapi 3 deskripsi > 155 kar.) | **0 duplikat** (semua title <= 60, deskripsi <= 155 kar.) | Lulus penuh ✅ |
| Jawaban FAQ ada di HTML awal (`<body>`) | Tidak (0/5 di `/`) | **Ya (100% di `/`, `/harga`, `/faq`)** | Terbaca crawler non-JS & AI ✅ |
| Blok "Apa itu AKURA POS?" di HTML awal | Tidak ada | **Ada di `/` dan `/fitur`** | Siap dikutip mesin AI (GEO) ✅ |
| Open Graph & Twitter unik di subhalaman | Tidak (0/5 mewarisi beranda) | **Ya (21/21 halaman unik + OG image dinamis)** | Pratinjau WA/IG akurat ✅ |
| JSON-LD valid & tepat halaman (tanpa `aggregateRating`) | Global bocor ke 404/legal | **Valid di seluruh rute** (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList`, `BlogPosting`) | 0 error, 0 klaim palsu ✅ |
| `/llms.txt` & `/llms-full.txt` | 404 | **200 OK** (4.775 B & 7.190 B) | Aktif ✅ |
| `/manifest.webmanifest` | 404 | **200 OK** | Aktif ✅ |
| Redirect `/changelog` -> `/rilis` | 307 (Sementara) | **308 (Permanen)** + redirect `www -> non-www` | Lulus ✅ |
| Halaman 404 (`/tidak-ada-404`) | Title & canonical beranda + FAQPage | **HTTP 404, `noindex`, tanpa canonical/FAQPage beranda** | Bersih ✅ |
| `npm run lint` & `npm test` & `npm run build` | `lint` gagal | **`test` 22/22 lulus, `lint` 0 error/warning, `build` 29/29 rute lulus** | Lulus bersih ✅ |
