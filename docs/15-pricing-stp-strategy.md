# 15 - Strategi Pricing, STP & Model Monetisasi Terpadu AKURA POS

> **SUMBER KEBENARAN TUNGGAL HARGA & KEBIJAKAN AKURA POS** (Diperbarui: 25 November 2026 — tersinkron penuh dengan aplikasi Flutter, `firestore.rules`, dan website `akura.my.id`).
> Dokumen ini menggantikan angka harga lama pada `07-business-model-pricing.md`, `08-market-sizing.md`, `09-competitive-analysis.md`, `10-customer-validation.md`, `14-final-evaluation.md`, dan `ARSIP-USANG_AKURA_Paket_Benefit_dan_Analisis_AI_v0.2.docx`, serta menjadi acuan bagi revisi `11-financial-projection.md` dan `12-go-to-market.md`.
> Fokusnya: struktur resmi **AKURA POS Free**, **AKURA POS Pro (bulanan / 6 bulan / tahunan + trial 14 hari)**, **AKURA POS Lisensi (sekali bayar, versi beku LTS, status daftar tunggu komersial)**, dan **Token AI (20 / 50 / 120 token, aktif 12 bulan sejak pembelian terakhir)**.
> Status: **Skenario A aktif sebagai baseline**; asumsi konversi tetap divalidasi lewat wawancara 30 UMKM (dokumen 10) dan eksperimen harga di Bagian 13.

---

## 0. Ringkasan Eksekutif

**Verdict singkat: struktur 3 tier + Token AI yang kamu usulkan sudah benar arahnya, dan secara bisnis lebih sehat daripada langganan murni.** Syaratnya, Lisensi harus dirancang dengan benar supaya tidak memakan pendapatan Pro. Lima poin utama:

1. **Lisensi sekali bayar itu masuk akal, tapi harga Rp149.000 (di kode saat ini) terlalu murah.** Harga itu setara ~3 bulan Pro. Dengan asumsi LTV Pro rata-rata ±Rp900.000, Lisensi di Rp149rb hanya menguntungkan jika **< 17%** pembelinya sebenarnya akan menjadi pelanggan Pro. Di **Rp599.000**, ambang itu naik menjadi **< 66%**. Rekomendasi: **Rp599.000 reguler, Rp449.000 harga early-bird terbatas.**
2. **Lisensi harus "dipagari" (fencing)** supaya tidak mengkanibal Pro: tanpa update fitur, tanpa token AI bulanan, tanpa sinkronisasi cloud, 1 perangkat, dijual lewat kanal langsung (web/WhatsApp), bukan lewat Play Store.
3. **"App mati" sebaiknya diartikan sebagai *versi beku*, bukan app yang benar-benar berhenti berfungsi.** Lisensi tidak boleh punya masa kedaluwarsa. Saran tambahan: beri **patch kritis (bug data/keamanan) selama 12 bulan**, dan jual hanya di atas build **LTS** yang sudah bersih dari bug P0 (dokumen 13).
4. **Rencana keuangan di dokumen 11 perlu direvisi.** ARPU Rp58.000 mengandalkan tier *Business* (Rp99.000) yang fiturnya (multi-kasir, sync 7 koleksi) belum ada. Dengan Free + Pro + Lisensi saja, **ARPU Pro realistis ±Rp44.000**, sehingga titik impas bergeser dari ±500 menjadi **±650 pelanggan Pro**, atau lebih cepat jika ada penjualan Lisensi (Bagian 8).
5. **Biaya kanal pembayaran perlu dikoreksi.** Dokumen 11 mengasumsikan biaya gateway 1,5%. Jika langganan dijual **di dalam aplikasi Play Store**, kemungkinan besar berlaku biaya Google Play ±10-15%, bukan 1,5% (Bagian 9). Lisensi dan Pro yang dibayar lewat web/QRIS tidak terkena ini.

---

## 1. Konteks & Interpretasi Permintaan

Kebutuhan yang kamu sampaikan:

| Elemen | Yang kamu inginkan | Interpretasi di dokumen ini |
|---|---|---|
| **Free** | Dibatasi lebih ketat | Tier akuisisi dengan batas lebih ketat dari draf awal (40 produk), tetap cukup untuk merasakan nilai inti |
| **Pro** | Langganan bulanan, 6 bulan, tahunan; trial gratis bila memungkinkan | Tiga periode bayar + trial 14 hari tanpa kartu |
| **AKURA Lisensi** | "App mati", tidak dapat update, untuk PC/laptop lama tanpa internet | **Versi beku (perpetual)**: semua fitur lokal aktif selamanya, tanpa fitur pembaruan; fitur online tetap bisa dipakai bila perangkat sesekali terhubung |
| **Token AI** | Tetap | Add-on terpisah, berlaku di semua tier saat online |

> **Asumsi yang perlu kamu konfirmasi:** "app mati" = *tidak dapat update, tetapi tetap bisa dipakai selamanya*. Jika maksudnya app benar-benar berhenti berfungsi pada tanggal tertentu, itu sebenarnya model langganan terselubung dan akan merusak kepercayaan pedagang yang membayar di muka.

---

## 2. Diagnosis Model Harga Saat Ini

Temuan dari dokumen yang sudah ada:

| # | Temuan | Sumber | Dampak |
|---|---|---|---|
| D1 | Kode saat ini menjual **Rp149.000 sekali bayar**, sedangkan rekomendasi bisnis adalah Pro Rp49.000/bulan | Dok 09, matriks kompetitor | Dua model hidup berdampingan dan belum konsisten |
| D2 | ARPU Rp58.000 = bauran 75% Pro + 25% Business + Token AI | Dok 08 & 11 | Tanpa tier Business (belum dibangun), ARPU turun ke ±Rp44.000 |
| D3 | Biaya gateway diasumsikan 1,5% | Dok 11 | Tidak berlaku bila dijual via Play Billing |
| D4 | `canSyncTransactions/Journal = false` pada Pro; tombol sandbox bisa dipencet di produksi; paket Pro ter-reset ke `free` karena `firestore.rules` | Dok 13 (P0-03, P0-05) | **Monetisasi saat ini belum bisa dipakai di produksi**, jadi struktur harga baru harus menunggu P0-03 selesai |
| D5 | Token AI tidak dijaga saat saldo 0 | Dok 13 (P0-04) | Nilai Token AI belum terlindungi |
| D6 | WTP persona: Warkop Rp35-50rb/bln; Kedai Kopi Rp49-99rb/bln; Grosir Rp450-950rb/tahun atau sekali bayar | Dok 10 | Mendukung struktur Pro bertingkat + Lisensi |
| D7 | Pesaing terdekat: Kasir Pintar Pro Rp55.500/bln; Qasir Pro ~Rp58.250/bln; Olsera ~Rp107rb/bln | Dok 09 | Pro Rp49rb berada tepat di bawah pesaing mikro |

**Kesimpulan diagnosis:** model harga perlu disatukan dalam satu struktur yang jelas, dan jangan dibuka ke publik sebelum P0-03, P0-04, dan P0-05 selesai.

---

## 3. STP: Segmentation, Targeting, Positioning

### 3.1 Segmentasi (Segmenting)

Segmentasi dilakukan berdasarkan **perilaku & kondisi operasional**, bukan demografi semata, karena keputusan membeli POS UMKM sangat dipengaruhi koneksi internet, perangkat, dan cara mereka suka membayar.

| Dimensi | Variasi | Pengaruh pada pricing |
|---|---|---|
| **Koneksi internet** | Stabil / Putus-nyambung / Praktis tanpa internet | Menentukan Pro (cloud/AI/backup) vs Lisensi (offline penuh) |
| **Perangkat** | HP Android entry / Tablet / PC-laptop lama (Windows) | PC lama = kandidat Lisensi; HP/tablet = Pro |
| **Preferensi pembayaran** | Cicil kecil bulanan / Bayar di muka tahunan / Sekali bayar | Menentukan periode Pro vs Lisensi |
| **Jenis usaha** | Warkop, kedai kopi, rumah makan, grosir/kelontong | Fitur andalan berbeda (Split Bill vs PriceTier) |
| **Skala** | 1 kasir / 2-3 kasir / multi-outlet | Pro vs Business (fase lanjut) |
| **Literasi digital** | Rendah-menengah-tinggi | Menentukan kebutuhan onboarding & dukungan |

### 3.2 Segmen yang Terbentuk

| Kode | Segmen | Ciri utama | Persona (Dok 10) | Tier yang paling cocok |
|---|---|---|---|---|
| **S1** | Warkop & tempat nongkrong | Split Bill, selisih kas shift, sensitif harga, WiFi sering mati | Bang Hendra | **Pro bulanan / 6 bulan** |
| **S2** | Kedai kopi independen / booth | Peduli HPP, butuh laporan rapi, tablet, mau Token AI | Kak Nisa | **Pro tahunan + Token AI** |
| **S3** | Rumah makan kecil & grosir/kelontong (internet cukup) | Barcode, impor Excel, harga bertingkat, suka bayar tahunan | Pak Bambang | **Pro tahunan** atau **Lisensi** |
| **S4** | Usaha dengan **PC/laptop lama, internet minim/tidak ada** | Tidak mau langganan, ingin "beli putus", data tetap lokal | Variasi Pak Bambang | **AKURA Lisensi** |
| **S5** | Pemula, usaha sangat mikro, pencoba | Transaksi sedikit, produk <30, belum yakin | -- | **Free** |
| **S6** | Usaha 2-3 perangkat / multi-outlet | Perlu sinkronisasi & staf | -- | **Business (fase lanjut)** |

### 3.3 Targeting

| Prioritas | Segmen | Alasan | Peran bagi bisnis |
|---|---|---|---|
| **Utama (Bulan 1-4)** | **S1 + S2** | Pain point paling tajam (kas shift, split bill, HPP), pesaing Tier-1 terlalu mahal | Mesin **MRR** (pendapatan berulang) |
| **Utama kedua (Bulan 4-8)** | **S4 (Lisensi)** + **S3** | Segmen yang tidak terlayani kompetitor cloud-POS; kas di muka besar; biaya layanan hampir nol | Mesin **arus kas awal** & ekspansi grosir |
| **Pendukung** | **S5 (Free)** | Corong akuisisi, ASO, rating, dan viralitas | Pipeline konversi |
| **Ditunda** | **S6 (Business)** | Multi-kasir & sync belum dibangun (P2-02, P2-04) | Peluncuran ±Bulan 9 |
| **Tidak ditarget** | Restoran besar, jaringan korporasi, pedagang keliling | Butuh KDS/meja/multi-outlet; berhadapan langsung dengan Moka/Majoo | -- |

> **Insight penting:** S4 adalah segmen yang paling sulit dijangkau pesaing cloud-POS (Moka/Majoo/Pawoon butuh internet untuk fitur inti). Ini bukan sekadar "tier tambahan", ini **ceruk pasar tersendiri** yang cocok dengan keunggulan *offline-first* AKURA POS.

### 3.4 Positioning

**Pernyataan positioning induk** (selaras dokumen 09):

> *"Kasir offline yang tetap jalan tanpa sinyal, bisa patungan (split bill) dan harga grosir, dengan pembukuan laba-rugi otomatis dan data yang tetap milik Anda. Mulai gratis, langganan murah, atau beli sekali untuk selamanya."*

**Positioning per tier:**

| Tier | Janji utama (value proposition) | Untuk siapa | Pembeda vs pesaing |
|---|---|---|---|
| **Free** | "Coba kasir yang benar-benar jalan tanpa sinyal, gratis." | S5 | Transaksi lokal tanpa trial yang kedaluwarsa (Moka/Majoo hanya trial 14 hari) |
| **Pro** | "Kasir + laporan laba-rugi + backup + asisten AI, lebih murah dari 2 gelas kopi per minggu." | S1, S2, S3 | Lebih murah dari Kasir Pintar Pro (Rp55.500) dan punya fitur AI + Google Drive pribadi |
| **Lisensi** | "Bayar sekali, pakai selamanya, tanpa internet." | S4 (S3) | **Satu-satunya** di kelasnya dengan fitur lengkap + tanpa langganan + offline penuh |
| **Token AI** | "Konsultan bisnis di saku, bayar seperlunya." | Semua tier | Isi ulang kecil, tanpa langganan |

**Peta posisi harga vs kemandirian offline (kualitatif):**

| | Butuh internet untuk fitur inti | Offline penuh |
|---|---|---|
| **Harga tinggi (>Rp200rb/bln)** | Moka, Majoo, Pawoon | -- |
| **Harga menengah (Rp50-110rb/bln)** | Kasir Pintar Pro, Qasir Pro, Olsera | **AKURA Pro (Rp49rb)** |
| **Bayar sekali / gratis** | Aplikasi kasir bank/QRIS gratis (fitur dasar) | **AKURA Free & AKURA Lisensi** (ruang kosong) |

---

## 4. Arsitektur Harga: Struktur Final yang Direkomendasikan

### 4.1 Tabel Harga

| Paket | Harga | Setara per bulan | Penghematan vs bulanan | Catatan |
|---|---|---|---|---|
| **AKURA POS Free** | Rp0 | -- | -- | Batas ketat (4.2) |
| **AKURA POS Pro - Bulanan** | **Rp49.000** | Rp49.000 | -- | Jangkar harga; ada trial 14 hari |
| **AKURA POS Pro - 6 Bulan** | **Rp249.000** | ±Rp41.500 | **±15%** | Cocok bagi usaha yang belum siap setahun |
| **AKURA POS Pro - Tahunan** | **Rp450.000** | Rp37.500 | **±23%** | Paket yang didorong; arus kas di muka |
| **AKURA POS Lisensi** (sekali bayar, *waitlist*) | **Rp599.000** *(early-bird Rp449.000, kuota 100, 30 hari)* | -- | -- | 1 perangkat, versi beku LTS, garansi 14 hari |
| **Add-on Perangkat Lisensi** | Rp199.000 / perangkat | -- | -- | Untuk toko dengan >1 perangkat |
| **Token AI** | Rp15.000 / 20 token; Rp29.000 / 50 token; **Rp59.000 / 120 token** | Rp750 / Rp580 / ±Rp492 per token | -- | Aktif **12 bulan sejak pembelian terakhir**; offline lokal = **0 token** |
| **AKURA POS Business** *(fase lanjut)* | Rp99.000/bln atau Rp950.000/thn | -- | -- | Hanya diluncurkan setelah multi-kasir & Cloud Sync selesai (±Bulan 9) |

**Catatan Kompetitor Baru (Benchmark 25 November 2026 — SantaiScale):**
- **SantaiScale** menawarkan POS + Kalkulator HPP AI + Stok + Cashflow sekali bayar **Rp249.000 promo (normal Rp349.000)** (berbasis web). Harga **AKURA POS Lisensi** (Rp599rb reguler / Rp449rb early-bird) berada ~70–80% di atas SantaiScale.
- **Strategi Diferensiasi:** Tonjolkan keunggulan yang sulit ditiru web-POS: **100% native offline tanpa sinyal** (kasir, shift, stok, laporan PDF/Excel tetap jalan), **Split Bill 3 mode**, **Harga Grosir bertingkat otomatis**, serta **kepemilikan data penuh** via file lokal `.akura` (USB) & Google Drive pribadi. Uji sensitivitas harga terhadap SantaiScale dalam wawancara 30 UMKM.

**Mengapa angka-angka ini:**

- **Rp49.000/bulan:** di bawah Kasir Pintar (Rp55.500) dan Qasir (~Rp58.250), serta masuk rentang WTP S1 (Rp35-50rb) dan S2 (Rp49-99rb).
- **6 bulan = Rp249.000:** diskon ±15% cukup menarik tetapi tidak sebesar tahunan, sehingga tetap ada "tangga" yang mendorong naik ke tahunan.
- **Tahunan = Rp450.000:** konsisten dengan dokumen 07/11 dan menjadi harga yang paling sering ditawarkan.
- **Lisensi Rp599.000:** sedikit di bawah Qasir tahunan (Rp699.000), sekitar 1,33 kali Pro tahunan. Artinya pengguna yang punya internet dan butuh update/AI akan lebih rasional memilih Pro, sementara pengguna offline merasa "sekali bayar, selesai".

### 4.2 Matriks Fitur per Tier

| Fitur | Free | Pro | Lisensi |
|---|---|---|---|
| Transaksi kasir lokal (offline) | Tanpa batas | Tanpa batas | Tanpa batas |
| Jumlah produk | **30** | Tanpa batas (praktis 5.000) | Tanpa batas |
| Perangkat aktif | 1 | 1 (2+ di Business) | 1 (+ add-on) |
| Buka/Tutup Shift & selisih kas | Ya | Ya | Ya |
| Catat pengeluaran | Ya | Ya | Ya |
| Split Bill | **Hanya Bagi Rata** | 3 mode | 3 mode |
| Harga Grosir Bertingkat | **1 tier** | Multi-tier | Multi-tier |
| Barcode scanner fisik | Ya | Ya | Ya |
| Impor/ekspor Excel | Tidak | Hingga 5.000 produk | Hingga 5.000 produk |
| Riwayat laporan yang bisa dilihat | **30 hari terakhir** | Tanpa batas | Tanpa batas |
| Ekspor Laba-Rugi PDF/Excel | Tidak (hanya ringkasan layar) | Ya | Ya |
| Kalkulator HPP | Dasar (tidak menyimpan resep) | Penuh (+ rekomendasi harga & margin; simpan resep permanen di P2-03) | Penuh (sampai versi beku) |
| Backup lokal ke file (`.akura`, via USB) | **Ya (selalu)** | Ya | Ya |
| Backup otomatis Google Drive | Tidak | Ya | **Ya, saat online** (biaya server ±Rp0) |
| Struk | Ada footer "Dibuat dengan AKURA POS" | Bersih tanpa footer promosi *(upload logo toko fase lanjut)* | Bersih tanpa footer promosi + `"Lisensi Resmi: <Nama Toko>"` |
| Token AI | **5 token sekali** (welcome) | **10 token/bulan** *(rekomendasi)* | Beli per kebutuhan (saat online; masa aktif 12 bulan sejak pembelian terakhir) |
| Pembaruan fitur baru | Ya | Ya | **Tidak (versi beku)** |
| Patch kritis (bug data/keamanan) | Ya | Ya | **12 bulan sejak pembelian** *(rekomendasi)* |
| Sinkronisasi cloud multi-perangkat | Tidak | Tidak (Business) | Tidak |
| Dukungan | Komunitas/FAQ | WhatsApp prioritas | WhatsApp 90 hari sejak pembelian |

> **Prinsip desain pagar:** batasi **nilai tambahan dan kenyamanan**, bukan **hak dasar**. Kasir tidak boleh terkunci, dan data pengguna tidak boleh disandera. Data yang melewati batas tetap tersimpan dan terbuka kembali saat upgrade.

---

## 5. Analisis Mendalam per Tier

### 5.1 Free: Cukup untuk Mencoba, Terlalu Terbatas untuk Dipakai Selamanya

**Tujuan:** akuisisi, rating Play Store, dan konten viral, bukan pendapatan.

**Mengapa 30 produk (bukan 40):**
- Dokumen 10 (H4) sendiri menyiapkan opsi turun ke 25 jika konversi rendah.
- Menu warkop/kedai kopi riil umumnya 25-60 item, sehingga 30 produk cukup untuk mencoba tetapi hampir pasti terlewati oleh usaha yang serius.
- Rumah makan dan grosir (200-500 SKU) langsung terbentur, dan itu memang sasaran Pro/Lisensi.

**Pembatas yang disarankan (urut dari paling aman ke paling berisiko):**

| Pembatas | Risiko pada adopsi | Dorongan upgrade | Rekomendasi |
|---|---|---|---|
| Batas produk 30 | Rendah | Tinggi | **Pakai** |
| Laporan 30 hari terakhir | Rendah | Sedang-Tinggi (pemilik ingin lihat laba bulanan/tahunan) | **Pakai** |
| Ekspor PDF/Excel dikunci | Rendah | Tinggi | **Pakai** |
| Split Bill hanya Bagi Rata | Sedang (Split Bill adalah *hero feature*) | Sedang | **Pakai**, supaya demo tetap menarik |
| Impor Excel dikunci | Rendah | Tinggi (bagi S3) | **Pakai** |
| Footer branding di struk | Rendah | Rendah-Sedang; sekaligus iklan gratis | **Pakai** |
| Batas jumlah transaksi/hari | **Tinggi** (merusak keandalan & ulasan) | -- | **Jangan** |
| Menyandera data lama | **Sangat tinggi** (merusak kepercayaan) | -- | **Jangan** |

**Catatan etika & kepercayaan:** aplikasi kasir dipakai saat jam ramai. Pembatasan yang memutus transaksi di tengah antrean akan memicu ulasan bintang 1. Pembatasan harus bersifat "tidak bisa menambah/mengakses fitur", bukan "kasir berhenti".

### 5.2 Pro: Inti Pendapatan Berulang

**Struktur periode:**

```
Bulanan (Rp49rb)  ->  6 Bulan (Rp249rb)  ->  Tahunan (Rp450rb)
  fleksibel            tangga tengah           paling hemat, kas di muka
```

**Aturan penting:**

1. **Model prabayar, bukan auto-debit.** Sebagian besar pemilik warung di Indonesia tidak nyaman dengan penagihan otomatis kartu. Jual periode prabayar (QRIS, transfer, e-wallet) dan kirim pengingat perpanjangan H-7, H-3, H-1. Churn memang bisa lebih tinggi, tetapi konversi awal lebih mulus.
2. **Masa tenggang 7 hari.** Setelah Pro berakhir, fitur Pro tidak langsung hilang; beri 7 hari pengingat. Setelahnya app kembali ke aturan Free (30 produk baru tidak bisa ditambah, ekspor terkunci), **tetapi kasir tetap jalan dan data tetap aman**.
3. **Kebijakan downgrade:** produk di atas 30 tidak dihapus, hanya tidak bisa diedit massal/ditambah; kasir tetap bisa menjual produk yang sudah ada.
4. **10 Token AI/bulan termasuk di Pro.** Biaya riil rendah: dokumen 11 mencatat ±Rp36 per permintaan (Rp900 untuk 25 permintaan), jadi 10 token ≈ Rp360/bulan. Ini menaikkan nilai terasa Pro dibandingkan Lisensi tanpa menggerus margin. *(Asumsi: 1 token = 1 permintaan; verifikasi di `AkuraAiService`.)*

**Mengapa tidak menjadikan semua orang Tahunan saja?** Banyak S1 (warkop) memiliki arus kas harian yang tipis sehingga lebih mudah membayar Rp49rb daripada Rp450rb sekaligus. Opsi bulanan menurunkan hambatan masuk, sementara tahunan mengunci retensi. Keduanya perlu ada.

### 5.3 Trial Pro: 14 Hari, Tanpa Kartu

| Parameter | Rekomendasi | Alasan |
|---|---|---|
| Durasi | **14 hari** | Dokumen 10 menyebut 7 hari; 14 hari lebih pas karena warkop butuh melewati 1-2 siklus shift mingguan dan melihat laporan mingguan |
| Akses | Seluruh fitur Pro + 10 token | Agar nilai penuh terasa |
| Kartu kredit | Tidak diminta | Segmen UMKM sangat sensitif terhadap penagihan otomatis |
| Aktivasi | **Login Google** (1 trial per akun Google + per perangkat) | Mencegah penyalahgunaan trial berulang |
| Saat berakhir | Turun ke Free (graceful), bukan terkunci | Menjaga kepercayaan |
| Pengingat | H-3, H-1, dan hari-H dengan penawaran: **diskon 20% bulan pertama** (atau Pro tahunan promo) | Selaras dengan program referral dokumen 12 |
| Metrik wajib | Trial-to-paid (target awal >= 15%, selaras H4 dokumen 10) | Gate validasi |

> Trial membutuhkan akun online. Untuk pengguna **tanpa internet (S4)**, "trial"-nya adalah **Free** (tanpa batas waktu) plus **garansi uang kembali 14 hari** untuk Lisensi.

### 5.4 AKURA Lisensi: Desain "Versi Beku yang Adil"

#### a. Apa yang dibeli pelanggan

> *"Satu lisensi permanen untuk satu perangkat. Semua fitur kasir offline lengkap. Tanpa langganan, tanpa batas waktu."*

#### b. Garis batas yang jelas (supaya tidak mengkanibal Pro)

| Lisensi **dapat** | Lisensi **tidak** dapat |
|---|---|
| Semua fitur lokal Pro (produk tanpa batas, Split Bill 3 mode, multi-tier, Excel, laporan, HPP, shift) | Pembaruan fitur baru setelah build LTS |
| Backup lokal `.akura` + Google Drive saat sesekali online | Token AI bulanan gratis (beli per kebutuhan bila online) |
| Beli & pakai Token AI saat online | Sinkronisasi cloud multi-perangkat / Business |
| Patch kritis 12 bulan (rekomendasi) | Dukungan prioritas setelah 90 hari |

#### c. Opsi kebijakan update (pilih salah satu)

| Opsi | Isi | Kelebihan | Kekurangan | Rekomendasi |
|---|---|---|---|---|
| **A. Beku total** (usulanmu) | Nol update selamanya | Biaya dukungan terendah | Bug ditemukan setelah rilis tidak bisa diperbaiki; reputasi berisiko (audit sudah menemukan 6 bug P0) | Hanya jika build LTS sangat bersih |
| **B. Beku + patch kritis 12 bulan** | Perbaikan bug data/keamanan, tanpa fitur baru | Seimbang: reputasi aman, biaya kecil | Perlu memelihara cabang LTS | **Direkomendasikan** |
| **C. Beku + "Update Pass" opsional** | Opsi A/B + beli Rp149.000/tahun untuk fitur baru | Ada jalan upsell tanpa memaksa langganan | Kompleksitas lisensi bertambah | Fase lanjut (setelah Bulan 9) |

#### d. Syarat sebelum Lisensi dijual

1. **P0-01 s/d P0-06 selesai** dan uji regresi lulus.
2. Ada **build LTS** (misal `v1.1-LTS`) yang sudah dipakai di Free/Pro selama minimal 4-6 minggu tanpa bug data.
3. Mekanisme lisensi offline sudah diuji (Bagian 11).
4. **Bluetooth printing (P1-02)** sebaiknya ikut masuk LTS. Jika tidak, pembeli Lisensi yang sudah bayar akan terjebak tanpa fitur yang sudah menjadi standar pesaing, dan Lisensi tidak mendapat update untuk menyusulnya. Ini keputusan penting: **tunda peluncuran Lisensi sampai P1-02 masuk, atau jelaskan batasannya secara terang.**

#### e. Platform & distribusi

| Aspek | Rekomendasi |
|---|---|
| Platform | **Windows (PC/laptop lama)** sebagai target utama; Android (APK) sebagai opsi |
| Distribusi | Website resmi + WhatsApp, **bukan Play Store** (menghindari biaya & aturan Play untuk produk digital, dan sekaligus memagari dari Pro) |
| Package ID Android | Terpisah dari versi Play Store (misal `com.akura.pos.lisensi`) agar update dan lisensi tidak bentrok |
| Pembayaran | QRIS, transfer, e-wallet via Midtrans/Xendit (biaya sekitar 1-3%, `Asumsi`) |
| Garansi | 14 hari uang kembali; lisensi dicabut bila refund |

#### f. Mengapa Lisensi menguntungkan (ringkas)

- **Pendapatan di muka**: Rp599rb (atau Rp449rb) langsung masuk, membantu runway tahun pertama.
- **COGS nyaris nol**: tidak ada biaya Firestore/Gemini bulanan yang wajib, hanya biaya verifikasi ringan.
- **Segmen baru**: menjangkau pengguna yang tidak akan pernah berlangganan.
- **Memperkuat positioning *offline-first*** dan membedakan dari seluruh kompetitor cloud.

#### g. Risiko Lisensi (dibahas lengkap di Bagian 12)

Kanibalisasi Pro, pembajakan, biaya dukungan tak terbatas, kompatibilitas OS di masa depan, dan ekspektasi "selamanya" (Windows/Android berubah, app lama bisa rusak).

---

## 6. Token AI (Add-On Resmi): Paket, Masa Berlaku & Tarif Permintaan

| Parameter | Nilai | Catatan |
|---|---|---|
| Paket | **Rp15.000 / 20 token**; **Rp29.000 / 50 token**; **Rp59.000 / 120 token** | Tersinkron di Flutter, Website, dan `firestore.rules` |
| Harga per token | Rp750 / Rp580 / ±Rp492 | Margin kuat dibanding biaya API ~Rp53,6/request (Gemini 2.5 Flash) |
| Masa berlaku | **Aktif 12 bulan sejak pembelian terakhir** | Melindungi margin jika tarif API AI naik; penegakan otomatis diaktifkan bersama backend billing |
| Tarif per permintaan | **1 token** (ringkasan mingguan, stok, HPP, tanya bebas); **2 token** (analisis tren 30 hari & jam ramai); **0 token** (analisis statistik lokal saat offline/fallback) | Diimplementasikan di `AkuraAiService` |
| Welcome | 5 token (Free) | Memberi rasa pertama tanpa biaya; diizinkan `firestore.rules` (`0..5`) saat pendaftaran |
| Pro | +10 token/bulan (tidak terakumulasi) | Menambah nilai Pro |
| Lisensi | Tidak ada gratis bulanan; boleh beli saat online | Memagari dari Pro |
| Penjaga kuota | Wajib saldo cukup (`>= 1` atau `>= 2` token) sebelum panggilan cloud AI | Analisis lokal offline tetap dapat dipakai gratis (0 token) |

**Risiko yang perlu dipantau:** harga/kuota Gemini API dapat berubah (dokumen 09, ancaman #3). Beri jarak aman: harga jual token minimal 10x biaya riil, dan siapkan *fallback* analisis lokal (sudah ada di `AkuraAiService`, 0 token).

---

## 7. Unit Economics & Analisis Kanibalisasi

### 7.1 Pendapatan Efektif per Bulan per Paket

| Paket | Harga | Setara/bulan |
|---|---|---|
| Pro Bulanan | Rp49.000 | Rp49.000 |
| Pro 6 Bulan | Rp249.000 | Rp41.500 |
| Pro Tahunan | Rp450.000 | Rp37.500 |

**ARPU Pro tertimbang** (bauran `Asumsi`: 40% bulanan, 20% 6 bulan, 40% tahunan):

```
0,40 x 49.000 + 0,20 x 41.500 + 0,40 x 37.500 = Rp42.900
+ pembelian Token AI tambahan (rata-rata ±Rp1.500)  =  ±Rp44.400 / bulan
```

Bandingkan dengan **Rp58.000** di dokumen 11: selisih **-23%**, karena tier Business belum dihitung dan tidak ada di struktur ini.

### 7.2 Perkiraan LTV (`Asumsi`)

| Paket | Asumsi retensi | Perkiraan LTV (pendapatan kotor) |
|---|---|---|
| Pro Bulanan | churn 4%/bulan (basis dokumen 11) -> umur rata-rata 25 bulan | ±Rp1.225.000 |
| Pro 6 Bulan | 60% perpanjang tiap siklus -> rata-rata 2,5 siklus | ±Rp622.000 |
| Pro Tahunan | 55% perpanjang -> rata-rata 2,2 tahun | ±Rp1.000.000 |
| **Lisensi** | Sekali bayar | **Rp599.000** (Rp449.000 early-bird) |

LTV Pro tertimbang kira-kira **Rp900.000** (angka ini dipakai di analisis berikut).

### 7.3 Analisis Titik Impas Kanibalisasi Lisensi

Misalkan `c` = persentase pembeli Lisensi yang **seandainya Lisensi tidak ada**, mereka akan menjadi pelanggan Pro. Sisanya (1-c) tidak akan membayar sama sekali (misalnya mereka tetap di Free atau pindah ke kompetitor).

```
Perubahan pendapatan = N x Harga_Lisensi  -  N x c x LTV_Pro
Menguntungkan bila  c  <  Harga_Lisensi / LTV_Pro
```

| Harga Lisensi | Batas kanibalisasi aman (`c`) | Penilaian |
|---|---|---|
| Rp149.000 (kode saat ini) | < 16,6% | **Berbahaya**: sedikit saja yang pindah dari Pro, bisnis rugi |
| Rp349.000 | < 38,8% | Masih rawan |
| Rp449.000 (early-bird) | < 49,9% | Aman bila pagar kuat & kuota terbatas |
| **Rp599.000** | **< 66,6%** | **Aman**: dua pertiga pembeli bisa saja "pindahan dari Pro" dan tetap tidak rugi |
| Rp799.000 | < 88,8% | Sangat aman, tapi konversi Lisensi turun, dan mendekati Qasir tahunan |

**Kesimpulan:** Rp599.000 adalah titik yang kuat. Rugi hanya jika lebih dari ±2/3 pembeli Lisensi sebenarnya adalah calon Pro, dan pagar (tanpa update, tanpa token bulanan, kanal berbeda, perangkat tunggal) dirancang untuk mencegah hal itu.

### 7.4 Biaya Layanan per Tier (perkiraan)

| Tier | Biaya variabel/bulan | Catatan |
|---|---|---|
| Free | ±Rp0-200 | Lokal; welcome token sekali |
| Pro | ±Rp2.000-3.000 | Gemini ±Rp900 + token bulanan ±Rp360 + gateway/Play (lihat Bagian 9) + Drive nol |
| Lisensi | ±Rp0 setelah dibeli | Tanpa server wajib; hanya biaya dukungan manual |

---

## 8. Dampak ke Proyeksi Keuangan (Revisi Skenario Moderat Tahun 1)

> Ilustrasi sederhana untuk membandingkan struktur lama (Rp58rb ARPU) dan struktur baru. **Bukan pengganti dokumen 11**; gunakan sebagai dasar memperbarui model.

### 8.1 Titik Impas Bulanan

Fixed OPEX Tahun 1 = Rp27.000.000/bulan (dokumen 11).

| Skenario struktur | ARPU bersih (setelah COGS) | Pelanggan berbayar untuk menutup OPEX saja |
|---|---|---|
| Dokumen 11 (Pro+Business, Rp58rb, COGS Rp4rb) | Rp54.000 | **±500** |
| **Baru: Pro saja, kanal web (gateway ±2%)** | ±Rp41.400 | **±650** |
| **Baru: Pro saja, via Play Billing (±15%)** | ±Rp37.000 | **±730** |

**Efek Lisensi:** setiap **100 Lisensi** terjual = ±Rp45-60 juta kas di muka. Untuk menutup OPEX Rp27jt/bulan, itu setara menggantikan ±100-130 pelanggan Pro per tahun.

### 8.2 Ilustrasi Pendapatan Tahun 1 (Moderat, `Asumsi`)

| Komponen | Hitungan | Nilai |
|---|---|---|
| Pro (rata-rata 260 aktif/bulan x 12 x ARPU ±Rp44.400) | 260 x 12 x 44.400 | ±Rp138,5 juta |
| Lisensi: 40 early-bird x Rp449rb | | ±Rp18,0 juta |
| Lisensi: 80 reguler x Rp599rb | | ±Rp47,9 juta |
| **Total** | | **±Rp204 juta** |
| Pembanding dokumen 11 (Moderat Tahun 1) | | Rp222,7 juta |
| Selisih | | **-8%** (tetapi ±32% pendapatan berasal dari kas di muka yang tidak berulang) |

**Catatan penting:**
- **Exit MRR akhir Tahun 1** menjadi lebih kecil (±Rp21 juta untuk ±480 pelanggan Pro) dibanding Rp34,8 juta di dokumen 11, karena Lisensi tidak berulang. Ini perlu dicatat jujur dalam rencana investor/pendanaan: **hindari memasukkan Lisensi ke MRR/ARR**; tampilkan sebagai *one-time revenue*.
- Strategi menutup selisih ARPU: (a) luncurkan Business tepat waktu (Bulan 9), (b) dorong paket tahunan, (c) uji harga Pro Rp55.000-59.000 setelah ada data konversi, (d) Update Pass untuk pemilik Lisensi.

---

## 9. Biaya Kanal Pembayaran: Koreksi Penting

Hasil penelusuran kebijakan publik per November 2026 (**verifikasi ulang langsung di Google Play Console sebelum finalisasi**):

- Google memisahkan **biaya layanan** dari **biaya billing**. Langganan auto-renew dikenai biaya layanan ±10%, dan di beberapa wilayah ada biaya billing tambahan (±5%), sehingga total bisa ±15% bila memakai Google Play Billing.
- Di Indonesia, KPPU memutus Google melanggar persaingan usaha terkait kewajiban Play Billing dan biaya 15-30%, putusan itu dikuatkan Mahkamah Agung (Maret 2026), dan ada program *user choice billing* / penagihan alternatif. **Detail penerapannya perlu dicek ulang untuk akun developer kamu.**

| Kanal | Estimasi biaya | Cocok untuk |
|---|---|---|
| Google Play Billing (dalam app) | ±10-15% | Pro, bila ingin pembayaran satu klik |
| Penagihan alternatif / tautan web (bila tersedia untuk akunmu) | ±10% + biaya prosesor | Pro |
| **Web langsung (QRIS/e-wallet/transfer via Midtrans/Xendit)** | **±1-3%** | **Lisensi, Pro tahunan, voucher bundling** |

**Implikasi desain harga:**
1. Jadikan **web checkout (QRIS)** sebagai jalur utama untuk Pro tahunan & Lisensi (biaya terendah).
2. Bila Pro bulanan dibayar lewat Play Billing, pertimbangkan harga bulanan sedikit lebih tinggi di sana (misal Rp55.000) agar margin setara. Namun cara ini berisiko membingungkan, dan perlu mengecek aturan Play tentang kesetaraan harga/steering.
3. Revisi parameter dokumen 11: gunakan biaya kanal tertimbang (misal 60% web x 2% + 40% Play x 15% = **±7,2%**), bukan 1,5%.

> **Catatan Legalitas, Pajak & Pra-Rilis Play Store (BRD-001 & BRD-006):**
> 1. **Badan Usaha & Pajak (PP No. 20/2026):** Daftarkan **NIB & PT Perorangan** via OSS sebelum membuka akun produksi Midtrans/Xendit dan penagihan komersial. Mengacu PP No. 20/2026, wajib pajak OP/PT Perorangan berhak atas **PPh Final UMKM 0,5%** tanpa batas waktu (bebas PPh Final untuk omzet bruto ≤ Rp500 juta/tahun); kewajiban PPN 11%/12% berlaku bila melewati ambang PKP.
> 2. **User Choice Billing (Play Store):** Verifikasi syarat program penagihan alternatif Google Play di Indonesia pasca putusan kasasi MA atas KPPU vs Google (Maret 2026) di Google Play Console sebelum mengaktifkan IAP.
> 3. **Checklist Pra-Play Store (`applicationId`):** Sebelum unggahan pertama ke Google Play Console, migrasikan Android `applicationId`/`namespace` dari `com.arrienty.akura` ke `com.akurapos.app` bersamaan dengan registrasi ulang Android app + `google-services.json` + SHA-1/SHA-256 di Firebase Console (pertahankan seluruh key `SharedPreferences` lama untuk migrasi data lokal).

---

## 10. Penyesuaian Strategi Penjualan & GTM (Dokumen 12)

| Elemen GTM | Versi di dokumen 12 | Penyesuaian |
|---|---|---|
| Voucher bundling printer | "Diskon 50% Pro 3 bulan + 20 token" | **"Pro 1 bulan gratis + 20 token + diskon Rp100rb untuk Lisensi"** (diskon dalam rupiah lebih mudah dipahami) |
| Paywall Bulan 3 | Pro Rp49.000/bln | Aktifkan **Free ketat + Trial 14 hari + 3 periode Pro** |
| Segmen grosir (Bulan 6) | Kampanye PriceTier + Excel 5.000 | Tambahkan **Lisensi** sebagai opsi "beli putus" untuk S3/S4 |
| Paket tahunan (Bulan 10) | Rp450.000/thn | Pindahkan promo tahunan **lebih awal (Bulan 5-6)** untuk mengunci kas |
| Referral | 1 bulan Pro + 25 token | Pertahankan; hadiah untuk pemilik Lisensi: **diskon Rp100.000 untuk perangkat tambahan** |
| Kanal Lisensi | Belum ada | Halaman web khusus, demo video "tanpa internet", komunitas pedagang grosir/koperasi, distributor PC bekas/kasir |

**Kalender peluncuran bertahap:**

| Waktu | Aksi |
|---|---|
| Bulan 1-2 | Perbaiki P0, uji Free ketat + trial pada 30 UMKM (dokumen 10), uji Van Westendorp |
| Bulan 3 | Soft launch: **Free + Pro (3 periode) + Token AI**, trial 14 hari |
| Bulan 4-5 | Siapkan **build LTS** + Bluetooth printing; uji lisensi offline pada 10-20 beta tester |
| Bulan 5-6 | **Peluncuran AKURA Lisensi** (early-bird 100 pertama, kuota & waktu terbatas) |
| Bulan 9 | **AKURA Business** (bila P2-02 & P2-04 selesai) |
| Bulan 10+ | Evaluasi Update Pass untuk pemilik Lisensi |

---

## 11. Implikasi Teknis (Peta ke Kode & Roadmap)

### 11.1 Perubahan `PlanCapabilities` / Model Paket

| Item | Perubahan |
|---|---|
| `planId` baru | `free`, `pro`, `license` (dan `business` nanti) |
| `PlanCapabilities.free` | `maxProducts: 30`, `splitBillModes: {equal}`, `maxPriceTiers: 1`, `reportHistoryDays: 30`, `canExportReports: false`, `canImportSpreadsheet: false`, `canGDriveBackup: false`, `receiptBranding: true`, `aiWelcomeCredits: 5` |
| `PlanCapabilities.pro` | Semua fitur lokal aktif, `monthlyAiCredits: 10`, `canGDriveBackup: true`, `canSyncTransactions: false` (Cloud Sync multi-perangkat tetap di Business) |
| `PlanCapabilities.license` | Seperti Pro **tanpa** `monthlyAiCredits`, tanpa cek langganan kedaluwarsa, `devices: 1` |
| Perbaikan prasyarat | P0-03 (Cloud Functions untuk update `planId`), P0-04 (penjaga kuota), P0-05 (flag sync pada paket berbayar) |

### 11.2 Mekanisme Lisensi Offline (disarankan sederhana & tahan pembajakan ringan)

1. **Kode perangkat (Device Code):** saat pertama dibuka, app menampilkan kode unik dari sidik jari perangkat (hash ID perangkat + salt).
2. **Aktivasi tanpa internet:** pelanggan mengirim Device Code (WhatsApp/web). Server kamu menerbitkan **Activation Code** berupa data bertanda tangan digital (misal **Ed25519**) yang memuat: ID lisensi, nama pemilik, Device Code, tanggal beli, versi LTS.
3. **Verifikasi 100% offline:** app menyimpan *public key* dan memverifikasi tanda tangan secara lokal. **Tidak ada masa kedaluwarsa, tidak perlu ping server.**
4. **Pemindahan perangkat:** izinkan 2 kali pindah tanpa biaya (PC rusak) lewat penerbitan Activation Code baru.
5. **Deteren ringan:** cantumkan nama pemilik lisensi di footer laporan/struk (watermark identitas), obfuskasi Dart bawaan Flutter. **Jangan** berinvestasi pada DRM berat; target pembajak bukan segmen yang kamu kejar, dan DRM agresif hanya merugikan pelanggan sah.
6. **Admin tool minimal:** halaman internal untuk menerbitkan/mencabut kode (bisa berupa Cloud Function + sheet sederhana pada tahap awal).

### 11.3 Item Roadmap yang Perlu Ditambahkan ke Dokumen 13

| ID usulan | Item | Prioritas |
|---|---|---|
| P1-07 | `PlanCapabilities` baru (`free` ketat, `pro` 3 periode, `license`) + migrasi data pengguna lama | P1 |
| P1-08 | Sistem trial 14 hari (akun Google + device) + alur downgrade graceful | P1 |
| P1-09 | Backup/restore lokal `.akura` (USB) untuk semua tier | P1 |
| P2-05 | Layanan lisensi offline (Device Code + Activation Code, Ed25519) + admin tool | P2 (sebelum Bulan 5) |
| P2-06 | Cabang **LTS** + pipeline patch kritis 12 bulan | P2 |
| P2-07 | Halaman checkout web (QRIS) untuk Pro tahunan & Lisensi | P1/P2 |

---

## 12. Risiko & Mitigasi

| # | Risiko | Dampak | Peluang | Mitigasi |
|---|---|---|---|---|
| R1 | **Kanibalisasi Pro oleh Lisensi** | Tinggi | Sedang | Harga Rp599rb, pagar fitur (tanpa update/token/sync), kanal web, 1 perangkat, early-bird terbatas, pantau rasio Lisensi:Pro bulanan |
| R2 | **Bug fatal di versi beku** tidak bisa diperbaiki | Tinggi | Sedang | Jual hanya di atas build LTS bersih; patch kritis 12 bulan; uji regresi |
| R3 | **Pembajakan lisensi** (kode dibagikan) | Sedang | Sedang | Device-binding, watermark nama pemilik, terima sebagian kebocoran |
| R4 | **Beban dukungan tanpa batas** pemilik Lisensi | Sedang | Tinggi | Dukungan 90 hari, FAQ/video mandiri, komunitas |
| R5 | **Kompatibilitas OS** (Windows/Android berubah, app lama rusak) | Sedang | Sedang | Tulis pernyataan kompatibilitas "OS yang didukung saat pembelian"; patch kritis mencakup crash kompatibilitas selama masa 12 bulan |
| R6 | **Free terlalu ketat -> adopsi & rating turun** | Tinggi | Sedang | Uji A/B 25/30/40 produk; jangan batasi transaksi/hari; evaluasi tiap 4 minggu |
| R7 | **Free terlalu longgar -> tidak ada yang upgrade** | Sedang | Sedang | Batas laporan 30 hari + ekspor + impor Excel terkunci |
| R8 | **Pro bulanan churn tinggi** | Sedang | Tinggi | Dorong 6 bulan/tahunan, pengingat shift/laporan (dokumen 12), backup Drive sebagai *switching cost* |
| R9 | **Biaya Play Billing menggerus margin** | Sedang | Tinggi | Arahkan ke web checkout; tentukan harga Play sesuai aturan terbaru |
| R10 | **Dua versi kode (Play vs Lisensi) membengkak** | Sedang | Sedang | Satu basis kode, dipisah oleh `PlanCapabilities` & build flavor |
| R11 | **Ekspektasi "Lisensi = semuanya selamanya"** | Sedang | Sedang | Komunikasi jelas di halaman beli: "tanpa fitur baru; patch kritis 12 bulan" |
| R12 | **Penyalahgunaan trial & token** | Sedang | Sedang | 1 trial per akun+perangkat; penjaga kuota P0-04 |
| R13 | **Kenaikan tarif Gemini** | Sedang | Rendah-Sedang | Harga token >= 10x biaya; *fallback* lokal |

---

## 13. Validasi, Eksperimen & KPI

### 13.1 Pertanyaan Tambahan untuk Wawancara 30 UMKM (lengkapi dokumen 10)

1. *"Kalau ada aplikasi yang bisa dibeli sekali saja dan dipakai selamanya tanpa internet, tetapi tanpa fitur baru, kira-kira berapa rupiah yang masuk akal?"* (uji WTP Lisensi: Van Westendorp versi sekali bayar)
2. *"Dibanding langganan bulanan, mana yang lebih Anda pilih dan kenapa?"* (preferensi periode)
3. *"Komputer/HP apa yang dipakai di kasir sekarang? Berapa umurnya? Internet aktif sepanjang hari?"* (ukuran S4)
4. *"Pernah beli software sekali bayar sebelumnya? Bagaimana pengalamannya?"*
5. Minta **komitmen nyata**: pre-order Lisensi early-bird (uang muka kecil, misal Rp50.000) untuk menguji niat membeli, bukan sekadar pendapat.

### 13.2 Eksperimen Harga

| Eksperimen | Varian | Metrik | Durasi |
|---|---|---|---|
| E1 Batas produk Free | 25 vs 30 vs 40 | Konversi Free->Trial, ulasan Play Store, retensi hari-30 | 4 minggu |
| E2 Harga Lisensi | Rp449rb vs Rp599rb vs Rp699rb | Konversi halaman beli, rasio kanibalisasi | 4-6 minggu |
| E3 Periode default | Menyorot tahunan vs 6 bulan sebagai "paling populer" | Distribusi pilihan paket | 4 minggu |
| E4 Trial | 7 vs 14 hari | Trial-to-paid | 6 minggu |
| E5 Pro bulanan | Rp49rb vs Rp55rb | Konversi & churn | Setelah Bulan 6 |

### 13.3 KPI & Gerbang Keputusan (Gate)

| KPI | Target awal | Tindakan bila meleset |
|---|---|---|
| Trial-to-paid Pro | >= 15% (dokumen 10, H4) | Perketat Free, perpanjang/ubah trial, tawarkan bundel printer |
| Free-to-paid (total) | 4,0-6,0% (dokumen 08) | Evaluasi batas Free & pagar fitur |
| Porsi paket tahunan + 6 bulan dari seluruh pembeli Pro | >= 55% | Tambah insentif tahunan, pengingat arus kas |
| Churn bulanan Pro bulanan | <= 4% | Perbaiki onboarding, pengingat shift/laporan |
| Rasio pembeli Lisensi yang berasal dari trial/pengguna Pro | **< 40%** (aman jauh di bawah ambang 66%) | Naikkan harga Lisensi / perkuat pagar |
| Tiket dukungan per pemilik Lisensi | <= 1,5 dalam 90 hari | Perbaiki panduan instalasi/aktivasi |
| Biaya kanal pembayaran tertimbang | <= 7% | Dorong web checkout |

---

## 14. Keputusan yang Perlu Kamu Ambil

| # | Keputusan | Rekomendasi | Alternatif |
|---|---|---|---|
| K1 | Arti "app mati" | **Versi beku, tidak kedaluwarsa** | App berhenti berfungsi (tidak disarankan) |
| K2 | Harga Lisensi | **Rp599.000 (early-bird Rp449.000)** | Rp449rb flat; Rp699rb |
| K3 | Kebijakan update Lisensi | **B: beku + patch kritis 12 bulan** | A: beku total; C: + Update Pass |
| K4 | Platform Lisensi | **Windows utama, Android via APK** | Windows saja |
| K5 | Batas produk Free | **30** (uji 25/40) | Tetap 40 |
| K6 | Periode Pro | **Bulanan Rp49rb, 6 bulan Rp249rb, Tahunan Rp450rb** | Tambah "3 bulan" (tidak disarankan: terlalu banyak pilihan) |
| K7 | Trial | **14 hari, tanpa kartu, 1 per akun+perangkat** | 7 hari |
| K8 | Token AI bulanan di Pro | **+10 token/bulan** | Tidak ada (token murni berbayar) |
| K9 | Waktu peluncuran Lisensi | **Bulan 5-6, setelah LTS + Bluetooth printing** | Bersamaan dengan soft launch (tidak disarankan) |
| K10 | Tier Business | **Tunda sampai multi-kasir & sync selesai (±Bulan 9)** | Dihapus dari roadmap |

---

## 15. Lampiran: Tabel Asumsi

| Variabel | Nilai | Klasifikasi | Rasional / Sumber |
|---|---|---|---|
| Harga Pro Bulanan / 6 Bulan / Tahunan | Rp49.000 / Rp249.000 / Rp450.000 | `Rekomendasi` | Dokumen 07 + diskon periode ±15% dan ±23% |
| Harga Lisensi | Rp599.000 (early-bird Rp449.000) | `Rekomendasi` | Analisis kanibalisasi (7.3), benchmark Qasir tahunan Rp699.000 |
| Batas produk Free | 30 | `Rekomendasi` | Dokumen 10 (H4: opsi 25), menu warkop/kedai 25-60 item |
| Trial | 14 hari | `Rekomendasi` | Siklus operasional mingguan; dokumen 10 menyebut 7 hari |
| Bauran periode Pro | 40% / 20% / 40% | `Asumsi` | Perlu divalidasi dari data pembelian nyata |
| ARPU Pro tertimbang | ±Rp44.400 | `Asumsi` (turunan) | Bauran periode + Token AI ±Rp1.500 |
| Churn Pro bulanan | 4%/bulan | `Asumsi` | Skenario Moderat dokumen 11 |
| Perpanjangan 6 bulan / tahunan | 60% / 55% | `Asumsi` | Perlu data lapangan |
| LTV Pro tertimbang | ±Rp900.000 | `Asumsi` (turunan) | 7.2 |
| Biaya Gemini per permintaan | ±Rp36 | `Verified` (turunan dokumen 11) | Rp900 / 25 permintaan |
| Fixed OPEX Tahun 1 | Rp27.000.000/bulan | `Verified` (dokumen 11) | -- |
| Biaya kanal web (QRIS/e-wallet) | ±1-3% | `Asumsi` | Perlu konfirmasi Midtrans/Xendit |
| Biaya Google Play (langganan) | ±10-15% | `Perlu verifikasi` | Kebijakan publik terbaru; cek di Play Console |
| Jumlah Lisensi terjual Tahun 1 | 120 (40 early-bird + 80 reguler) | `Asumsi` | Ilustrasi; tidak ada data pasar |
| Dukungan Lisensi | 90 hari; patch kritis 12 bulan | `Rekomendasi` | Pembatasan biaya dukungan |

---

*Akhir dokumen. Langkah berikutnya yang disarankan: konfirmasi keputusan K1-K10, lalu perbarui dokumen 07 (harga), 11 (proyeksi), 12 (GTM), dan 13 (roadmap) agar konsisten dengan struktur ini.*
