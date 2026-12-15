'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/Badge'
import { PixelLogo } from '@/components/ui/PixelLogo'
import { BentoGrid, BentoGridItem } from '@/components/ui/BentoGrid'
import { LostTag, FoundTag, LocationTag } from '@/components/ui/ParticleTag'
import { Search, FileText, Sparkles, Zap, ShieldCheck, Globe, Target, Sparkle, Wand2, BrainCircuit, Link2, ArrowRightIcon, Tag } from 'lucide-react'
import { mockItems } from '@/lib/mock-data'
import { RelativeTime } from '@/components/ui/RelativeTime'
import { cn } from '@/lib/utils'

const howItWorks = [
  {
    icon: FileText,
    iconBg: 'bg-primary-light text-primary',
    iconHover: 'hover:bg-primary/20',
    accentBar: 'bg-primary/30 group-hover:bg-primary',
    title: 'Report or Browse',
    description: 'Report a lost item with details and photos, or browse found items posted by others.',
    accent: 'primary',
    floatingIcon: Sparkles,
    gradientFrom: 'from-primary/10',
    gradientTo: 'to-primary/5',
  },
  {
    icon: Zap,
    iconBg: 'bg-accent-light text-accent',
    iconHover: 'hover:bg-accent/20',
    accentBar: 'bg-accent/30 group-hover:bg-accent',
    title: 'AI Matching',
    description: 'Our AI analyzes descriptions, images, locations, and timestamps to find matches automatically.',
    accent: 'accent',
    floatingIcon: BrainCircuit,
    gradientFrom: 'from-accent/10',
    gradientTo: 'to-accent/5',
  },
  {
    icon: ShieldCheck,
    iconBg: 'bg-success-light text-success',
    iconHover: 'hover:bg-success/20',
    accentBar: 'bg-success/30 group-hover:bg-success',
    title: 'Connect & Recover',
    description: 'Get notified of matches, verify ownership securely, and arrange pickup at a safe campus location.',
    accent: 'success',
    floatingIcon: Link2,
    gradientFrom: 'from-success/10',
    gradientTo: 'to-success/5',
  },
]

const recentItems = mockItems.slice(0, 3)

export default function HomePage() {
  return (
    <div className="flex flex-col relative min-h-[100svh] overflow-hidden">
      {/* Unified visible background - cohesive Stone/Indigo/Coral gradient */}
      <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
        {/* Base mesh gradient - more visible */}
        <div className="absolute inset-0 bg-mesh-hero opacity-85" />
        {/* Radial glow from top-center - indigo warmth */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vh] bg-gradient-radial from-primary/10 via-transparent to-transparent rounded-full" />
        {/* Radial glow from bottom-right - coral warmth */}
        <div className="absolute bottom-0 right-0 w-[60vw] h-[60vh] bg-gradient-radial from-accent/10 via-transparent to-transparent rounded-full" />
        {/* Center glow - connects the two */}
        <div className="absolute inset-0 bg-gradient-radial-center from-primary-light/15 via-transparent to-accent-light/15" />
        {/* Noise texture for depth */}
        <div className="absolute inset-0 bg-noise opacity-35" />
        {/* Fine grid for structure */}
        <div className="absolute inset-0 bg-grid opacity-25" />
      </div>

      {/* Hero Section */}
      <section className="section relative overflow-hidden" aria-labelledby="hero-heading">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center relative z-10 px-4 sm:px-6">
            <h1 id="hero-heading" className="font-display text-display-sm sm:text-display-md lg:text-display-xl font-bold text-foreground tracking-tight mixed-font-text heading-balanced italic">
              Find <span className="font-mixed-accent">Lost Items</span>
              <br />
              <span className="relative text-primary underline decoration-primary underline-offset-4 decoration-2">Instantly</span>
            </h1>
            <p className="mt-6 sm:mt-8 font-hook text-body sm:text-body-lg text-foreground-muted max-w-2xl mx-auto leading-relaxed prose-readable">
              CampusFind AI matches lost and found items across campus. Report, search, and recover in minutes, not days.
            </p>
            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link href="/browse-found">
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 font-inter font-medium text-foreground border-border/30 hover:bg-background-alt hover:border-border touch-target" aria-label="Browse found items">
                  <Search className="h-5 w-5" />
                  Browse Found Items
                </Button>
              </Link>
              <Link href="/report-lost">
                <Button size="lg" variant="accent" className="w-full sm:w-auto shadow-glow-coral font-inter font-medium touch-target gap-2" aria-label="Report a lost item">
                  Report Lost Item
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/report-found">
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 font-inter font-medium text-accent border-accent/30 hover:bg-accent-light hover:border-accent touch-target" aria-label="Report a found item">
                  <Tag className="h-5 w-5" />
                  Report Found Item
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Visual separator between hero and content */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-border/30 to-transparent my-8 sm:my-12" aria-hidden="true" />

      {/* How It Works */}
      <section className="section relative" aria-labelledby="how-heading">
        <div className="container-main">

          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-16 relative z-10 px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 mb-4 font-inter text-body-sm font-medium">
              <Sparkles className="h-4 w-4" />
              Simple Three-Step Process
            </div>
            <h2 id="how-heading" className="font-display text-display-sm sm:text-display-md lg:text-display-lg font-bold text-foreground mb-4 tracking-tight">
              How It Works
            </h2>
            <p className="font-inter text-heading-sm sm:text-heading-md text-foreground-muted leading-relaxed">
              Three simple steps to reunite with your lost items
            </p>
          </div>

          <div className="max-w-5xl mx-auto relative z-10 px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row lg:flex-row items-center justify-center gap-4 sm:gap-6 lg:gap-8">
              {howItWorks.map((item, index) => (
                <div key={item.title} className="relative w-full sm:w-[45%] lg:w-[30%] min-w-[280px] max-w-xs">
                  {/* Card content with icon inside - no animations */}
                  <Card variant="accent" padding="lg" className="w-full text-center flex flex-col relative">
                    {/* Icon inside the card at the top */}
                    <div className="mb-4 sm:mb-6 flex items-center justify-center relative z-10">
                      <div className={cn(
                        'flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl flex-shrink-0',
                        item.iconBg
                      )}>
                        <item.icon className="h-6 w-6 sm:h-8 sm:w-8" />
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center relative z-10">
                      <h3 className="font-inter text-heading-md sm:text-heading-lg font-semibold text-primary mb-2 sm:mb-3">{item.title}</h3>
                      <p className="font-hook text-body-sm sm:text-body text-foreground-muted leading-relaxed">{item.description}</p>
                    </div>

                    {/* Subtle accent bar at bottom */}
                    <div className="mt-4 sm:mt-6 relative z-10">
                      <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent rounded-full" />
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-border/30 to-transparent my-8 sm:my-12" aria-hidden="true" />

      {/* Recent Activity - Enhanced with Bento Grid */}
      <section className="section relative" aria-labelledby="recent-heading">
        <div className="container-main">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 sm:mb-12 px-4 sm:px-6">
            <div>
              <h2 id="recent-heading" className="font-display text-display-sm sm:text-display-md font-bold text-foreground mb-2 tracking-tight">
                Recent Activity
              </h2>
            </div>
            <Link href="/browse-found" className="font-inter text-body-sm font-medium text-primary hover:underline flex items-center gap-1 touch-target py-1 group">
              View All
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
          <BentoGrid columns={4} gap={6} className="px-4 sm:px-6">
            {recentItems.map((item, index) => (
              <BentoGridItem
                key={item.id}
                span={index === 0 ? 2 : 1}
                rowSpan={index === 0 ? 2 : 1}
                delay={index * 100}
              >
                <Card variant="quiet" padding="md" className="h-full flex flex-col relative group">
                  {/* Status badge - corner tag in top-right */}
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                    <StatusBadge status={item.status} size="sm" />
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0 pr-20">
                      <RelativeTime date={`${item.date}T${item.time}`} className="font-mono text-caption text-foreground-subtle tabular-nums block mb-2" />
                      <Link href={`/item/${item.id}`} className="touch-target -m-1 p-1">
                        <h3 className="font-ui text-heading-sm sm:text-heading-md font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors text-wrap-balance group-hover:text-accent">
                          {item.title}
                        </h3>
                      </Link>
                    </div>
                  </div>
                  <p className="font-hook text-body text-foreground-muted leading-relaxed line-clamp-3 mb-4 text-wrap-pretty">
                    {item.description}
                  </p>

                  {/* Status & Location tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {item.status === 'lost' ? (
                      <LostTag label="Lost" />
                    ) : (
                      <FoundTag label="Found" />
                    )}
                    <LocationTag label={item.location} />
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/30 mt-auto">
                    <div className="flex items-center gap-2.5">
                      <span className="font-inter text-body-sm font-medium text-foreground-subtle" aria-hidden="true">
                        {item.reporterName.charAt(0)}
                      </span>
                      <span className="font-inter text-body-sm text-foreground-muted">By {item.reporterName}</span>
                    </div>
                    <Link
                      href={`/item/${item.id}`}
                      className="font-mono text-body-sm font-medium text-foreground-muted hover:text-accent transition-colors flex items-center gap-1 touch-target py-1 group"
                    >
                      View
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </BentoGridItem>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* CTA Section - Minimal with Blue Content Bar (joined with footer) */}
      <section className="relative overflow-hidden pt-8 sm:pt-12 lg:pt-16 pb-0" aria-labelledby="cta-heading">

        <div className="relative z-10">
          {/* Blue primary content bar - full width edge-to-edge */}
          <div className="w-full bg-primary/95 backdrop-blur-sm border-y border-primary-foreground/10 py-10 sm:py-12 lg:py-16 relative overflow-hidden">
            <div className="container-main text-center px-4 sm:px-6">
              <h2 id="cta-heading" className="font-display italic text-display-sm sm:text-display-md lg:text-display-lg font-medium text-primary-foreground mb-4 tracking-tight">
                Lost Something? <br />
                <span className="text-accent">Found Something?</span>
              </h2>
              <p className="font-hook text-body sm:text-body-lg text-primary-foreground/80 mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed">
                Report your lost item now and let our AI matching system find potential matches automatically.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link href="/browse-found">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 font-inter font-medium text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/15 hover:border-primary-foreground shadow-lg touch-target">
                    <Search className="h-5 w-5" />
                    Browse Found Items
                  </Button>
                </Link>
                <Link href="/report-lost">
                  <Button size="lg" variant="accent" className="w-full sm:w-auto shadow-glow-coral font-inter font-medium shadow-xl touch-target gap-2">
                    Report Lost Item
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}