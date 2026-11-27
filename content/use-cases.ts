import { brandConfig } from '../config/brand.ts'
import { pricingConfig, formatIDR, getProPeriodSummary } from './pricing.ts'

export interface UseCasePageData {
  slug: string
  shortName: string
  seoTitle: string
  seoDescription: string
  h1: string
  directAnswer: string
  keywords: string[]
  recommendedTier: {
    name: string
    priceSummary: string
    reason: string
    ctaHref: string
    ctaLabel: string
  }
  painPointsQuestion: string
  painPoints: Array<{
    problem: string
    howAkuraHelps: string
  }>
  dailyWorkflowQuestion: string
  dailyWorkflow: Array<{
    step: string
    detail: string
  }>
  honestNote: string
  faqs: Array<{
    question: string
    answer: string
  }>
  relatedBlogSlugs: string[]
}

const proMonthly = getProPeriodSummary('monthly')
const proYearly = getProPeriodSummary('yearly')
const licensePrice = formatIDR(
  pricingConfig.tiers.license.earlyBird.enabled
    ? pricingConfig.tiers.license.earlyBird.priceIDR
    : pricingConfig.tiers.license.regularPriceIDR
)

export const useCasePages: UseCasePageData[] = [
  {
    slug: 'warung-kelontong',
    shortName: 'Warung Kelontong',
    seoTitle: 'Aplikasi Kasir Warung Kelontong Offline',
    seoDescription:
      'Aplikasi POS warung kelontong dan sembako tanpa internet. Scan barcode kamera HP atau USB, harga grosir bertingkat otomatis, stok opname, mulai Rp0.',
    h1: 'Aplikasi Kasir Offline untuk Warung Kelontong & Sembako',
    directAnswer:
      'AKURA POS membantu pemilik warung kelontong mencatat ratusan hingga ribuan barang sembako tanpa butuh internet harian. Kamu bisa scan barcode kemasan pakai kamera HP atau scanner USB, mengatur harga grosir bertingkat saat pembeli ambil banyak, memantau stok menipis, serta melihat untung bersih setelah dipotong modal kulakan.',
    keywords: [
      'aplikasi POS warung',
      'aplikasi kasir warung kelontong',
      'kasir dengan scan barcode',
      'aplikasi kasir harga grosir bertingkat',
      'aplikasi kasir offline',
    ],
    recommendedTier: {
      name: 'Pro Prabayar atau Lisensi Sekali Bayar',
      priceSummary: `Mulai gratis Rp0 (maks 30 produk), Pro ${proYearly.formattedMonthlyEquivalent}/bln (5.000 produk + Excel), atau Lisensi sekali bayar ${licensePrice}`,
      reason:
        'Warung kelontong umumnya memiliki lebih dari 30 jenis barang. Paket Pro dan Lisensi membuka kapasitas hingga 5.000 SKU, impor katalog dari Excel, serta harga grosir multi-tier otomatis.',
      ctaHref: '/harga',
      ctaLabel: 'Lihat perbandingan paket Pro & Lisensi',
    },
    painPointsQuestion: 'Kenapa warung kelontong sering kerepotan dengan kasir manual atau kasir cloud?',
    painPoints: [
      {
        problem: 'Harga eceran dan grosir sering tertukar saat antre ramai',
        howAkuraHelps:
          'Fitur harga grosir bertingkat otomatis menurunkan harga satuan begitu jumlah beli di keranjang mencapai batas kuantitas (misalnya beli 5 bungkus atau 1 dus).',
      },
      {
        problem: 'Barang kemasan ratusan macam bikin susah hafal harga',
        howAkuraHelps:
          'Scan barcode langsung memakai kamera HP Android atau sambungkan barcode scanner USB/Bluetooth HID. Barang langsung masuk keranjang dengan harga pas.',
      },
      {
        problem: 'Sinyal di gang atau pasar sering hilang saat pembeli menunggu kembalian',
        howAkuraHelps:
          'Seluruh katalog dan transaksi tersimpan lokal di perangkat. Tidak ada loading muter meski kuota habis atau WiFi putus.',
      },
      {
        problem: 'Stok barang rusak, hilang, atau kedaluwarsa tidak tercatat',
        howAkuraHelps:
          'Buku besar mutasi stok dan fitur stock opname mencatat alasan selisih stok beserta peringatan otomatis ketika stok mendekati batas minimum.',
      },
    ],
    dailyWorkflowQuestion: 'Bagaimana alur pakai AKURA POS sehari-hari di warung kelontong?',
    dailyWorkflow: [
      {
        step: 'Pagi: Buka shift & masukkan kas awal',
        detail:
          'Catat uang receh kembalian di laci sebelum warung buka agar perhitungan kas malam tidak meleset.',
      },
      {
        step: 'Siang: Layani pembeli dengan scan barcode & harga grosir',
        detail:
          'Pindai kode barang pakai kamera HP atau scanner USB. Pembayaran tunai menghitung kembalian otomatis; QRIS statis toko bisa ditampilkan langsung di layar.',
      },
      {
        step: 'Belanja kulakan: Tambah stok & catat pengeluaran',
        detail:
          'Masukkan barang datang ke stok dan catat pengeluaran plastik atau ongkos angkut supaya laporan laba bersih akurat.',
      },
      {
        step: 'Malam: Tutup shift & cadangkan data',
        detail:
          'Hitung fisik uang laci untuk cek selisih kas, lalu simpan backup lokal file .akura atau sinkron ke Google Drive pribadi (Pro/Lisensi).',
      },
    ],
    honestNote:
      'Catatan status fitur v' +
      brandConfig.download.version +
      ': untuk catatan kasbon jangka panjang per pelanggan (buku utang CRM), fitur tersebut belum tersedia di versi ini dan masuk tahap pengembangan berikutnya. Untuk cetak struk, pratinjau 58mm/80mm, cetak lewat dialog sistem OS, dan kirim struk WhatsApp sudah tersedia, sedangkan koneksi langsung satu klik Bluetooth ESC/POS sedang disiapkan menuju rilis LTS.',
    faqs: [
      {
        question: 'Apakah barang warung yang jumlahnya ribuan harus diketik satu per satu?',
        answer:
          'Di paket Free (maks 30 produk) barang bisa diinput cepat sambil scan barcode. Untuk ribuan barang, paket Pro dan Lisensi menyediakan impor katalog Excel (.xlsx) dan CSV hingga 5.000 produk sekaligus.',
      },
      {
        question: 'Apakah warung kelontong bisa memakai Lisensi sekali bayar tanpa tagihan bulanan?',
        answer: `Bisa. Paket Lisensi (${licensePrice} Early-Bird untuk 1 perangkat) aktif selamanya dengan aktivasi kode offline, cocok untuk kasir toko kelontong yang tidak ingin biaya langganan bulanan.`,
      },
      {
        question: 'Kalau HP kasir warung rusak, apakah data barang dan penjualan ikut hilang?',
        answer: `Tidak selama kamu rutin mengekspor file cadangan lokal ${brandConfig.backupExtension} ke flashdisk/perangkat lain atau memakai backup otomatis ke Google Drive pribadi di paket Pro dan Lisensi.`,
      },
    ],
    relatedBlogSlugs: [
      'cara-pakai-barcode-scanner-di-kasir-hp',
      'cara-memilih-aplikasi-kasir-untuk-warung',
      'cara-mencatat-pesanan-bayar-nanti-dan-kasbon-warung',
    ],
  },
  {
    slug: 'warkop',
    shortName: 'Warkop & Kedai Kopi',
    seoTitle: 'Aplikasi Kasir Warkop & Kedai Kopi Offline',
    seoDescription:
      'Aplikasi kasir warkop dan kedai kopi kecil yang tetap jalan saat WiFi mati. Ada Open Bill meja, Split Bill patungan, shift kasir, dan hitung untung bersih.',
    h1: 'Aplikasi Kasir Offline untuk Warkop & Kedai Kopi Kecil',
    directAnswer:
      'AKURA POS dibuat untuk ritme kerja warkop dan kedai kopi yang ramai di jam nongkrong: pesanan pelanggan yang sering nambah bisa disimpan dulu lewat Open Bill (Hold Order), tagihan satu meja bisa dipecah pakai Split Bill patungan, dan pergantian shift jaga malam tetap rapi meski WiFi warkop sedang mati.',
    keywords: [
      'aplikasi kasir warkop',
      'aplikasi kasir kedai kopi kecil',
      'kasir split bill patungan',
      'aplikasi kasir tanpa internet',
      'aplikasi kasir UMKM gratis',
    ],
    recommendedTier: {
      name: 'Free (Gratis Selamanya) atau Pro Prabayar',
      priceSummary: `Free Rp0 selamanya (<= 30 menu), atau Pro ${proMonthly.formattedPrice}/30 hari (${proYearly.formattedMonthlyEquivalent}/bln tahunan) untuk Split Bill 3 mode & laporan PDF`,
      reason:
        'Banyak warkop memiliki daftar menu di bawah 30 item sehingga bisa langsung berjalan di paket Free Rp0. Kedai kopi dengan banyak varian dan butuh Split Bill per item serta laporan laba-rugi PDF cocok di paket Pro.',
      ctaHref: '/download',
      ctaLabel: 'Download Gratis untuk Warkop',
    },
    painPointsQuestion: 'Masalah apa di meja kasir warkop yang paling sering bikin pusing?',
    painPoints: [
      {
        problem: 'Pelanggan nongkrong pesan kopi dulu, sejam lagi tambah mi instan dan gorengan',
        howAkuraHelps:
          'Pakai Simpan Pesanan / Open Bill (Hold Order). Pesanan meja disimpan dalam satu klik, ditambah kapan saja, lalu dibayar sekaligus saat pulang.',
      },
      {
        problem: 'Anak tongkrongan satu meja minta bayar patungan sebagian tunai, sebagian QRIS',
        howAkuraHelps:
          'Fitur Split Bill memecah satu tagihan jadi Bagi Rata (tersedia di Free) atau Pilih Per Item dan Nominal Kustom (Pro/Lisensi), lengkap dengan struk masing-masing.',
      },
      {
        problem: 'Ganti shift sore ke malam sering beda hitungan uang laci',
        howAkuraHelps:
          'Buka/Tutup Shift otomatis membandingkan kas awal, penjualan tunai, dan pengeluaran beli es batu/galon/gas dengan uang fisik di laci.',
      },
      {
        problem: 'Omzet kelihatan ramai tapi untung bersih tidak jelas',
        howAkuraHelps:
          'Masukkan harga pokok (HPP) per menu dan catat belanja operasional harian agar laporan langsung menampilkan untung bersih, bukan cuma omzet kotor.',
      },
    ],
    dailyWorkflowQuestion: 'Bagaimana cara kerja AKURA POS saat jam ramai di warkop?',
    dailyWorkflow: [
      {
        step: 'Catat pesanan per meja (Open Bill)',
        detail:
          'Ketuk menu kopi, teh, dan camilan lalu simpan sebagai pesanan tertunda jika pelanggan belum langsung bayar.',
      },
      {
        step: 'Pecah tagihan saat pelanggan patungan',
        detail:
          'Pilih Split Bill untuk membagi rata atau memilih item per orang tanpa perlu menghitung ulang memakai kalkulator terpisah.',
      },
      {
        step: 'Catat belanja kecil langsung dari kas laci',
        detail:
          'Saat beli es kristal, susu, atau galon di tengah shift, catat di menu Pengeluaran agar laci kasir tidak dianggap kurang saat tutup.',
      },
      {
        step: 'Tutup shift & kirim struk digital bila diminta',
        detail:
          'Cek selisih kas di akhir shift. Struk bisa dikirim lewat WhatsApp, PDF, atau dicetak melalui dialog cetak sistem OS.',
      },
    ],
    honestNote:
      'Catatan status fitur v' +
      brandConfig.download.version +
      ': AKURA POS mendukung tampilan QRIS Statis milik kedai (bebas potongan tambahan per transaksi dengan verifikasi manual kasir). QRIS Dinamis otomatis dan tampilan layar dapur (KDS) belum tersedia pada versi ini.',
    faqs: [
      {
        question: 'Apakah paket Free Rp0 cukup untuk warkop dengan menu standar?',
        answer:
          'Ya, jika menu aktif warkop maksimal 30 item. Paket Free sudah mencakup transaksi offline tanpa batas harian, Open Bill (Simpan Pesanan), Split Bill Bagi Rata, buka/tutup shift, dan pencatatan pengeluaran.',
      },
      {
        question: 'Apakah Split Bill bisa memilih item masing-masing orang?',
        answer:
          'Bisa. Mode Bagi Rata tersedia di paket Free, sedangkan mode Pilih Per Item dan Nominal Kustom tersedia di paket Pro dan Lisensi.',
      },
      {
        question: 'Kalau WiFi warkop lemot karena dipakai pelanggan, apakah kasir ikut lemot?',
        answer:
          'Tidak. Semua transaksi kasir berjalan 100% lokal di memori HP atau perangkat kasir tanpa menunggu koneksi WiFi.',
      },
    ],
    relatedBlogSlugs: [
      'cara-tutup-shift-kasir-tanpa-selisih-kas',
      'cara-hitung-hpp-umkm-dan-margin-jual',
      'aplikasi-kasir-tanpa-internet-untuk-umkm',
    ],
  },
  {
    slug: 'pedagang-kaki-lima',
    shortName: 'Pedagang Kaki Lima & Starling',
    seoTitle: 'Aplikasi Kasir Pedagang Kaki Lima & Starling',
    seoDescription:
      'Aplikasi kasir Android ringan dan gratis untuk pedagang kaki lima, gerobak, dan starling. Jalan tanpa kuota internet, catat modal harian, struk WhatsApp.',
    h1: 'Aplikasi Kasir Android Ringan untuk Pedagang Kaki Lima & Starling',
    directAnswer:
      'Untuk pedagang gerobak, booth pinggir jalan, dan penjual kopi keliling (starling), aplikasi kasir harus cepat dibuka dengan satu tangan dan tidak boros kuota. AKURA POS berjalan ringan di HP Android 5.0+ tanpa internet, gratis selamanya hingga 30 menu, serta otomatis menghitung untung bersih harian setelah dipotong belanja bahan.',
    keywords: [
      'aplikasi kasir pedagang kaki lima',
      'aplikasi kasir starling',
      'aplikasi kasir android ringan',
      'aplikasi kasir UMKM gratis',
      'aplikasi kasir tanpa internet',
    ],
    recommendedTier: {
      name: 'Free (Gratis Selamanya)',
      priceSummary: 'Rp0 selamanya, tanpa kedaluwarsa, tanpa batas transaksi per hari',
      reason:
        'Pedagang kaki lima dan starling biasanya menjual 5 sampai 25 jenis menu. Paket Free Rp0 sudah menampung seluruh kebutuhan jualan harian tanpa biaya bulanan sama sekali.',
      ctaHref: '/download',
      ctaLabel: 'Download APK Gratis Sekarang',
    },
    painPointsQuestion: 'Kenapa pedagang keliling dan gerobak butuh catatan kasir langsung di HP?',
    painPoints: [
      {
        problem: 'Uang modal belanja besok sering tercampur dengan uang untung harian',
        howAkuraHelps:
          'Catat modal per porsi dan belanja harian (es, cup, gas, parkir) di menu Pengeluaran. Malam hari langsung kelihatan berapa uang modal dan berapa laba bersih yang boleh dipakai.',
      },
      {
        problem: 'Jualan di pinggir jalan bikin kuota sering habis atau sinyal naik-turun',
        howAkuraHelps:
          'AKURA POS bekerja 100% offline. Tidak perlu paket data aktif untuk melayani pembeli dari pagi sampai malam.',
      },
      {
        problem: 'Tidak sempat membawa mesin kasir besar atau printer kertas',
        howAkuraHelps:
          'Cukup satu HP Android di kantong. Jika pembeli kantor atau rombongan minta nota, tinggal kirim struk digital langsung ke WhatsApp mereka.',
      },
      {
        problem: 'HP Android spesifikasi standar sering lemot kalau aplikasi terlalu berat',
        howAkuraHelps:
          'Mendukung mulai Android 5.0+ (disarankan 8.0+) dengan penyimpanan data langsung di perangkat agar respons ketukan menu tetap cepat.',
      },
    ],
    dailyWorkflowQuestion: 'Bagaimana cara pakai praktis saat jualan keliling atau di gerobak?',
    dailyWorkflow: [
      {
        step: 'Siapkan 10-25 menu favorit sekali di awal',
        detail:
          'Masukkan harga jual dan estimasi modal (HPP) tiap minuman atau makanan. Cukup diatur sekali saja.',
      },
      {
        step: 'Ketuk menu tiap ada pembeli, kembalian otomatis dihitung',
        detail:
          'Tidak perlu bingung hitung kembalian saat pembeli antre. Bisa terima tunai maupun tampilkan gambar QRIS statis milikmu di layar HP.',
      },
      {
        step: 'Catat pengeluaran di tengah jalan',
        detail:
          'Beli es batu tambahan, air galon, atau kantong plastik? Catat dalam 5 detik supaya hitungan uang di tas selalu cocok.',
      },
      {
        step: 'Cek laporan 30 hari & backup rutin file .akura',
        detail:
          'Setiap malam lihat total omzet dan laba bersih, lalu simpan file cadangan .akura agar riwayat jualan tetap aman.',
      },
    ],
    honestNote:
      'Catatan status fitur v' +
      brandConfig.download.version +
      ': paket Free mencakup laporan layar 30 hari terakhir dan backup file lokal .akura gratis selamanya. Ekspor PDF/Excel serta backup otomatis ke Google Drive tersedia jika suatu saat usahamu naik ke paket Pro.',
    faqs: [
      {
        question: 'Apakah paket Free AKURA POS ada batas masa coba atau iklan mengganggu?',
        answer:
          'Paket Free berlaku selamanya tanpa masa kedaluwarsa dan tanpa batas jumlah transaksi harian, dengan batas katalog maksimal 30 produk aktif.',
      },
      {
        question: 'Apakah wajib punya printer thermal untuk pakai AKURA POS?',
        answer:
          'Tidak wajib. Kamu bisa langsung melayani pembeli tanpa printer, dan jika ada pembeli yang meminta bukti bayar, kamu bisa membagikan struk digital lewat WhatsApp atau PDF.',
      },
      {
        question: 'Apakah kuota internet terpakai saat mencatat transaksi?',
        answer:
          'Tidak. Pencatatan penjualan, stok, dan pengeluaran berjalan sepenuhnya offline di memori HP tanpa memakai kuota internet.',
      },
    ],
    relatedBlogSlugs: [
      'aplikasi-kasir-tanpa-internet-untuk-umkm',
      'cara-hitung-hpp-umkm-dan-margin-jual',
      'cara-tutup-shift-kasir-tanpa-selisih-kas',
    ],
  },
  {
    slug: 'mahasiswa-wirausaha',
    shortName: 'Mahasiswa Wirausaha',
    seoTitle: 'Aplikasi Kasir Mahasiswa Wirausaha & Bazar',
    seoDescription:
      'Aplikasi kasir gratis untuk mahasiswa wirausaha, booth bazar kampus, dan danus organisasi. Hitung HPP modal, Split Bill, shift jaga tim, jalan tanpa WiFi.',
    h1: 'Aplikasi Kasir Gratis untuk Mahasiswa Wirausaha & Bazar Kampus',
    directAnswer:
      'Saat buka booth bazar kampus, jualan danus himpunan, atau merintis usaha sampingan kos, kendala utamanya adalah pembukuan berantakan saat ganti piket dan WiFi aula yang sering macet. AKURA POS gratis Rp0 untuk maksimal 30 menu, jalan 100% offline, menghitung HPP bahan, dan mencatat selisih uang kas tiap ganti shift jaga.',
    keywords: [
      'aplikasi kasir mahasiswa wirausaha',
      'aplikasi kasir bazar kampus',
      'aplikasi kasir UMKM gratis',
      'cara hitung HPP usaha mahasiswa',
      'aplikasi kasir offline android',
    ],
    recommendedTier: {
      name: 'Free (Gratis Selamanya)',
      priceSummary: 'Rp0 selamanya, tanpa kartu kredit, cocok untuk usaha rintisan & event kampus',
      reason:
        'Usaha mahasiswa, bazar, dan dana usaha (danus) umumnya menjual di bawah 30 SKU. Paket Free langsung menyediakan transaksi offline tanpa batas, kalkulator HPP dasar, shift kasir, dan Split Bill Bagi Rata.',
      ctaHref: '/download',
      ctaLabel: 'Download Gratis untuk Usaha Kampus',
    },
    painPointsQuestion: 'Kenapa jualan mahasiswa dan bazar kampus sering rugi meski dagangan ludes?',
    painPoints: [
      {
        problem: 'Ganti piket jaga booth antar teman sering bikin uang kas tidak cocok',
        howAkuraHelps:
          'Setiap pergantian jaga cukup tutup shift di aplikasi. Uang kas awal, penjualan tunai, dan pengeluaran langsung dibandingkan dengan uang fisik di kotak kas.',
      },
      {
        problem: 'Harga jual cuma nebak, padahal modal kemasan dan bahan habis tergerus',
        howAkuraHelps:
          'Kalkulator HPP membantu menghitung biaya bahan dan kemasan per porsi sehingga margin untung jelas sebelum mulai jualan.',
      },
      {
        problem: 'Bazar di lapangan atau basement kampus sering tidak ada sinyal internet',
        howAkuraHelps:
          'Transaksi 100% offline membuat antrean mahasiswa tetap lancar tanpa menunggu sinyal atau tethering.',
      },
      {
        problem: 'Laporan pertanggungjawaban (LPJ) ke tim atau panitia susah direkap',
        howAkuraHelps:
          'Semua transaksi, pengeluaran belanja bahan, dan laba bersih sudah terekam rapi per hari (dan bisa diekspor ke PDF/Excel di paket Pro jika butuh dokumen LPJ otomatis).',
      },
    ],
    dailyWorkflowQuestion: 'Cara cepat pakai AKURA POS untuk booth bazar atau usaha sampingan:',
    dailyWorkflow: [
      {
        step: 'Sebelum acara: Input menu & estimasi HPP',
        detail:
          'Masukkan maksimal 30 menu di paket Free beserta harga modal masing-masing produk.',
      },
      {
        step: 'Saat jaga booth: Pakai 1 HP kasir bersama & buka shift per sesi',
        detail:
          'Tiap anggota yang mulai jaga mencatat kas awal, lalu menutup shift saat digantikan anggota berikutnya agar transparan.',
      },
      {
        step: 'Terima tunai & QRIS statis organisasi/usaha',
        detail:
          'Tampilkan gambar QRIS langsung di layar kasir saat pembeli tidak bawa uang pas, lalu centang verifikasi manual setelah dana masuk.',
      },
      {
        step: 'Selesai acara: Cek laba bersih & simpan backup .akura',
        detail:
          'Lihat ringkasan omzet, HPP, pengeluaran, dan untung bersih untuk bahan evaluasi tim atau laporan tugas kewirausahaan.',
      },
    ],
    honestNote:
      'Catatan status fitur v' +
      brandConfig.download.version +
      ': saat ini 1 toko menggunakan 1 perangkat kasir utama (fitur multi-kasir login terpisah sedang dalam pengembangan). Untuk piket tim bazar, cukup gunakan 1 HP kasir bergantian dengan fitur Buka/Tutup Shift.',
    faqs: [
      {
        question: 'Apakah mahasiswa harus bayar langganan untuk pakai AKURA POS di bazar kampus?',
        answer:
          'Tidak. Paket Free Rp0 bisa dipakai selamanya tanpa kartu kredit, tanpa batas transaksi harian, untuk maksimal 30 produk aktif.',
      },
      {
        question: 'Bagaimana kalau booth dijaga 3 mahasiswa bergantian pagi, siang, dan sore?',
        answer:
          'Gunakan 1 HP kasir untuk booth, lalu lakukan Buka Shift saat mulai jaga dan Tutup Shift saat serah terima ke penjaga berikutnya agar selisih uang tunai tercatat jelas.',
      },
      {
        question: 'Apakah data bazar bisa disimpan untuk laporan tugas kewirausahaan?',
        answer:
          'Bisa. Riwayat laporan 30 hari terakhir dapat dilihat langsung di paket Free dan dicadangkan ke file .akura. Jika butuh ekspor otomatis ke PDF A4 atau Excel, fitur tersebut tersedia di paket Pro.',
      },
    ],
    relatedBlogSlugs: [
      'cara-hitung-hpp-umkm-dan-margin-jual',
      'cara-tutup-shift-kasir-tanpa-selisih-kas',
      'cara-memilih-aplikasi-kasir-untuk-warung',
    ],
  },
]

export function getUseCaseBySlug(slug: string): UseCasePageData | undefined {
  return useCasePages.find((item) => item.slug === slug)
}
