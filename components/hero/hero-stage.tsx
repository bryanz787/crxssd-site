'use client'
import dynamic from 'next/dynamic'
import { useCallback, useState } from 'react'
import { HeroPoster } from './hero-poster'

// ssr:false is legal here because this file is a Client Component.
const Scene = dynamic(() => import('./scene'), { ssr: false })

export function HeroStage() {
  const [ready, setReady] = useState(false)
  const handleReady = useCallback(() => setReady(true), [])
  return (
    <div aria-hidden className="absolute inset-0 z-0">
      <HeroPoster hidden={ready} />
      <div className={`absolute inset-0 transition-opacity duration-700 ease-out ${ready ? 'opacity-100' : 'opacity-0'}`}>
        <Scene onReady={handleReady} />
      </div>
    </div>
  )
}
