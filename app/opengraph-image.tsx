import { ImageResponse } from 'next/og'
import { BRAND_NAME, SITE_DOMAIN, APP_VERSION } from '@/lib/site-config'
import { pricingConfig, getProPeriodSummary, formatIDR } from '@/content/pricing'

export const alt = `${BRAND_NAME} - Kasir Offline-First untuk UMKM Indonesia`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  const freePrice = formatIDR(pricingConfig.tiers.free.priceIDR)
  const proYearly = getProPeriodSummary('yearly')
  const licenseTier = pricingConfig.tiers.license
  const licensePrice = formatIDR(
    licenseTier.earlyBird.enabled
      ? licenseTier.earlyBird.priceIDR
      : licenseTier.regularPriceIDR
  )

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FAF8FF',
          color: '#1D1925',
          padding: '64px',
          fontFamily: 'sans-serif',
          border: '16px solid #1D1925',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '3px dashed #1D1925',
            paddingBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span
              style={{
                backgroundColor: '#7C3AED',
                color: '#FFFFFF',
                padding: '10px 20px',
                fontSize: '28px',
                fontWeight: 800,
              }}
            >
              {BRAND_NAME}
            </span>
            <span style={{ fontSize: '24px', color: '#484351', fontWeight: 700 }}>
              v{APP_VERSION} • {SITE_DOMAIN}
            </span>
          </div>
          <span
            style={{
              backgroundColor: '#E9DDFF',
              color: '#1D1925',
              padding: '8px 18px',
              border: '3px solid #1D1925',
              fontSize: '22px',
              fontWeight: 800,
            }}
          >
            OFFLINE-FIRST
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '62px',
              fontWeight: 800,
              lineHeight: 1.08,
              color: '#1D1925',
            }}
          >
            Kasir yang tetap jalan walau WiFi warkop mati
          </div>
          <div
            style={{
              fontSize: '30px',
              lineHeight: 1.4,
              color: '#484351',
              fontWeight: 600,
            }}
          >
            Catat, patungan, tutup shift, lihat untung. Semua tanpa internet.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '3px dashed #1D1925',
            paddingTop: '24px',
            fontSize: '24px',
            fontWeight: 800,
          }}
        >
          <span>Free: {freePrice} Selamanya</span>
          <span style={{ backgroundColor: '#E9DDFF', padding: '4px 12px' }}>
            Pro: Mulai {proYearly.formattedMonthlyEquivalent}/bln
          </span>
          <span>Lisensi Sekali Bayar: {licensePrice}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
