'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Center } from '@react-three/drei'

const MAX_TILT = 0.314 // ~18°

export function ChromeWordmark({ onReady }: { onReady: () => void }) {
  const { nodes } = useGLTF('/models/crxssd.glb')
  const geometry = (nodes.model as THREE.Mesh).geometry
  const group = useRef<THREE.Group>(null)

  useEffect(() => { onReady() }, [onReady])

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const targetY = state.pointer.x * MAX_TILT
    const targetX = -state.pointer.y * MAX_TILT
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, 0.06)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, 0.06)
  })

  return (
    <group ref={group}>
      <Center>
        <mesh geometry={geometry} scale={1.15}>
          <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.08} envMapIntensity={1.4} />
        </mesh>
      </Center>
    </group>
  )
}

useGLTF.preload('/models/crxssd.glb')
