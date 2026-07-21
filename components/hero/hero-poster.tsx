import Image from 'next/image'

export function HeroPoster({ hidden }: { hidden: boolean }) {
  return (
    <Image
      src="/images/crxssd_chrome.png"
      alt=""              /* decorative; h1 carries the accessible name */
      fill
      priority
      sizes="100vw"
      className={`object-contain transition-opacity duration-700 ease-out ${hidden ? 'opacity-0' : 'opacity-100'}`}
    />
  )
}
