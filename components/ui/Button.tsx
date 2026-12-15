'use client'

import { forwardRef, ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Slot } from '@radix-ui/react-slot'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-ui font-medium rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none touch-target transition-all duration-fast ease-bento-soft group',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary-hover hover:shadow-glow-sm active:scale-[0.97]',
        accent: 'bg-accent text-accent-foreground hover:bg-accent-hover hover:shadow-glow-coral active:scale-[0.97]',
        'accent-outline': 'bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground hover:shadow-glow-coral active:scale-[0.97]',
        secondary: 'bg-background-elevated text-foreground border border-border-strong hover:bg-background-alt hover:border-border-strong hover:shadow-sm active:scale-[0.97]',
        ghost: 'bg-transparent text-foreground hover:bg-background-alt active:scale-[0.97]',
        outline: 'bg-transparent border border-border-strong text-foreground hover:bg-background-alt hover:border-primary/30 active:scale-[0.97]',
        glass: 'glass-strong text-foreground border border-border/30 hover:bg-background-elevated/90 hover:border-border/50 active:scale-[0.97]',
        destructive: 'bg-destructive text-white hover:bg-destructive/90 hover:shadow-glow-sm active:scale-[0.97]',
      },
      size: {
        sm: 'px-4 py-2 text-caption rounded-md min-h-[40px]',
        md: 'px-6 py-3 text-body-sm rounded-lg min-h-[48px]',
        lg: 'px-8 py-4 text-body-lg rounded-xl min-h-[56px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, disabled, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || isLoading}
        data-slot="button"
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </Comp>
    )
  }
)

Button.displayName = 'Button'