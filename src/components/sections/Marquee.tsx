import { marqueeWords } from '@/data/hero'

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="m-0 flex list-none p-0">
      {marqueeWords.map((word) => (
        <li key={word} className="flex items-center gap-8 pr-8">
          {word}
          <span aria-hidden="true" className="text-accent-soft">✦</span>
        </li>
      ))}
    </ul>
  )
}

/** Infinite horizontal ticker of key skills (content duplicated for a seamless loop). */
export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-ink bg-ink text-cream">
      <div className="flex w-max py-[18px] font-serif text-[clamp(22px,2.6vw,30px)] whitespace-nowrap italic motion-safe:animate-marquee">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  )
}
