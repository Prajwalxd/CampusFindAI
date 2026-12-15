'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge, StatusBadge } from '@/components/ui/Badge'
import { BentoGrid, BentoGridItem } from '@/components/ui/BentoGrid'
import { mockItems, getClaimsForItem } from '@/lib/mock-data'
import { formatRelativeTime } from '@/lib/utils'
import { Search, Filter, X, ChevronRight, MessageSquare, CheckCircle, AlertCircle, Clock, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useMemo } from 'react'
import { LostTag, FoundTag, LocationTag } from '@/components/ui/ParticleTag'
import { Reveal } from '@/components/ui/Reveal'

const userClaims = mockItems.flatMap(item =>
  getClaimsForItem(item.id).map(claim => ({ ...claim, itemTitle: item.title, itemId: item.id, itemCategory: item.category, itemLocation: item.location, itemStatus: item.status }))
).filter(claim => claim.claimantId === 'user1')

const statusTabs = [
  { id: 'all', label: 'All', count: userClaims.length },
  { id: 'pending', label: 'Pending', count: userClaims.filter(c => c.status === 'pending').length },
  { id: 'approved', label: 'Approved', count: userClaims.filter(c => c.status === 'approved').length },
  { id: 'rejected', label: 'Rejected', count: userClaims.filter(c => c.status === 'rejected').length },
]

export default function MyClaimsPage() {
  const [activeStatus, setActiveStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredClaims = userClaims.filter(claim => {
    if (activeStatus !== 'all' && claim.status !== activeStatus) return false
    if (searchQuery && !claim.itemTitle.toLowerCase().includes(searchQuery.toLowerCase()) && !claim.message.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  // Use uniform horizontal boxes only (1x1)
  const getBentoSize = useMemo(() => {
    return (): { span: 1; rowSpan: 1 } => {
      return { span: 1, rowSpan: 1 }
    }
  }, [])

  return (
    <div className="min-h-screen layer-page bg-grid">
      {/* Top gradient wash - matches other pages */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-radial-top from-accent-light to-transparent pointer-events-none" aria-hidden="true" />

      <section className="relative pt-6 pb-6 sm:pt-8 sm:pb-8">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            {/* Page Header - matches dashboard, browse-found, report-lost, community pattern */}
            <Reveal>
              <h1 className="font-display text-display-sm sm:text-display-md lg:text-display-lg font-bold text-foreground mb-3 sm:mb-4 tracking-tight mixed-font-text flex items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground shrink-0">
                  <CheckCircle className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <span className="font-mixed-accent">Claims</span>
              </h1>
              <p className="font-ui text-body sm:text-body-lg text-foreground-muted leading-relaxed text-balance ml-14 sm:ml-16 font-normal">
                Track and manage all your item <span className="text-accent font-semibold">claims</span>
              </p>
            </Reveal>

            {/* Search & Filter */}
            <Reveal delay={100}>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12">
              <div className="relative flex-1">
                <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground-muted" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search claims..."
                  className="input-field-accent pl-12 touch-target"
                  aria-label="Search claims"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {statusTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveStatus(tab.id as typeof activeStatus)}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2.5 rounded-xl font-ui text-body-sm font-medium whitespace-nowrap transition-colors duration-fast touch-target',
                      activeStatus === tab.id
                        ? 'bg-accent text-accent-foreground shadow-glow-coral'
                        : 'layer-card text-foreground-muted hover:bg-background-alt hover:text-foreground border border-border/50'
                    )}
                  >
                    {tab.label}
                    {tab.count > 0 && (
                      <span className={cn(
                        'h-5 w-5 rounded-full font-ui text-caption font-medium flex items-center justify-center',
                        activeStatus === tab.id
                          ? 'bg-accent-foreground/20 text-accent-foreground'
                          : 'bg-background-alt text-foreground-muted'
                      )}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
            </Reveal>

            {/* Claims List */}
            {filteredClaims.length === 0 ? (
              <Card variant="default" className="text-center py-12 sm:py-16">
                <CardContent>
                  <MessageSquare className="h-12 w-12 sm:h-14 sm:w-14 text-foreground-muted/30 mx-auto mb-3 sm:mb-4" />
                  <h2 className="font-display text-heading-md sm:text-heading-lg font-semibold text-foreground mb-2 mixed-font-text">
                    {searchQuery ? 'No matching <span className="font-mixed-accent">claims</span>' : 'No <span className="font-mixed-accent">claims</span> yet'}
                  </h2>
                  <p className="font-ui text-body-sm sm:text-body text-foreground-muted mb-4 sm:mb-6 max-w-sm mx-auto leading-relaxed">
                    {searchQuery
                      ? 'Try adjusting your search terms'
                      : 'When you find an item that might be yours, submit a claim from the item detail page.'}
                  </p>
                  {!searchQuery && (
                    <Link href="/browse-found">
                      <Button variant="accent" className="w-full sm:w-auto touch-target gap-2">
                        <Search className="h-4 w-4" />
                        Browse Found Items
                      </Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            ) : (
              <BentoGrid columns={3} gap={6} className="px-4 sm:px-6">
                {filteredClaims.map((claim, index) => {
                  const size = getBentoSize()
                  return (
                    <BentoGridItem
                      key={claim.id}
                      span={2}
                      rowSpan={size.rowSpan}
                      delay={index * 80}
                    >
                      <Card variant="quiet" padding="md" className="h-full flex flex-col relative group">
                        {/* Status badge - corner tag in top-right */}
                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                          <StatusBadge status={claim.status} size="sm" />
                        </div>

                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex-1 min-w-0 pr-20">
                            <span className="font-mono text-caption text-foreground-subtle tabular-nums block mb-2">{formatRelativeTime(claim.createdAt)}</span>
                            <Link href={`/item/${claim.itemId}`} className="touch-target -m-1 p-1">
                              <h3 className="font-ui text-heading-sm sm:text-heading-md font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors text-wrap-balance group-hover:text-accent">
                                {claim.itemTitle}
                              </h3>
                            </Link>
                          </div>
                        </div>
                        <p className="font-hook text-body text-foreground-muted leading-relaxed line-clamp-3 mb-4 text-wrap-pretty">
                          {claim.message}
                        </p>

                        {/* Status & Location tags - using ParticleTag variants like home page */}
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          {claim.itemStatus === 'lost' ? (
                            <LostTag label="Lost" />
                          ) : (
                            <FoundTag label="Found" />
                          )}
                          <LocationTag label={claim.itemLocation} />
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-border/30 mt-auto">
                          <div className="flex items-center gap-2.5">
                            <span className="font-inter text-body-sm font-medium text-foreground-subtle" aria-hidden="true">
                              {claim.claimantName.charAt(0)}
                            </span>
                            <span className="font-inter text-body-sm text-foreground-muted">By {claim.claimantName}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Link
                              href={`/item/${claim.itemId}`}
                              className="font-mono text-body-sm font-medium text-foreground-muted hover:text-accent transition-colors flex items-center gap-1 touch-target py-1 group"
                            >
                              View Details
                              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </Card>
                    </BentoGridItem>
                  )
                })}
              </BentoGrid>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}