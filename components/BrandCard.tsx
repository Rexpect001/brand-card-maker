'use client'

import { forwardRef } from 'react'
import { CardData } from '@/lib/types'
import { TemplateA } from '@/components/templates/TemplateA'
import { TemplateB } from '@/components/templates/TemplateB'
import { TemplateC } from '@/components/templates/TemplateC'
import { TemplateD } from '@/components/templates/TemplateD'
import { TemplateE } from '@/components/templates/TemplateE'
import { TemplateF } from '@/components/templates/TemplateF'
import { TemplateG } from '@/components/templates/TemplateG'
import { TemplateH } from '@/components/templates/TemplateH'

interface Props { data: CardData }

export const BrandCard = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  return (
    <div ref={ref} style={{ display: 'inline-block' }}>
      {data.template === 'A' && <TemplateA data={data} />}
      {data.template === 'B' && <TemplateB data={data} />}
      {data.template === 'C' && <TemplateC data={data} />}
      {data.template === 'D' && <TemplateD data={data} />}
      {data.template === 'E' && <TemplateE data={data} />}
      {data.template === 'F' && <TemplateF data={data} />}
      {data.template === 'G' && <TemplateG data={data} />}
      {data.template === 'H' && <TemplateH data={data} />}
    </div>
  )
})

BrandCard.displayName = 'BrandCard'
