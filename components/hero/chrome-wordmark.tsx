'use client'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useGLTF, Center } from '@react-three/drei'
import CustomShaderMaterial from 'three-custom-shader-material'
import { useReducedMotion } from 'motion/react'
import { LIQUID_VERTEX, makeLiquidUniforms } from './liquid-shader'

const MAX_TILT = 0.314 // ~18°

export function ChromeWordmark({ onReady }: { onReady: () => void }) {
  const { nodes } = useGLTF('/models/crxssd.glb')
  const geometry = (nodes.model as THREE.Mesh).geometry
  const group = useRef<THREE.Group>(null)
  const mesh = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(() => makeLiquidUniforms(), [])
  const hoverTarget = useRef(0)
  const reduce = useReducedMotion()
  const visible = useRef(true)

  useEffect(() => { onReady() }, [onReady])

  useEffect(() => {
    const onVis = () => { visible.current = document.visibilityState === 'visible' }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!mesh.current) return
    // world hit point -> local space (matches raw `position` in the shader)
    uniforms.uCursor.value.copy(e.point)
    mesh.current.worldToLocal(uniforms.uCursor.value)
    hoverTarget.current = 1
  }
  const onLeave = () => { hoverTarget.current = 0 }

  // ponytail: full-viewport hero → tab-visibility pause is the real win; IntersectionObserver offscreen-pause is deferred until there's scroll content.
  useFrame((state, delta) => {
    if (!visible.current) return          // pause work when tab hidden
    if (reduce) {                         // hold a still, readable pose
      uniforms.uTime.value = 0
      uniforms.uHover.value = 0
      return
    }
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uHover.value = THREE.MathUtils.damp(uniforms.uHover.value, hoverTarget.current, 4, delta)
    const g = group.current
    if (g) {
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * MAX_TILT, 0.06)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * MAX_TILT, 0.06)
    }
  })

  return (
    <group ref={group}>
      <Center>
        <mesh ref={mesh} geometry={geometry} scale={1.15} onPointerMove={onMove} onPointerOut={onLeave}>
          <CustomShaderMaterial
            baseMaterial={THREE.MeshStandardMaterial}
            vertexShader={LIQUID_VERTEX}
            uniforms={uniforms}
            color="#ffffff"
            metalness={1}
            roughness={0.08}
            envMapIntensity={1.4}
          />
        </mesh>
      </Center>
    </group>
  )
}

useGLTF.preload('/models/crxssd.glb')
