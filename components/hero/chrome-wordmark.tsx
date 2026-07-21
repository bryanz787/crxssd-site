'use client'
import { useEffect } from 'react'
import * as THREE from 'three'
import { useGLTF, Center } from '@react-three/drei'

export function ChromeWordmark({ onReady }: { onReady: () => void }) {
  const { nodes } = useGLTF('/models/crxssd.glb')
  const geometry = (nodes.model as THREE.Mesh).geometry

  useEffect(() => { onReady() }, [onReady])

  return (
    <Center>
      <mesh geometry={geometry} scale={1.15}>
        <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.08} envMapIntensity={1.4} />
      </mesh>
    </Center>
  )
}

useGLTF.preload('/models/crxssd.glb')
