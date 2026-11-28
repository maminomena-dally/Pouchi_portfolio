import type { CSSProperties } from 'react'
import { ArrowList, ButtonLink, Eyebrow, Panel, StatusDot } from '@/components/ui'
import { profile } from '@/data/profile'
import { mailto } from '@/lib/mailto'
import type { Contract } from '@/types/content'

const enter = 'motion-safe:animate-rise-in'
const delay = (i: number): CSSProperties => ({ animationDelay: `${i * 80}ms` })

/** Two-column card describing the selected contract type. Remounted (via key) on change to replay its entrance. */
export function ContractOffer({ contract, id }: { contract: Contract; id: string }) {
  return (
    <Panel id={id} aria-live="polite" className="grid md:grid-cols-2">
      <div className={`${enter} flex flex-col gap-[18px] p-[clamp(24px,4vw,40px)]`} style={delay(0)}>
        <Eyebrow className="tracking-[0.08em]">{contract.label}</Eyebrow>
        <h3 className="m-0 font-serif text-[clamp(34px,4vw,50px)] leading-none font-normal">{contract.title}</h3>
        <p className="m-0 text-[17px] leading-[1.55] text-pretty text-body">{contract.pitch}</p>
        <p className="m-0 flex items-center gap-2.5 text-[15px] font-medium">
          <StatusDot className="size-2" />
          {contract.highlight}
        </p>
        <ButtonLink href={mailto(profile.email, contract.subject)} className="mt-auto self-start">
          {contract.cta}
        </ButtonLink>
      </div>
      <div className={`${enter} flex flex-col gap-4 bg-ink p-[clamp(24px,4vw,40px)] text-cream`} style={delay(1)}>
        <Eyebrow tone="soft" className="tracking-[0.08em]">
          {contract.listTitle}
        </Eyebrow>
        <ArrowList items={contract.items} variant="dark" />
      </div>
    </Panel>
  )
}
