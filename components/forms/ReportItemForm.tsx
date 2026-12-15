'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/DropdownMenu'
import { Card } from '@/components/ui/Card'
import { DatePicker } from '@/components/ui/date-picker'
import { ChevronDown } from 'lucide-react'
import { CATEGORIES, LOCATIONS } from '@/lib/utils'
import { Camera, X, Loader2, AlertCircle, Tag, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export type ReportMode = 'lost' | 'found'

const reportSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title must be less than 100 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters').max(2000, 'Description must be less than 2000 characters'),
  category: z.string().min(1, 'Please select a category'),
  location: z.string().min(1, 'Please select a location'),
  date: z.date().nullable(),
  time: z.string().min(1, 'Please select a time'),
  contactValue: z.string().email('Please enter a valid email address'),
  images: z.array(z.string()).optional(),
})

export type ReportFormData = z.infer<typeof reportSchema>

interface ReportItemFormProps {
  mode: ReportMode
  prefill?: Partial<ReportFormData>
  onSubmit?: (data: ReportFormData) => Promise<void>
  onSuccess?: () => void
}

const modeConfig = {
  lost: {
    title: 'Report a <span className="font-mixed-accent">Lost</span> Item',
    description: 'Help our community find your lost item. Provide as much detail as possible for better AI matching.',
    titlePlaceholder: 'e.g., Black North Face Backpack, MacBook Pro 14"',
    descriptionPlaceholder: 'Describe the item in detail: color, brand, unique features, contents, any damage or distinguishing marks...',
    locationLabel: 'Location & Time',
    locationDescription: 'When and where did you lose the item?',
    dateLabel: 'Date Lost',
    timeLabel: 'Time Lost (Approximate)',
    submitLabel: 'Report Lost Item',
    successMessage: 'Item reported successfully!',
    successDescription: 'Our AI is now searching for potential matches. You\'ll be notified if any are found.',
  },
  found: {
    title: 'Report a <span className="font-mixed-accent">Found</span> Item',
    description: 'Help the owner recover their item. Provide details about what you found and where.',
    titlePlaceholder: 'e.g., Black North Face Backpack (found near Library)',
    descriptionPlaceholder: 'Describe the item you found: color, brand, unique features, contents, condition, where exactly you found it...',
    locationLabel: 'Location & Time',
    locationDescription: 'When and where did you find the item?',
    dateLabel: 'Date Found',
    timeLabel: 'Time Found (Approximate)',
    submitLabel: 'Report Found Item',
    successMessage: 'Item reported successfully!',
    successDescription: 'The item has been posted. If the owner has reported it lost, they\'ll be notified of a potential match.',
  },
}

export function ReportItemForm({ mode, prefill, onSubmit, onSuccess }: ReportItemFormProps) {
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const config = modeConfig[mode]

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ReportFormData>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      date: new Date(),
      time: new Date().toTimeString().slice(0, 5),
      ...prefill,
    },
    mode: 'onChange',
  })

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const newImages = files.slice(0, 5 - uploadedImages.length).map(file => URL.createObjectURL(file))
    setUploadedImages(prev => [...prev, ...newImages])
  }

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index))
  }

  const handleFormSubmit = async (data: ReportFormData) => {
    setIsSubmitting(true)
    try {
      if (onSubmit) {
        await onSubmit(data)
      } else {
        await new Promise(resolve => setTimeout(resolve, 2000))
      }
      toast.success(config.successMessage, {
        description: config.successDescription,
      })
      setUploadedImages([])
      onSuccess?.()
    } catch {
      toast.error('Failed to report item', {
        description: 'Please try again or contact support if the problem persists.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 sm:space-y-5">
      {/* Item Details */}
      <Card variant="default" className="p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
        <div>
          <h2 className="font-ui text-heading-md sm:text-heading-lg font-bold text-accent">Item Details</h2>
          <p className="font-hook text-body-sm text-foreground-muted mt-1">Tell us about the item you {mode === 'lost' ? 'lost' : 'found'}</p>
        </div>

        <Input
          label="Item Title"
          placeholder={config.titlePlaceholder}
          {...register('title')}
          error={errors.title?.message}
          autoComplete="off"
          variant="default"
        />

        <Textarea
          label="Description"
          placeholder={config.descriptionPlaceholder}
          rows={5}
          {...register('description')}
          error={errors.description?.message}
          variant="default"
        />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-full justify-start gap-2 h-10 px-3 text-sm',
                errors.category && 'border-destructive focus:border-destructive'
              )}
            >
              <Tag className="h-4 w-4 mr-2 text-foreground-muted" />
              {watch('category') || 'Select a category'}
              <ChevronDown className="ml-auto h-4 w-4 opacity-60" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-(--radix-dropdown-menu-trigger-width) w-auto max-w-[24rem] p-1">
            {CATEGORIES.map((category) => (
              <DropdownMenuItem
                key={category}
                className={cn(
                  'cursor-pointer px-3 py-2 text-sm',
                  watch('category') === category && 'bg-primary/10 text-primary'
                )}
                onClick={() => setValue('category', category)}
              >
                {category}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {errors.category && (
          <p className="mt-1.5 font-ui text-body-sm text-destructive flex items-center gap-1" role="alert">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.category.message}
          </p>
        )}
      </Card>

      {/* Location & Time */}
      <Card variant="default" className="p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
        <div>
          <h2 className="font-ui text-heading-md sm:text-heading-lg font-bold text-accent">{config.locationLabel}</h2>
          <p className="font-hook text-body-sm text-foreground-muted mt-1">{config.locationDescription}</p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-full justify-start gap-2 h-10 px-3 text-sm',
                errors.location && 'border-destructive focus:border-destructive'
              )}
            >
              <MapPin className="h-4 w-4 mr-2 text-foreground-muted" />
              {watch('location') || 'Select a location'}
              <ChevronDown className="ml-auto h-4 w-4 opacity-60" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-(--radix-dropdown-menu-trigger-width) w-auto max-w-[24rem] p-1">
            {LOCATIONS.map((location) => (
              <DropdownMenuItem
                key={location}
                className={cn(
                  'cursor-pointer px-3 py-2 text-sm',
                  watch('location') === location && 'bg-primary/10 text-primary'
                )}
                onClick={() => setValue('location', location)}
              >
                {location}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {errors.location && (
          <p className="mt-1.5 font-ui text-body-sm text-destructive flex items-center gap-1" role="alert">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.location.message}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <DatePicker
            label={config.dateLabel}
            value={watch('date') as Date | undefined}
            onChange={(date) => setValue('date', date as Date | undefined)}
            maxDate={new Date()}
            error={errors.date?.message}
            placeholder="Select date"
          />

          <Input
            label={config.timeLabel}
            type="time"
            {...register('time')}
            error={errors.time?.message}
            variant="default"
          />
        </div>
      </Card>

      {/* Contact & Photos */}
      <Card variant="default" className="p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
        <div>
          <h2 className="font-ui text-heading-md sm:text-heading-lg font-bold text-accent">Contact &amp; Photos</h2>
          <p className="font-hook text-body-sm text-foreground-muted mt-1">Add your email and photos for better matching.</p>
        </div>

        <Input
          label="Email Address"
          type="email"
          placeholder="you@university.edu"
          {...register('contactValue')}
          error={errors.contactValue?.message}
          autoComplete="email"
          variant="default"
        />

        <div>
          <label className="label-text">Photos (Optional but Recommended)</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-2">
            {uploadedImages.map((image, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden layer-card">
                <img src={image} alt={`Uploaded image ${index + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 h-6 w-6 rounded-full glass-strong text-foreground flex items-center justify-center hover:bg-background-elevated/90 transition-colors touch-target"
                  aria-label={`Remove image ${index + 1}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            {uploadedImages.length < 5 && (
              <label className="relative aspect-square rounded-xl border-2 border-dashed border-accent/30 flex flex-col items-center justify-center cursor-pointer hover:border-accent hover:bg-accent-light transition-colors group touch-target">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  aria-label="Upload photos"
                  disabled={uploadedImages.length >= 5}
                />
                <Camera className="h-7 w-7 sm:h-8 sm:w-8 text-accent/60 group-hover:text-accent transition-colors" />
                <span className="font-ui text-caption text-foreground-muted group-hover:text-accent transition-colors mt-1">Add Photo</span>
              </label>
            )}
          </div>
          <p className="font-ui text-caption text-foreground-muted">
            {uploadedImages.length}/5 photos • JPG, PNG up to 5MB each
          </p>
        </div>
      </Card>

      {/* Submit Button */}
      <div className="pt-2 sm:pt-4">
        <Button type="submit" isLoading={isSubmitting} size="lg" variant="accent" className="w-full touch-target shadow-glow" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            config.submitLabel
          )}
        </Button>
      </div>
    </form>
  )
}