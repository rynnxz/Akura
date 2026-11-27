'use client'

import Image from 'next/image'
import { WifiOff } from 'lucide-react'
import { brandConfig } from '@/config/brand'

interface StoryPhoneScreenProps {
  activeBeatIndex: number
}

export function StoryPhoneScreen({ activeBeatIndex }: StoryPhoneScreenProps) {
  return (
    <div className="mx-auto w-full max-w-[330px] border-2 border-[#FAF8FF] bg-[#FFFFFF] text-[#1D1925] shadow-[6px_6px_0_#7C3AED]">
      {/* Top Phone Bar */}
      <div className="flex items-center justify-between border-b-2 border-[#1D1925] bg-[#EEE9F5] px-3 py-2">
        <div className="flex items-center gap-2">
          <Image
            src={brandConfig.logo.src}
            alt=""
            width={20}
            height={20}
            loading="lazy"
            className="size-4 object-contain"
          />
          <span className="font-display text-xs font-extrabold text-[#1D1925]">
            {brandConfig.brandName}
          </span>
        </div>
        <span className="font-tabular text-[11px] font-bold text-[#1D1925]">
          0{activeBeatIndex + 1} / 05
        </span>
      </div>

      {/* Viewport Screen Body: 5 Stack Layers switched by activeBeatIndex / GSAP */}
      <div className="relative min-h-[250px] p-4">
        {/* Beat 1: WiFi mati, kasir jalan */}
        <div
          data-phone-beat="0"
          className={activeBeatIndex === 0 ? 'block' : 'hidden'}
        >
          <div className="flex items-center justify-between border-b border-dashed border-[#1D1925] pb-2">
            <span className="inline-flex items-center gap-1.5 bg-[#E9DDFF] px-2 py-0.5 font-tabular text-xs font-extrabold text-[#1D1925]">
              <WifiOff className="size-3.5" aria-hidden="true" />
              OFFLINE
            </span>
            <span className="font-tabular text-xs font-bold">Meja 04</span>
          </div>
          <div className="mt-3 space-y-2 font-tabular text-xs">
            <div className="flex justify-between">
              <span>2x Kopi Susu</span>
              <span className="font-bold">Rp36.000</span>
            </div>
            <div className="flex justify-between">
              <span>2x Indomie Telur</span>
              <span className="font-bold">Rp30.000</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t-2 border-[#1D1925] pt-3">
            <span className="font-tabular text-base font-extrabold">Rp66.000</span>
            <span className="ink-stamp text-xs text-[#146C38]">LUNAS LOKAL</span>
          </div>
        </div>

        {/* Beat 2: Patungan (1 struk pecah jadi 3) */}
        <div
          data-phone-beat="1"
          className={activeBeatIndex === 1 ? 'block' : 'hidden'}
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-dashed border-[#1D1925] pb-1.5 font-tabular text-xs">
            <span className="font-bold">Tagihan Meja</span>
            <span className="font-extrabold">Rp78.000 ÷ 3</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-tabular text-xs">
            {[
              { name: 'Rian', method: 'TUNAI' },
              { name: 'Damar', method: 'QRIS' },
              { name: 'Sinta', method: 'QRIS' },
            ].map((p) => (
              <div
                key={p.name}
                className="border-2 border-[#1D1925] bg-[#FAF8FF] p-2 text-center"
              >
                <span className="block font-bold">{p.name}</span>
                <span className="mt-1 block bg-[#E9DDFF] px-1 font-extrabold text-[#1D1925]">
                  Rp26rb
                </span>
                <span className="mt-1 block text-[10px] font-bold text-[#146C38]">
                  {p.method}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Beat 3: Tutup shift (hitung laci, stempel PAS) */}
        <div
          data-phone-beat="2"
          className={activeBeatIndex === 2 ? 'block' : 'hidden'}
        >
          <div className="space-y-2 font-tabular text-xs">
            <div className="flex justify-between">
              <span>Kas Awal + Tunai</span>
              <span className="font-bold">Rp840.000</span>
            </div>
            <div className="flex justify-between text-[#7C3AED]">
              <span>Beli Es & Galon</span>
              <span className="font-bold">-Rp35.000</span>
            </div>
            <div className="flex justify-between border-t border-dashed border-[#1D1925] pt-2">
              <span className="font-bold">Uang Laci Fisik</span>
              <span className="bg-[#E9DDFF] px-1.5 font-extrabold">Rp805.000</span>
            </div>
          </div>
          <div className="mt-4 text-center">
            <span className="ink-stamp text-sm text-[#146C38]">PAS • SELISIH Rp0</span>
          </div>
        </div>

        {/* Beat 4: Untung bersih (Laba-rugi otomatis dari modal bahan) */}
        <div
          data-phone-beat="3"
          className={activeBeatIndex === 3 ? 'block' : 'hidden'}
        >
          <div className="space-y-2 font-tabular text-xs">
            <div className="flex justify-between">
              <span>Omzet Hari Ini</span>
              <span className="font-bold">Rp1.250.000</span>
            </div>
            <div className="flex justify-between text-[#7C3AED]">
              <span>Modal Bahan (HPP)</span>
              <span className="font-bold">-Rp555.000</span>
            </div>
          </div>
          <div className="mt-4 border-t-2 border-[#1D1925] pt-3">
            <span className="block font-tabular text-[11px] font-bold uppercase">
              Untung Bersih
            </span>
            <span className="mt-1 inline-block bg-[#E9DDFF] px-2 py-0.5 font-tabular text-2xl font-extrabold text-[#1D1925]">
              +Rp695.000
            </span>
          </div>
        </div>

        {/* Beat 5: Harga grosir (Rp18.000 turun ke Rp16.000) */}
        <div
          data-phone-beat="4"
          className={activeBeatIndex === 4 ? 'block' : 'hidden'}
        >
          <div className="flex items-center justify-between border-b border-dashed border-[#1D1925] pb-2">
            <span className="text-xs font-bold">Kopi Susu</span>
            <span className="border border-[#1D1925] bg-[#1D1925] px-2 py-0.5 font-tabular text-xs font-extrabold text-[#FAF8FF]">
              Qty: 5 pcs
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between font-tabular">
            <span className="text-sm text-[#484351] line-through">Rp18.000</span>
            <span className="bg-[#E9DDFF] px-2 py-0.5 text-xl font-extrabold text-[#1D1925]">
              Rp16.000 / pcs
            </span>
          </div>
          {/* Hand-drawn SVG highlight underline */}
          <svg
            viewBox="0 0 220 14"
            className="mt-2 h-3.5 w-full text-[#7C3AED]"
            aria-hidden="true"
          >
            <path
              d="M4 10 C 60 3, 150 4, 216 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
