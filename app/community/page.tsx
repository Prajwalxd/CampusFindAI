'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input, Textarea } from '@/components/ui/Input'
import {
  SelectRoot,
  SelectTrigger,
  SelectPortal,
  SelectPositioner,
  SelectContent,
  SelectItem,
  SelectGroup,
} from '@/components/ui/Select'
import { mockItems } from '@/lib/mock-data'
import { formatRelativeTime } from '@/lib/utils'
import { Search, Filter, X, Users, MessageSquare, Heart, Share2, Flag, Bookmark, ChevronRight, ChevronDown, MoreHorizontal, MapPin, Activity, Award, ArrowUpDown } from 'lucide-react'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/DropdownMenu'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

const communityPosts = [
  {
    id: 'post1',
    author: 'Alex Chen',
    authorInitial: 'AC',
    avatar: 'bg-primary/10',
    time: '2h ago',
    content: 'Found a black North Face backpack near the Student Center entrance! It has a blue water bottle inside and some notebooks. No ID visible. Turned it in to the front desk.',
    category: 'Found',
    location: 'Student Center',
    likes: 12,
    comments: 5,
    shares: 2,
    isPinned: true,
  },
  {
    id: 'post2',
    author: 'Maria Santos',
    authorInitial: 'MS',
    avatar: 'bg-emerald/10',
    time: '4h ago',
    content: 'Lost my AirPods Pro (2nd gen) in the Gym locker room around 6 PM yesterday. White case with a small dent on the back. Really need these for my online classes!',
    category: 'Lost',
    location: 'Gym/Rec Center',
    likes: 8,
    comments: 3,
    shares: 1,
    isPinned: false,
  },
  {
    id: 'post3',
    author: 'Jordan Kim',
    authorInitial: 'JK',
    avatar: 'bg-blue/10',
    time: '6h ago',
    content: 'Just wanted to thank the person who found my Calculus textbook in the Dining Hall! Sarah M. - you saved my semester. The CampusFind AI match worked perfectly!',
    category: 'Resolved',
    location: 'Dining Hall',
    likes: 24,
    comments: 8,
    shares: 5,
    isPinned: false,
  },
  {
    id: 'post4',
    author: 'Taylor Brooks',
    authorInitial: 'TB',
    avatar: 'bg-amber/10',
    time: '1d ago',
    content: 'Silver iPhone 15 Pro lost in Classroom Building A, Room 204. Clear case with MagSafe, screen protector has a crack in the top corner. Please help!',
    category: 'Lost',
    location: 'Classroom Building',
    likes: 6,
    comments: 2,
    shares: 3,
    isPinned: false,
  },
  {
    id: 'post5',
    author: 'Casey Rivera',
    authorInitial: 'CR',
    avatar: 'bg-purple/10',
    time: '1d ago',
    content: 'Found car keys with Toyota fob in Parking Lot C near the elevator. Keychain has a brown leather tag. Brought to campus security office.',
    category: 'Found',
    location: 'Parking Lot',
    likes: 10,
    comments: 4,
    shares: 1,
    isPinned: false,
  },
]

const POST_TYPES = ['All Posts', 'Lost Items', 'Found Items', 'Resolved'] as const
const POST_LOCATIONS = ['All Locations', 'Library', 'Student Center', 'Dining Hall', 'Gym/Rec Center', 'Classroom Building', 'Dormitory', 'Parking Lot', 'Bus Stop', 'Campus Green'] as const

export default function CommunityPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'lost' | 'found' | 'resolved'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedType, setSelectedType] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [sortBy, setSortBy] = useState<'recent' | 'oldest' | 'relevance'>('recent')

  const filteredPosts = useMemo(() => {
    let posts = communityPosts

    if (activeFilter !== 'all' && posts.length > 0) {
      posts = posts.filter(post => post.category.toLowerCase() === activeFilter)
    }

    if (searchQuery) {
      posts = posts.filter(post =>
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (selectedType) {
      posts = posts.filter(post => {
        if (selectedType === 'lost') return post.category === 'Lost'
        if (selectedType === 'found') return post.category === 'Found'
        if (selectedType === 'resolved') return post.category === 'Resolved'
        return true
      })
    }

    if (selectedLocation && selectedLocation !== 'All Locations') {
      posts = posts.filter(post => post.location === selectedLocation)
    }

    switch (sortBy) {
      case 'recent':
        break
      case 'oldest':
        posts = [...posts].reverse()
        break
      case 'relevance':
        break
    }

    return posts
  }, [activeFilter, searchQuery, selectedType, selectedLocation, sortBy])

  const hasActiveFilters = activeFilter !== 'all' || selectedType || (selectedLocation && selectedLocation !== 'All Locations')

  const clearFilters = () => {
    setActiveFilter('all')
    setSelectedType('')
    setSelectedLocation('')
  }

  return (
    <div className="min-h-screen layer-page bg-grid">
      {/* Top gradient wash - matches browse-found page */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-radial-top from-accent-light to-transparent pointer-events-none" aria-hidden="true" />

      {/* Page Header */}
      <section className="relative pt-6 pb-6 sm:pt-8 sm:pb-8">
        <div className="container-main">
          <Reveal className="max-w-4xl">
            <h1 className="font-display text-display-sm sm:text-display-md lg:text-display-lg font-bold text-foreground mb-3 sm:mb-4 tracking-tight mixed-font-text flex items-center gap-3 sm:gap-4">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground shrink-0">
                <Users className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <span className="font-mixed-accent">Community</span>
            </h1>
            <p className="font-ui text-body sm:text-body-lg text-foreground-muted leading-relaxed text-balance ml-14 sm:ml-16 font-normal">
              Connect with campus <span className="font-ui font-semibold">community</span>, share <span className="font-ui font-semibold">updates</span>, and help each other
            </p>
          </Reveal>
        </div>
      </section>

      {/* Search & Filters - Unified card like browse-found */}
      <section className="relative pt-4">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            <Reveal delay={100}>
            <Card variant="elevated" padding="none" className="overflow-hidden">
              {/* Search Bar */}
              <div className="p-4 sm:p-5 sm:p-6 border-b border-border/50">
                <div className="relative">
                  <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground-muted" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search posts&hellip; (e.g., &lsquo;backpack&rsquo;, &lsquo;iPhone&rsquo;, &lsquo;dining hall&rsquo;)"
                    className="w-full pl-12 sm:pl-14 pr-4 sm:pr-5 py-3 sm:py-4 text-body bg-transparent placeholder:text-foreground-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background touch-target"
                    aria-label="Search community posts"
                    autoComplete="off"
                  />
                </div>
              </div>

              {/* Filters - Progressive disclosure with deliberate rhythm */}
              <div className="p-5 sm:p-6 space-y-5">
                {/* Filter trigger */}
                <Button
                  variant="ghost"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 w-full sm:w-auto touch-target"
                  aria-expanded={showFilters}
                >
                  <Filter className="h-4 w-4" />
                  Filters
                  {hasActiveFilters && (
                    <span className="h-6 w-6 rounded-full bg-accent/10 text-accent text-caption font-ui font-medium flex items-center justify-center">
                      {(activeFilter !== 'all' ? 1 : 0) + (selectedType ? 1 : 0) + (selectedLocation && selectedLocation !== 'All Locations' ? 1 : 0)}
                    </span>
                  )}
                  <ChevronDown className={cn('h-4 w-4 transition-transform ml-auto', showFilters && 'rotate-180')} />
                </Button>

                {/* Expanded Filters */}
                {showFilters && (
                  <div className="space-y-3 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:space-y-0 pt-2">
                    {/* Post Type */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start gap-2 h-10 px-3 text-sm"
                        >
                          <Flag className="h-4 w-4 mr-2 text-foreground-muted" />
                          {selectedType ? (selectedType === 'lost' ? 'Lost Items' : selectedType === 'found' ? 'Found Items' : 'Resolved') : 'All Types'}
                          <ChevronDown className="ml-auto h-4 w-4 opacity-60" aria-hidden="true" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="min-w-(--radix-dropdown-menu-trigger-width) w-auto max-w-[24rem] p-1">
                        <DropdownMenuItem className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSelectedType('')}>All Types</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSelectedType('lost')}>Lost Items</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSelectedType('found')}>Found Items</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSelectedType('resolved')}>Resolved</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Location */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start gap-2 h-10 px-3 text-sm"
                        >
                          <MapPin className="h-4 w-4 mr-2 text-foreground-muted" />
                          {selectedLocation || 'All Locations'}
                          <ChevronDown className="ml-auto h-4 w-4 opacity-60" aria-hidden="true" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="min-w-(--radix-dropdown-menu-trigger-width) w-auto max-w-[24rem] p-1 max-h-48 overflow-auto">
                        <DropdownMenuItem className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSelectedLocation('')}>All Locations</DropdownMenuItem>
                        {POST_LOCATIONS.filter(l => l !== 'All Locations').map((location) => (
                          <DropdownMenuItem key={location} className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSelectedLocation(location)}>
                            {location}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Sort by */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start gap-2 h-10 px-3 text-sm"
                        >
                          <ArrowUpDown className="h-4 w-4 mr-2 text-foreground-muted" />
                          {sortBy === 'recent' ? 'Most Recent' : sortBy === 'oldest' ? 'Oldest First' : 'Relevance'}
                          <ChevronDown className="ml-auto h-4 w-4 opacity-60" aria-hidden="true" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="min-w-(--radix-dropdown-menu-trigger-width) w-auto max-w-[24rem] p-1">
                        <DropdownMenuItem className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSortBy('recent')}>Most Recent</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSortBy('oldest')}>Oldest First</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer px-3 py-2 text-sm" onClick={() => setSortBy('relevance')}>Relevance</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    {hasActiveFilters && (
                      <div className="sm:col-span-2 lg:col-span-3">
                        <Button variant="ghost" onClick={clearFilters} className="w-full sm:w-auto touch-target justify-start">
                          Clear All
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Posts Feed */}
      <section className="section relative">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            {/* Results header - tagline + query state */}
            <Reveal direction="fade" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 sm:mb-8">
              <div>
                <p className="font-display text-heading-lg sm:text-heading-xl font-semibold text-foreground tracking-tight">
                  {searchQuery ? 'Search Results' : 'Community Updates'}
                </p>
                {searchQuery && (
                  <p className="font-hook text-body-sm text-foreground-muted mt-1.5">
                    Showing results for &ldquo;{searchQuery}&rdquo;
                  </p>
                )}
              </div>
            </Reveal>

            {filteredPosts.length === 0 ? (
              <Reveal direction="fade" className="text-center py-12 sm:py-16">
              <Card variant="default" className="border-0 shadow-none">
                <CardContent>
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-primary/10 mx-auto mb-3 sm:mb-4">
                    <MessageSquare className="h-6 w-6 sm:h-7 sm:w-7 text-primary/50" />
                  </div>
                  <h2 className="font-display text-heading-lg sm:text-heading-xl font-bold text-foreground mb-2 mixed-font-text">
                    {searchQuery ? 'No matching <span className="font-mixed-accent">posts</span>' : 'No <span className="font-mixed-accent">posts</span> yet'}
                  </h2>
                  <p className="font-hook text-body-sm sm:text-body text-foreground-muted mb-4 sm:mb-6 max-w-sm mx-auto leading-relaxed text-balance">
                    {searchQuery
                      ? 'Try adjusting your search terms or clearing filters'
                      : 'Be the first to share a lost/found update with your campus <span className="font-mixed-accent">community</span>!'}
                  </p>
                  {(hasActiveFilters || searchQuery) && (
                    <Button variant="outline" onClick={clearFilters} className="gap-2 w-full sm:w-auto touch-target" disabled={!hasActiveFilters && !searchQuery}>
                      <X className="h-4 w-4" />
                      {hasActiveFilters ? 'Clear Filters' : 'Clear Search'}
                    </Button>
                  )}
                </CardContent>
              </Card>
              </Reveal>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {filteredPosts.map((post, index) => (
                  <Reveal key={post.id} delay={index * 60}>
                  <Card variant="default" className={cn('shadow-bento', post.isPinned && 'ring-2 ring-accent/20')}>
                    <CardContent className="p-3 sm:p-4">
                      {post.isPinned && (
                        <div className="flex items-center gap-1.5 mb-2 p-1.5 bg-accent/5 rounded-lg w-fit">
                          <Flag className="h-3 w-3 text-accent" />
                          <span className="font-ui text-caption font-medium text-accent">Pinned</span>
                        </div>
                      )}

                      <div className="flex items-start gap-2.5">
                        <div className={cn('h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center flex-shrink-0 font-display text-caption sm:text-body font-bold', post.avatar)}>
                          {post.authorInitial}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-1.5">
                              <p className="font-ui text-sm font-semibold text-foreground">{post.author}</p>
                              <span className="font-ui text-caption text-foreground-muted">{post.time}</span>
                            </div>
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 touch-target">
                              <MoreHorizontal className="h-3.5 w-3.5" />
                            </Button>
                          </div>

                          <p className="font-hook text-sm text-foreground mb-2.5 leading-normal line-clamp-3">{post.content}</p>

                          <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                            <Badge variant={post.category === 'Lost' ? 'destructive' : post.category === 'Found' ? 'success' : 'accent'} size="sm" className="touch-target">
                              {post.category}
                            </Badge>
                            <Badge variant="location" size="sm" className="gap-1 touch-target">
                              <MapPin className="h-3 w-3" />
                              {post.location}
                            </Badge>
                          </div>

                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2.5 border-t border-border/50">
                            <div className="flex flex-wrap items-center gap-1">
                              <Button variant="ghost" size="sm" className="gap-1 hover:text-emerald-600 touch-target px-2 py-1">
                                <Heart className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline text-xs">{post.likes}</span>
                              </Button>
                              <Button variant="ghost" size="sm" className="gap-1 hover:text-blue-600 touch-target px-2 py-1">
                                <MessageSquare className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline text-xs">{post.comments}</span>
                              </Button>
                              <Button variant="ghost" size="sm" className="gap-1 hover:text-amber-600 touch-target px-2 py-1">
                                <Share2 className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline text-xs">{post.shares}</span>
                              </Button>
                              <Button variant="ghost" size="sm" className="gap-1 hover:text-purple-600 touch-target px-2 py-1">
                                <Bookmark className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline text-xs">Save</span>
                              </Button>
                            </div>
                            <Button variant="ghost" size="sm" className="gap-1 w-full sm:w-auto touch-target px-2 py-1 group">
                              <span className="hidden sm:inline">View</span>
                              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-primary text-primary-foreground relative">
        <Reveal direction="fade" className="container-main text-center">
          <h2 className="font-display italic text-display-sm sm:text-display-md font-medium text-primary-foreground mb-3 tracking-tight">
            Want to <span className="text-accent">Share</span> Something?
          </h2>
          <p className="font-hook text-body sm:text-body-lg text-primary-foreground/80 mb-5 sm:mb-6 max-w-xl mx-auto leading-relaxed">
            Post a lost or found update to help the campus community connect and recover items faster.
          </p>
          <Button size="lg" variant="accent" className="w-full sm:w-auto gap-2 shadow-glow-coral font-inter font-medium shadow-xl touch-target" onClick={() => setShowCreatePost(true)}>
            <MessageSquare className="h-5 w-5" />
            Create Post
          </Button>
        </Reveal>
      </section>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 animate-backdrop-in" onClick={() => setShowCreatePost(false)}>
          <div role="dialog" aria-modal="true" aria-label="Create Community Post" className="layer-modal rounded-2xl shadow-bento-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-modal-in" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 sm:p-6 border-b border-border/60 flex items-center justify-between">
              <h2 className="font-display text-heading-md sm:text-heading-lg font-bold text-foreground mixed-font-text">Create <span className="font-mixed-accent">Community</span> Post</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowCreatePost(false)} className="touch-target">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <form className="p-4 sm:p-6 space-y-5" onSubmit={(e) => { e.preventDefault(); setShowCreatePost(false); }}>
              <SelectRoot
                value="found"
                onValueChange={() => {}}
                className="w-full"
              >
                <SelectTrigger
                  placeholder="Select post type"
                  aria-label="Post type"
                  variant="accent"
                >
                  <Flag className="h-4 w-4 mr-2 text-foreground-muted" />
                  Post Type
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="lost">Lost Item</SelectItem>
                        <SelectItem value="found">Found Item</SelectItem>
                        <SelectItem value="resolved">Resolved / Thank You</SelectItem>
                        <SelectItem value="general">General Update</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </SelectPositioner>
                </SelectPortal>
              </SelectRoot>

              <SelectRoot
                value=""
                onValueChange={() => {}}
                className="w-full"
              >
                <SelectTrigger
                  placeholder="Select location"
                  aria-label="Location"
                  variant="accent"
                >
                  <MapPin className="h-4 w-4 mr-2 text-foreground-muted" />
                  Location
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="">Select location</SelectItem>
                        {['Library', 'Student Center', 'Dining Hall', 'Gym/Rec Center', 'Classroom Building', 'Dormitory', 'Parking Lot', 'Bus Stop', 'Campus Green'].map((l) => (
                          <SelectItem key={l} value={l}>
                            {l}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </SelectPositioner>
                </SelectPortal>
              </SelectRoot>

              <Textarea
                label="What happened?"
                placeholder="Describe the item, where and when it was lost/found, any distinguishing features..."
                rows={5}
                required
                variant="accent"
              />

              <p className="font-hook text-body-sm text-foreground-muted leading-relaxed">
                Add relevant tags to help others find your post
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" size="sm" className="touch-target">#lost</Badge>
                <Badge variant="outline" size="sm" className="touch-target">#found</Badge>
                <Badge variant="outline" size="sm" className="touch-target">#campus</Badge>
                <Badge variant="outline" size="sm" className="touch-target">#studentlife</Badge>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border/60">
                <Button variant="outline" onClick={() => setShowCreatePost(false)} className="w-full sm:flex-1 touch-target">
                  Cancel
                </Button>
                <Button type="submit" variant="accent" className="w-full sm:flex-1 shadow-glow touch-target">
                  Post to Community
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}