'use client'

import { forwardRef, HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { getStatusColor, getStatusLabel } from '@/lib/utils'

type StatusType = 'lost' | 'found' | 'claimed' | 'pending' | 'resolved' | 'approved' | 'rejected'

const badgeVariants = cva('inline-flex items-center font-medium transition-colors duration-fast', {
  variants: {
    variant: {
      default: 'bg-primary-light text-primary border border-primary/20 font-ui',
      primary: 'bg-primary-light text-primary border border-primary/20 font-ui',
      accent: 'bg-accent-light text-accent border border-accent/20 font-ui',
      success: 'bg-success-light text-success border border-success/20 font-ui',
      warning: 'bg-warning-light text-warning border border-warning/20 font-ui',
      destructive: 'bg-destructive-light text-destructive border border-destructive/20 font-ui',
      outline: 'bg-transparent border border-border-strong text-foreground hover:bg-background-alt font-ui',
      ghost: 'bg-transparent text-foreground-muted hover:bg-background-alt hover:text-foreground font-ui',
      subtle: 'bg-background-alt text-foreground-muted border border-border/60 hover:bg-background-elevated font-ui',
      quiet: 'bg-transparent border border-border text-foreground-muted hover:bg-background-alt font-ui',
      category: 'bg-primary/8 text-primary border border-primary/15 hover:bg-primary/12 transition-colors font-inter',
      location: 'bg-accent/8 text-accent border border-accent/15 hover:bg-accent/12 transition-colors font-inter',
      lost: 'bg-destructive/8 text-destructive border border-destructive/15 font-ui',
      found: 'bg-success/8 text-success border border-success/15 font-ui',
      claimed: 'bg-primary/8 text-primary border border-primary/15 font-ui',
      pending: 'bg-warning/8 text-warning border border-warning/15 font-ui',
      resolved: 'bg-success/8 text-success border border-success/15 font-ui',
      approved: 'bg-success/8 text-success border border-success/15 font-ui',
      rejected: 'bg-destructive/8 text-destructive border border-destructive/15 font-ui',
    },
    size: {
      sm: 'px-2 py-0.5 text-caption gap-1 rounded-md',
      md: 'px-3 py-1 text-caption gap-1.5 rounded-md',
      lg: 'px-4 py-1.5 text-body-sm gap-2 rounded-lg',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  status?: StatusType
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, status, children, ...props }, ref) => {
    const resolvedVariant = status ? status : variant
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant: resolvedVariant, size, className }))}
        {...props}
      >
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

export const StatusBadge = ({ status, size = 'md', className }: { status: StatusType; size?: 'sm' | 'md' | 'lg'; className?: string }) => {
  return (
    <Badge variant={status} size={size} className={className}>
      {getStatusLabel(status)}
    </Badge>
  )
}