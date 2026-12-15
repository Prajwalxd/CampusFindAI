'use client'

import { cn } from '@/lib/utils'

interface PixelLogoProps {
  className?: string
  size?: number
  'aria-label'?: string
  iconOnly?: boolean
}

const ScanSearchIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>
      <circle cx="12" cy="12" r="3"/>
      <path d="m16 16l-1.9-1.9"/>
    </g>
  </svg>
)

export function PixelLogo({ className, size = 20, 'aria-label': ariaLabel = 'CampusFind AI', iconOnly = false, ...props }: PixelLogoProps) {
  const iconSize = size * 1.15
  const textSize = size * 1.0

  return (
    <span
      className={cn('inline-flex items-center gap-1.5', className)}
      {...props}
    >
      <ScanSearchIcon
        className="text-foreground"
        width={iconSize}
        height={iconSize}
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      />
      {!iconOnly && (
        <span className="font-ui font-black tracking-wide text-foreground" style={{ fontSize: `${textSize}px`, lineHeight: 1 }}>
          CampusFindAI
        </span>
      )}
    </span>
  )
}