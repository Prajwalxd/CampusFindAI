'use client'

import { Reveal } from '@/components/ui/Reveal'
import { Card } from '@/components/ui/Card'
import { Sparkles, Camera, MapPin, FileText, Clock, type LucideIcon } from 'lucide-react'

interface ReportTipsProps {
  mode?: 'lost' | 'found'
}

interface Tip {
  icon: LucideIcon
  title: string
  description: string
}

const tipsByMode: Record<'lost' | 'found', Tip[]> = {
  lost: [
    {
      icon: Camera,
      title: 'Add clear, close-up photos',
      description: 'Photos of identifying features — logo, color, unique marks — give the AI the strongest visual signal.',
    },
    {
      icon: MapPin,
      title: 'Pin the exact location',
      description: 'The more precise the spot where you lost the item, the tighter the search area for matches.',
    },
    {
      icon: FileText,
      title: 'Describe unique features',
      description: 'Brand, model, serial number, contents, damage or wear — the more detail, the higher the match confidence.',
    },
    {
      icon: Clock,
      title: 'Add an accurate time',
      description: 'An approximate time helps order candidate matches and spot items found around the same moment.',
    },
  ],
  found: [
    {
      icon: Camera,
      title: 'Photograph the item and its condition',
      description: 'Clear photos of the item and any visible wear help owners recognize it quickly.',
    },
    {
      icon: MapPin,
      title: 'Pin exactly where you found it',
      description: 'The more precise the spot, the easier it is for the owner to locate it.',
    },
    {
      icon: FileText,
      title: 'Note the contents and condition',
      description: 'What was inside and how it looks today — this narrows the search for the owner.',
    },
    {
      icon: Clock,
      title: 'Add the time you found it',
      description: 'An approximate time helps owners match a found item to what they lost.',
    },
  ],
}

export function ReportTips({ mode = 'lost' }: ReportTipsProps) {
  const tips = tipsByMode[mode]

  return (
    <section className="section layer-page relative" aria-labelledby="tips-heading">
      <div className="absolute inset-0 -z-10 bg-gradient-radial-top from-accent-light/20 via-transparent to-primary-light/20 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-mesh-hero opacity-30 pointer-events-none" aria-hidden="true" />

      <div className="container-main relative z-10">
        <Reveal className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 mb-4 font-inter text-body-sm font-medium">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Tips for Better Matches
          </div>
          <h2 id="tips-heading" className="font-display text-display-md lg:text-display-lg font-bold text-foreground mb-4 tracking-tight">
            Tips for Better Matches
          </h2>
          <p className="font-inter text-heading-md text-foreground-muted leading-relaxed">
            Follow these guidelines to maximize AI matching accuracy
          </p>
        </Reveal>

        <ul className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-4xl mx-auto">
          {tips.map((tip, index) => (
            <li key={tip.title} className="h-full">
              <Reveal delay={index * 90} rootMargin="0px 0px 80px 0px" className="h-full">
                <Card padding="md" variant="quiet" className="h-full transition-colors duration-200 hover:border-accent/40">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20">
                      <tip.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-ui text-heading-sm font-semibold text-foreground">{tip.title}</h3>
                      <p className="font-ui text-body-sm text-foreground-muted mt-1 leading-relaxed">{tip.description}</p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
