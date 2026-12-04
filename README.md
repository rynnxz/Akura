# Website Resmi AKURA POS (`www.akura.my.id`)

Landing page dan pusat informasi produk untuk **AKURA POS** — aplikasi kasir *offline-first* untuk UMKM Indonesia (warkop, kedai kopi independen, rumah makan kecil, dan toko grosir/kelontong).

---

## Dibangun Dengan (Tech Stack)

Website ini dibangun menggunakan arsitektur modern berbasis **React** dan **Next.js App Router** tanpa backend database berat:

### 1. Core Framework & Bahasa
- **[Next.js 16](https://nextjs.org/)** (`16.2.6`, App Router) — Server & Client Components, API Route (`/api/waitlist`), Dynamic OpenGraph Image (`opengraph-image.tsx`), `sitemap.ts`, `robots.ts`, serta security headers & redirect di `next.config.mjs`.
- **[React 19](https://react.dev/)** — Library UI utama.
- **[TypeScript 5](https://www.typescriptlang.org/)** (`strict: true`) — Type-safety penuh untuk komponen, konfigurasi brand, data harga, dan kamus terjemahan.

### 2. Styling, Tema & Komponen UI
- **[Tailwind CSS v4](https://tailwindcss.com/)** (`@tailwindcss/postcss`, `@theme inline`) — Utility-first CSS dengan sistem desain bertema *nota/struk thermal* (garis perforasi, tepi zig-zag, stempel tinta, angka tabular).
- **[shadcn/ui](https://ui.shadcn.com/)** (style `base-nova`) & **[@base-ui/react](https://base-ui.com/)** — Primitif komponen aksesibel (Accordion, Select, Input, Button, Card, Badge, Label).
- **[class-variance-authority](https://cva.style/)**, **clsx**, **tailwind-merge**, & **tw-animate-css** — Pengelolaan varian kelas CSS dan transisi.
- **[Lucide React](https://lucide.dev/)** — Library ikon vektor ringan.
- **[Sonner](https://sonner.emilkowal.ski/)** — Notifikasi toast interaktif.
- **Light & Dark Mode (*Malam di Warkop*)** — Menggunakan `next-themes` dan skrip inisialisasi awal `public/theme-init.js` agar bebas kedipan tema (FOUC).

### 3. Animasi & Smooth Scrolling
- **[GSAP](https://gsap.com/) + ScrollTrigger** (`gsap`, `@gsap/react`) — Menggerakkan *pinned 5-beat scroll story* di halaman utama secara halus.
- **[Lenis](https://lenis.darkroom.engineering/)** — Smooth scrolling yang disinkronkan langsung dengan `gsap.ticker` dan otomatis dinonaktifkan saat `prefers-reduced-motion: reduce` aktif.
- **[Motion](https://motion.dev/)** (`motion/react` dengan `LazyMotion` & `domAnimation`) — Animasi *reveal* ringan dan mikro-interaksi yang menghormati preferensi aksesibilitas pengguna.

### 4. Tipografi
Dimuat dan dioptimasi secara lokal melalui `next/font/google`:
- **Bricolage Grotesque** — Font display & judul utama.
- **Schibsted Grotesk** — Font isi (body/sans-serif).
- **JetBrains Mono** — Font monospace berangka tabular (`tabular-nums`) untuk simulasi struk, harga, dan kode lisensi.

### 5. Internasionalisasi (i18n), SEO, API & Analytics
- **Dwibahasa kustom (`ID` / `EN`)** — Context API (`lib/language-context.tsx`) dengan kamus `content/site.id.ts` & `content/site.en.ts` serta penyimpanan preferensi di `localStorage`.
- **SEO & Structured Data** — Metadata OpenGraph & Twitter Card, JSON-LD (`Organization`, `SoftwareApplication`, `FAQPage`), `sitemap.xml`, dan `robots.txt`.
- **Waitlist API (`POST /api/waitlist`)** — Validasi input & filter anti-spam *honeypot* (`lib/waitlist-schema.ts`), penerusan opsional ke webhook (`WAITLIST_WEBHOOK_URL`), pencatatan lokal `data/waitlist.jsonl`, dan tautan konfirmasi otomatis ke WhatsApp resmi.
- **Vercel Analytics** (`@vercel/analytics`) — Terintegrasi lewat wrapper `lib/analytics.ts` (aktif di environment Vercel dan bisa dimatikan via env var).

### 6. Testing & Quality Guard
- **Node.js Native Test Runner (`node --test`)** — 5 suite unit test di folder `tests/` (harga & brand, i18n & konten, rute & tautan, validasi waitlist, serta analitik & simulator lisensi offline).
- **Verifikasi i18n Otomatis (`scripts/verify-i18n.ts`)** — Otomatis dijalankan saat `npm test` dan `npm run build` untuk memastikan kesetaraan key `ID`/`EN`, tidak ada string kosong, tidak ada key `t('...')` tak terdaftar, dan konsistensi tipografi.

---

## Halaman & Fitur Utama

| Rute | Keterangan |
|---|---|
| `/` | **Landing Page Utama** — 6 *scene* interaktif: Hero dengan tombol simulasi *WiFi mati* & struk interaktif, 5-beat *scroll story*, pemilih jenis usaha (*"Usahamu apa?"*), pratinjau layar aplikasi, 3 tiket harga bergaya struk, bagian unduh APK & formulir waitlist, serta FAQ + Footer. |
| `/harga` | **Halaman Harga Lengkap** — Kalkulator periode Pro (Bulanan / 6 Bulan / Tahunan), paket Free & Lisensi sekali bayar, token AI, dan matriks perbandingan 15 fitur. |
| `/lisensi` | **Halaman Lisensi Offline (LTS)** — Penjelasan lisensi sekali bayar plus **simulator kode perangkat & kode aktivasi offline** di browser (`lib/offline-license-demo.ts`). |
| `/rilis` | **Catatan Rilis (Changelog)** — Riwayat pembaruan aplikasi AKURA POS (rute `/changelog` otomatis dialihkan ke `/rilis`). |
| `/privacy` & `/terms` | **Halaman Legal** — Kebijakan Privasi serta Syarat & Ketentuan penggunaan. |
| `/sandbox-payment` | **Uji Pembayaran Duitku Sandbox** — Halaman khusus verifikasi merchant & pengujian alur transaksi Duitku Sandbox (tanpa transaksi produksi). |
| `/api/waitlist` | **Endpoint Daftar Tunggu** — Menerima pendaftaran waitlist dengan validasi & anti-spam *honeypot*. |
| `/api/payments/duitku/*` | **Endpoint Duitku Sandbox (API V2)** — `GET /methods`, `POST /create`, `POST /callback` (verifikasi HMAC-SHA256 & anti-duplikat), dan `GET /status` (verifikasi status server-side). |

---

## Struktur Proyek & Arsitektur Data

Seluruh nama brand, logo, nomor kontak, harga, status paket, dan terjemahan bahasa (`ID` / `EN`) dipisahkan dari komponen UI agar perubahan bisnis dapat dilakukan tanpa menyentuh kode tampilan:

```text
├── app/                # Halaman Next.js App Router, layout, SEO, & API route (/api/waitlist)
├── components/
│   ├── akura/          # Navbar, Footer, WaitlistForm, Theme/Language toggle, tampilan halaman
│   ├── app-preview/    # Mockup layar HP & media perangkat
│   ├── scenes/         # 6 scene utama landing page (Hero, Story, Picker, AppScreens, Pricing, Download, FAQ)
│   └── ui/             # Komponen dasar shadcn/ui (@base-ui/react)
├── config/brand.ts     # Pusat identitas brand satu pintu (nama, domain, logo, WA, IG, link APK)
├── content/            # Data harga, fitur, FAQ, changelog, serta kamus site.id.ts & site.en.ts
├── lib/                # Context bahasa, analitik, validasi waitlist, simulator lisensi offline, utilitas
├── motion/             # LenisProvider, GSAP ScrollTrigger timeline, Reveal & SplitHeadline
├── public/             # Aset gambar, logo, screenshot layar aplikasi, favicon, & theme-init.js
├── scripts/            # Skrip verifikasi otomatis (verify-i18n.ts)
└── tests/              # Unit test Node.js (harga, i18n, rute, waitlist, analitik & lisensi)
```

---

## Kustomisasi Cepat

### 1. Mengubah Harga, Status Paket, atau Periode Populer
Buka `content/pricing.ts`:
- **Status tombol paket (`available`, `preview`, `waitlist`):** ubah `pricingConfig.tiers.pro.status` atau `pricingConfig.tiers.license.status`.
- **Harga & periode unggulan Pro:** ubah `priceIDR` pada `monthly`, `sixMonths`, atau `yearly`, serta `highlightedPeriod`. Angka **"Setara Rp.../bulan"** dan **"Hemat ...%"** dihitung otomatis.
- **Kuota/harga Early-Bird Lisensi:** ubah `pricingConfig.tiers.license.earlyBird` atau `regularPriceIDR`.

### 2. Mengganti Identitas Brand (Rebrand Satu Pintu)
Buka `config/brand.ts`:
1. Ubah `brandName`, `productName`, `domain`, `siteUrl`, `logo.src`, `contact.*`, dan metadata `download.*`.
2. Ganti file gambar di `public/logo-akura.png` dan `public/favicon.png`.

---

## Menjalankan di Lokal, Testing & Build

```bash
# 1. Install dependensi
npm install

# 2. Jalankan verifikasi i18n + seluruh unit test
npm test

# 3. Jalankan server development (http://localhost:3000)
npm run dev

# 4. Jalankan build produksi (otomatis menjalankan verify-i18n terlebih dahulu)
npm run build
```

---

## Konfigurasi Environment Variables (Opsional)

Website dapat berjalan penuh tanpa environment variable wajib. Untuk deployment di Vercel atau VPS, tersedia variabel opsional berikut:

| Variabel | Keterangan |
|---|---|
| `WAITLIST_WEBHOOK_URL` | URL webhook (misalnya Google Apps Script, Telegram Bot, Make, atau Slack) untuk meneruskan pendaftaran dari `POST /api/waitlist` secara real-time. Di lingkungan lokal/VPS non-Vercel, data juga otomatis dicatat ke `data/waitlist.jsonl`. |
| `NEXT_PUBLIC_DISABLE_ANALYTICS` | Set ke `true` untuk mematikan pelacakan event di `lib/analytics.ts` (`track()`). |
| `NEXT_PUBLIC_AKURA_BUSINESS_ADDRESS` | Alamat operasional resmi AKURA yang ditampilkan pada beranda (`#kontak`) dan footer (atau ubah langsung di `config/brand.ts`). |
| `DUITKU_MERCHANT_CODE` | Kode merchant Duitku **Sandbox** (khusus server-side, jangan pernah pakai prefix `NEXT_PUBLIC_`). |
| `DUITKU_API_KEY` | API Key / Project Key Duitku **Sandbox** (khusus server-side). |
| `DUITKU_ENV` | Wajib bernilai `sandbox`. Integrasi ini dikunci khusus mode Sandbox (`https://sandbox.duitku.com/webapi`). |
| `DUITKU_SANDBOX_TEST_AMOUNT` | Opsional. Nominal produk uji Sandbox default dalam Rupiah (integer, minimal `10000`, default `10000`). |
| `DUITKU_SIGNATURE_VERSION` | Opsional. Versi rumus HMAC-SHA256 Duitku API V2 (`2` direkomendasikan, atau `1`). |
| `DUITKU_BASE_URL` | Opsional. Override origin publik untuk `callbackUrl` dan `returnUrl` (misalnya URL ngrok saat uji lokal). |
