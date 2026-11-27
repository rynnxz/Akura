# Rencana Optimasi SEO + GEO: `akura.my.id`

Urutan pengerjaan disusun berdasarkan dampak terbesar ke keterindeksan, kutipan AI (GEO), dan performa (Core Web Vitals), tanpa merusak desain struk/nota, animasi GSAP/Motion/Lenis, atau test suite yang sudah ada.

---

## Ringkasan Prioritas & Status

| No | Paket Kerja | Prioritas | File Utama | Status |
|---:|---|:---:|---|:---:|
| 1 | Satu sumber kebenaran konfigurasi situs, SEO helper, & kebijakan AI crawler | P0 | `config/brand.ts`, `lib/site-config.ts`, `lib/seo.ts` | ✅ Selesai |
| 2 | Komponen JSON-LD aman (XSS-escaped) & pemisahan skema per halaman | P0 | `components/seo/json-ld.tsx`, `app/layout.tsx`, `app/page.tsx`, halaman dalam | ✅ Selesai |
| 3 | Perbaikan SSR HTML konten tersembunyi (FAQ, BusinessPicker) & aksesibilitas | P0 | `components/scenes/faq-footer-scene.tsx`, `components/scenes/business-picker-scene.tsx`, `components/scenes/story-scene.tsx`, `components/akura/language-toggle.tsx` | ✅ Selesai |
| 4 | Technical SEO: metadata unik per halaman, `robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.tsx`, `not-found.tsx`, `next.config.mjs` | P0 | `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`, `app/opengraph-image.tsx`, `app/not-found.tsx`, `next.config.mjs`, halaman eksisting | ✅ Selesai |
| 5 | Optimasi Core Web Vitals (TBT, lazy Lenis/GSAP, hapus Lenis di subpage, cache headers) | P0 | `motion/lenis-provider.tsx`, `components/scenes/hero-scene.tsx`, `components/scenes/story-scene.tsx`, `components/akura/*-view.tsx`, `next.config.mjs` | ✅ Selesai |
| 6 | Navigasi & Footer terpadu dengan anchor text deskriptif + blok "Apa itu AKURA POS?" di beranda | P0 | `components/akura/footer.tsx`, `components/scenes/faq-footer-scene.tsx`, `components/scenes/about-akura-strip.tsx`, `app/page.tsx` | ✅ Selesai |
| 7 | Halaman produk & komparasi: `/fitur`, `/faq`, `/download`, `/bandingkan` | P0 | `app/fitur/page.tsx`, `app/faq/page.tsx`, `app/download/page.tsx`, `app/bandingkan/page.tsx`, `components/seo/breadcrumbs.tsx` | ✅ Selesai |
| 8 | 4 Halaman Use-Case UMKM: Warung Kelontong, Warkop, Pedagang Kaki Lima, Mahasiswa Wirausaha | P0 | `content/use-cases.ts`, `app/untuk/[slug]/page.tsx` | ✅ Selesai |
| 9 | `/blog` + 6 Artikel Edukasi UMKM Indonesia (Server Components + `BlogPosting` JSON-LD) | P1 | `content/blog.ts`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx` | ✅ Selesai |
| 10 | Aset GEO: `public/llms.txt` & `public/llms-full.txt` | P0 | `public/llms.txt`, `public/llms-full.txt` | ✅ Selesai |
| 11 | Setup ESLint ringan (`npm run lint`) & perluasan unit test SEO/rute | P0 | `package.json`, `eslint.config.mjs`, `tests/routes-and-links.test.ts`, `scripts/verify-i18n.ts` | ✅ Selesai |
| 12 | Verifikasi menyeluruh (`build`, `lint`, `test`, `curl`/SSR HTML, JSON-LD, Lighthouse mobile) & laporan akhir | P0 | `seo-geo-audit.md`, `seo-geo-plan.md`, `seo-geo-manual-checklist.md` | ✅ Selesai |

---

## Rincian Teknis per Paket Kerja

### 1. Sumber Kebenaran Tunggal (`lib/site-config.ts` & `config/brand.ts`)
- Tetap pertahankan `config/brand.ts` agar semua unit test eksisting (`tests/pricing-and-brand.test.ts`) tetap lulus tanpa pecah.
- Tambah slot opsional `linkedinUrl: string | null` dan `githubUrl: string | null` di `config/brand.ts` dengan komentar `TODO(user)` (bernilai `null` sampai diisi pemilik, tidak pernah mengarang tautan palsu).
- Buat `lib/site-config.ts` yang mengekspor konstanta rebrand-ready dari `brandConfig`:
  - `SITE_URL`, `SITE_DOMAIN`, `BRAND_NAME`, `BRAND_TAGLINE`, `BRAND_DESCRIPTION`
  - `DOWNLOAD_APK_URL`, `SOCIAL_SAME_AS` (hanya URL non-null yang benar-benar ada)
  - `AI_CRAWLER_POLICY` (satu variabel konfigurasi: `'allow-search-and-training' | 'allow-search-only' | 'disallow-all'`, default `'allow-search-and-training'` agar dikutip luas oleh ChatGPT, Gemini, Perplexity, dan Claude; bisa diubah dari satu tempat).
- Buat `lib/seo.ts` berisi helper `buildPageMetadata(...)` untuk menjamin setiap halaman otomatis memiliki:
  - `title` unik (<= 60 karakter bersama template `| AKURA POS`)
  - `description` unik (<= 155 karakter)
  - `alternates.canonical` (dan `languages: { 'id-ID': path }`)
  - `openGraph` lengkap (`title`, `description`, `url`, `siteName`, `locale: 'id_ID'`, `type`, `images`)
  - `twitter` lengkap (`card: 'summary_large_image'`, `title`, `description`, `images`)
  - `robots` standar (`index: true, follow: true` atau `noindex` untuk 404).

### 2. Structured Data (JSON-LD) Tervalidasi & Aman
- Buat `components/seo/json-ld.tsx` (Server Component) yang merender `<script type="application/ld+json">` dengan safe escaping (`JSON.stringify(data).replace(/</g, '\\u003c')`).
- Pisahkan skema agar tepat sasaran:
  - `app/layout.tsx`: hanya global `Organization` (dengan `@id`, `logo`, `contactPoint`, `sameAs` nyata) dan `WebSite` (dengan `@id`, `inLanguage: 'id-ID'`, `publisher`).
  - `app/page.tsx`, `/fitur`, `/harga`, `/download`: `SoftwareApplication` / `MobileApplication` (dengan `applicationCategory: 'BusinessApplication'`, `operatingSystem`, `downloadUrl`, `softwareVersion`, `releaseNotes`, `inLanguage: 'id'`, `featureList`, dan `offers` yang dibaca dinamis dari `pricingConfig`, **tanpa** `aggregateRating`).
  - `app/page.tsx`, `app/harga/page.tsx`, `app/lisensi/page.tsx`, `app/faq/page.tsx`, halaman use-case, dan artikel blog yang menampilkan FAQ: `FAQPage` khusus berisi pertanyaan & jawaban yang benar-benar hadir di HTML halaman itu.
  - Semua halaman dalam: `BreadcrumbList` lewat komponen visual + skema `components/seo/breadcrumbs.tsx`.
  - Setiap artikel `/blog/[slug]`: `BlogPosting` dengan `headline`, `description`, `datePublished`, `dateModified`, `inLanguage: 'id-ID'`, `author` (`Organization`), `publisher` (`Organization`), `mainEntityOfPage`, `image`.

### 3. Perbaikan SSR HTML & Aksesibilitas (Tanpa Merusak Desain)
- **`components/scenes/faq-footer-scene.tsx`:** Ubah rendering jawaban FAQ agar tetap ada di DOM HTML awal meskipun dalam keadaan tertutup (menggunakan CSS `grid-rows-[0fr]` / `grid-rows-[1fr]` atau `hidden` dengan transisi halus alih-alih conditional unmount `{isOpen && ...}`), sehingga `curl` selalu menemukan seluruh pertanyaan & jawaban FAQ di `<body>`, sementara tampilan awal tetap tertutup rapi sesuai desain V2.
- **`components/scenes/business-picker-scene.tsx`:** Render seluruh 4 panel rekomendasi usaha ke DOM awal (dengan `role="tabpanel"` dan `hidden` untuk tab non-aktif), sehingga teks untuk warkop, kedai kopi, grosir/kelontong, dan PC tanpa internet tetap terbaca di HTML mentah sekaligus menjaga animasi tab aktif tetap mulus. Juga tambahkan tautan internal kontekstual ke halaman use-case terkait.
- **`components/scenes/story-scene.tsx`:** Naikkan kontras teks beat non-aktif (`opacity-80` alih-alih `opacity-60`) agar kontras WCAG AA tetap >= 4.5:1 di semua state.
- **`components/akura/language-toggle.tsx`:** Ubah menjadi `role="group"` berisi dua tombol eksplisit `ID` dan `EN` dengan `aria-pressed` (menghilangkan error Lighthouse `label-content-name-mismatch`).

### 4. Technical SEO & Konfigurasi Next.js
- `next.config.mjs`:
  - Redirect canonical `www.akura.my.id` -> `https://akura.my.id/:path*` (`permanent: true`).
  - Ubah redirect `/changelog` -> `/rilis` menjadi `permanent: true` (HTTP 308).
  - Tambah `Cache-Control: public, max-age=31536000, immutable` untuk aset statis `/screens/:path*`, `/menu/:path*`, dan gambar logo/favicon.
- `app/manifest.ts`: Web App Manifest lengkap (`AKURA POS`, `start_url: '/'`, warna tema `#FAF8FF` & `#7C3AED`, ikon `/favicon.png`).
- `app/layout.tsx`: Perbaiki `icons` (pakai `/favicon.png` resmi untuk icon & apple-icon, tidak memakai `public/icon.svg` template v0), hapus `en-US` hreflang yang menunjuk URL sama, perbaiki panjang `description` <= 155 karakter, pasang `robots` metadata.
- `app/not-found.tsx` & `app/layout.tsx`: Pastikan 404 memiliki judul jelas dan tidak memancarkan JSON-LD halaman beranda.
- `app/opengraph-image.tsx`: Baca `BRAND_NAME`, `SITE_DOMAIN`, `brandConfig.download.version`, dan harga dari `pricingConfig` secara dinamis.
- `app/robots.ts`: Bangun aturan crawler AI berdasarkan `AI_CRAWLER_POLICY` dari `lib/site-config.ts` dan cantumkan URL `sitemap.xml` dan `host`.
- `app/sitemap.ts`: Masukkan seluruh route publik (utama, fitur, harga, lisensi, faq, download, bandingkan, rilis, 4 use-case, blog index, 6 artikel blog, privacy, terms) dengan `lastModified` yang jujur per halaman.

### 5. Optimasi Core Web Vitals (TBT & Bundle)
- **`motion/lenis-provider.tsx`:** Tunda inisialisasi `lenis` + `gsap/ScrollTrigger` hingga browser idle (`requestIdleCallback` atau interaksi scroll/pointer pertama, dengan fallback timeout singkat) agar tidak memblokir main thread saat hydration awal, sambil menjaga `prefers-reduced-motion: reduce` tetap dihormati 100%.
- **`components/scenes/hero-scene.tsx` & `components/scenes/story-scene.tsx`:** Tunda `import('gsap/ScrollTrigger')` sampai idle/intersect untuk memangkas TBT mobile (target < 300 ms, Performance >= 90).
- **Hapus `<LenisProvider>` dari `/harga`, `/lisensi`, `/rilis`** karena halaman tersebut tidak menggunakan ScrollTrigger pin (tetap mulus dengan scroll bawaan browser + `scroll-behavior`, sekaligus memangkas JS di subhalaman).
- Halaman baru (`/fitur`, `/faq`, `/download`, `/bandingkan`, `/untuk/*`, `/blog/*`) dibangun sebagai **Server Components** murni dengan JS klien seminimal mungkin.

### 6. Arsitektur Konten & GEO
- **Blok "Apa itu AKURA POS?" di Beranda (`/`) dan `/fitur`:** Komponen `components/scenes/about-akura-strip.tsx` yang ringkas, langsung dapat dikutip (definisi 2 kalimat + tabel/ringkasan fakta terverifikasi: platform, mode offline, backup `.akura`/Google Drive, paket Free/Pro/Lisensi, link ke `/fitur`, `/bandingkan`, `/faq`, `/blog`). Tetap selaras dengan estetika struk/nota AKURA dan tidak melanggar test diet konten V2.
- **Footer terpadu (`components/akura/footer.tsx`):** Satukan footer (hapus duplikasi di `FaqFooterScene`), gunakan anchor text deskriptif berbahasa Indonesia, kelompokkan navigasi (Produk, Untuk Usaha, Panduan & Bantuan, Legal & Kontak) sehingga seluruh halaman baru terhubung rapi dari seluruh situs.
- **Halaman Produk Baru:**
  - `/fitur` — Semua fitur nyata berdasarkan `docs/redesign/feature-truth.md` (termasuk status jujur untuk printer Bluetooth ESC/POS, QRIS Statis vs Dinamis, Kalkulator HPP, dan Tanya AI).
  - `/faq` — Kumpulan lengkap pertanyaan & jawaban singkat berdiri sendiri (offline & data, paket & pembayaran, lisensi sekali bayar, printer/QRIS/roadmap) + `FAQPage` JSON-LD.
  - `/download` — Halaman khusus unduh APK Android `v1.0.14`, spesifikasi minimum, panduan 3 langkah instal, keamanan file & backup `.akura`, status Play Store (Segera Hadir) & Windows (Waitlist).
  - `/bandingkan` — Perbandingan objektif: (1) Kasir Offline-First vs Kasir Online/Cloud, (2) Aplikasi Kasir Gratis vs Berbayar vs Lisensi Sekali Bayar, (3) Kapan AKURA cocok dan kapan AKURA belum cocok (jujur: belum multi-cabang/multi-kasir).
- **4 Halaman Use-Case (`/untuk/[slug]`):**
  - `/untuk/warung-kelontong` — Aplikasi kasir warung kelontong & toko sembako (barcode kamera/USB, harga grosir bertingkat, stok opname, 5.000 SKU Excel).
  - `/untuk/warkop` — Aplikasi kasir warkop & kedai kopi kecil (tetap jalan saat WiFi mati, Split Bill patungan, Open Bill/Simpan Pesanan, shift kasir).
  - `/untuk/pedagang-kaki-lima` — Aplikasi kasir pedagang kaki lima, gerobak & starling (ringan di HP Android, tanpa kuota harian, catat pengeluaran belanja harian, kirim struk WhatsApp).
  - `/untuk/mahasiswa-wirausaha` — Aplikasi kasir mahasiswa wirausaha, booth bazar & pre-order kampus (mulai Rp0 selamanya, hitung HPP modal bahan, split bill teman, tutup kas shift ganti jaga).
- **Blog Edukasi UMKM (`/blog` + 6 Artikel `/blog/[slug]`):**
  1. `cara-memilih-aplikasi-kasir-untuk-warung` — Cara Memilih Aplikasi Kasir untuk Warung Biar Tidak Ribet
  2. `aplikasi-kasir-tanpa-internet-untuk-umkm` — Kenapa UMKM Butuh Aplikasi Kasir yang Bisa Jalan Tanpa Internet
  3. `cara-hitung-hpp-umkm-dan-margin-jual` — Cara Hitung HPP untuk UMKM Warung Makan dan Kedai Kopi
  4. `cara-mencatat-pesanan-bayar-nanti-dan-kasbon-warung` — Cara Mencatat Pesanan Bayar Nanti dan Kasbon Pelanggan di Warung (jujur membedakan fitur Open Bill / Hold Order yang sudah ada di AKURA vs buku kasbon jangka panjang yang masih di roadmap)
  5. `cara-pakai-barcode-scanner-di-kasir-hp` — Cara Pakai Barcode Scanner di Kasir HP Android untuk Warung Kelontong
  6. `cara-tutup-shift-kasir-tanpa-selisih-kas` — Cara Tutup Shift Kasir Warung Supaya Uang Laci Tidak Selisih
- **File GEO:**
  - `public/llms.txt` — Ringkasan terstruktur AKURA POS, fakta utama, harga resmi, dan indeks halaman penting.
  - `public/llms-full.txt` — Versi lengkap berisi rincian fitur (`feature-truth`), tabel paket & harga, FAQ inti, dan panduan ringkas yang aman dikutip mesin AI.

### 7. ESLint & Pengujian
- Pasang `eslint` dan `eslint-config-next` sebagai `devDependencies` (0 byte ke runtime bundle) + buat `eslint.config.mjs` resmi untuk Next.js 16 agar `npm run lint` lolos bersih.
- Perbarui `tests/routes-and-links.test.ts` agar memvalidasi seluruh route baru, keberadaan `llms.txt`, `manifest.ts`, dan tidak ada tautan rusak; perbarui `scripts/verify-i18n.ts` agar ikut memeriksa konten baru terhadap em-dash (`—`) dan string kosong.
