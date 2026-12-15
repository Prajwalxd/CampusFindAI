'use client'

import { forwardRef, type InputHTMLAttributes, type ChangeEvent } from 'react'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string
  disabled?: boolean
  className?: string
  // Allow any function signature for react-hook-form compatibility
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange?: (...args: any[]) => void
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, disabled, id, onChange, checked, ...props }, ref) => {
    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, '-')

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e.target.checked)
      }
    }

    return (
      <label className={cn('flex items-center gap-3 cursor-pointer select-none', className)}>
        <span className="relative flex h-4 w-4 shrink-0 items-center justify-center rounded-md border border-border/50 bg-background-elevated transition-colors duration-200 focus-within:ring-2 focus-within:ring-ring/20 focus-within:ring-offset-2">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            checked={checked}
            disabled={disabled}
            onChange={handleChange}
            className="absolute inset-0 opacity-0 cursor-pointer h-4 w-4"
            {...props}
          />
          <span className={cn(
            'pointer-events-none flex items-center justify-center transition-opacity duration-150',
            checked ? 'opacity-100' : 'opacity-0',
            disabled && 'opacity-50'
          )}>
            <Check className="h-2.5 w-2.5 text-primary" aria-hidden="true" />
          </span>
        </span>
        {label && (
          <span className={cn(
            'font-ui text-body-sm text-foreground leading-relaxed',
            disabled && 'opacity-50 cursor-not-allowed'
          )}>
            {label}
          </span>
        )}
      </label>
    )
  }
)
Checkbox.displayName = 'Checkbox'

// Checkbox group wrapper for multiple checkboxes
export interface CheckboxGroupProps {
  children: React.ReactNode
  className?: string
  orientation?: 'vertical' | 'horizontal'
}

export function CheckboxGroup({ children, className, orientation = 'vertical' }: CheckboxGroupProps) {
  return (
    <div className={cn(
      'flex gap-3',
      orientation === 'vertical' ? 'flex-col' : 'flex-wrap',
      className
    )}>
      {children}
    </div>
  )
}

// Standalone checkbox without label
export interface StandaloneCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  className?: string
  // Allow any function signature for react-hook-form compatibility
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange?: (...args: any[]) => void
}

export const StandaloneCheckbox = forwardRef<HTMLInputElement, StandaloneCheckboxProps>(
  ({ className, disabled, checked, onChange, id, ...props }, ref) => {
    const checkboxId = id

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e.target.checked)
      }
    }

    return (
      <span className="relative flex h-4 w-4 shrink-0 items-center justify-center rounded-md border border-border/50 bg-background-elevated transition-colors duration-200 focus-within:ring-2 focus-within:ring-ring/20 focus-within:ring-offset-2">
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="absolute inset-0 opacity-0 cursor-pointer h-4 w-4"
          {...props}
        />
        <span className={cn(
          'pointer-events-none flex items-center justify-center transition-opacity duration-150',
          checked ? 'opacity-100' : 'opacity-0',
          disabled && 'opacity-50'
        )}>
          <Check className="h-2.5 w-2.5 text-primary" aria-hidden="true" />
        </span>
      </span>
    )
  }
)
StandaloneCheckbox.displayName = 'StandaloneCheckbox'