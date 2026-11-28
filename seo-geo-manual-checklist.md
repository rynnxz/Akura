# Checklist Manual SEO + GEO: `www.akura.my.id`

Hal-hal di bawah ini **tidak bisa dijalankan otomatis oleh agen** karena membutuhkan akses akun pemilik domain, verifikasi pihak ketiga, atau pengumpulan data nyata di lapangan. Kerjakan secara bertahap setelah perubahan kode di-deploy ke produksi Vercel.

---

## 1. Daftarkan & Verifikasi Search Console (Hari 1 Setelah Deploy)

### A. Google Search Console (GSC)
1. Buka [Google Search Console](https://search.google.com/search-console) dan tambah properti tipe **Domain** untuk `akura.my.id` (mencakup `www.akura.my.id` dan apex).
2. Verifikasi kepemilikan domain dengan menambahkan record TXT di DNS registrar/Vercel DNS.
3. Setelah terverifikasi, buka menu **Sitemaps** dan submit URL: `https://www.akura.my.id/sitemap.xml`.
4. Buka **URL Inspection** lalu klik **Request Indexing** untuk halaman prioritas:
   - `https://www.akura.my.id/`
   - `https://www.akura.my.id/fitur`
   - `https://www.akura.my.id/harga`
   - `https://www.akura.my.id/lisensi`
   - `https://www.akura.my.id/download`
   - `https://www.akura.my.id/bandingkan`
   - `https://www.akura.my.id/faq`
   - `https://www.akura.my.id/untuk/warung-kelontong`
   - `https://www.akura.my.id/untuk/warkop`
5. Pastikan domain `www.akura.my.id` diset sebagai domain utama (Production) di Vercel dan `akura.my.id` melakukan redirect permanen `akura.my.id -> https://www.akura.my.id` di produksi.

### B. Bing Webmaster Tools (Penting untuk ChatGPT Search & Copilot)
1. Buka [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Pilih opsi **Import from Google Search Console** (paling cepat) atau verifikasi DNS manual.
3. Submit sitemap `https://www.akura.my.id/sitemap.xml`.
4. Bing merupakan salah satu sumber indeks pencarian web utama untuk ChatGPT Search dan Microsoft Copilot, sehingga langkah ini berdampak langsung pada keterkutipan GEO.

### C. Validasi Rich Results & Social Preview Online
1. Uji halaman `/`, `/harga`, `/faq`, dan salah satu artikel `/blog/...` di [Google Rich Results Test](https://search.google.com/test/rich-results) untuk memastikan `SoftwareApplication`, `FAQPage`, `BreadcrumbList`, dan `BlogPosting` terbaca tanpa error.
2. Uji tautan `https://www.akura.my.id/`, `/harga`, `/fitur`, dan `/download` dengan mengirimkannya ke chat pribadi WhatsApp atau melalui [OpenGraph Preview](https://www.opengraph.xyz/) untuk memastikan gambar OG 1200x630 dan judul unik tiap halaman tampil bersih.

---

## 2. Lengkapi Daftar `TODO(user)` di Kode Sumber

Item berikut sengaja dibiarkan `null`/placeholder agar tidak ada data karangan:

- [ ] **Profil LinkedIn & GitHub (`config/brand.ts`):** Isi `brandConfig.contact.linkedinUrl` dan `brandConfig.contact.githubUrl` setelah halaman organisasi resmi dibuat. Nilai non-null otomatis masuk ke `sameAs` pada JSON-LD `Organization` dan tautan Footer.
- [ ] **Checksum SHA-256 APK (`config/brand.ts`):** Isi `brandConfig.download.sha256Checksum` dari hasil `sha256sum akura.apk` setiap kali merilis build APK produksi agar pengguna bisa memverifikasi keaslian berkas APK di `/download`.
- [ ] **Nama Badan Usaha Resmi (`config/brand.ts`):** Perbarui `brandConfig.legal.entityNamePlaceholder` (nama PT/CV & alamat surat-menyurat) sebelum penagihan komersial Pro/Lisensi dibuka.
- [ ] **Cerita Pembuat / Founder (`config/brand.ts`):** Opsional, isi `brandConfig.founderStory` (`enabled: true`, foto nyata, nama/peran, dan 2 kalimat singkat) untuk memperkuat sinyal E-E-A-T manusia nyata di balik produk.
- [ ] **Tinjau Kebijakan AI Crawler (`lib/site-config.ts`):** Saat ini `AI_CRAWLER_POLICY` disetel ke `'allow-search-and-training'` (maksimal peluang dikutip AI search & pelatihan model). Jika nanti ingin hanya mengizinkan crawler pencarian (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) dan memblokir pelatihan (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`), cukup ubah satu baris itu menjadi `'allow-search-only'`.
- [ ] **Bersihkan aset template lama (opsional):** `public/icon.svg` masih berisi logo template bawaan Vercel v0 (sudah tidak direferensikan di metadata) dan `public/placeholder*` tidak dipakai di halaman publik; aman dihapus setelah dicek ulang tidak direferensikan skrip eksternal.

---

## 3. Aktifkan Pemantauan Analitik & Kecepatan

1. **Vercel Analytics:** Paket `@vercel/analytics` sudah terpasang di `app/layout.tsx` (aktif otomatis saat `process.env.VERCEL === '1'`). Aktifkan tab **Analytics** di dashboard proyek Vercel agar kunjungan dan event `track()` (`apk_download`, `waitlist_submit`, `plan_select`, `whatsapp_click`) terekam.
2. **Vercel Speed Insights (disarankan):** Aktifkan **Speed Insights** di dashboard Vercel (dan pasang `@vercel/speed-insights` jika ingin melihat data lapangan LCP/INP/CLS pengguna HP Android Indonesia secara nyata).
3. **Google Analytics 4 (opsional):** Jika ingin melihat corong konversi dari pencarian organik Google per kata kunci/halaman blog ke klik tombol Download APK, tambahkan GA4 lewat `next/script` (`strategy="afterInteractive"`) agar tidak menambah TBT.

---

## 4. Bangun Sinyal Luar & Otoritas Entitas (Off-Page SEO + GEO)

Mesin AI (ChatGPT, Gemini, Perplexity, Claude) cenderung mengutip produk yang disebut secara konsisten di banyak sumber tepercaya di luar situsnya sendiri:

- [ ] **Seragamkan profil resmi:** Buat/rapikan akun Instagram (`@pakeakura`), LinkedIn Page, dan GitHub Organization memakai nama, deskripsi singkat 1 kalimat, dan tautan `https://www.akura.my.id` yang identik.
- [ ] **Backlink kampus & komunitas wirausaha:** Daftarkan profil usaha/produk AKURA di situs program kewirausahaan kampus (PWBI, inkubator bisnis, HIMA, UKM kewirausahaan) atau berita kegiatan mahasiswa dengan tautan balik ke `https://www.akura.my.id`.
- [ ] **Komunitas UMKM & direktori produk:** Bagikan panduan bermanfaat (bukan spam promosi) di grup Facebook/Telegram/WhatsApp pemilik warung kelontong, warkop, dan UMKM Indonesia; submit ke direktori SaaS/produk Indonesia serta Product Hunt / Indie Hackers / komunitas developer Indonesia.
- [ ] **Artikel tamu / media lokal:** Tawarkan tulisan edukasi praktis (mis. cara hitung HPP warung atau tips kasir saat WiFi mati) ke blog UMKM, media kampus, atau kanal Medium/Substack dengan atribusi ke `www.akura.my.id`.

---

## 5. Kumpulkan Testimoni & Studi Kasus Asli (Bukti Nyata)

- [ ] Ajak 3-5 pemilik warung kelontong, warkop, atau booth kampus yang benar-benar memakai AKURA POS minimal 2 minggu.
- [ ] Minta izin tertulis menampilkan: nama pemilik/warung, kota, foto nyata di meja kasir, dan 1-2 kalimat pengalaman konkret (bukan pujian generik).
- [ ] Buat studi kasus singkat di `/blog` (mis. "Cara Warkop X di [Kota] Memakai Kasir Offline untuk Tutup Shift") dan aktifkan slot testimoni nyata di situs.
- [ ] **Jangan** memasang `aggregateRating` di JSON-LD sampai ada ulasan publik yang benar-benar bisa diverifikasi (misalnya rating nyata di Google Play Store atau ulasan pelanggan asli yang tampil di halaman).

---

## 6. Persiapan Saat Masuk Google Play Store (ASO)

Begitu AKURA POS terbit di Google Play Store:
1. Perbarui `brandConfig.download.playStoreStatus` menjadi `'available'` dan tambahkan `playStoreUrl` di `config/brand.ts`.
2. Tambahkan link Google Play Store ke `installUrl` / `sameAs` di `buildSoftwareApplicationSchema()` (`lib/seo.ts`), `/download`, dan `public/llms.txt`.
3. Optimasi halaman Play Store (ASO):
   - Judul aplikasi: `AKURA POS: Kasir Offline UMKM` (<= 30 karakter).
   - Deskripsi singkat: sebut kata kunci utama ("Kasir offline warung, warkop, barcode, stok, laba-rugi tanpa internet").
   - Screenshot vertikal HP nyata dengan teks besar terbaca di layar kecil (kasir offline, scan barcode, Split Bill, laporan laba-rugi).
4. Setelah terkumpul ulasan asli dari pengguna di Play Store, baru pertimbangkan menampilkan kutipan ulasan terverifikasi.

---

## 7. Rutinitas Pemantauan Bulanan (15-30 Menit / Bulan)

1. **Google Search Console:**
   - Cek laporan **Pages (Indexing)**: pastikan 20 URL di `sitemap.xml` berstatus *Indexed* tanpa error 4xx/5xx atau duplicate canonical.
   - Cek **Performance -> Queries**: catat kata kunci yang sudah muncul di posisi 8-20 (halaman 1 bawah / halaman 2), lalu perkuat artikel atau tambah subbagian FAQ yang menjawab kueri itu.
2. **Cek Kutipan AI Search (GEO):**
   - Uji 5 pertanyaan berikut secara berkala di ChatGPT (Search), Gemini, Perplexity, dan Google AI Overviews:
     1. *"Rekomendasi aplikasi kasir offline gratis untuk warung kelontong Android"*
     2. *"Aplikasi kasir tanpa internet yang bisa backup ke Google Drive pribadi"*
     3. *"Aplikasi kasir warkop yang ada fitur split bill patungan"*
     4. *"Aplikasi kasir UMKM lisensi sekali bayar tanpa langganan bulanan"*
     5. *"Apa itu AKURA POS?"*
   - Catat apakah `AKURA POS` atau `akura.my.id` mulai disebut, informasi apa yang dikutip, dan apakah ada detail harga/fitur yang keliru agar segera diluruskan di `llms.txt` dan halaman terkait.
3. **Kesehatan Teknis:**
   - Setiap kali memperbarui harga di `content/pricing.ts` atau merilis versi baru di `config/brand.ts`, perbarui juga `public/llms.txt` dan `public/llms-full.txt`, lalu jalankan `npm test && npm run lint && npm run build`.
