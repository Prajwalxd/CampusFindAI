'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge, StatusBadge } from '@/components/ui/Badge'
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
import { Modal } from '@/components/ui/Modal'
import { LostTag, FoundTag, LocationTag } from '@/components/ui/ParticleTag'
import { getClaimsForItem, mockItems } from '@/lib/mock-data'
import { formatRelativeTime } from '@/lib/utils'
import { Claim, Item } from '@/lib/types'
import { Tag, MessageSquare, ChevronLeft, ChevronRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/Reveal'
import { toast } from 'sonner'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const claimSchema = z.object({
  message: z.string().min(20, 'Message must be at least 20 characters').max(1000, 'Message must be less than 1000 characters'),
  contactMethod: z.enum(['email', 'phone']),
  contactValue: z.string().min(1, 'Please provide contact information'),
})

type ClaimFormData = z.infer<typeof claimSchema>

export default function ItemDetailPage() {
  const params = useParams()
  const id = params.id as string
  const [item, setItem] = useState<Item | undefined>()
  const [claims, setClaims] = useState<Claim[]>([])

  useEffect(() => {
    const foundItem = mockItems.find(item => item.id === id)
    setItem(foundItem)
    setClaims(getClaimsForItem(id))
  }, [id])

  const [showClaimModal, setShowClaimModal] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isSubmittingClaim, setIsSubmittingClaim] = useState(false)

  const {
    register: registerClaim,
    handleSubmit,
    reset: resetClaimForm,
    formState: { errors: claimErrors },
    watch,
    setValue,
  } = useForm<ClaimFormData>({
    resolver: zodResolver(claimSchema),
    defaultValues: {
      contactMethod: 'email',
    },
    mode: 'onChange',
  })

  const selectedContactMethod = watch('contactMethod')

  const onClaimSubmit = async () => {
    setIsSubmittingClaim(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      toast.success('Claim submitted!', {
        description: 'The item reporter has been notified. They will review your claim and get back to you.',
      })
      setShowClaimModal(false)
      resetClaimForm()
    } catch {
      toast.error('Failed to submit claim')
    } finally {
      setIsSubmittingClaim(false)
    }
  }

  if (!item) {
    return (
      <div className="min-h-screen layer-page bg-grid">
        {/* Top gradient wash */}
        <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-radial-top from-accent-light to-transparent pointer-events-none" aria-hidden="true" />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center p-4 sm:p-8">
            <AlertCircle className="h-12 w-12 sm:h-16 sm:w-16 text-foreground-muted/30 mx-auto mb-4" />
            <h1 className="font-display text-heading-lg sm:text-heading-xl font-bold text-foreground mb-2 mixed-font-text">Item <span className="font-mixed-accent">Not</span> Found</h1>
            <p className="font-hook text-body-sm sm:text-body text-foreground-muted mb-6 leading-relaxed">The item you&rsquo;re looking for doesn&rsquo;t exist or has been removed.</p>
            <Link href="/browse-found">
              <Button className="touch-target w-full sm:w-auto">Browse All Items</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const placeholderImages = [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
  ]

  return (
    <div className="min-h-screen layer-page bg-grid">
      {/* Top gradient wash */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-radial-top from-accent-light to-transparent pointer-events-none" aria-hidden="true" />

      {/* Breadcrumb */}
      <nav className="py-3 sm:py-4 border-b border-border/50" aria-label="Breadcrumb">
        <div className="container-main px-4 sm:px-6">
          <ol className="flex items-center gap-2 font-hook text-body-sm text-foreground-muted flex-wrap">
            <li>
              <Link href="/" className="hover:text-accent transition-colors touch-target py-1">Home</Link>
            </li>
            <li><ChevronRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" /></li>
            <li>
              <Link href="/browse-found" className="hover:text-accent transition-colors touch-target py-1">Browse Found</Link>
            </li>
            <li><ChevronRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" /></li>
            <li className="text-foreground truncate max-w-[200px] sm:max-w-[300px]" aria-current="page">{item.title}</li>
          </ol>
        </div>
      </nav>

      {/* Visual separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-border/30 to-transparent my-4 sm:my-5 mx-auto container-main" aria-hidden="true" />

      {/* Page Header - matches browse-find/report-lost pattern */}
      <section className="relative pt-4 pb-4 sm:pt-6 sm:pb-6">
        <div className="container-main px-4 sm:px-6">
          <div className="max-w-3xl mx-auto ">
            <h1 className="font-display text-display-sm sm:text-display-md lg:text-display-lg font-bold text-foreground mb-2 sm:mb-3 tracking-tight mixed-font-text flex items-center gap-3 sm:gap-4">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground shrink-0">
                <Tag className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              {item.title}
            </h1>
            <p className="font-hook text-body sm:text-body-lg text-foreground-muted leading-relaxed text-balance ">
              {item.status === 'lost' ? 'Reported as lost' : 'Reported as found'} by {item.reporterName}
            </p>
          </div>
        </div>
      </section>

      {/* Visual separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-border/30 to-transparent my-4 sm:my-5 mx-auto container-main" aria-hidden="true" />

      {/* Item Image Card - Aligned with text margins */}
      <section className="section py-2">
        <div className="container-main px-4 sm:px-6">
          <Reveal className="max-w-3xl mx-auto ">
            <Card variant="elevated" padding="none" className="overflow-hidden ring-2 ring-border/40 shadow-xl">
              <div className="relative aspect-[16/10] max-h-[480px] overflow-hidden">
                {/* Status badge - corner tag in top-right */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
                  <StatusBadge status={item.status} size="sm" className="touch-target" />
                </div>
                <img
                  key={currentImageIndex}
                  src={placeholderImages[currentImageIndex]}
                  alt={`${item.title} - Image ${currentImageIndex + 1}`}
                  className="h-full w-full object-cover animate-fade-in-smooth"
                />
                {placeholderImages.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex(prev => (prev - 1 + placeholderImages.length) % placeholderImages.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass-strong flex items-center justify-center shadow-lg hover:bg-background-elevated/90 transition-colors touch-target group"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex(prev => (prev + 1) % placeholderImages.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass-strong flex items-center justify-center shadow-lg hover:bg-background-elevated/90 transition-colors touch-target group"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {placeholderImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={cn(
                            'h-2 w-2 rounded-full transition-all touch-target p-1',
                            index === currentImageIndex
                              ? 'bg-white w-6'
                              : 'bg-white/50 hover:bg-white/75'
                          )}
                          aria-label={`View image ${index + 1}`}
                          aria-current={index === currentImageIndex ? 'true' : 'false'}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
              {/* Image counter */}
              {placeholderImages.length > 1 && (
                <div className="px-4 py-3 border-t border-border/50">
                  <p className="font-mono text-caption text-foreground-subtle tabular-nums text-center">
                    Image {currentImageIndex + 1} of {placeholderImages.length}
                  </p>
                </div>
              )}
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Visual separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-border/30 to-transparent my-4 sm:my-5 mx-auto container-main" aria-hidden="true" />

      {/* Details Card - All metadata, description, reporter, AI tags, claims */}
      <section className="section py-2">
        <div className="container-main px-4 sm:px-6">
          <Reveal delay={120} className="max-w-3xl mx-auto ">
            <Card variant="default" padding="md">
              {/* Header row: Posted time + Status tags */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <p className="font-mono text-caption text-foreground-subtle tabular-nums">
                  Posted {formatRelativeTime(`${item.date}T${item.time}`)}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {item.status === 'lost' ? (
                    <LostTag label="Lost" />
                  ) : (
                    <FoundTag label="Found" />
                  )}
                  <LocationTag label={item.location} />
                </div>
              </div>

              {/* Description */}
              <div className="prose-readable max-w-none mb-6">
                <p className="font-ui text-body sm:text-body-lg text-foreground whitespace-pre-wrap leading-relaxed text-wrap-pretty">{item.description}</p>
              </div>

              {/* Divider */}
              <div className="h-px bg-border/30 my-4" aria-hidden="true" />

              {/* AI Tags (merged in) */}
              {item.aiTags && item.aiTags.length > 0 && (
                <div className="mb-4">
                  <p className="font-inter text-caption font-semibold text-foreground-subtle uppercase tracking-wider mb-2">AI-Generated Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {item.aiTags.map((tag) => (
                      <Badge key={tag} variant="accent" size="sm">{tag}</Badge>
                    ))}
                  </div>
                  <p className="font-hook text-body-sm text-foreground-muted mt-2 leading-relaxed">
                    These tags were automatically generated to improve matching accuracy.
                  </p>
                </div>
              )}

              {/* Reporter + Claim Button */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 layer-card rounded-xl">
                <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <span className="font-display text-heading-md sm:text-heading-lg font-semibold text-accent">
                    {item.reporterName.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-inter text-body sm:text-body-lg font-semibold text-foreground">{item.reporterName}</p>
                  <p className="font-hook text-body-sm text-foreground-muted">Item Reporter</p>
                </div>
                {item.status === 'found' && (
                  <Button onClick={() => setShowClaimModal(true)} variant="accent" className="w-full sm:w-auto shrink-0 gap-2 shadow-glow touch-target">
                    <MessageSquare className="h-4 w-4" />
                    Claim This Item
                  </Button>
                )}
              </div>
            </Card>

            {/* Claims Section */}
            {claims.length > 0 && (
              <>
                <div className="w-full h-px bg-gradient-to-r from-transparent via-border/30 to-transparent my-4 sm:my-5" aria-hidden="true" />
                <Card variant="default" padding="md" className="sm:padding-lg">
                  <div className="flex items-center gap-2 mb-4">
                    <MessageSquare className="h-5 w-5 text-foreground-muted" />
                    <span className="font-display text-heading-lg font-semibold text-foreground">
                      Claims <span className="font-mono text-foreground-subtle">({claims.length})</span>
                    </span>
                  </div>
                  <CardContent className="space-y-3 sm:space-y-4">
                    {claims.map((claim) => (
                      <Card key={claim.id} variant="quiet" padding="md" className="relative">
                        {/* Status badge - corner tag in top-right */}
                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                          <StatusBadge status={claim.status} size="sm" className="touch-target" />
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-3">
                          <div>
                            <p className="font-ui text-body font-semibold text-foreground">{claim.claimantName}</p>
                            <p className="font-mono text-caption text-foreground-subtle tabular-nums">{formatRelativeTime(claim.createdAt)}</p>
                          </div>
                        </div>
                        <p className="font-hook text-body-sm text-foreground-muted leading-relaxed">{claim.message}</p>
                        {claim.status === 'pending' && (
                          <div className="flex flex-col sm:flex-row gap-2 mt-3 pt-3 border-t border-border/30">
                            <Button size="sm" variant="accent" className="flex-1 shadow-glow touch-target">
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Approve
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 touch-target">
                              <AlertCircle className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </>
            )}
          </Reveal>
        </div>
      </section>

      {/* Claim Modal */}
      <Modal
        isOpen={showClaimModal}
        onClose={() => setShowClaimModal(false)}
        title="Claim This Item"
        description="Provide details to verify your ownership of this item."
        size="lg"
      >
        <form onSubmit={handleSubmit(onClaimSubmit)} className="space-y-5 sm:space-y-6">
          <Textarea
            label="Claim Message"
            placeholder="Explain why this item is yours. Include specific details only the owner would know (e.g., unique marks, contents, serial numbers, purchase details)..."
            rows={5}
            {...registerClaim('message')}
            error={claimErrors.message?.message}
            required
            variant="accent"
            className="touch-target"
          />

          <SelectRoot
            value={watch('contactMethod', 'email')}
            onValueChange={(value) => value && setValue('contactMethod', value as 'email' | 'phone')}
            className="touch-target"
          >
            <SelectTrigger
              placeholder="Select contact method"
              aria-label="Preferred contact method"
              variant="accent"
            >
              <MessageSquare className="h-4 w-4 mr-2 text-foreground-muted" />
              Contact Method
            </SelectTrigger>
            <SelectPortal>
              <SelectPositioner>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="phone">Phone Number</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </SelectPositioner>
            </SelectPortal>
          </SelectRoot>

          <Input
            label={claimErrors.contactMethod?.message ? '' : 'Contact Information'}
            type={selectedContactMethod === 'email' ? 'email' : 'tel'}
            placeholder={selectedContactMethod === 'email' ? 'you@university.edu' : '(555) 123-4567'}
            {...registerClaim('contactValue')}
            error={claimErrors.contactValue?.message}
            required
            autoComplete={selectedContactMethod === 'email' ? 'email' : 'tel'}
            variant="accent"
            className="touch-target"
          />

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border/50">
            <Button type="button" variant="ghost" onClick={() => setShowClaimModal(false)} className="flex-1 touch-target">
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmittingClaim} variant="accent" className="flex-1 shadow-glow touch-target">
              {isSubmittingClaim ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Submitting...
                </>
              ) : (
                'Submit Claim'
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}