import { receiptLines } from '@/data/hero'

const BARCODE =
  'repeating-linear-gradient(90deg,var(--color-ink) 0 2px,transparent 2px 4px,var(--color-ink) 4px 5px,transparent 5px 8px,var(--color-ink) 8px 11px,transparent 11px 13px)'
const TORN_EDGE = 'radial-gradient(circle at 5px 0,transparent 5px,var(--color-receipt) 5.5px) repeat-x'

const Divider = () => <hr className="m-0 border-0 border-t border-dashed border-[#b9b1a3]" />

/** Decorative "candidate receipt" summarising key facts. */
export function Receipt() {
  return (
    <div className="relative z-[2] mt-[clamp(110px,16vw,150px)] -ml-10 w-[min(270px,58%)] rotate-4 drop-shadow-[0_16px_24px_rgb(40_30_20/0.22)] motion-safe:animate-float-slow">
      <div className="flex flex-col gap-2.5 bg-receipt px-5 pt-[22px] pb-3.5 font-mono text-xs text-ink">
        <p className="m-0 flex flex-col gap-0.5 text-center">
          <span className="font-medium tracking-[0.12em]">TICKET CANDIDATE</span>
          <span className="text-faint">Fianarantsoa · Madagascar</span>
        </p>
        <Divider />
        <dl className="m-0 flex flex-col gap-2.5">
          {receiptLines.map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-2">
              <dt>{label}</dt>
              <dd className="m-0">{value}</dd>
            </div>
          ))}
        </dl>
        <Divider />
        <p className="m-0 flex justify-between text-[13px] font-medium">
          <span>TOTAL</span>
          <span>DISPO.</span>
        </p>
        <p className="m-0 text-center text-[11px] text-faint">Merci de votre visite !</p>
        <div aria-hidden="true" className="h-[26px]" style={{ background: BARCODE }} />
      </div>
      <div aria-hidden="true" className="h-2.5 -scale-y-100" style={{ background: TORN_EDGE, backgroundSize: '10px 10px' }} />
    </div>
  )
}
