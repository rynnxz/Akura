'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Language = 'id' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  id: {
    // Navbar
    'nav.features': 'Fitur',
    'nav.preview': 'Preview',
    'nav.benefit': 'Manfaat',
    'nav.pricing': 'Harga',
    'nav.faq': 'FAQ',

    // Hero
    'hero.badge': 'Tersedia Sekarang — AKURA POS v1.0.14',
    'hero.title': 'Kelola Bisnis Lebih Mudah dengan',
    'hero.titleHighlight': 'AKURA POS',
    'hero.description': 'Sistem Point of Sale modern untuk membantu bisnis Anda mengelola transaksi, stok, laporan, dan pelanggan dalam satu platform.',
    'hero.cta': 'Download Sekarang',
    'hero.features': 'Lihat Fitur',
    'hero.stats': 'Prototype Release',

    // Trusted By
    'trusted.title': 'Dipercaya oleh',
    'trusted.subtitle': 'Bisnis di Berbagai Industri',

    // Features
    'features.title': 'Semua yang Anda Butuhkan untuk Kelola Bisnis',
    'features.description': 'AKURA dilengkapi fitur lengkap untuk operasional bisnis yang efisien dan terorganisir.',
    'features.fast': 'Transaksi Cepat',
    'features.fastDesc': 'Kasir kilat, tidak perlu antri panjang.',
    'features.product': 'Manajemen Produk',
    'features.productDesc': 'Kelola katalog, harga, dan varian produk.',
    'features.stock': 'Manajemen Stok',
    'features.stockDesc': 'Pantau stok real-time, hindari kehabisan barang.',
    'features.report': 'Laporan & Analitik Real-Time',
    'features.reportDesc': 'Lihat penjualan, tren, plus ekspor data.',
    'features.branch': 'Multi-Cabang',
    'features.branchDesc': 'Semua cabang dikelola dari satu dashboard.',
    'features.qris': 'QRIS & Digital Payment',
    'features.qrisDesc': 'Terima pembayaran digital tanpa ribet.',
    'features.customer': 'Manajemen Pelanggan & Analitik',
    'features.customerDesc': 'Simpan data pelanggan dan pola belanja.',
    'features.staff': 'Role Staff & Admin',
    'features.staffDesc': 'Atur hak akses setiap karyawan.',
    'features.operational': 'Manajemen Biaya Operasional',
    'features.operationalDesc': 'Catat pengeluaran untuk laba-rugi akurat.',
    'features.closedBill': 'Manajemen Closed Bill',
    'features.closedBillDesc': 'Lacak pelanggan bayar nanti dengan mudah.',
    'features.stockAlert': 'Pengingat Stok Minimum',
    'features.stockAlertDesc': 'Notifikasi otomatis saat stok hampir habis.',

    // Preview
    'preview.title': 'Pantau Bisnis dalam Satu Dashboard',
    'preview.description': 'Lihat performa penjualan, stok produk, transaksi terbaru, dan laporan bisnis secara real-time.',
    'preview.revenue': 'Revenue chart & statistik penjualan',
    'preview.inventory': 'Status inventaris & stok produk',
    'preview.product': 'Produk terlaris secara otomatis',
    'preview.growth': 'Indikator pertumbuhan bulanan',

    // Benefits
    'benefits.title': 'Kenapa AKURA?',
    'benefits.subtitle': 'Dirancang khusus untuk UMKM, retail, restoran, café, dan minimarket di Indonesia.',
    'benefits.easy': 'Mudah Digunakan',
    'benefits.easyDesc': 'Antarmuka intuitif, siapapun bisa pakai tanpa training khusus.',
    'benefits.affordable': 'Harga Terjangkau',
    'benefits.affordableDesc': 'Paket fleksibel sesuai budget UMKM dan bisnis kecil.',
    'benefits.support': 'Support Lokal',
    'benefits.supportDesc': 'Tim support berbahasa Indonesia siap membantu Anda.',
    'benefits.cloud': 'Cloud-Based',
    'benefits.cloudDesc': 'Akses dari mana saja, data tersimpan aman di cloud.',
    'benefits.update': 'Update Gratis',
    'benefits.updateDesc': 'Fitur baru dan improvement tanpa biaya tambahan.',
    'benefits.secure': 'Aman & Terpercaya',
    'benefits.secureDesc': 'Enkripsi data dan backup otomatis untuk keamanan bisnis.',

    // AI Assistant
    'ai.badge': 'AKURA AI',
    'ai.title': 'Lebih Cerdas dengan',
    'ai.titleHighlight': 'AKURA AI',
    'ai.description': 'AKURA AI membantu menganalisis tren penjualan, memprediksi stok yang akan habis, dan memberikan rekomendasi bisnis secara otomatis.',
    'ai.prediction': 'Prediksi stok menipis',
    'ai.recommendation': 'Rekomendasi produk terlaris',
    'ai.insight': 'Insight penjualan otomatis',
    'ai.summary': 'Ringkasan laporan harian',

    // Pricing
    'pricing.title': 'Pilih Paket Sesuai Kebutuhan Bisnis',
    'pricing.subtitle': 'Harga final akan diumumkan saat peluncuran resmi.',
    'pricing.popular': 'Paling Popular',
    'pricing.comingSoon': 'Segara Hadir',
    'pricing.cta': 'Download Sekarang',
    'pricing.basic': 'Basic',
    'pricing.basicTag': 'Untuk UMKM kecil',
    'pricing.pro': 'Pro',
    'pricing.proTag': 'Untuk bisnis berkembang',
    'pricing.enterprise': 'Enterprise',
    'pricing.enterpriseTag': 'Untuk bisnis besar',
    'pricing.feature.branch1': '1 cabang',
    'pricing.feature.productMgmt': 'Manajemen produk',
    'pricing.feature.basicTrans': 'Transaksi dasar',
    'pricing.feature.simpleReport': 'Laporan sederhana',
    'pricing.feature.multiStaff': 'Multi staff',
    'pricing.feature.realtimeReport': 'Laporan real-time',
    'pricing.feature.qrisPayment': 'Pembayaran QRIS',
    'pricing.feature.salesAnalytics': 'Analitik penjualan',
    'pricing.feature.customerMgmt': 'Manajemen pelanggan',
    'pricing.feature.multiBranch': 'Multi cabang',
    'pricing.feature.customFeature': 'Kustom fitur',
    'pricing.feature.advancedAnalytics': 'Advanced analitik',
    'pricing.feature.prioritySupport': 'Dukungan prioritas',
    'pricing.feature.dedicatedOnboarding': 'Dedicated onboarding',

    // Early Access
    'early.title': 'Gabung Early Access',
    'early.subtitle': 'Jadilah pengguna pertama saat AKURA resmi diluncurkan.',
    'early.description': 'AKURA sedang dalam tahap pengembangan. Daftarkan email Anda sekarang untuk mendapatkan akses lebih awal, update fitur terbaru, dan penawaran eksklusif saat peluncuran.',
    'early.name': 'Nama Lengkap',
    'early.namePlaceholder': 'Masukkan nama lengkap',
    'early.email': 'Email',
    'early.emailPlaceholder': 'nama@email.com',
    'early.phone': 'Nomor WhatsApp',
    'early.phonePlaceholder': '08123456789',
    'early.business': 'Business Type',
    'early.businessPlaceholder': 'Pilih jenis bisnis',
    'early.location': 'Lokasi Bisnis',
    'early.locationPlaceholder': 'Kota/Kabupaten',
    'early.message': 'Pesan (Optional)',
    'early.messagePlaceholder': 'Ceritakan lebih lanjut tentang bisnis Anda',
    'early.submit': 'Daftar Sekarang',
    'early.submitting': 'Mengirim...',
    'early.successTitle': 'Terima kasih sudah mendaftar!',
    'early.successDesc': 'Kami akan menghubungi Anda melalui email/WhatsApp saat AKURA siap diluncurkan.',
    'early.backHome': 'Kembali ke Beranda',

    // Download
    'download.title': 'Download AKURA POS',
    'download.description': 'AKURA POS v1.0.14 sudah tersedia untuk diunduh.',
    'download.version': 'v1.0.14 — Prototype Release',
    'download.official': 'Download Resmi',
    'download.officialDesc': 'Download langsung dari server resmi AKURA.',
    'download.btn': 'Download',
    'download.includesTitle': 'Yang termasuk dalam release ini:',
    'download.highlight1': 'Manajemen transaksi',
    'download.highlight2': 'Manajemen stok & produk',
    'download.highlight3': 'Laporan penjualan',
    'download.highlight4': 'Multi staff & role',
    'download.note': 'Versi prototype — beberapa fitur masih dalam pengembangan.',

    // Changelog
    'changelog.title': 'Apa yang Baru di v1.0.14',
    'changelog.description': 'Peningkatan keamanan aplikasi, perlindungan akses Firebase, dan kesiapan build release Android.',
    'changelog.releaseDate': 'Dirilis 25 Juli 2026',
    'changelog.security': 'Keamanan',
    'changelog.security1': 'Firebase App Check memakai debug provider pada debug build dan Play Integrity provider pada release build',
    'changelog.security2': 'Mutasi subscription dan penulisan app_config dari aplikasi client ditolak oleh Firestore Security Rules',
    'changelog.security3': 'Akses data pengguna dan toko dibatasi berdasarkan UID serta ownership, dengan default deny untuk path Firestore yang tidak dikenal',
    'changelog.security4': 'Kredensial signing release tidak disimpan secara hardcoded pada konfigurasi Gradle',
    'changelog.security5': 'HTTP cleartext diblok melalui Android Network Security Config',
    'changelog.fixes': 'Perbaikan',
    'changelog.fixes1': 'Version check memakai dokumen app_config/current dan membaca versi aplikasi dari metadata package',
    'changelog.fixes2': 'Payload bug report disesuaikan dengan whitelist Firestore Security Rules',
    'changelog.fixes3': 'Field pribadi dan field priority yang tidak diizinkan dihapus dari payload bug report',
    'changelog.fixes4': 'createdAt pada bug report memakai server timestamp',
    'changelog.fixes5': 'Paket Gratis diselaraskan sebagai paket tanpa batas penggunaan dasar, sedangkan paket Pro ditampilkan sebagai pratinjau yang belum dapat diaktifkan',
    'changelog.android': 'Build dan Android',
    'changelog.android1': 'Metadata aplikasi diperbarui ke version name 1.0.14 dan build number 14',
    'changelog.android2': 'Android tetap mengambil versionName dan versionCode dari konfigurasi Flutter',
    'changelog.android3': 'Release build memakai R8 minification, resource shrinking, serta aturan ProGuard minimal',
    'changelog.android4': 'Konfigurasi release sebelumnya berhasil divalidasi dengan Dart obfuscation dan split debug info untuk tiga ABI Android',
    'changelog.testing': 'Pengujian',
    'changelog.testing1': 'Firestore Security Rules diuji melalui Firebase Emulator: 16 test berhasil dan 0 test gagal',
    'changelog.testing2': 'Pengujian pricing plan: 4 test berhasil dan 0 test gagal',
    'changelog.testing3': 'Validasi release sebelumnya menghasilkan tiga APK ABI dengan signature yang sama, tidak debuggable, dan menolak HTTP cleartext',
    'changelog.testing4': 'APK bermetadata v1.0.14 belum dibangun ulang; sideload dan alur runtime lengkap pada perangkat fisik juga belum selesai',
    'changelog.testing5': 'flutter analyze masih memiliki 4 temuan lama yang tidak berasal dari perubahan metadata rilis ini',
    'changelog.notes': 'Catatan',
    'changelog.notes1': 'AKURA tetap menggunakan pendekatan offline-first',
    'changelog.notes2': 'Firebase API key pada aplikasi client tidak dianggap sebagai secret utama',
    'changelog.notes3': 'Perlindungan data bergantung pada Firebase Authentication, Firestore Security Rules, dan Firebase App Check',
    'changelog.notes4': 'Obfuscation memperlambat reverse engineering, tetapi tidak membuat APK mustahil dianalisis',
    'changelog.notes5': 'App Check enforcement belum dinyatakan aktif karena belum diaktifkan dan diverifikasi melalui Firebase Console',
    'changelog.versionInfo': 'Informasi Versi',
    'changelog.versionName': 'Version name: 1.0.14',
    'changelog.buildNumber': 'Build number: 14',

    // Testimonials
    'testimonials.title': 'Apa Kata Mereka?',
    'testimonials.subtitle': 'Feedback dari bisnis yang sudah menggunakan AKURA.',

    // FAQ
    'faq.title': 'Pertanyaan yang Sering Diajukan',
    'faq.umkm.question': 'Apakah AKURA cocok untuk UMKM?',
    'faq.umkm.answer': 'Tentu. AKURA dirancang khusus agar mudah digunakan oleh UMKM, retail, café, restoran, dan minimarket — tanpa perlu pengetahuan teknis.',
    'faq.available.question': 'Apakah AKURA sudah bisa digunakan sekarang?',
    'faq.available.answer': 'Ya! AKURA v1.0.14 sudah tersedia sebagai prototype release. Anda bisa langsung download dan gunakan untuk bisnis Anda.',
    'faq.qris.question': 'Apakah mendukung QRIS?',
    'faq.qris.answer': 'Ya. AKURA mendukung pembayaran QRIS dan metode pembayaran digital lainnya untuk mempermudah transaksi pelanggan Anda.',
    'faq.multiBranch.question': 'Apakah bisa digunakan untuk multi cabang?',
    'faq.multiBranch.answer': 'Bisa. Fitur multi-cabang memungkinkan Anda mengelola seluruh cabang bisnis dari satu dashboard terpusat.',
    'faq.mobile.question': 'Apakah tersedia aplikasi mobile?',
    'faq.mobile.answer': 'AKURA dirancang responsif dan dapat diakses dari berbagai perangkat. Aplikasi mobile khusus sedang dalam roadmap pengembangan kami.',
    'faq.earlyAccess.question': 'Bagaimana cara download AKURA?',
    'faq.earlyAccess.answer': 'Klik tombol Download di halaman ini, lalu pilih sumber download (GitHub atau Google Drive). Aplikasi akan langsung terunduh.',

    // Final CTA
    'cta.title': 'Siap Membawa Bisnis Anda ke Level Berikutnya?',
    'cta.description': 'Download AKURA POS sekarang dan mulai kelola bisnis Anda dengan lebih mudah dan efisien.',
    'cta.primary': 'Download Sekarang',
    'cta.secondary': 'Lihat Preview Dashboard',

    // Footer
    'footer.description': 'Platform POS modern untuk membantu bisnis mengelola transaksi, stok, laporan, dan pelanggan dalam satu sistem.',
    'footer.product': 'Produk',
    'footer.company': 'Perusahaan',
    'footer.about': 'Tentang',
    'footer.contact': 'Kontak',
    'footer.copyright': '© 2026 AKURA. All rights reserved.',
  },
  en: {
    // Navbar
    'nav.features': 'Features',
    'nav.preview': 'Preview',
    'nav.benefit': 'Benefit',
    'nav.pricing': 'Pricing',
    'nav.faq': 'FAQ',

    // Hero
    'hero.badge': 'Available Now — AKURA POS v1.0.14',
    'hero.title': 'Manage Your Business Easier with',
    'hero.titleHighlight': 'AKURA POS',
    'hero.description': 'Modern Point of Sale system to help your business manage transactions, inventory, reports, and customers in one platform.',
    'hero.cta': 'Download Now',
    'hero.features': 'See Features',
    'hero.stats': 'Prototype Release',

    // Trusted By
    'trusted.title': 'Trusted by',
    'trusted.subtitle': 'Businesses Across Industries',

    // Features
    'features.title': 'Everything You Need to Manage Your Business',
    'features.description': 'AKURA comes with complete features for efficient and organized business operations.',
    'features.fast': 'Fast Transactions',
    'features.fastDesc': 'Lightning-fast cashier system, no more long queues.',

    'features.product': 'Product Management',
    'features.productDesc': 'Manage product catalogs, pricing, and variants.',

    'features.stock': 'Inventory Management',
    'features.stockDesc': 'Monitor stock levels in real-time and avoid stock shortages.',

    'features.report': 'Real-Time Reports & Analytics',
    'features.reportDesc': 'Track sales, trends, and export data easily.',
    'features.branch': 'Multi-Branch Management',
    'features.branchDesc': 'Manage all branches from a single dashboard.',
    'features.qris': 'QRIS & Digital Payments',
    'features.qrisDesc': 'Accept digital payments with ease.',
    'features.customer': 'Customer Management & Analytics',
    'features.customerDesc': 'Store customer data and analyze purchasing behavior.',
    'features.staff': 'Staff & Admin Roles',
    'features.staffDesc': 'Set access permissions for each employee.',
    'features.operational': 'Operational Expense Management',
    'features.operationalDesc': 'Record expenses for accurate profit and loss tracking.',
    'features.closedBill': 'Closed Bill Management',
    'features.closedBillDesc': 'Easily track customers who pay later.',
    'features.stockAlert': 'Low Stock Alerts',
    'features.stockAlertDesc': 'Receive automatic notifications when stock is running low.',

    // Preview
    'preview.title': 'Monitor Business in One Dashboard',
    'preview.description': 'View sales performance, product stock, recent transactions, and business reports in real-time.',
    'preview.revenue': 'Revenue chart & sales statistics',
    'preview.inventory': 'Inventory status & product stock',
    'preview.product': 'Best-selling products automatically',
    'preview.growth': 'Monthly growth indicators',

    // Benefits
    'benefits.title': 'Why AKURA?',
    'benefits.subtitle': 'Specially designed for SMEs, retail, restaurants, cafés, and minimarkets in Indonesia.',
    'benefits.easy': 'Easy to Use',
    'benefits.easyDesc': 'Intuitive interface, anyone can use without special training.',
    'benefits.affordable': 'Affordable Price',
    'benefits.affordableDesc': 'Flexible packages according to SME and small business budgets.',
    'benefits.support': 'Local Support',
    'benefits.supportDesc': 'Indonesian-speaking support team ready to help you.',
    'benefits.cloud': 'Cloud-Based',
    'benefits.cloudDesc': 'Access from anywhere, data stored securely in the cloud.',
    'benefits.update': 'Free Updates',
    'benefits.updateDesc': 'New features and improvements at no extra cost.',
    'benefits.secure': 'Safe & Trusted',
    'benefits.secureDesc': 'Data encryption and automatic backup for business security.',

    // AI Assistant
    'ai.badge': 'AKURA AI',
    'ai.title': 'Smarter with',
    'ai.titleHighlight': 'AKURA AI',
    'ai.description': 'AKURA AI helps analyze sales trends, predict low stock, and provide business recommendations automatically.',
    'ai.prediction': 'Low stock prediction',
    'ai.recommendation': 'Best-selling product recommendations',
    'ai.insight': 'Automatic sales insights',
    'ai.summary': 'Daily report summary',

    // Pricing
    'pricing.title': 'Choose a Plan That Fits Your Business',
    'pricing.subtitle': 'Final pricing will be announced at official launch.',
    'pricing.popular': 'Most Popular',
    'pricing.comingSoon': 'Coming Soon',
    'pricing.cta': 'Download Now',
    'pricing.basic': 'Basic',
    'pricing.basicTag': 'For small SMEs',
    'pricing.pro': 'Pro',
    'pricing.proTag': 'For growing businesses',
    'pricing.enterprise': 'Enterprise',
    'pricing.enterpriseTag': 'For large businesses',
    'pricing.feature.branch1': '1 branch',
    'pricing.feature.productMgmt': 'Product management',
    'pricing.feature.basicTrans': 'Basic transactions',
    'pricing.feature.simpleReport': 'Simple reports',
    'pricing.feature.multiStaff': 'Multi staff',
    'pricing.feature.realtimeReport': 'Real-time reports',
    'pricing.feature.qrisPayment': 'QRIS payment',
    'pricing.feature.salesAnalytics': 'Sales analytics',
    'pricing.feature.customerMgmt': 'Customer management',
    'pricing.feature.multiBranch': 'Multi branch',
    'pricing.feature.customFeature': 'Custom feature',
    'pricing.feature.advancedAnalytics': 'Advanced analytics',
    'pricing.feature.prioritySupport': 'Priority support',
    'pricing.feature.dedicatedOnboarding': 'Dedicated onboarding',

    // Early Access
    'early.title': 'Join Early Access',
    'early.subtitle': 'Be the first user when AKURA is officially launched.',
    'early.description': 'AKURA is currently under development. Sign up with your email now to get early access, the latest feature updates, and exclusive offers at launch.',
    'early.name': 'Full Name',
    'early.namePlaceholder': 'Enter your full name',
    'early.email': 'Email',
    'early.emailPlaceholder': 'name@email.com',
    'early.phone': 'WhatsApp Number',
    'early.phonePlaceholder': '08123456789',
    'early.business': 'Business Type',
    'early.businessPlaceholder': 'Select business type',
    'early.location': 'Business Location',
    'early.locationPlaceholder': 'City/Regency',
    'early.message': 'Message (Optional)',
    'early.messagePlaceholder': 'Tell us more about your business',
    'early.submit': 'Register Now',
    'early.submitting': 'Submitting...',
    'early.successTitle': 'Thank you for registering!',
    'early.successDesc': 'We will contact you via email/WhatsApp when AKURA is ready to launch.',
    'early.backHome': 'Back to Home',

    // Download
    'download.title': 'Download AKURA POS',
    'download.description': 'AKURA POS v1.0.14 is now available for download.',
    'download.version': 'v1.0.14 — Prototype Release',
    'download.official': 'Official Download',
    'download.officialDesc': 'Download directly from the official AKURA server.',
    'download.btn': 'Download',
    'download.includesTitle': 'Included in this release:',
    'download.highlight1': 'Transaction management',
    'download.highlight2': 'Stock & product management',
    'download.highlight3': 'Sales reports',
    'download.highlight4': 'Multi staff & roles',
    'download.note': 'Prototype version — some features are still under development.',

    // Changelog
    'changelog.title': "What's New in v1.0.14",
    'changelog.description': 'Improved application security, protected Firebase access, and Android release-build readiness.',
    'changelog.releaseDate': 'Released July 25, 2026',
    'changelog.security': 'Security',
    'changelog.security1': 'Firebase App Check uses the debug provider for debug builds and the Play Integrity provider for release builds',
    'changelog.security2': 'Subscription mutations and client-side app_config writes are rejected by Firestore Security Rules',
    'changelog.security3': 'User and store data access is restricted by UID and ownership, with default deny for unknown Firestore paths',
    'changelog.security4': 'Release signing credentials are no longer hardcoded in the Gradle configuration',
    'changelog.security5': 'Cleartext HTTP is blocked through Android Network Security Config',
    'changelog.fixes': 'Fixes',
    'changelog.fixes1': 'Version checks use the app_config/current document and read the app version from package metadata',
    'changelog.fixes2': 'The bug report payload now matches the Firestore Security Rules whitelist',
    'changelog.fixes3': 'Disallowed private and priority fields were removed from the bug report payload',
    'changelog.fixes4': 'Bug report createdAt values now use a server timestamp',
    'changelog.fixes5': 'The Free plan is aligned as unlimited for basic usage, while the Pro plan is shown as a preview that cannot yet be activated',
    'changelog.android': 'Build and Android',
    'changelog.android1': 'App metadata was updated to version name 1.0.14 and build number 14',
    'changelog.android2': 'Android continues to read versionName and versionCode from the Flutter configuration',
    'changelog.android3': 'Release builds use R8 minification, resource shrinking, and minimal ProGuard rules',
    'changelog.android4': 'The previous release configuration was validated with Dart obfuscation and split debug info for three Android ABIs',
    'changelog.testing': 'Testing',
    'changelog.testing1': 'Firestore Security Rules passed 16 tests with 0 failures in the Firebase Emulator',
    'changelog.testing2': 'Pricing plan tests passed 4 tests with 0 failures',
    'changelog.testing3': 'Previous release validation produced three APK ABIs with matching signatures, non-debuggable status, and cleartext HTTP rejection',
    'changelog.testing4': 'The APK with v1.0.14 metadata has not been rebuilt; sideload and full runtime testing on a physical device are also incomplete',
    'changelog.testing5': 'flutter analyze still reports 4 existing findings unrelated to this release metadata update',
    'changelog.notes': 'Notes',
    'changelog.notes1': 'AKURA continues to use an offline-first approach',
    'changelog.notes2': 'The Firebase API key in the client app is not considered a primary secret',
    'changelog.notes3': 'Data protection relies on Firebase Authentication, Firestore Security Rules, and Firebase App Check',
    'changelog.notes4': 'Obfuscation slows reverse engineering but does not make an APK impossible to analyze',
    'changelog.notes5': 'App Check enforcement is not yet considered active because it has not been enabled and verified through the Firebase Console',
    'changelog.versionInfo': 'Version Information',
    'changelog.versionName': 'Version name: 1.0.14',
    'changelog.buildNumber': 'Build number: 14',

    // Testimonials
    'testimonials.title': 'What They Say?',
    'testimonials.subtitle': 'Feedback from businesses using AKURA.',

    // FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.umkm.question': 'Is AKURA suitable for SMEs?',
    'faq.umkm.answer': 'Absolutely. AKURA is specifically designed to be easy to use for SMEs, retail, cafés, restaurants, and minimarkets — without requiring technical knowledge.',
    'faq.available.question': 'Is AKURA available now?',
    'faq.available.answer': 'Yes! AKURA v1.0.14 is available as a prototype release. You can download and start using it for your business right away.',
    'faq.qris.question': 'Does it support QRIS?',
    'faq.qris.answer': 'Yes. AKURA supports QRIS payments and other digital payment methods to facilitate your customer transactions.',
    'faq.multiBranch.question': 'Can it be used for multiple branches?',
    'faq.multiBranch.answer': 'Yes. The multi-branch feature allows you to manage all your business branches from one centralized dashboard.',
    'faq.mobile.question': 'Is there a mobile app?',
    'faq.mobile.answer': 'AKURA is designed to be responsive and accessible from various devices. A dedicated mobile app is currently on our development roadmap.',
    'faq.earlyAccess.question': 'How do I download AKURA?',
    'faq.earlyAccess.answer': 'Click the Download button on this page, then choose your download source (GitHub or Google Drive). The app will download immediately.',

    // Final CTA
    'cta.title': 'Ready to Take Your Business to the Next Level?',
    'cta.description': 'Download AKURA POS now and start managing your business more easily and efficiently.',
    'cta.primary': 'Download Now',
    'cta.secondary': 'View Dashboard Preview',

    // Footer
    'footer.description': 'Modern POS platform to help businesses manage transactions, inventory, reports, and customers in one system.',
    'footer.product': 'Product',
    'footer.company': 'Company',
    'footer.about': 'About',
    'footer.contact': 'Contact',
    'footer.copyright': '© 2026 AKURA. All rights reserved.',
  },
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('id')

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language | null
    if (saved && (saved === 'id' || saved === 'en')) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['id']] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
