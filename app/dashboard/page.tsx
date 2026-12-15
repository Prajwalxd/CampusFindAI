'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge, StatusBadge } from '@/components/ui/Badge'
import { LostTag, FoundTag, LocationTag } from '@/components/ui/ParticleTag'
import { PixelLogo } from '@/components/ui/PixelLogo'
import { mockItems, getClaimsForItem } from '@/lib/mock-data'
import { formatRelativeTime } from '@/lib/utils'
import { Plus, Search, Filter, LayoutDashboard, Package, Clock, CheckCircle, AlertCircle, Mail, Bell, Settings, LogOut, ChevronRight, MoreVertical, Edit, Trash2, Eye, Menu, X, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/Reveal'

const userItems = mockItems.filter(item => item.reporterId === 'user1')
const userClaims = mockItems.flatMap(item =>
  getClaimsForItem(item.id).map(claim => ({ ...claim, itemTitle: item.title, itemId: item.id }))
).filter(claim => claim.claimantId === 'user1')

const stats = [
  { label: 'Active <span class="font-ui font-semibold">Reports</span>', value: userItems.filter(i => i.status === 'lost').length, icon: Package, color: 'text-primary' },
  { label: 'Items <span class="font-ui font-semibold">Found</span>', value: userItems.filter(i => i.status === 'found').length, icon: CheckCircle, color: 'text-emerald-600' },
  { label: 'Pending <span class="font-ui font-semibold">Claims</span>', value: userClaims.filter(c => c.status === 'pending').length, icon: Clock, color: 'text-amber-600' },
  { label: '<span class="font-ui font-semibold">Resolved</span>', value: userClaims.filter(c => c.status === 'approved').length, icon: CheckCircle, color: 'text-green-600' },
]

const recentActivity = [
  { type: 'match', title: 'Potential Match Found', description: 'Black North Face Backpack matches your lost item', time: '2h ago', read: false },
  { type: 'claim', title: 'Claim Approved', description: 'Your claim for Calculus Textbook was approved', time: '1d ago', read: true },
  { type: 'message', title: 'New Message', description: 'Maria Santos messaged about the backpack', time: '3h ago', read: false },
  { type: 'update', title: 'Item Status Updated', description: 'Your lost iPhone 15 Pro was marked as found', time: '2d ago', read: true },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'reports' | 'claims' | 'activity'>('reports')

  const tabs = [
    { id: 'reports', label: 'My Reports', count: userItems.length, icon: Package },
    { id: 'claims', label: 'My Claims', count: userClaims.length, icon: CheckCircle },
    { id: 'activity', label: 'Activity', count: recentActivity.filter(a => !a.read).length, icon: Bell },
  ]

  const renderReportsList = () => {
    if (userItems.length === 0) {
      return (
        <div className="p-8 sm:p-12 text-center">
          <Package className="h-12 w-12 sm:h-16 sm:w-16 text-foreground-muted/30 mx-auto mb-4" />
          <h3 className="font-display text-heading-md font-semibold text-foreground mb-2">No <span className="text-accent font-semibold">reports</span> yet</h3>
          <p className="font-ui text-body text-foreground/70 mb-6 max-w-sm mx-auto text-balance">Start by reporting a lost item. Our AI will automatically search for <span className="text-accent font-semibold">matches</span>.</p>
          <Link href="/report-lost">
            <Button size="lg" className="w-full sm:w-auto touch-target">
              Report Lost Item
            </Button>
          </Link>
        </div>
      )
    }

    return (
      <div className="divide-y divide-border/50">
        {userItems.map((item, index) => (
          <div key={item.id} className="p-6 hover:bg-background-alt transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <div className="h-14 w-14 rounded-lg layer-card flex-shrink-0 overflow-hidden">
                  <div className="h-full w-full flex items-center justify-center">
                    <Package className="h-7 w-7 text-foreground-muted" />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <StatusBadge status={item.status} size="sm" />
                    <span className="font-ui text-caption text-foreground-muted">{formatRelativeTime(`${item.date}T${item.time}`)}</span>
                  </div>
                  <Link href={`/item/${item.id}`} className="font-ui text-heading-sm font-semibold text-foreground hover:text-primary transition-colors truncate block">
                    {item.title}
                  </Link>
                  <p className="font-ui text-body-sm text-foreground-muted truncate">{item.description}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <Badge variant="outline" size="sm">{item.category}</Badge>
                    <Badge variant="outline" size="sm">{item.location}</Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:ml-4">
                <Link href={`/item/${item.id}`} className="font-ui text-body-sm font-medium text-primary hover:underline">View</Link>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label="Edit report">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10" aria-label="Delete report">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const renderClaimsList = () => {
    if (userClaims.length === 0) {
      return (
        <div className="p-8 sm:p-12 text-center">
          <CheckCircle className="h-12 w-12 sm:h-16 sm:w-16 text-foreground-muted/30 mx-auto mb-4" />
          <h3 className="font-display text-heading-md font-semibold text-foreground mb-2">No <span className="text-accent font-semibold">claims</span> yet</h3>
          <p className="font-ui text-body text-foreground/70 mb-6 max-w-sm mx-auto text-balance">When you find an item that might be yours, submit a claim with proof of <span className="text-accent font-semibold">ownership</span>.</p>
          <Link href="/browse-found">
            <Button size="lg" className="w-full sm:w-auto touch-target">
              Browse Found Items
            </Button>
          </Link>
        </div>
      )
    }

    return (
      <div className="divide-y divide-border/50">
        {userClaims.map((claim, index) => (
          <div key={claim.id} className="p-6 hover:bg-background-alt transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <div className="h-14 w-14 rounded-lg layer-card flex-shrink-0 overflow-hidden">
                  <div className="h-full w-full flex items-center justify-center">
                    <CheckCircle className="h-7 w-7 text-foreground-muted" />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <StatusBadge status={claim.status} size="sm" />
                    <span className="font-ui text-caption text-foreground-muted">{formatRelativeTime(claim.createdAt)}</span>
                  </div>
                  <Link href={`/item/${claim.itemId}`} className="font-ui text-heading-sm font-semibold text-foreground hover:text-primary transition-colors truncate block">
                    {claim.itemTitle}
                  </Link>
                  <p className="font-ui text-body-sm text-foreground-muted truncate">{claim.message}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:ml-4">
                <Link href={`/item/${claim.itemId}`} className="font-ui text-body-sm font-medium text-primary hover:underline">View Details</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const renderActivityList = () => (
    <div className="divide-y divide-border/50">
      {recentActivity.map((activity, index) => (
        <div key={activity.title + index} className={cn('p-6 hover:bg-background-alt transition-colors', !activity.read && 'bg-primary/5')}>
          <div className="flex items-start gap-4">
            <div className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl shrink-0',
              activity.type === 'match' && 'bg-accent/10 text-accent',
              activity.type === 'claim' && 'bg-success-light text-success',
              activity.type === 'message' && 'bg-accent/10 text-accent',
              activity.type === 'update' && 'bg-warning-light text-warning'
            )}>
              {activity.type === 'match' && <CheckCircle className="h-5 w-5" />}
              {activity.type === 'claim' && <CheckCircle className="h-5 w-5" />}
              {activity.type === 'message' && <Mail className="h-5 w-5" />}
              {activity.type === 'update' && <Bell className="h-5 w-5" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-ui text-body font-medium text-foreground">{activity.title}</p>
                {!activity.read && (
                  <span className="h-2 w-2 rounded-full bg-accent" />
                )}
              </div>
              <p className="font-ui text-body-sm text-foreground-muted">{activity.description}</p>
              <p className="font-ui text-caption text-foreground-muted mt-1">{activity.time}</p>
            </div>
            <span className="font-ui text-caption text-foreground-muted shrink-0">
              {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
            </span>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen layer-page bg-grid">
      {/* Top gradient wash - matches other pages */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-radial-top from-accent-light to-transparent pointer-events-none" aria-hidden="true" />

      <section className="relative pt-6 pb-6 sm:pt-8 sm:pb-8">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            {/* Page Header - matches browse-found, report-lost, community pattern */}
              <Reveal>
              <h1 className="font-display text-display-md lg:text-display-lg font-bold text-foreground mb-4 tracking-tight mixed-font-text flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground shrink-0">
                  <LayoutDashboard className="h-7 w-7" />
                </div>
                <span className="font-mixed-accent">Dashboard</span>
              </h1>
              <p className="font-ui text-body-lg text-foreground-muted leading-relaxed text-balance ml-16 font-normal">
                Overview of your <span className="text-accent font-semibold">reports</span>, <span className="text-accent font-semibold">claims</span>, and <span className="text-accent font-semibold">recent activity</span>
              </p>
              </Reveal>

            {/* Section Tabs - Top navigation replacing sidebar */}
            <Reveal delay={100} direction="fade" className="inline-flex">
            <div className="inline-flex items-center gap-2 mb-12 bg-background-elevated p-1.5 rounded-2xl border border-border/30 shadow-sm touch-target" role="tablist" aria-label="Dashboard sections">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'reports' | 'claims' | 'activity')}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 rounded-xl font-ui text-body-sm font-medium transition-all duration-200 whitespace-nowrap touch-target',
                    activeTab === tab.id
                      ? 'bg-white text-foreground shadow-sm'
                      : 'text-foreground-muted hover:bg-background-alt hover:text-foreground'
                  )}
                  aria-current={activeTab === tab.id ? 'page' : undefined}
                  aria-selected={activeTab === tab.id}
                >
                  <tab.icon className={cn('h-4 w-4 shrink-0', activeTab === tab.id ? 'text-foreground' : 'text-foreground-muted')} />
                  <span className="font-ui">
                    {tab.label === 'My Reports' && <>My <span className={cn('font-semibold', activeTab === tab.id ? 'text-foreground' : 'text-foreground')}>Reports</span></>}
                    {tab.label === 'My Claims' && <>My <span className={cn('font-semibold', activeTab === tab.id ? 'text-foreground' : 'text-foreground')}>Claims</span></>}
                    {tab.label === 'Activity' && <span className={cn('font-semibold', activeTab === tab.id ? 'text-foreground' : 'text-foreground')}>Activity</span>}
                  </span>
                  {tab.count > 0 && (
                    <span className={cn(
                      'h-5 w-5 rounded-full font-ui text-caption font-medium flex items-center justify-center shrink-0',
                      activeTab === tab.id
                        ? 'bg-foreground/10 text-foreground'
                        : 'bg-border/20 text-foreground-muted'
                    )}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
            </Reveal>

            {/* Stats Bar - Responsive horizontal layout */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-10 pb-6 border-b border-border/30">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={150 + index * 60} direction="fade" className="flex items-center gap-3 sm:gap-4 min-w-[120px] sm:min-w-[140px]">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-accent/10 shrink-0">
                    <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-display text-heading-lg sm:text-display-sm font-bold text-foreground tracking-tight">{stat.value}</p>
                    <p className="font-ui text-caption sm:text-body-sm text-foreground font-normal" dangerouslySetInnerHTML={{ __html: stat.label.replace(/<span className="font-ui font-semibold">/g, '<span class="font-mixed-accent">').replace(/<\/span>/g, '</span>') }} />
                  </div>
                  {index < stats.length - 1 && <div className="hidden sm:block w-px h-6 sm:h-8 bg-border/30 mx-2" aria-hidden="true" />}
                </Reveal>
              ))}
            </div>

            {/* Content Tabs */}
            {activeTab === 'reports' && (
              <div key="reports" className="animate-fade-in-smooth">
                <div className="border-b border-border/60">
                  <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                    <div className="flex-1 min-w-0">
                      <h2 className="font-inter text-heading-lg sm:text-heading-xl font-semibold text-foreground">My <span className="font-semibold">Reports</span></h2>
                      <p className="font-ui text-body-sm text-foreground-muted mt-1">{userItems.length} items reported</p>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto sm:ml-4">
                      <Link href="/report-lost">
                        <Button size="sm" className="w-full sm:w-auto touch-target">
                          New Report
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>

                {userItems.length === 0 ? (
                  <div className="p-8 sm:p-12 text-center">
                    <Package className="h-12 w-12 sm:h-16 sm:w-16 text-foreground-muted/30 mx-auto mb-4" />
                    <h3 className="font-display text-heading-md font-semibold text-foreground mb-2">No <span className="text-accent font-semibold">reports</span> yet</h3>
                    <p className="font-ui text-body text-foreground/70 mb-6 max-w-sm mx-auto text-balance">Start by reporting a lost item. Our AI will automatically search for <span className="text-accent font-semibold">matches</span>.</p>
                    <Link href="/report-lost">
                      <Button size="lg" className="w-full sm:w-auto touch-target">
                        Report Lost Item
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-border/50">
                    {userItems.map((item, index) => (
                      <div key={item.id} className="p-4 sm:p-6 hover:bg-background-alt transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
                            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-lg layer-card flex-shrink-0 overflow-hidden">
                              <div className="h-full w-full flex items-center justify-center">
                                <Package className="h-6 w-6 sm:h-7 sm:w-7 text-foreground-muted" />
                              </div>
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <StatusBadge status={item.status} size="sm" />
                                <span className="font-ui text-caption text-foreground-muted">{formatRelativeTime(`${item.date}T${item.time}`)}</span>
                              </div>
                              <Link href={`/item/${item.id}`} className="font-ui text-heading-sm font-semibold text-foreground hover:text-primary transition-colors truncate block touch-target px-1 py-1 -mx-1">
                                {item.title}
                              </Link>
                              <p className="font-ui text-body-sm text-foreground-muted truncate">{item.description}</p>
                              <div className="flex flex-wrap items-center gap-2 mt-2">
                                {item.status === 'lost' ? (
                                  <LostTag label="Lost" />
                                ) : (
                                  <FoundTag label="Found" />
                                )}
                                <LocationTag label={item.location} />
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 sm:ml-4 w-full sm:w-auto">
                            <Link href={`/item/${item.id}`} className="font-ui text-body-sm font-medium text-primary hover:underline touch-target h-10 px-3 flex items-center justify-center rounded-lg hover:bg-primary/5">View</Link>
                            <Button variant="ghost" size="sm" className="h-10 w-10 p-0 touch-target" aria-label="Edit report">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-10 w-10 p-0 text-destructive hover:text-destructive hover:bg-destructive/10 touch-target" aria-label="Delete report">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'claims' && (
              <div key="claims" className="animate-fade-in-smooth">
                <div className="p-4 sm:p-6 border-b border-border/60">
                  <div>
                    <h2 className="font-inter text-heading-lg sm:text-heading-xl font-semibold text-foreground">My <span className="font-semibold">Claims</span></h2>
                    <p className="font-ui text-body-sm text-foreground-muted mt-1">{userClaims.length} claims submitted</p>
                  </div>
                </div>

                {userClaims.length === 0 ? (
                  <div className="p-8 sm:p-12 text-center">
                    <CheckCircle className="h-12 w-12 sm:h-16 sm:w-16 text-foreground-muted/30 mx-auto mb-4" />
                    <h3 className="font-display text-heading-md font-semibold text-foreground mb-2">No <span className="text-accent font-semibold">claims</span> yet</h3>
                    <p className="font-ui text-body text-foreground/70 mb-6 max-w-sm mx-auto text-balance">When you find an item that might be yours, submit a claim with proof of <span className="text-accent font-semibold">ownership</span>.</p>
                    <Link href="/browse-found">
                      <Button size="lg" className="w-full sm:w-auto touch-target">
                        Browse Found Items
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-border/50">
                    {userClaims.map((claim, index) => (
                      <div key={claim.id} className="p-6 hover:bg-background-alt transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex items-start gap-4 flex-1 min-w-0">
                            <div className="h-14 w-14 rounded-lg layer-card flex-shrink-0 overflow-hidden">
                              <div className="h-full w-full flex items-center justify-center">
                                <CheckCircle className="h-7 w-7 text-foreground-muted" />
                              </div>
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <StatusBadge status={claim.status} size="sm" />
                                <span className="font-ui text-caption text-foreground-muted">{formatRelativeTime(claim.createdAt)}</span>
                              </div>
                              <Link href={`/item/${claim.itemId}`} className="font-ui text-heading-sm font-semibold text-foreground hover:text-primary transition-colors truncate block">
                                {claim.itemTitle}
                              </Link>
                              <p className="font-ui text-body-sm text-foreground-muted truncate">{claim.message}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 sm:ml-4 w-full sm:w-auto">
                            <Link href={`/item/${claim.itemId}`} className="font-ui text-body-sm font-medium text-primary hover:underline touch-target px-2 py-1">View Details</Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'activity' && (
              <div key="activity" className="animate-fade-in-smooth">
                <div className="p-4 sm:p-6 border-b border-border/60">
                  <h2 className="font-inter text-heading-lg sm:text-heading-xl font-semibold text-foreground">Recent <span className="font-semibold">Activity</span></h2>
                </div>

                <div className="divide-y divide-border/50">
                  {recentActivity.map((activity, index) => (
                    <div key={activity.title + index} className="p-6 hover:bg-background-alt transition-colors">
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-xl shrink-0',
                          activity.type === 'match' && 'bg-accent/10 text-accent',
                          activity.type === 'claim' && 'bg-success-light text-success',
                          activity.type === 'message' && 'bg-accent/10 text-accent',
                          activity.type === 'update' && 'bg-warning-light text-warning'
                        )}>
                          {activity.type === 'match' && <CheckCircle className="h-5 w-5" />}
                          {activity.type === 'claim' && <CheckCircle className="h-5 w-5" />}
                          {activity.type === 'message' && <Mail className="h-5 w-5" />}
                          {activity.type === 'update' && <Bell className="h-5 w-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-ui text-body font-medium text-foreground">{activity.title}</p>
                            {!activity.read && (
                              <span className="h-2 w-2 rounded-full bg-accent" />
                            )}
                          </div>
                          <p className="font-ui text-body-sm text-foreground-muted">{activity.description}</p>
                          <p className="font-ui text-caption text-foreground-muted mt-1">{activity.time}</p>
                        </div>
                        <span className="font-ui text-caption text-foreground-muted shrink-0">
                          {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}