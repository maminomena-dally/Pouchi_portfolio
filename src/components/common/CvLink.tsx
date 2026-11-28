import type { ComponentProps } from 'react'
import { ButtonLink } from '@/components/ui'
import { profile } from '@/data/profile'

type CvLinkProps = Omit<ComponentProps<typeof ButtonLink>, 'href' | 'download'>

/** Download link for the CV, styled as a button. */
export function CvLink({ children = '↓ Télécharger mon CV', ...props }: CvLinkProps) {
  return (
    <ButtonLink href={profile.cv.href} download={profile.cv.fileName} {...props}>
      {children}
    </ButtonLink>
  )
}
