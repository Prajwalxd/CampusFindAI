'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ToggleButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

const ToggleButton = React.forwardRef<HTMLButtonElement, ToggleButtonProps>(
  ({ className, checked = false, onCheckedChange, onClick, type, ...props }, ref) => {
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      onCheckedChange?.(!checked)
    }

    return (
      <button
        ref={ref}
        {...props}
        // always rendered and visible, in both states, so the on/off state can be
        // seen at a glance before and after being toggled on
        type={type ?? 'button'}
        role="switch"
        aria-checked={checked}
        onClick={handleClick}
        className={cn(
          'inline-flex shrink-0 select-none items-center justify-center rounded-md border font-ui text-body-sm font-semibold leading-none',
          'min-h-[44px] min-w-[96px] px-4 transition-all duration-fast ease-bento-soft',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.97] touch-target',
          checked
            ? 'border-primary bg-primary text-primary-foreground shadow-glow-sm'
            : 'border-border bg-background-elevated text-foreground-muted hover:border-border-strong hover:text-foreground',
          className
        )}
      >
        {checked ? 'On' : 'Off'}
      </button>
    )
  }
)

ToggleButton.displayName = 'ToggleButton'

export { ToggleButton }
