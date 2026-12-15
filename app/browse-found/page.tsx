'use client'

export const dynamic = 'force-dynamic'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { BentoGrid, BentoGridItem } from '@/components/ui/BentoGrid'
import { LostTag, FoundTag, LocationTag } from '@/components/ui/ParticleTag'
import { RelativeTime } from '@/components/ui/RelativeTime'
import { mockItems, searchItems } from '@/lib/mock-data'
import { Search, X, ArrowRightIcon, Tag } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

export default function BrowseFoundPage() {
  const router = useRouter()
  const [query, setQuery] = useState('')

  const filteredItems = useMemo(() => {
    let items = mockItems

    if (query) {
      items = searchItems(query)
    }

    // Default sort by recent
    items.sort((a, b) => new Date(`${b.date}T${b.time}`).getTime() - new Date(`${a.date}T${a.time}`).getTime())

    return items
  }, [query])

  // Determine bento grid size based on content (title length, description length, status)
  // Uses a deterministic pseudo-random based on item id for consistent but varied layout
  const getBentoSize = (item: typeof filteredItems[0], index: number): { span: 1 | 2; rowSpan: 1 | 2 } => {
    const titleLength = item.title.length
    const descLength = item.description.length
    const isLost = item.status === 'lost'

    // Create a seeded hash from item id for consistent "random" sizing
    let hash = 0
    for (let i = 0; i < item.id.length; i++) {
      hash = ((hash << 5) - hash) + item.id.charCodeAt(i)
      hash |= 0
    }
    const seededRandom = Math.abs(hash) / 2147483647

    // Base size on content richness
    const hasLongTitle = titleLength > 30
    const hasLongDesc = descLength > 120
    const isRichContent = hasLongTitle || hasLongDesc

    // Varied layout patterns based on seeded random + content
    if (index === 0 && isRichContent) {
      // First item gets featured only if it has rich content
      return { span: 2, rowSpan: 2 }
    }

    // Use seeded random for variety, but bias toward content-rich items
    if (isRichContent && seededRandom > 0.3) {
      // Content-rich items get larger cards (2x1 or 1x2)
      return seededRandom > 0.65 ? { span: 2, rowSpan: 1 } : { span: 1, rowSpan: 2 }
    }

    // Lost items slightly more prominent
    if (isLost && seededRandom > 0.7) {
      return { span: 2, rowSpan: 1 }
    }

    // Default: standard 1x1 card
    return { span: 1, rowSpan: 1 }
  }

  return (
    <div className="min-h-screen layer-page bg-grid">
      {/* Subtle radial gradient at top - reduced height */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-radial-top from-accent-light to-transparent pointer-events-none" aria-hidden="true" />

      {/* Page Header - with search icon inline */}
      <section className="relative pt-6 pb-6 sm:pt-8 sm:pb-8">
        <div className="container-main">
          <Reveal className="max-w-3xl">
            <h1 className="font-display text-display-sm sm:text-display-md lg:text-display-lg font-bold text-foreground mb-3 sm:mb-4 tracking-tight mixed-font-text flex items-center gap-3 sm:gap-4">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground shrink-0">
                <Search className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              Browse <span className="font-mixed-accent">Found</span> Items
            </h1>
            <p className="font-hook text-body sm:text-body-lg text-foreground-muted leading-relaxed text-balance ml-14 sm:ml-16">
              Search items found by the campus community.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Search & Filters - Unified discovery surface with better rhythm */}
      <section className="relative pt-4">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            {/* Search Bar + Filters as unified card */}
            <Reveal delay={100}>
            <Card variant="elevated" padding="none" className="overflow-hidden">
              {/* Search Bar - generous padding, cleaner */}
              <div className="p-4 sm:p-5 sm:p-6 border-b border-border/50">
                <div className="relative">
                  <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground-muted" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search items&hellip; (e.g., &lsquo;black backpack&rsquo;, &lsquo;iphone&rsquo;, &lsquo;calculus textbook&rsquo;)"
                    className="w-full pl-12 sm:pl-14 pr-4 sm:pr-5 py-3 sm:py-4 text-body bg-transparent placeholder:text-foreground-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background touch-target"
                    aria-label="Search found items"
                    autoComplete="off"
                  />
                </div>
              </div>

              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Results - Bento Grid Layout (matching home page) */}
      <section className="section relative" aria-labelledby="results-heading">
        <div className="container-main">
          {/* Results header - tight group: count + query state */}
          <Reveal direction="fade" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 sm:mb-8 px-4 sm:px-6">
            <div>
              <h2 id="results-heading" className="font-display text-heading-lg sm:text-heading-xl font-semibold text-foreground tracking-tight">
                {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} found
              </h2>
              {query && (
                <p className="font-hook text-body-sm text-foreground-muted mt-1.5">
                  Showing results for &ldquo;{query}&rdquo;
                </p>
              )}
            </div>
          </Reveal>

          {filteredItems.length === 0 ? (
            <Reveal direction="scale" className="text-center py-12 sm:py-16 px-4 sm:px-6">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-primary/10 mx-auto mb-3 sm:mb-4">
                <Search className="h-6 w-6 sm:h-7 sm:w-7 text-primary/50" />
              </div>
              <h2 className="font-display text-heading-lg sm:text-heading-xl font-bold text-foreground mb-2 mixed-font-text">No items <span className="font-mixed-accent">found</span></h2>
              <p className="font-hook text-body-sm sm:text-body text-foreground-muted mb-4 sm:mb-6 max-w-sm mx-auto leading-relaxed text-balance">
                {query
                  ? 'Try adjusting your search terms or clearing filters'
                  : 'No items match your current filters. Try broadening your search.'}
              </p>
              {query && (
                <Button variant="outline" onClick={() => setQuery('')} className="gap-2 w-full sm:w-auto touch-target">
                  <X className="h-4 w-4" />
                  Clear Search
                </Button>
              )}
            </Reveal>
          ) : (
            <BentoGrid columns={4} gap={6} className="px-4 sm:px-6">
              {filteredItems.map((item, index) => {
                const size = getBentoSize(item, index)
                return (
                  <BentoGridItem
                    key={item.id}
                    span={size.span}
                    rowSpan={size.rowSpan}
                    delay={index * 80}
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

                      {/* Status & Location tags - using ParticleTag variants like home page */}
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
                )
              })}
            </BentoGrid>
          )}

          {/* Load More - tighter spacing */}
          {filteredItems.length > 12 && (
            <div className="text-center mt-6 sm:mt-8 px-4 sm:px-6">
              <Button variant="outline" size="lg" className="w-full sm:w-auto touch-target gap-2 group">
                Load More Items
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA - consistent section rhythm */}
      <section className="section bg-primary text-primary-foreground relative">
        <Reveal direction="fade" className="container-main text-center">
          <h2 className="font-display italic text-display-sm sm:text-display-md font-medium text-primary-foreground mb-3 tracking-tight">
            Lost <span>Something</span>?
          </h2>
          <p className="font-hook text-body sm:text-body-lg text-primary-foreground/80 mb-5 sm:mb-6 max-w-xl mx-auto leading-relaxed">
            Report your lost item now and let our AI matching system find potential matches automatically.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button size="lg" variant="accent" className="w-full sm:w-auto shadow-glow font-inter font-medium touch-target" onClick={() => router.push('/report-lost')}>
              Report Lost Item
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 font-inter font-medium text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/15 hover:border-primary-foreground shadow-lg touch-target" onClick={() => router.push('/report-found')}>
              <Tag className="h-5 w-5" />
              Report Found Item
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}