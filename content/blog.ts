export interface BlogSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
}

export interface BlogPost {
  slug: string
  seoTitle: string
  seoDescription: string
  h1: string
  category: string
  publishedAt: string
  updatedAt: string
  updatedLabel: string
  readingMinutes: number
  keywords: string[]
  directAnswer: string
  sections: BlogSection[]
  faqs: Array<{
    question: string
    answer: string
  }>
  relatedLinks: Array<{
    href: string
    label: string
  }>
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'cara-memilih-aplikasi-kasir-untuk-warung',
    seoTitle: 'Cara Memilih Aplikasi Kasir untuk Warung',
    seoDescription:
      'Panduan praktis memilih aplikasi kasir untuk warung dan UMKM: cek mode offline, kepemilikan data, harga jujur, scan barcode, dan laporan untung bersih.',
    h1: 'Cara Memilih Aplikasi Kasir untuk Warung Biar Tidak Ribet',
    category: 'Panduan Kasir',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    updatedLabel: '28 November 2026',
    readingMinutes: 5,
    keywords: [
      'cara memilih aplikasi kasir untuk warung',
      'aplikasi POS warung',
      'aplikasi kasir UMKM gratis',
      'aplikasi kasir offline',
    ],
    directAnswer:
      'Memilih aplikasi kasir untuk warung tidak perlu mengejar fitur yang paling ramai, melainkan memastikan lima hal dasar berjalan lancar: tetap hidup saat internet mati, cepat dipakai di HP Android biasa, tidak menyandera data toko saat berhenti langganan, mendukung scan barcode serta harga grosir, dan bisa menghitung untung bersih setelah dipotong modal.',
    sections: [
      {
        heading: 'Apa saja 5 hal yang wajib dicek sebelum menginstal aplikasi kasir?',
        paragraphs: [
          'Banyak pemilik warung baru sadar aplikasi kasirnya menyusahkan ketika warung sedang ramai pembeli lalu internet mendadak putus. Sebelum memindahkan daftar barang, uji lima syarat praktis ini langsung di HP kasirmu.',
        ],
        bullets: [
          'Coba matikan WiFi dan paket data (Mode Pesawat), lalu buat 3 transaksi percobaan. Jika aplikasi menolak menyimpan transaksi atau meminta login ulang, berarti belum siap untuk kondisi warung.',
          'Pastikan data bisa dicadangkan ke file lokal atau Google Drive milikmu sendiri, bukan hanya terkunci di server penyedia.',
          'Cek batas paket gratis dan aturan saat masa aktif paket berbayar habis: apakah barang yang sudah diinput tetap aman dan bisa dijual?',
          'Pastikan perhitungan laporan menampilkan untung bersih (omzet dikurangi HPP dan pengeluaran harian), bukan sekadar total uang masuk.',
          'Cek kemudahan operasional harian: scan barcode kamera HP, buka/tutup shift kasir, serta dukungan QRIS statis dan struk WhatsApp.',
        ],
      },
      {
        heading: 'Mana yang lebih pas: aplikasi kasir gratis, langganan, atau sekali bayar?',
        paragraphs: [
          'Pilih model biaya sesuai jumlah barang dan kebiasaan belanjamu. Jangan memaksa membayar fitur multi-cabang kalau warungmu baru satu meja kasir.',
        ],
        table: {
          headers: ['Kondisi Warung', 'Model Biaya yang Cocok', 'Alasan Praktis'],
          rows: [
            [
              'Menu <= 30 produk (warkop kecil, gerobak, booth)',
              'Paket Gratis (Free selamanya)',
              'Rp0 biaya rutin, fokus membiasakan catatan penjualan dan shift kasir.',
            ],
            [
              'Katalog ratusan barang & butuh laporan PDF/Excel + backup rutin',
              'Prabayar / Langganan (Pro)',
              'Dapat pembaruan fitur baru dan backup Google Drive tanpa khawatir auto-debit jika memakai sistem prabayar.',
            ],
            [
              'Toko kelontong/grosir pakai 1 perangkat kasir offline',
              'Lisensi Sekali Bayar (Beli Putus)',
              'Bayar sekali pakai selamanya tanpa tagihan bulanan, cocok jika fitur sudah cukup dan tidak butuh update fitur baru.',
            ],
          ],
        },
      },
      {
        heading: 'Kesalahan apa yang paling sering terjadi saat pindah dari buku tulis ke aplikasi kasir?',
        paragraphs: [
          'Kesalahan paling sering adalah menunda jualan sampai 500 barang selesai diinput semua. Cara yang jauh lebih ringan adalah memasukkan 20 sampai 30 barang paling laris dulu di hari pertama, lalu melengkapi barang lain sedikit demi sedikit saat sedang senggang atau memakai impor file Excel.',
          'Kesalahan kedua adalah lupa mencatat pengeluaran kecil seperti beli es batu, gas, atau kantong plastik. Begitu pengeluaran rutin ikut dicatat, uang di laci dan laporan laba bersih langsung cocok setiap malam.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah warung kecil wajib membeli tablet dan printer kasir mahal di awal?',
        answer:
          'Tidak wajib. Kamu bisa mulai dari HP Android yang sudah ada dan membagikan struk lewat WhatsApp jika pembeli meminta. Tambahan printer thermal atau barcode scanner bisa menyusul setelah transaksi makin ramai.',
      },
      {
        question: 'Apakah AKURA POS bisa dicoba dulu tanpa kartu kredit?',
        answer:
          'Bisa. Paket Free AKURA POS gratis selamanya (Rp0) untuk maksimal 30 produk dan transaksi offline tanpa batas harian, langsung bisa dipasang melalui file APK Android.',
      },
    ],
    relatedLinks: [
      { href: '/bandingkan', label: 'Bandingkan kasir offline vs online' },
      { href: '/untuk/warung-kelontong', label: 'Panduan kasir warung kelontong' },
      { href: '/download', label: 'Download AKURA POS gratis di Android' },
    ],
  },
  {
    slug: 'aplikasi-kasir-tanpa-internet-untuk-umkm',
    seoTitle: 'Aplikasi Kasir Tanpa Internet untuk UMKM',
    seoDescription:
      'Kenapa UMKM butuh aplikasi kasir tanpa internet, cara kerja database lokal, serta cara aman mencadangkan data ke file lokal atau Google Drive.',
    h1: 'Kenapa UMKM Butuh Aplikasi Kasir yang Bisa Jalan Tanpa Internet',
    category: 'Kasir Offline',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    updatedLabel: '28 November 2026',
    readingMinutes: 4,
    keywords: [
      'aplikasi kasir tanpa internet',
      'aplikasi kasir offline',
      'POS offline Indonesia',
      'kasir offline backup google drive',
    ],
    directAnswer:
      'Aplikasi kasir tanpa internet (offline-first) menyimpan katalog barang, transaksi, dan laporan langsung di memori perangkat kasir. Hasilnya, warung tetap bisa melayani pembeli dengan cepat saat WiFi mati, listrik padam, atau sinyal pasar lemah, sementara data tetap aman dicadangkan lewat file lokal atau Google Drive ketika perangkat terhubung internet.',
    sections: [
      {
        heading: 'Apa bedanya kasir offline-first dengan kasir online yang punya mode offline sementara?',
        paragraphs: [
          'Sebagian aplikasi kasir cloud menyediakan mode darurat ketika internet putus, tetapi sering tetap membatasi login, gagal membuka laporan, atau menuntut koneksi ulang setelah beberapa jam.',
          'Sebaliknya, kasir offline-first seperti AKURA POS menjadikan penyimpanan di HP atau perangkat lokal sebagai database utama. Internet hanya berperan sebagai pelengkap, misalnya ketika kamu ingin mencadangkan data ke Google Drive pribadi atau mengecek pembaruan versi aplikasi.',
        ],
      },
      {
        heading: 'Kapan kasir offline paling terasa manfaatnya di lapangan?',
        paragraphs: [
          'Di Indonesia, gangguan jaringan bukan hal langka bagi pelaku usaha harian. Beberapa situasi nyata di mana kasir offline menyelamatkan antrean:',
        ],
        bullets: [
          'Warkop di jam malam ketika WiFi kedai sedang penuh dipakai pelanggan atau penyedia internet sedang gangguan.',
          'Warung sembako di dalam pasar tradisional atau gang padat dengan sinyal seluler satu bar.',
          'Pedagang kaki lima, booth bazar, dan pameran kampus di area terbuka atau basement gedung.',
          'Pemilik usaha yang tidak mau keluar biaya kuota bulanan khusus hanya untuk menjalankan mesin kasir.',
        ],
      },
      {
        heading: 'Kalau semua data disimpan di HP, bagaimana supaya aman kalau HP rusak atau hilang?',
        paragraphs: [
          'Kelemahan utama penyimpanan lokal tanpa kebiasaan backup adalah risiko kehilangan data saat perangkat rusak. Karena itu, biasakan dua lapis pengamanan sederhana:',
        ],
        bullets: [
          'Backup lokal gratis: ekspor file cadangan (.akura di AKURA POS) seminggu sekali lalu simpan salinannya di flashdisk, kartu SD, atau kirim ke HP cadangan milikmu.',
          'Backup cloud milik sendiri: jika memakai paket Pro atau Lisensi di AKURA POS, aktifkan pencadangan ke Google Drive pribadimu saat sesekali tersambung WiFi di rumah.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah login ke AKURA POS butuh internet setiap pagi?',
        answer:
          'Tidak. AKURA POS mendukung Cold-Start Offline Login, sehingga setelah akun terpasang di perangkat, kasir bisa dibuka dan langsung dipakai jualan meski tidak ada koneksi internet sama sekali.',
      },
      {
        question: 'Apakah data backup Google Drive di AKURA POS bisa dibaca orang lain?',
        answer:
          'File cadangan disimpan ke folder AKURA Backup di akun Google Drive milikmu sendiri dengan izin terbatas (drive.file), sehingga aplikasi tidak membaca file pribadi lain di Google Drive kamu.',
      },
    ],
    relatedLinks: [
      { href: '/fitur', label: 'Lihat semua fitur offline AKURA POS' },
      { href: '/bandingkan', label: 'Bandingkan kasir offline vs online' },
      { href: '/untuk/warkop', label: 'Kasir offline untuk warkop & kedai kopi' },
    ],
  },
  {
    slug: 'cara-hitung-hpp-umkm-dan-margin-jual',
    seoTitle: 'Cara Hitung HPP untuk UMKM Warung & Kopi',
    seoDescription:
      'Cara hitung HPP (Harga Pokok Penjualan) untuk UMKM warung makan, warkop, dan kedai kopi lengkap dengan contoh hitungan rupiah dan penentuan harga jual.',
    h1: 'Cara Hitung HPP untuk UMKM Warung Makan dan Kedai Kopi',
    category: 'Keuangan UMKM',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    updatedLabel: '28 November 2026',
    readingMinutes: 5,
    keywords: [
      'cara hitung HPP untuk UMKM',
      'rumus HPP warung makan',
      'cara menentukan harga jual kopi',
      'laporan laba rugi warung',
    ],
    directAnswer:
      'HPP (Harga Pokok Penjualan) untuk UMKM dihitung dengan menjumlahkan seluruh biaya bahan baku dan kemasan langsung yang habis dipakai untuk membuat satu porsi menu. Setelah HPP ketemu, tentukan harga jual dengan target margin atau food cost 30% sampai 50% agar sisa uang cukup menutup biaya listrik, sewa, gas, dan tetap menghasilkan laba bersih.',
    sections: [
      {
        heading: 'Komponen apa saja yang masuk ke hitungan HPP satu porsi?',
        paragraphs: [
          'Banyak warung merasa untungnya besar karena hanya menghitung harga bahan utama (misalnya bubuk kopi atau beras saja), lalu melupakan susu, gula, es batu, cup, dan sedotan. Padahal biaya kecil itulah yang paling sering memakan margin.',
        ],
        bullets: [
          'Bahan baku utama: kopi, teh, susu, gula aren, daging, telur, mi, atau bumbu inti.',
          'Kemasan langsung per porsi: gelas plastik/paper cup, tutup, sedotan, kertas nasi, atau kantong plastik.',
          'Biaya operasional lain (sewa lapak, listrik, gas bulanan, gaji jaga) dicatat terpisah di Pengeluaran Operasional supaya laporan laba bersih di akhir bulan tetap akurat.',
        ],
      },
      {
        heading: 'Bagaimana contoh hitung HPP 1 gelas Es Kopi Susu Gula Aren?',
        paragraphs: [
          'Berikut contoh ilustratif perhitungan modal bahan untuk satu gelas minuman di warkop atau kedai kopi kecil (angka bahan menyesuaikan harga belanja daerahmu):',
        ],
        table: {
          headers: ['Komponen Bahan (Contoh)', 'Takaran per Gelas', 'Estimasi Biaya'],
          rows: [
            ['Espresso / kopi bubuk', '18 gram', 'Rp2.800'],
            ['Susu UHT / krimer', '120 ml', 'Rp3.200'],
            ['Gula aren cair', '25 ml', 'Rp1.000'],
            ['Es batu + cup + tutup + sedotan', '1 set', 'Rp1.500'],
            ['Total HPP per Gelas', '1 porsi', 'Rp8.500'],
          ],
        },
      },
      {
        heading: 'Bagaimana cara menentukan harga jual dan harga grosir dari HPP?',
        paragraphs: [
          'Dari contoh HPP Rp8.500 di atas, jika kamu menjual eceran di harga Rp18.000, maka laba kotor per gelas adalah Rp9.500 (margin kotor sekitar 52,8%). Jika ada rombongan pesan 5 gelas sekaligus dan kamu pasang harga grosir Rp16.000/gelas, kamu masih mengantongi laba kotor Rp7.500/gelas tanpa merusak modal.',
          'Di AKURA POS, kamu bisa menghitung estimasi HPP per produk memakai Kalkulator HPP lalu menerapkannya ke katalog, sehingga setiap kali transaksi terjadi, laporan Laba-Rugi otomatis memotong HPP dan pengeluaran harian untuk menampilkan untung bersih sebenarnya.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Apa bedanya omzet, laba kotor, dan laba bersih di warung?',
        answer:
          'Omzet adalah total seluruh uang penjualan. Laba kotor adalah omzet dikurangi HPP (modal barang/bahan yang terjual). Laba bersih adalah laba kotor dikurangi pengeluaran operasional harian seperti es batu, galon, gas, listrik, dan sewa.',
      },
      {
        question: 'Apakah AKURA POS punya kalkulator HPP bawaan?',
        answer:
          'Ada. Kalkulator HPP di AKURA POS sudah bisa dipakai menghitung biaya bahan per unit serta rekomendasi harga jual dan harga grosir lalu diterapkan langsung ke produk. Penyimpanan daftar resep bahan baku permanen masuk rencana pengembangan berikutnya.',
      },
    ],
    relatedLinks: [
      { href: '/fitur', label: 'Lihat fitur laporan laba-rugi & kalkulator HPP' },
      { href: '/untuk/warkop', label: 'Kasir warkop & kedai kopi' },
      { href: '/untuk/mahasiswa-wirausaha', label: 'Kasir untuk mahasiswa wirausaha' },
    ],
  },
  {
    slug: 'cara-mencatat-pesanan-bayar-nanti-dan-kasbon-warung',
    seoTitle: 'Cara Catat Utang Pelanggan & Kasbon Warung',
    seoDescription:
      'Cara rapi mencatat pesanan bayar nanti (Open Bill) dan kasbon pelanggan di warung supaya modal kulakan tidak macet dan uang laci tetap cocok.',
    h1: 'Cara Mencatat Utang Pelanggan (Bayar Nanti) di Warung',
    category: 'Operasional Warung',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    updatedLabel: '28 November 2026',
    readingMinutes: 5,
    keywords: [
      'cara mencatat utang pelanggan',
      'cara catat kasbon warung',
      'fitur open bill warkop',
      'manajemen arus kas warung',
    ],
    directAnswer:
      'Bedakan dua jenis bayar nanti di warung: pesanan meja yang dibayar di hari yang sama (Open Bill) dan utang jangka panjang lintas hari (kasbon). Pesanan meja cukup disimpan lewat fitur Hold Order / Open Bill di aplikasi kasir, sedangkan kasbon lintas hari wajib dicatat terpisah satu halaman per pelanggan dengan batas nominal jelas agar tidak mengacaukan uang laci.',
    sections: [
      {
        heading: 'Apa bedanya Open Bill (bayar nanti di meja) dengan kasbon lintas hari?',
        paragraphs: [
          'Di warkop dan warung makan, pelanggan sering memesan dulu lalu baru bayar satu atau dua jam kemudian setelah selesai makan atau nongkrong. Untuk kasus ini, gunakan fitur Simpan Pesanan / Open Bill (Hold Order) yang sudah tersedia di semua paket AKURA POS. Pesanan tetap rapi di daftar tertunda dan baru masuk uang laci saat benar-benar dibayar.',
          'Berbeda dengan itu, kasbon di warung kelontong biasanya dibayar mingguan atau saat gajian. Catatan kasbon tidak boleh langsung dicampur ke uang tunai laci agar kasir tidak panik melihat kas kurang saat tutup toko.',
        ],
      },
      {
        heading: 'Bagaimana format tabel pencatatan kasbon yang aman untuk warung?',
        paragraphs: [
          'Jika kamu melayani kasbon untuk tetangga atau pelanggan tetap, siapkan satu halaman khusus per nama pelanggan (atau satu lembar spreadsheet per pelanggan) dengan kolom jelas seperti contoh berikut:',
        ],
        table: {
          headers: ['Tanggal', 'Barang / Catatan', 'Tambah Utang', 'Bayar / Cicil', 'Sisa Utang'],
          rows: [
            ['2 Nov', 'Beras 5 kg + minyak 1 L', 'Rp92.000', '-', 'Rp92.000'],
            ['4 Nov', 'Telur 1 kg + gula 1 kg', 'Rp46.000', '-', 'Rp138.000'],
            ['7 Nov', 'Bayar tunai (cicil)', '-', 'Rp100.000', 'Rp38.000'],
          ],
        },
      },
      {
        heading: 'Aturan apa yang menjaga kasbon tidak menggerus modal kulakan?',
        paragraphs: [
          'Tanpa batas tegas, kasbon kecil dari 10 pelanggan bisa menahan jutaan rupiah modal belanja warung. Terapkan tiga aturan sederhana:',
        ],
        bullets: [
          'Tetapkan plafon maksimal per pelanggan sesuai kemampuan modal warung (misalnya maksimal Rp100.000 atau Rp200.000).',
          'Terapkan aturan lunas dulu sebelum tambah bon baru ketika sudah lewat batas waktu yang disepakati.',
          'Saat pelanggan mencicil atau melunasi utang, baru masukkan uangnya ke kas laci pada tanggal pembayaran diterima dan kurangi saldo di buku kasbon.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah AKURA POS sudah punya fitur buku kasbon / piutang pelanggan?',
        answer:
          'Di rilis v1.0.14 saat ini, AKURA POS sudah menyediakan Simpan Pesanan / Open Bill (Hold Order) untuk transaksi bayar nanti di meja pada hari yang sama. Namun fitur buku kasbon/piutang pelanggan jangka panjang (CRM) belum tersedia dan masuk rencana pengembangan berikutnya.',
      },
      {
        question: 'Apakah transaksi Open Bill di AKURA POS bisa ditambah item sebelum dibayar?',
        answer:
          'Bisa. Kamu cukup membuka daftar pesanan tersimpan, tambahkan menu tambahan, lalu selesaikan pembayaran tunai, QRIS statis, atau Split Bill saat pelanggan pulang.',
      },
    ],
    relatedLinks: [
      { href: '/untuk/warkop', label: 'Cara pakai Open Bill & Split Bill di warkop' },
      { href: '/untuk/warung-kelontong', label: 'Kasir untuk warung kelontong' },
      { href: '/blog/cara-tutup-shift-kasir-tanpa-selisih-kas', label: 'Cara tutup shift tanpa selisih uang laci' },
    ],
  },
  {
    slug: 'cara-pakai-barcode-scanner-di-kasir-hp',
    seoTitle: 'Cara Pakai Barcode Scanner di Kasir HP',
    seoDescription:
      'Cara scan barcode produk di kasir HP Android memakai kamera bawaan, scanner USB OTG, atau Bluetooth HID untuk mempercepat antrean warung kelontong.',
    h1: 'Cara Pakai Barcode Scanner di Kasir HP Android untuk Warung',
    category: 'Perangkat Kasir',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    updatedLabel: '28 November 2026',
    readingMinutes: 4,
    keywords: [
      'cara pakai barcode scanner di kasir HP',
      'kasir dengan scan barcode',
      'scanner barcode USB OTG android',
      'aplikasi kasir warung kelontong',
    ],
    directAnswer:
      'Kamu bisa langsung scan barcode barang di kasir HP Android tanpa beli alat tambahan cukup memakai kamera HP bawaan di AKURA POS. Jika antrean warung makin padat, sambungkan barcode scanner fisik lewat kabel USB OTG atau Bluetooth mode HID agar proses pindai berlangsung kurang dari satu detik tanpa menyentuh layar.',
    sections: [
      {
        heading: 'Apa bedanya scan pakai kamera HP vs barcode scanner fisik?',
        paragraphs: [
          'Keduanya didukung langsung oleh AKURA POS di semua paket (Free, Pro, maupun Lisensi). Pilih yang paling sesuai dengan jumlah transaksi harianmu:',
        ],
        table: {
          headers: ['Opsi Pemindai', 'Modal Tambahan', 'Paling Cocok Untuk'],
          rows: [
            [
              'Kamera HP Android bawaan',
              'Rp0 (langsung pakai HP kasir)',
              'Warung pemula atau toko dengan antrean santai hingga sedang.',
            ],
            [
              'Barcode scanner kabel USB + adapter OTG',
              'Relatif terjangkau, tanpa baterai',
              'Meja kasir tetap di toko kelontong/sembako yang ramai setiap hari.',
            ],
            [
              'Barcode scanner Bluetooth HID',
              'Tanpa kabel, perlu isi daya',
              'Kasir yang butuh mobilitas saat scan barang besar (dus air mineral, karung) atau stock opname rak.',
            ],
          ],
        },
      },
      {
        heading: 'Bagaimana langkah cepat mendaftarkan barcode barang pertama kali?',
        paragraphs: [
          'Supaya tidak capek mengetik nomor barcode 13 digit secara manual, ikuti urutan ringkas ini:',
        ],
        bullets: [
          'Buka menu Tambah Produk di AKURA POS, lalu ketuk ikon scan di kolom kode barcode.',
          'Arahkan kamera HP atau tembak barcode kemasan memakai scanner fisik sampai nomor otomatis terisi.',
          'Isi nama barang, harga modal (HPP), harga jual eceran, dan bila perlu harga grosir bertingkat, lalu simpan.',
          'Setelah tersimpan, setiap kali barang tersebut dipindai di layar Kasir, item langsung masuk keranjang secara otomatis.',
        ],
      },
      {
        heading: 'Tips agar scan kamera HP tetap cepat di warung yang lampunya redup',
        paragraphs: [
          'Pencahayaan sangat memengaruhi kecepatan fokus kamera HP. Letakkan meja kasir dekat sumber lampu putih atau aktifkan lampu flash di layar pemindai saat malam hari. Untuk barang curah tanpa barcode pabrik seperti telur kiloan atau kerupuk bal, biarkan kolom barcode kosong dan pilih lewat tombol kategori di layar kasir.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah fitur scan barcode di AKURA POS hanya untuk paket berbayar?',
        answer:
          'Tidak. Scan barcode lewat kamera HP maupun scanner fisik USB/Bluetooth HID aktif di semua paket, termasuk paket Free Rp0.',
      },
      {
        question: 'Apakah semua barcode scanner USB bisa disambungkan ke HP Android?',
        answer:
          'Umumnya scanner USB mode HID (yang bekerja seperti keyboard otomatis) bisa langsung dipakai di HP Android yang mendukung USB OTG cukup dengan menambahkan konektor OTG Type-C atau Micro-USB sesuai port HP.',
      },
    ],
    relatedLinks: [
      { href: '/untuk/warung-kelontong', label: 'Aplikasi kasir warung kelontong & sembako' },
      { href: '/fitur', label: 'Daftar fitur lengkap AKURA POS' },
      { href: '/download', label: 'Download AKURA POS untuk Android' },
    ],
  },
  {
    slug: 'cara-tutup-shift-kasir-tanpa-selisih-kas',
    seoTitle: 'Cara Tutup Shift Kasir Tanpa Selisih Uang',
    seoDescription:
      'Langkah praktis buka dan tutup shift kasir warung atau warkop supaya uang fisik di laci selalu cocok dengan catatan penjualan dan pengeluaran harian.',
    h1: 'Cara Tutup Shift Kasir Warung Supaya Uang Laci Tidak Selisih',
    category: 'Operasional Warung',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    updatedLabel: '28 November 2026',
    readingMinutes: 4,
    keywords: [
      'cara tutup shift kasir',
      'selisih kas laci warung',
      'rekonsiliasi kas harian UMKM',
      'aplikasi kasir shift',
    ],
    directAnswer:
      'Agar uang laci kasir tidak selisih saat ganti jaga atau tutup toko, jalankan empat langkah tetap setiap shift: catat modal receh awal sebelum transaksi pertama, pisahkan catatan penjualan tunai dan QRIS, catat setiap pengambilan uang laci untuk belanja kecil, lalu cocokkan uang fisik laci dengan ekspektasi sistem saat menutup shift.',
    sections: [
      {
        heading: 'Rumus sederhana mengecek kecocokan uang di laci kasir',
        paragraphs: [
          'Sebenarnya pengecekan uang laci di akhir shift hanya mengikuti satu rumus baku. Penyebab selisih hampir selalu muncul karena satu dari empat angka di bawah ini lupa dicatat.',
        ],
        table: {
          headers: ['Komponen Kas Shift', 'Contoh Angka Shift Sore', 'Keterangan'],
          rows: [
            ['Kas awal (modal kembalian)', '+ Rp200.000', 'Uang receh yang ditaruh di laci saat buka shift'],
            ['Total penjualan Tunai', '+ Rp640.000', 'Penjualan QRIS tidak masuk laci tunai'],
            ['Pengeluaran dari laci (es & galon)', '- Rp35.000', 'Wajib dicatat di menu Pengeluaran'],
            ['Ekspektasi uang fisik di laci', '= Rp805.000', 'Dibandingkan dengan uang nyata saat dihitung'],
          ],
        },
      },
      {
        heading: 'Apa penyebab paling umum uang laci kurang atau lebih saat tutup toko?',
        paragraphs: [
          'Jika hasil hitungan fisik berbeda dengan catatan sistem, periksa empat hal ini sebelum saling menyalahkan antar penjaga shift:',
        ],
        bullets: [
          'Belanja darurat di tengah jam ramai (es batu, plastik, kembalian tukar receh) diambil dari laci tapi lupa ditulis di Pengeluaran.',
          'Transaksi pembeli yang sebenarnya bayar lewat QRIS malah tertekan tombol Tunai (atau sebaliknya).',
          'Pesanan meja yang dibatalkan atau dikembalikan (refund) tidak dicatat di aplikasi.',
          'Uang pribadi pemilik atau penjaga tercampur dengan uang laci kasir.',
        ],
      },
      {
        heading: 'Bagaimana fitur Shift di AKURA POS mempermudah serah terima kas?',
        paragraphs: [
          'Di AKURA POS (tersedia di paket Free, Pro, maupun Lisensi), penjaga cukup mengetuk Buka Shift dan memasukkan kas awal. Sepanjang hari, transaksi tunai, QRIS statis, refund, dan pengeluaran operasional otomatis dihitung terpisah. Saat tutup shift, kamu tinggal memasukkan jumlah uang fisik di laci dan aplikasi langsung menampilkan status: PAS, KURANG, atau LEBIH beserta nominal selisihnya.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah fitur Buka/Tutup Shift tersedia di paket gratis AKURA POS?',
        answer:
          'Ya. Fitur Buka/Tutup Shift, perhitungan ekspektasi kas tunai, dan pencatatan pengeluaran operasional aktif di semua paket termasuk paket Free Rp0.',
      },
      {
        question: 'Apakah pembayaran QRIS ikut menambah ekspektasi uang tunai di laci?',
        answer:
          'Tidak. Penjualan yang dicatat sebagai QRIS dipisahkan dari perhitungan uang fisik laci tunai sehingga nominal kas laci saat tutup shift tetap akurat.',
      },
    ],
    relatedLinks: [
      { href: '/untuk/warkop', label: 'Aplikasi kasir warkop & kedai kopi' },
      { href: '/untuk/mahasiswa-wirausaha', label: 'Cara atur shift jaga booth mahasiswa' },
      { href: '/fitur', label: 'Lihat semua fitur kasir AKURA POS' },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
