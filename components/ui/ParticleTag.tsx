'use client'

import { cn } from '@/lib/utils'

interface ParticleTagProps {
  label: string
  icon?: React.ReactNode
  variant?: 'lost' | 'found' | 'location' | 'default'
  className?: string
}

const variantStyles = {
  lost: { bg: 'bg-destructive/10', text: 'text-destructive', border: 'border-destructive/20' },
  found: { bg: 'bg-success/10', text: 'text-success', border: 'border-success/20' },
  location: { bg: 'bg-stone-100', text: 'text-stone-700', border: 'border-stone-200' },
  default: { bg: 'bg-background-alt', text: 'text-foreground', border: 'border-border' },
}

export function ParticleTag({ label, icon, variant = 'default', className }: ParticleTagProps) {
  const styles = variantStyles[variant]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-1 h-auto min-h-[28px] rounded-lg border',
        styles.bg,
        styles.text,
        styles.border,
        'font-inter text-caption font-medium whitespace-nowrap',
        className
      )}
      aria-hidden="true"
    >
      {icon && <span className="flex items-center justify-center size-4">{icon}</span>}
      <span>{label}</span>
    </span>
  )
}

// Pre-configured tag variants
export function LostTag({ label, className }: { label: string; className?: string }) {
  return (
    <ParticleTag
      label={label}
      variant="lost"
      className={className}
      icon={<svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
    />
  )
}

export function FoundTag({ label, className }: { label: string; className?: string }) {
  return (
    <ParticleTag
      label={label}
      variant="found"
      className={className}
      icon={<svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
    />
  )
}

export function LocationTag({ label, className }: { label: string; className?: string }) {
  return (
    <ParticleTag
      label={label}
      variant="location"
      className={className}
      icon={<svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
    />
  )
}