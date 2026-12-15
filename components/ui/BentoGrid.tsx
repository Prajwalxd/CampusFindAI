'use client'

import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

interface BentoGridItemProps {
  children: React.ReactNode
  className?: string
  span?: 1 | 2
  rowSpan?: 1 | 2
  delay?: number
}

export function BentoGridItem({ children, className, span = 1, rowSpan = 1, delay = 0 }: BentoGridItemProps) {
  return (
    <Reveal
      delay={delay}
      rootMargin='60px'
      className={cn(
        'relative overflow-hidden rounded-2xl',
        span === 2 && 'lg:col-span-2',
        rowSpan === 2 && 'lg:row-span-2',
        className
      )}
    >
      {children}
    </Reveal>
  )
}

interface BentoGridProps {
  children: React.ReactNode
  className?: string
  columns?: 3 | 4
  gap?: number
}

export function BentoGrid({ children, className, columns = 4, gap = 6 }: BentoGridProps) {
  return (
    <div
      className={cn(
        'grid gap-6',
        `grid-cols-1 sm:grid-cols-2 lg:grid-cols-${columns}`,
        'grid-rows-[minmax(200px,auto)]',
        'lg:grid-rows-[repeat(3,minmax(200px,auto))]',
        className
      )}
      style={{ gap: `${gap * 4}px` } as React.CSSProperties}
    >
      {children}
    </div>
  )
}

// Pre-defined card layouts for common bento patterns
export const bentoLayouts = {
  // 3x3 grid with featured items
  featured: [
    { span: 2, rowSpan: 2 }, // Large featured
    { span: 1, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
    { span: 2, rowSpan: 1 }, // Wide
    { span: 1, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
  ],
  // 4x2 grid - alternating
  alternating: [
    { span: 2, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
    { span: 1, rowSpan: 2 },
    { span: 1, rowSpan: 2 },
    { span: 2, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
    { span: 1, rowSpan: 1 },
  ],
  // Simple uniform grid
  uniform: Array(12).fill({ span: 1, rowSpan: 1 }),
}