import type { Metadata } from 'next'
import { NotFoundView } from '@/components/akura/not-found-view'

export const metadata: Metadata = {
  title: 'Halaman Tidak Ditemukan (404)',
  description: 'Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return <NotFoundView />
}
