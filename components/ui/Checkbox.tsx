'use client'

import { forwardRef, useState, type InputHTMLAttributes, type ChangeEvent } from 'react'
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
    // Uncontrolled mode: keep the visual state in sync with the toggle so the box
    // always reflects the user's intent (react-hook-form registers uncontrolled).
    const [internalChecked, setInternalChecked] = useState(checked ?? false)
    const isControlled = checked !== undefined
    const isChecked = isControlled ? checked : internalChecked

    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, '-')

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      // Propagate the native event so react-hook-form and other register()
      // consumers can read event.target as intended.
      if (onChange) {
        onChange(e)
      }
      if (!isControlled) {
        setInternalChecked(e.target.checked)
      }
    }

    const Wrapper = label ? 'label' : 'span'

    return (
      <Wrapper
        className={cn('flex items-center gap-3 select-none', label && 'cursor-pointer', className)}
      >
        <span
          className={cn(
            'relative flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors duration-150 focus-within:ring-2 focus-within:ring-ring/25 focus-within:ring-offset-2',
            isChecked
              ? 'border-primary bg-primary'
              : 'border-border/60 bg-background-elevated hover:border-border-strong',
            disabled && 'cursor-not-allowed opacity-60'
          )}
        >
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            checked={isChecked}
            disabled={disabled}
            onChange={handleChange}
            className="absolute inset-0 opacity-0 cursor-pointer h-5 w-5"
            {...props}
          />
          <span
            className={cn(
              'pointer-events-none flex items-center justify-center transition-opacity duration-150',
              isChecked ? 'opacity-100' : 'opacity-0',
              disabled && 'opacity-50'
            )}
          >
            <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" strokeWidth={3} />
          </span>
        </span>
        {label && (
          <span
            className={cn(
              'font-ui text-body-sm text-foreground leading-relaxed',
              disabled && 'opacity-60 cursor-not-allowed'
            )}
          >
            {label}
          </span>
        )}
      </Wrapper>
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
    // Uncontrolled mode: keep the visual state in sync with the toggle so the box
    // always reflects the user's intent (react-hook-form registers uncontrolled).
    const [internalChecked, setInternalChecked] = useState(checked ?? false)
    const isControlled = checked !== undefined
    const isChecked = isControlled ? checked : internalChecked

    const checkboxId = id

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      // Propagate the native event so react-hook-form and other register()
      // consumers can read event.target as intended.
      if (onChange) {
        onChange(e)
      }
      if (!isControlled) {
        setInternalChecked(e.target.checked)
      }
    }

    return (
      <span
        className={cn(
          'relative flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors duration-150 focus-within:ring-2 focus-within:ring-ring/25 focus-within:ring-offset-2',
          isChecked
            ? 'border-primary bg-primary'
            : 'border-border/60 bg-background-elevated hover:border-border-strong',
          disabled && 'cursor-not-allowed opacity-60',
          className
        )}
      >
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          checked={isChecked}
          disabled={disabled}
          onChange={handleChange}
          className="absolute inset-0 opacity-0 cursor-pointer h-5 w-5"
          {...props}
        />
        <span className={cn(
          'pointer-events-none flex items-center justify-center transition-opacity duration-150',
          isChecked ? 'opacity-100' : 'opacity-0',
          disabled && 'opacity-50'
        )}>
          <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" strokeWidth={3} />
        </span>
      </span>
    )
  }
)
StandaloneCheckbox.displayName = 'StandaloneCheckbox'
