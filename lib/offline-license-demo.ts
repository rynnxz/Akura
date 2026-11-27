import { brandConfig } from '../config/brand.ts'

// Deterministic client-side preview matching OfflineLicenseService in lib/services/offline_license_service.dart

function simpleHashHex(input: string, len = 16): string {
  let h1 = 0xdeadbeef ^ input.length
  let h2 = 0x41c6ce57 ^ input.length
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  const hex =
    (h1 >>> 0).toString(16).padStart(8, '0') +
    (h2 >>> 0).toString(16).padStart(8, '0')
  return hex.toUpperCase().slice(0, len)
}

function toBase64Url(str: string): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(str, 'utf8')
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '')
  }
  const encoded = btoa(unescape(encodeURIComponent(str)))
  return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function generateSampleDeviceCode(shopName: string): string {
  const clean = (shopName || 'Toko UMKM').trim().toUpperCase()
  const hex = simpleHashHex(`AKURA_DEVICE_FINGERPRINT:${clean}`, 8)
  return `${brandConfig.license.deviceCodePrefix}-${hex.slice(0, 4)}-${hex.slice(4, 8)}`
}

export function generateSampleActivationCode(shopName: string, deviceCode: string): string {
  const cleanOwner = (shopName || 'Toko UMKM').trim()
  const payload = {
    lid: `LIC-${simpleHashHex(cleanOwner, 6)}`,
    own: cleanOwner,
    dev: deviceCode.trim().toUpperCase(),
    lts: brandConfig.license.ltsVersion,
  }
  const encodedPayload = toBase64Url(JSON.stringify(payload))
  const sig = simpleHashHex(`AKURA_POS_OFFLINE_LICENSE_V1:${encodedPayload}`, 16)
  return `${brandConfig.license.activationPrefix}.${encodedPayload}.${sig}`
}
