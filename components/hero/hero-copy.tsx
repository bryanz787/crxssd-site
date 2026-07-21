'use client'
import { motion, useReducedMotion } from 'motion/react'

export function HeroCopy() {
  const reduce = useReducedMotion()
  // `initial` is unconditional so the first client render matches SSR (no hydration
  // mismatch). Reduced motion is honored by zeroing the transition duration — `transition`
  // is read live when the animation starts (post-hydration), not cached at mount like `initial`.
  return (
    <motion.p
      className="text-xs uppercase tracking-[0.4em] text-white/70"
      initial={{ opacity: 0, filter: 'blur(8px)', y: 8 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 1.1, ease: 'easeOut', delay: 0.4 }}
    >
      underground events
    </motion.p>
  )
}
