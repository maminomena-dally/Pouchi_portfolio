import { useState } from 'react'
import { Container, Reveal, SectionHeading, SegmentedControl } from '@/components/ui'
import { contracts } from '@/data/contracts'
import { SECTION_IDS } from '@/data/navigation'
import type { ContractKey } from '@/types/content'
import { ContractOffer } from './ContractOffer'

const PANEL_ID = 'contract-offer'
const options = contracts.map(({ key, label }) => ({ value: key, label }))

export function Contracts() {
  const [selected, setSelected] = useState<ContractKey>(contracts[0]?.key ?? 'cdi')
  const contract = contracts.find((c) => c.key === selected)

  return (
    <section id={SECTION_IDS.contracts} aria-labelledby="contracts-title" className="py-[clamp(72px,10vw,112px)]">
      <Container className="flex flex-col gap-10">
        <Reveal>
          <SectionHeading
            id="contracts-title"
            eyebrow="Collaborer"
            title={
              <>
                Le contrat qui vous
                <br />
                <em>convient</em>.
              </>
            }
            aside="CDI, CDD ou mission freelance : choisissez la formule, je m'adapte à votre besoin."
          />
        </Reveal>
        <Reveal className="flex">
          <SegmentedControl label="Type de contrat" options={options} value={selected} onChange={setSelected} />
        </Reveal>
        {contract && (
          <Reveal>
            <ContractOffer key={contract.key} id={PANEL_ID} contract={contract} />
          </Reveal>
        )}
      </Container>
    </section>
  )
}
