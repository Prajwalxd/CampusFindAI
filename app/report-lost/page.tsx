'use client'

import { ReportItemForm } from '@/components/forms/ReportItemForm'
import { Tag } from 'lucide-react'

export default function ReportLostPage() {
  return (
    <div className="min-h-screen layer-page bg-grid">
      {/* Top gradient wash */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-radial-top from-accent-light to-transparent pointer-events-none" aria-hidden="true" />

      {/* Page Header */}
      <section className="relative pt-6 pb-6 sm:pt-8 sm:pb-8">
        <div className="container-main">
          <div className="max-w-3xl">
            <h1 className="font-display text-display-sm sm:text-display-md lg:text-display-lg font-bold text-foreground mb-3 sm:mb-4 tracking-tight mixed-font-text flex items-center gap-3 sm:gap-4">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground shrink-0">
                <Tag className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              Report a <span className="font-mixed-accent">Lost</span> Item
            </h1>
            <p className="font-hook text-body sm:text-body-lg text-foreground-muted leading-relaxed text-balance ml-14 sm:ml-16">
              Help our community find your lost item. Provide as much detail as possible for better AI matching.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="relative pb-4 sm:pb-6 lg:pb-8">
        <div className="container-main">
          <div className="max-w-2xl mx-auto">
            <ReportItemForm mode="lost" />
          </div>
        </div>
      </section>

      {/* Tips for Better Matches */}
      <section className="section layer-page relative" aria-labelledby="tips-heading">
        <div className="absolute inset-0 -z-10 bg-gradient-radial-top from-accent-light/20 via-transparent to-primary-light/20 pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-mesh-hero opacity-30 pointer-events-none" aria-hidden="true" />

        <div className="container-main">
          <div className="max-w-2xl mx-auto text-center mb-16 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 mb-4 font-inter text-body-sm font-medium">
              <span className="text-[0.875rem]">✨</span>
              Tips for Better Matches
            </div>
            <h2 id="tips-heading" className="font-display text-display-md lg:text-display-lg font-bold text-foreground mb-4 tracking-tight">
              Tips for Better Matches
            </h2>
            <p className="font-inter text-heading-md text-foreground-muted leading-relaxed">
              Follow these guidelines to maximize AI matching accuracy
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}