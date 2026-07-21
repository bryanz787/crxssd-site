'use client'
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export function HeroCopy() {
  const reduce = useReducedMotion()
  // `useReducedMotion` reads matchMedia synchronously on first client render, which
  // differs from the SSR default (always false) and trips a hydration mismatch.
  // Gate on `mounted` so the very first client render still matches the server markup;
  // `initial` only matters for that first render anyway, so this doesn't change behavior.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const skipEntrance = mounted && reduce
  return (
    <motion.p
      className="text-xs uppercase tracking-[0.4em] text-white/70"
      initial={skipEntrance ? false : { opacity: 0, filter: 'blur(8px)', y: 8 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      transition={{ duration: 1.1, ease: 'easeOut', delay: 0.4 }}
    >
      underground events
    </motion.p>
  )
}
