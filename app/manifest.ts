import type { MetadataRoute } from 'next'
import { BRAND_NAME, BRAND_TAGLINE, BRAND_DESCRIPTION } from '@/lib/site-config'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_NAME} - ${BRAND_TAGLINE}`,
    short_name: BRAND_NAME,
    description: BRAND_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF8FF',
    theme_color: '#7C3AED',
    lang: 'id-ID',
    icons: [
      {
        src: '/favicon.png',
        sizes: '1080x1080',
        type: 'image/png',
      },
      {
        src: '/logo-akura.png',
        sizes: '1080x1080',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
