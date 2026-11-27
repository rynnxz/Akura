# 05 - Diagnosis Redesign V2 AKURA POS (`05-v2-diagnosis.md`)

Dokumen ini merangkum hasil audit visual berbasis **tangkapan layar nyata (`docs/redesign/v1-screenshots/`)** pada build V1 (`http://localhost:3000`) di viewport mobile (`390×844`) dan desktop (`1440×900`), pengukuran jumlah kata DOM per section, inventarisasi pola *"AI tells"* yang masih tersisa, analisis catatan teknis PDF/browser, serta peta pemangkasan dan pemindahan konten menuju V2.

---

## 1. Bukti Screenshot Build V1 (`docs/redesign/v1-screenshots/`)

Seluruh halaman build sekarang telah dijalankan dan diambil tangkapan layarnya di `390px` dan `1440px`:

| Halaman | Screenshot Desktop (`1440×900`) | Screenshot Mobile (`390×844`) | Tinggi Scroll Desktop | Tinggi Scroll Mobile (`Layar 844px`) |
|---|---|---|---:|---:|
| **Landing (`/`)** | `home-1440-hero.png`, `home-1440-problems.png`, `home-1440-features.png`, `home-1440-segments.png`, `home-1440-pricing.png`, `home-1440-table.png`, `home-1440-download.png`, `home-1440-faq.png`, `home-1440-footer.png`, `home-1440-full.png` | `home-390-hero.png`, `home-390-problems.png`, `home-390-features.png`, `home-390-pricing.png`, `home-390-download.png`, `home-390-faq.png`, `home-390-footer.png`, `home-390-full.png` | **`12.075 px`** (`13,4 layar`) | **`22.946 px`** (**`27,2 layar` / ±18 hal. A4**) |
| **Harga (`/harga`)** | `harga-1440.png` | `harga-390.png` | `6.235 px` (`6,9 layar`) | `10.868 px` (`12,9 layar`) |
| **Lisensi (`/lisensi`)** | `lisensi-1440.png` | `lisensi-390.png` | `3.670 px` (`4,1 layar`) | `5.872 px` (`7,0 layar`) |
| **Rilis (`/rilis`)** | `rilis-1440.png` | `rilis-390.png` | `1.889 px` (`2,1 layar`) | `3.003 px` (`3,6 layar`) |

---

## 2. Hitungan Kata & Panjang Scroll per Section di Landing (`/`)

Pengukuran langsung dari `innerText` DOM yang ter-render di `http://localhost:3000/` (bahasa Indonesia default):

| Urutan | Elemen / Section | ID | Jumlah Kata Terlihat (`innerText`) | Tinggi Desktop (`1440px`) | Estimasi Tinggi Mobile (`390px`) | Masalah Utama dibanding Aturan Content Diet V2 |
|---:|---|---|---:|---:|---:|---|
| 0 | Header Navigasi | `<header>` | **20 kata** | `65 px` | `64 px` | 7 tautan + toggle bahasa + toggle tema + CTA membuat baris navigasi **melipat jadi 2 baris** di `1440px` (`home-1440-hero.png`). |
| 1 | Hero + Simulator Struk 3-Tab | `#top` | **189 kata** | `912 px` | `~1.780 px` | Paragraf subjudul 34 kata (4 baris), 3 item daftar centang, catatan prototype, ditambah simulator dengan 3 tab, 4 produk lengkap, kotak hint, dan rincian HPP. |
| 2 | Masalah Pedagang (3 Kasus) | `#masalah` | **248 kata** | `1.046 px` | `~1.850 px` | 3 kartu besar (`KASUS #01` s/d `KASUS #03`), masing-masing berisi bagian "Masalah di lapangan" + "Jawaban di aplikasi" yang isinya **100% tumpang tindih** dengan section Fitur di bawahnya. |
| 3 | Fitur Unggulan (6 Blok) + Pratinjau Layar | `#fitur` | **671 kata** | `2.186 px` | `~4.420 px` | **Penyumbang teks terbesar ke-2.** 6 kartu fitur penuh paragraf + bullet centang + kotak "Catatan jujur", ditambah panel pratinjau 3-tab yang menampilkan teks literal `[TODO: Ganti dengan tangkapan layar foto perangkat fisik asli di warung.]`. |
| 4 | Segmen Usaha (`S1`–`S4`) | `#untuk-siapa` | **432 kata** | `1.335 px` | `~2.580 px` | 4 kartu panjang berlabel kode internal `SEGMEN S1` s/d `SEGMEN S4`, masing-masing dengan kotak kondisi perangkat, 2 bullet masalah, rekomendasi, paragraf alasan, dan tombol. |
| 5 | Asisten Bisnis & Token AI | `#token-ai` | **232 kata** | `866 px` | `~1.820 px` | 3 badge kuota + 4 kartu kemampuan AI + kartu besar berisi 3 paket harga isi ulang Token AI (seharusnya hidup di `/harga#token-ai`). |
| 6 | Harga, 4 Blok Jaminan & Tabel 15 Baris | `#harga` | **898 kata** | `2.631 px` | `~5.540 px` | **Penyumbang teks terbesar ke-1.** Kartu Free punya 8 bullet, Pro 8 bullet, Lisensi 8 bullet (5 Dapat + 3 Tidak Dapat), diikuti 4 kartu "Jaminan Kepercayaan Pedagang" (145 kata) dan tabel matriks 15 baris (260 kata). |
| 7 | Download APK & Form Waitlist | `#download` | **262 kata** | `974 px` | `~1.880 px` | Kartu APK panjang + kartu pengantar Windows + form waitlist dengan 5 field terlihat sekaligus. |
| 8 | FAQ (8 Pertanyaan) | `#faq` | **153 kata** *(pertanyaan#1 terbuka)* / **~540 kata** *(bila semua dibuka)* | `1.011 px` | `~1.540 px` | 8 pertanyaan dengan jawaban paragraf panjang (4–5 baris per jawaban), pertanyaan pertama terbuka secara default. |
| 9 | CTA Penutup | `#kontak` | **55 kata** | `542 px` | `~540 px` | Mengulang kembali pesan dan tombol download yang sudah ada di section `#download` tepat di atasnya. |
| 10 | Footer | `<footer>` | **75 kata** | `508 px` | `~933 px` | 3 kolom dengan deskripsi panjang, kotak metadata versi, dan label tautan yang mencantumkan path URL mentah (`(/harga)`, `(/lisensi)`, `(/rilis)`). |
| — | **TOTAL LANDING (`/`)** | — | **`3.225 kata`** *(2.812 kata di luar tabel & FAQ)* | **`12.075 px`** (`13,4 layar`) | **`22.946 px`** (`27,2 layar`) | **8×–9× di atas batas V2 (`<= 350 kata`)** dan **3,4× di atas batas panjang scroll mobile (`<= 8 layar`)**. |

---

## 3. Daftar "AI Tells" yang Ditemukan (Visual, Struktur, & Copy)

Berdasarkan pemeriksaan langsung pada `home-1440-*.png` dan `home-390-*.png`:

### 3.1 Tanda Tangan Visual & Struktural AI
1. **Eyebrow Monospace Kapital Berwarna Ungu di Setiap Section (9 kali berturut-turut):**
   - `AKURA POS • V1.0.14` (`components/akura/hero.tsx:70`)
   - `REALITA DI MEJA KASIR` (`components/akura/merchant-problems.tsx:14`)
   - `FITUR UNGGULAN TERVERIFIKASI` (`components/akura/features.tsx:22`)
   - `COCOK UNTUK SIAPA` (`components/akura/target-segments.tsx:19`)
   - `ASISTEN BISNIS & TOKEN AI` (`components/akura/ai-assistant.tsx:19`)
   - `HARGA & PERBANDINGAN JUJUR` (`components/akura/pricing.tsx:55`)
   - `UNDUH & DAFTAR TUNGGU` (`components/akura/download.tsx:20`)
   - `PERTANYAAN JUJUR (FAQ)` (`components/akura/faq.tsx:23`)
   - `MULAI DARI YANG GRATIS` (`components/akura/final-cta.tsx:18`)
2. **Penomoran Buatan & Kode Strategi Internal Bocor ke UI:**
   - `KASUS #01`, `KASUS #02`, `KASUS #03` (`content/features.ts:103,127,151`)
   - `FITUR 01 • Pembeda Utama`, `FITUR 02 • Pembeda Utama`, `FITUR 03` s/d `FITUR 06` (`content/features.ts:178-327`)
   - `SEGMEN S1`, `SEGMEN S2`, `SEGMEN S3`, `SEGMEN S4` (`content/features.ts:365,396,427,458`) — kode internal dokumen STP (`S1`–`S4`) tidak pernah dipakai oleh pemilik warung.
3. **Kartu-dalam-Kartu (*Card-in-Card*) Bertepi Tipis & Sudut Bulat Seragam (`rounded-xl`):**
   - Di `home-1440-hero.png`: Kartu simulator kanan memiliki 5 kotak berbingkai di dalamnya (kotak toggle WiFi, kotak hint ungu muda, baris item dengan kotak counter, kotak Estimasi HPP).
   - Di `home-1440-features.png`: Kartu fitur `rounded-xl` membungkus kotak `Catatan jujur` berbingkai `rounded-lg`, dan panel pratinjau aplikasi membungkus kartu katalog yang di dalamnya membungkus 6 kartu produk kecil lagi (3 lapis kartu!).
   - Di `home-1440-segments.png`: 4 kartu segmen `rounded-xl` masing-masing membungkus kotak `Kondisi perangkat & sinyal:`.
   - Di `home-1440-pricing.png`: Kartu Lisensi membungkus kotak berbingkai `Batasan Versi Beku (Tidak Termasuk):`.
4. **Hujan Daftar Centang (`<Check />`) & Lencana/Pil Kecil:**
   - Terdapat **46 ikon centang ungu/hijau** di sepanjang halaman utama (3 di Hero, 15 di Fitur, 8 di Segmen, 3 di Token AI, 19 di Harga).
5. **Aksen Ungu (`#6D28D9` / `#EDE9FE`) yang Masih Mendominasi:**
   - Meskipun glow neon gelap sudah dihapus di V1, penggunaan warna ungu pada setiap tombol primer, eyebrow, kotak centang, border kartu unggulan (`border-primary/40`), dan tab aktif masih memberi kesan template SaaS AI modern, bukan suasana meja kasir/nota warung.
6. **Ritme Section Identik & Monoton:**
   - Seluruh 9 section mengikuti cetakan yang sama persis: *Eyebrow ungu rata kiri -> Heading tebal dengan titik di akhir -> Paragraf abu-abu -> Grid kartu putih berbingkai tipis di atas latar krem*. Tidak ada perubahan skala ekstrem, tidak ada komposisi asimetris yang berani, dan tidak ada momen gerak (*motion storytelling*).
7. **Teks `[TODO: ...]` Tampil Mentah di Layar Pengunjung:**
   - Pada `components/akura/features.tsx:142-144` (terlihat jelas berwarna oranye di screenshot): `[TODO: Ganti dengan tangkapan layar foto perangkat fisik asli di warung.]`.

### 3.2 Copywriting yang Menjelaskan Dirinya Sendiri ("Meta-Honesty" & Pola Kalimat AI)
1. **Kalimat Meta yang Mengumumkan Kejujuran / Niat Tim:**
   - *"Dirancang dari masalah harian penjaga warkop, kedai kopi, dan toko grosir, bukan dari asumsi kantor startup."* (`site.id.ts:56` — juga melanggar pola *"Bukan X, tapi Y"*).
   - *"FITUR UNGGULAN TERVERIFIKASI"* (`site.id.ts:61`) & *"Enam fungsi inti yang benar-benar sudah ada di aplikasi saat ini."* (`site.id.ts:62`).
   - *"Kami hanya memajang fitur yang sudah dibangun dan teruji di kode aplikasi. Tidak ada klaim fitur masa depan yang disamarkan."* (`site.id.ts:63`).
   - *"Catatan jujur: Hasil hitung HPP..."* & *"Catatan jujur: Pencetakan struk..."* (`content/features.ts:321,356`).
   - *"HARGA & PERBANDINGAN JUJUR"* (`site.id.ts:92`), *"Jaminan Kepercayaan Pedagang"* (`site.id.ts:113`), *"Kami menuliskan dengan terang apa yang termasuk dan apa yang tidak termasuk di setiap paket."* (`site.id.ts:115`).
   - *"PERTANYAAN JUJUR (FAQ)"* (`site.id.ts:173`) & *"Tanpa bahasa marketing yang ditutupi. Semua batasan paket dan status fitur kami jelaskan apa adanya."* (`site.id.ts:175`).
2. **Judul Section Berakhir dengan Tanda Titik (`.`) dan Terlalu Panjang (> 8 Kata):**
   - *"Tiga kejadian yang bikin antrean kasir macet, dan cara kami membereskannya."* (11 kata + titik).
   - *"Enam fungsi inti yang benar-benar sudah ada di aplikasi saat ini."* (11 kata + titik).
   - *"Pilih skema yang pas dengan kondisi sinyal dan perangkat di toko Anda."* (12 kata + titik).
   - *"Tanya AI saat butuh analisis cepat. Bayar eceran, tanpa wajib langganan."* (11 kata + 2 kalimat + titik).
   - *"Mulai gratis selamanya, langganan murah, atau beli sekali untuk selamanya."* (10 kata + tiga serangkai + titik).
   - *"Unduh APK Android sekarang, atau amankan kuota Pro & Lisensi Windows."* (11 kata + titik).
   - *"Hal-hal penting yang wajib Anda ketahui sebelum memakai atau membeli."* (10 kata + titik).
   - *"Coba dulu di meja kasir Anda hari ini. Gratis, tanpa kartu, tanpa batas waktu."* (14 kata + titik).

---

## 4. Pemeriksaan Catatan Teknis (Bagian 1.4)

1. **Kontras & State Tombol Primer ("Download Gratis APK"):**
   - **Kondisi di Browser Asli (`home-1440-hero.png`, `home-390-hero.png`):** Di browser aktif, tombol primer memiliki latar `--primary` (`#6D28D9`) dan teks `--primary-foreground` (`#FFFFFF`) dengan rasio kontras **7.10 : 1** (lulus WCAG AAA).
   - **Mengapa Tampak Abu-Abu Tanpa Latar di PDF:** Saat halaman dicetak ke PDF dengan pengaturan default browser (*Background graphics* tidak dicentang), browser menghapus `background-color` tombol sementara tombol tersebut tidak memiliki `border` tegas maupun properti CSS `print-color-adjust: exact; -webkit-print-color-adjust: exact;`.
   - **Perbaikan di V2:** Selain mengganti warna aksen primer ke warna tinta meja kasir yang kontras tinggi (lolos WCAG AA di semua state: default, hover, active, focus-visible, disabled), kita menambahkan border tinta tegas (`2px solid`) + bayangan cetak (`hard offset shadow`) + `print-color-adjust: exact` sehingga tombol primer tetap terlihat jelas baik di layar maupun saat dicetak ke PDF.
2. **Perilaku Header Sticky (Tampil di Tengah Halaman pada PDF & Melipat 2 Baris di Desktop):**
   - **Mengapa Muncul di Tengah Halaman PDF:** Elemen `<header class="sticky top-0 z-50">` ketika dirender oleh mesin cetak PDF multi-halaman akan terjebak pada posisi *viewport frame* saat halaman dipotong. Pada V2, kita menambahkan `@media print { header { position: static !important; } }` dan di layar aktif menerapkan perilaku **sembunyi saat scroll turun, muncul saat scroll naik** dengan hanya **3 tautan** (`Harga`, `Lisensi`, `Rilis`) + toggle bahasa + CTA kecil agar tidak pernah melipat jadi 2 baris.

---

## 5. Matriks Pemangkasan & Pemindahan Konten (Bagian 2)

Target keras V2: **Total kata terlihat di landing `/` <= 350 kata** (di luar isi FAQ yang tertutup default), panjang scroll **<= 8 layar di mobile (`390×844`)** dan **<= 6 layar di desktop** (di luar ruang pin cerita `<= 300vh`).

### 5.1 Konten yang Dipindahkan dari Landing (`/`) ke Halaman Pendamping

| Konten di Landing V1 | Jumlah Kata di V1 | Dipindahkan ke | Status di Halaman Tujuan |
|---|---:|---|---|
| **Tabel Perbandingan Fitur Lengkap (15 baris × 4 kolom)** | `260 kata` | **`/harga`** (`#perbandingan`) | Sudah ada di `/harga`, ditautkan dari landing lewat 1 tautan singkat *"Bandingkan lengkap →"*. |
| **Penjelasan detail periode Pro, kebijakan masa tenggang 7 hari & aturan downgrade aman** | `195 kata` | **`/harga`** (`#jaminan`) | Sudah ada di `/harga`; di landing cukup diringkas menjadi **1 baris jaminan** di bawah kartu harga: *"Prabayar • Tanpa kartu • Kasir tidak pernah dikunci"*. |
| **Bagian penuh Token AI (4 kartu fitur AI + 3 kartu paket harga Rp15rb/Rp29rb/Rp59rb)** | `232 kata` | **`/harga#token-ai`** | Sudah ada di `/harga`; di landing cukup **1 baris tautan** di bawah harga: *"Tanya AI, isi ulang mulai Rp15.000 →"*. |
| **Rincian panjang "Yang Anda Dapat (5 poin) vs Tidak Dapat (3 poin)" Lisensi, penjelasan versi beku LTS, harga perangkat ke-2 Rp199.000** | `185 kata` | **`/lisensi`** | Sudah lengkap di `/lisensi` (beserta simulator `Device Code` -> `Activation Code`); di kartu Lisensi landing cukup **<= 4 bullet inti** (termasuk batasan versi beku secara jujur & ringkas). |
| **Pertanyaan FAQ #6, #7, #8 & FAQ khusus Lisensi** | `165 kata` | **`/harga#faq`** & **`/lisensi#faq`** | Di landing hanya ditampilkan **5 pertanyaan paling krusial** (tertutup secara default, jawaban <= 2 baris). |
| **Detail catatan rilis, build number, dan batasan teknis (`printer Bluetooth ESC/POS`, `simpan resep HPP`)** | `95 kata` | **`/rilis`** | Sudah ada di `/rilis` dalam bahasa pengguna; di landing cukup chip status kecil (`Pratinjau` / `Segera`) bila relevan. |

### 5.2 Konten yang Dibuang / Dilebur di Landing (`/`)

| Elemen di Landing V1 | Jumlah Kata di V1 | Tindakan di V2 |
|---|---:|---|
| **3 Kartu "Masalah Pedagang" (`#masalah`) + 6 Kartu "Fitur Unggulan" (`#fitur`) + Panel Pratinjau `[TODO]`** | `919 kata` | **Dilebur menjadi Scene 2 (Cerita Scroll 5 Beat, ~65 kata total)**: 1 HP di tengah yang layarnya berubah mengikuti 5 beat cerita (*WiFi mati kasir jalan*, *Patungan*, *Tutup shift*, *Untung bersih*, *Harga grosir*), masing-masing dengan judul <= 6 kata + 1 kalimat <= 10 kata. |
| **4 Kartu Segmen Panjang (`SEGMEN S1`–`S4`, `#untuk-siapa`)** | `432 kata` | **Diganti Scene 3 ("Usahamu apa?", ~30 kata terlihat)**: 4 chip pilihan (*Warkop*, *Kedai kopi*, *Grosir/kelontong*, *PC lama tanpa internet*). Klik satu chip -> muncul nama paket + 1 kalimat <= 16 kata + 1 tombol. |
| **Simulator Hero 3-Tab dengan Hint Panjang & 3 Bullet Proof** | `142 kata` | **Diganti Visual HP Hero dengan 1 Interaksi Saja (~25 kata UI)**: Saklar **"WiFi"** di layar HP. Saat dimatikan, status berubah *"Offline"* tapi transaksi tetap masuk dan struk keluar dari bawah. |
| **4 Kartu "Jaminan Kepercayaan Pedagang"** | `145 kata` | **Diganti 1 baris ringkas (7 kata)**: *"Prabayar • Tanpa kartu • Kasir tidak pernah dikunci"*. |
| **Section ke-9 CTA Penutup (`#kontak`) yang duplikat dengan `#download`** | `55 kata` | **Dihapus.** Ajakan *"Coba di kasirmu hari ini"* langsung menjadi judul **Scene 5 (Download + Daftar Tunggu)**. |
| **Seluruh 9 Eyebrow Mono-Caps, kode `KASUS #01`/`FITUR 01`/`SEGMEN S1`, dan kalimat meta tentang kejujuran** | `118 kata` | **Dihapus 100%.** |
