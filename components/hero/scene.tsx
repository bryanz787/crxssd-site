'use client'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { ChromeWordmark } from './chrome-wordmark'

export default function Scene({ onReady }: { onReady: () => void }) {
  return (
    <Canvas dpr={[1, 1.75]} gl={{ antialias: true }} camera={{ position: [0, 0, 3], fov: 40 }}>
      <Suspense fallback={null}>
        <ChromeWordmark onReady={onReady} />
        {/* inline env map — bright streaks the chrome reflects, no external HDRI */}
        <Environment resolution={256}>
          <color attach="background" args={['#000000']} />
          <Lightformer form="rect" intensity={5} position={[0, 1.5, 2]} scale={[6, 2, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={3} position={[-3, 0, 1]} scale={[2, 4, 1]} target={[0, 0, 0]} />
          <Lightformer form="circle" intensity={2} color="#ffffff" position={[3, -1, 2]} scale={2} />
        </Environment>
      </Suspense>
    </Canvas>
  )
}
