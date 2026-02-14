'use client'

import dynamic from 'next/dynamic'

const FacebookPixel = dynamic(() => import('@/components/fb-pixel'), {
  ssr: false,
})

export default function FacebookPixelWrapper() {
  return <FacebookPixel />
}
