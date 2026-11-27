# 04 - Dokumentasi Handoff Redesign V2 AKURA POS (`04-handoff.md`)

Dokumen ini merupakan panduan serah-terima (*handoff*) teknis, operasional, dan daftar aset asli yang perlu Anda sediakan setelah redesign total V2 website **AKURA POS** (`vercel/Akura-main`).

---

## 1. Ringkasan Halaman, Rute, & Arsitektur Scene V2

| Rute | File | Fungsi |
|---|---|---|
| `/` | `app/page.tsx` | **Landing Page V2 (6 Scene, `<= 350 kata`, 0% Ungu):**<br>1. `HeroScene` (`components/scenes/hero-scene.tsx`): Headline `SplitText` bertopeng, 1 saklar interaktif `"WiFi"`, struk thermal bergerigi keluar saat scroll.<br>2. `StoryScene` (`components/scenes/story-scene.tsx` + `motion/story-timeline.ts`): Cerita scroll 5-beat (*WiFi mati kasir jalan*, *Patungan*, *Tutup shift*, *Untung bersih*, *Harga grosir*) dengan `ScrollTrigger` pin di desktop (`220vh <= 300vh`), sticky di mobile tanpa pin, dan fallback statis `prefers-reduced-motion`.<br>3. `BusinessPickerScene` (`components/scenes/business-picker-scene.tsx`): 4 chip usaha (*Warkop*, *Kedai kopi*, *Grosir/kelontong*, *PC lama tanpa internet*) dengan transisi Motion `layoutId` & `AnimatePresence`.<br>4. `PricingScene` (`components/scenes/pricing-scene.tsx`): 3 tiket nota bergerigi (`Free`, `Pro`, `Lisensi`) + segmented control periode Pro + counter harga.<br>5. `DownloadWaitlistScene` (`components/scenes/download-waitlist-scene.tsx`): Unduh APK langsung + 3 langkah instal 3-kata + form waitlist ringkas 2-field wajib + chip paket.<br>6. `FaqFooterScene` (`components/scenes/faq-footer-scene.tsx`): 5 pertanyaan FAQ tertutup default + slot `"Orang di balik produk"` (`enabled: false`) + footer minimal. |
| `/harga` | `app/harga/page.tsx` | Halaman perbandingan harga lengkap: 3 tiket paket, kebijakan perlindungan downgrade 7 hari, **tabel matriks perbandingan 15 baris (`#perbandingan`)**, 4 blok jaminan, **rincian penuh Token AI (`#token-ai`)**, form waitlist, dan **8 FAQ lengkap (`#faq`)**. |
| `/lisensi` | `app/lisensi/page.tsx` | Halaman khusus **AKURA Lisensi (Sekali Bayar, Versi Beku Offline)**: simulator interaktif `Device Code` (`AKR-DEV-XXXX-XXXX`) -> `Activation Code` (`AKR1...`), tabel Dapat vs Tidak Dapat, form Early-Bird, dan **FAQ Lisensi (`#faq`)**. |
| `/rilis` & `/changelog` | `app/rilis/page.tsx`, `app/changelog/page.tsx` | Halaman catatan rilis `v1.0.14` dalam bahasa pemilik usaha (tanpa detail internal keamanan/linter). |
| `/privacy` & `/terms` | `app/privacy/page.tsx`, `app/terms/page.tsx` | Kebijakan Privasi & Ketentuan Layanan (penyimpanan lokal, file `.akura`, Google Drive pribadi, aturan Pro prabayar & Lisensi versi beku). |
| `/api/waitlist` | `app/api/waitlist/route.ts` | Endpoint penyimpanan daftar tunggu dengan validasi Zod, *honeypot* anti-spam, penyimpanan lokal JSONL (`data/waitlist.jsonl`), webhook opsional, dan generator tautan WhatsApp. |

---

## 2. Daftar Aset Asli yang Perlu Anda Sediakan Nanti (Bagian 4.3 & 4.4)

Saat ini seluruh tampilan layar aplikasi di website dirender menggunakan **komponen HTML/CSS yang setia pada kode UI Flutter asli** (tanpa string `TODO` atau `placeholder` di UI). Ketika Anda sudah mengambil tangkapan layar atau rekaman video dari perangkat fisik, Anda cukup menaruh filenya di `public/screenshots/` dan mengopernya ke komponen `<DeviceMedia>`:

### 2.1 Daftar Tangkapan Layar / Video Loop Aplikasi (`public/screenshots/`)

| Slot Visual | Nama File yang Disarankan | Layar Aplikasi Flutter yang Diambil | Rasio & Ukuran Rekomendasi | Format |
|---|---|---|---|---|
| **1. Hero POS (Offline & Struk)** | `public/screenshots/hero-pos-offline.webp` *(atau `.webm`)* | Layar Kasir (`HomeScreen`) saat indikator `PosHeader` berstatus `Offline` dan transaksi tunai berhasil dicatat | **9 : 19.5** (`1080 × 2340 px`, potret HP Android) | `.webp` / `.png` atau video loop `.webm` (4–6 dtk, tanpa suara, `<= 800 KB`) |
| **2. Cerita Beat 1 — Kasir Offline** | `public/screenshots/beat-1-offline.webp` | Keranjang kasir menerima pesanan warkop saat koneksi WiFi perangkat dimatikan | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **3. Cerita Beat 2 — Split Bill Patungan** | `public/screenshots/beat-2-split-bill.webp` | Layar `SplitBillScreen` menampilkan tagihan meja dibagi 3 orang (Tunai & QRIS Statis) | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **4. Cerita Beat 3 — Tutup Shift & Laci** | `public/screenshots/beat-3-close-shift.webp` | Sheet `_CloseShiftSheet` pada `ShiftScreen` dengan perbandingan Kas Sistem vs Kas Fisik (`Selisih Rp0 / PAS`) | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **5. Cerita Beat 4 — Laporan Laba-Rugi & HPP** | `public/screenshots/beat-4-profit-loss.webp` | Layar `ReportScreen` menampilkan Omzet, potongan Modal Bahan (HPP), Pengeluaran, dan Untung Bersih | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **6. Cerita Beat 5 — Harga Grosir Bertingkat** | `public/screenshots/beat-5-wholesale-tier.webp` | Baris produk di keranjang kasir saat jumlah beli mencapai `>= 5 pcs` dan harga satuan otomatis turun dari `Rp18.000` ke `Rp16.000` | **9 : 19.5** (`1080 × 2340 px`) | `.webp` / `.png` |
| **7. Halaman `/lisensi` — POS Desktop 2-Panel** | `public/screenshots/license-desktop-pos.webp` | Tampilan `ResponsiveTwoPane` di laptop/PC Windows + dialog `Device Code` (`AKR-DEV-XXXX-XXXX`) | **16 : 10** (`1600 × 1000 px`, lanskap desktop) | `.webp` / `.png` |

### 2.2 Slot Sentuhan Manusia: "Orang di Balik Produk" (Bagian 4.4)
Di **`config/brand.ts`**, sudah disiapkan objek `founderStory` dengan `enabled: false`:
```ts
founderStory: {
  enabled: false, // Ubah ke true setelah diisi
  photoSrc: '/founder.webp', // Foto asli ukuran 400x400 px (rasio 1:1)
  nameRole: 'Nama Anda — Pembuat AKURA POS',
  sentence1: {
    id: 'Kalimat pertama asli Anda di sini.',
    en: 'Your first authentic sentence here.',
  },
  sentence2: {
    id: 'Kalimat kedua asli Anda di sini.',
    en: 'Your second authentic sentence here.',
  },
}
```

### 2.3 Data Administratif & Rilis Final di `config/brand.ts`
1. **Hash Checksum SHA-256 APK (`brandConfig.download.sha256Checksum`):** Isi dengan string SHA-256 saat file `akura.apk` rilis produksi final diunggah.
2. **Nama Badan Usaha Resmi (`brandConfig.legal.entityNamePlaceholder`):** Perbarui dengan nama PT/CV dan alamat resmi sebelum membuka penagihan komersial penuh.

---

## 3. Panduan Operasional Cepat

- **Mengubah Angka Harga / Periode Sorotan / Status Paket:** Edit **`content/pricing.ts`**. Seluruh perhitungan *"Setara per bulan"* dan *"Hemat X%"* dihitung otomatis.
- **Menjalankan Verifikasi Kualitas & Diet Kata:**
  - `npm test` — menjalankan `scripts/verify-i18n.ts` serta 19 unit test otomatis (termasuk gate **total kata landing `<= 350 kata`**, judul `<= 8 kata` tanpa titik, 0 kata terlarang AI, 0 warna ungu di `globals.css`, dan rasio kontras WCAG AA).
  - `npm run build` — gagal otomatis bila ada key terjemahan ID/EN yang hilang atau tipe TypeScript tidak valid.
