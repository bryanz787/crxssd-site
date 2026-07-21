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
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[50vmin] w-[105vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(203,213,225,0.35),transparent_70%)] blur-3xl" />
 
      <HeroPoster hidden={ready} />
      <div className={`absolute inset-0 transition-opacity duration-700 ease-out ${ready ? 'opacity-100' : 'opacity-0'}`}>
        <Scene onReady={handleReady} />
      </div>
    </div>
  )
}
