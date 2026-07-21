import { SiteNav } from '@/components/site-nav'
import { HeroPoster } from '@/components/hero/hero-poster'

export default function Home() {
  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-black text-white">
      <SiteNav />
      {/* visual layer (decorative): poster now; lazy canvas added in Task 4 */}
      <div aria-hidden className="absolute inset-0 z-0">
        <HeroPoster hidden={false} />
      </div>
      {/* semantic overlay: real text above the canvas */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[10%] z-10 flex flex-col items-center gap-2 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-white/70">underground events</p>
      </div>
    </main>
  )
}
