export interface BrandConfig {
  brandName: string
  productName: string
  backupExtension: string
  license: {
    deviceCodePrefix: string
    activationPrefix: string
    ltsVersion: string
  }
  storage: {
    driveScope: string
    driveFolderName: string
  }
  taglineShort: {
    id: string
    en: string
  }
  domain: string
  siteUrl: string
  logo: {
    src: string
    alt: string
    width: number
    height: number
  }
  contact: {
    whatsappDisplay: string
    whatsappNumber: string
    whatsappUrl: string
    instagramHandle: string
    instagramUrl: string
    // TODO(user): Isi URL profil LinkedIn & GitHub resmi setelah akun dipublikasikan
    linkedinUrl: string | null
    githubUrl: string | null
    supportEmail: string
  }
  download: {
    apkUrl: string
    version: string
    buildNumber: number
    releaseDateISO: string
    releaseDateLabel: {
      id: string
      en: string
    }
    minAndroidVersion: string
    playStoreStatus: 'coming_soon' | 'available'
    windowsStatus: 'waitlist' | 'available'
    // TODO: Isi hash SHA-256 APK rilis final saat file build produksi dipublikasikan
    sha256Checksum: string | null
  }
  legal: {
    // TODO: Isi nama badan usaha resmi & alamat surat-menyurat saat pendaftaran badan hukum rampung
    entityNamePlaceholder: string
    jurisdiction: string
    lastUpdatedISO: string
  }
  businessInfo: {
    brandLabel: string
    productLabel: string
    // OWNER INPUT REQUIRED: Ganti dengan alamat bisnis/operasional asli AKURA
    // atau set env var NEXT_PUBLIC_AKURA_BUSINESS_ADDRESS sebelum verifikasi Duitku.
    operationalAddress: string
    addressLocality: string
    addressRegion: string
    postalCode: string
    isAddressPlaceholder: boolean
    supportHours: {
      id: string
      en: string
    }
  }
  creator: {
    name: string
    role: {
      id: string
      en: string
    }
    location: string
  }
  features: {
    showTestimonials: boolean
  }
  founderStory: {
    // Section 4.4: Slot "Orang di balik produk" (foto + 2 kalimat), default false sampai diisi pemilik
    enabled: boolean
    photoSrc: string | null
    nameRole: string
    sentence1: { id: string; en: string }
    sentence2: { id: string; en: string }
  }
}

export const DEFAULT_OPERATIONAL_ADDRESS =
  'Jl. Pukat Banting I No. 82-F, Bantan, Kec. Medan Tembung, Kota Medan, Sumatera Utara 20224'

const configuredBusinessAddress = (
  process.env.NEXT_PUBLIC_AKURA_BUSINESS_ADDRESS ?? ''
).trim()

export const brandConfig: BrandConfig = {
  brandName: 'AKURA POS',
  productName: 'AKURA POS',
  backupExtension: '.akura',
  license: {
    deviceCodePrefix: 'AKR-DEV',
    activationPrefix: 'AKR1',
    ltsVersion: 'v1.1-LTS',
  },
  storage: {
    driveScope: 'drive.file',
    driveFolderName: 'AKURA Backup',
  },
  taglineShort: {
    id: 'Kasir Offline-First untuk UMKM Indonesia',
    en: 'Offline-First POS for Indonesian Small Businesses',
  },
  domain: 'www.akura.my.id',
  siteUrl: 'https://www.akura.my.id',
  logo: {
    src: '/logo-akura.png',
    alt: 'Logo resmi AKURA POS',
    width: 40,
    height: 40,
  },
  contact: {
    whatsappDisplay: '0838-0337-5030',
    whatsappNumber: '6283803375030',
    whatsappUrl: 'https://wa.me/6283803375030',
    instagramHandle: '@pakeakura',
    instagramUrl: 'https://instagram.com/pakeakura',
    // TODO(user): Isi URL resmi LinkedIn & GitHub organisasi agar otomatis masuk JSON-LD sameAs dan footer
    linkedinUrl: null,
    githubUrl: null,
    supportEmail: 'contact@akura.my.id',
  },
  download: {
    apkUrl: 'https://download.akura.my.id/latest/akura.apk',
    version: '1.0.14',
    buildNumber: 14,
    releaseDateISO: '2026-07-25',
    releaseDateLabel: {
      id: '25 Juli 2026',
      en: 'July 25, 2026',
    },
    minAndroidVersion: 'Android 5.0+ (disarankan Android 8.0+)',
    playStoreStatus: 'coming_soon',
    windowsStatus: 'waitlist',
    sha256Checksum: null,
  },
  legal: {
    // TODO: Ganti dengan nama badan hukum resmi (PT/CV) sebelum penagihan komersial dibuka
    entityNamePlaceholder: 'Tim Produk AKURA POS',
    jurisdiction: 'Republik Indonesia',
    lastUpdatedISO: '2026-12-04',
  },
  businessInfo: {
    brandLabel: 'AKURA',
    productLabel: 'AKURA POS',
    operationalAddress: configuredBusinessAddress || DEFAULT_OPERATIONAL_ADDRESS,
    addressLocality: 'Kota Medan',
    addressRegion: 'Sumatera Utara',
    postalCode: '20224',
    isAddressPlaceholder: false,
    supportHours: {
      id: 'Senin - Sabtu, 09.00 - 17.00 WIB',
      en: 'Monday - Saturday, 09:00 - 17:00 WIB',
    },
  },
  creator: {
    name: 'Akbar Riansyah',
    role: {
      id: 'Pengembang & Pendiri AKURA POS',
      en: 'Founder & Software Developer of AKURA POS',
    },
    location: 'Kota Medan, Sumatera Utara, Indonesia',
  },
  features: {
    showTestimonials: false,
  },
  founderStory: {
    enabled: false,
    photoSrc: null,
    nameRole: '',
    sentence1: { id: '', en: '' },
    sentence2: { id: '', en: '' },
  },
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message)
  return `${brandConfig.contact.whatsappUrl}?text=${encoded}`
}
