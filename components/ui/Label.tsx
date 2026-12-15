'use client'

import { forwardRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface LabelProps {
  children: ReactNode
  htmlFor?: string
  className?: string
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, children, htmlFor, ...props }, ref) => {
    return (
      <label
        ref={ref}
        htmlFor={htmlFor}
        className={cn(
          'flex items-center gap-2 font-ui text-body-sm text-foreground cursor-pointer select-none',
          className
        )}
        {...props}
      >
        {children}
      </label>
    )
  }
)
Label.displayName = 'Label'