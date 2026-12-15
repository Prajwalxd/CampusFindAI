'use client'

import { forwardRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { cva } from 'class-variance-authority'
import * as BaseSelect from '@base-ui/react/select'
import { ChevronDown, Check } from 'lucide-react'

// Type for the namespaced Select components
type SelectNamespace = typeof BaseSelect.Select

const selectVariants = cva(
  'inline-flex items-center justify-between gap-2 font-ui text-body-sm bg-background-alt border border-border/50 rounded-xl min-h-[48px] px-3 py-2 transition-all duration-200 touch-target',
  {
    variants: {
      state: {
        default: 'hover:border-border focus:border-ring focus:ring-2 focus:ring-ring/20',
        error: 'border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/20',
        disabled: 'opacity-50 pointer-events-none',
      },
      size: {
        sm: 'h-8 px-2 text-caption min-h-[40px]',
        md: 'h-10 px-3 text-body-sm min-h-[48px]',
        lg: 'h-12 px-4 text-body min-h-[56px]',
      },
      variant: {
        default: '',
        accent: 'border-primary/30 focus:border-primary focus:ring-2 focus:ring-primary/20',
      },
    },
    defaultVariants: {
      state: 'default',
      size: 'md',
      variant: 'default',
    },
  }
)

const contentVariants = cva(
  'layer-modal rounded-xl border border-border/50 shadow-xl p-1 max-h-64 overflow-auto',
  {
    variants: {
      size: {
        sm: 'w-48',
        md: 'w-64',
        lg: 'w-80',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

const itemVariants = cva(
  'relative flex items-center gap-2 rounded-lg px-3 py-2 font-ui text-body-sm text-foreground transition-colors duration-150 min-h-[48px] touch-target',
  {
    variants: {
      state: {
        default: 'hover:bg-background-alt focus:bg-background-alt focus:outline-none',
        selected: 'bg-primary/10 text-primary hover:bg-primary/15',
        disabled: 'opacity-50 pointer-events-none',
      },
    },
    defaultVariants: {
      state: 'default',
    },
  }
)

export interface SelectRootProps {
  children: ReactNode
  className?: string
  value?: string
  onValueChange?: (value: string | null) => void
  disabled?: boolean
  required?: boolean
  name?: string
}

export const SelectRoot = forwardRef<HTMLDivElement, SelectRootProps>(
  ({ className, children, value, onValueChange, disabled, required, name }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.Root value={value} onValueChange={onValueChange} disabled={disabled} required={required} name={name}>
        <div ref={ref} className={cn(className)}>{children}</div>
      </Select.Root>
    )
  }
)
SelectRoot.displayName = 'SelectRoot'

export interface SelectTriggerProps {
  placeholder?: string
  state?: 'default' | 'error' | 'disabled'
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'accent'
  className?: string
  children: ReactNode
}

export const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ className, placeholder, state = 'default', size = 'md', variant = 'default', children }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.Trigger ref={ref}>
        <span className={cn(selectVariants({ state, size, variant }), className)}>
          <Select.Value placeholder={placeholder}>{children}</Select.Value>
          <Select.Icon>
            <ChevronDown className="h-4 w-4 text-foreground-muted flex-shrink-0" aria-hidden="true" />
          </Select.Icon>
        </span>
      </Select.Trigger>
    )
  }
)
SelectTrigger.displayName = 'SelectTrigger'

export interface SelectPortalProps {
  children: ReactNode
  className?: string
}

export const SelectPortal = forwardRef<HTMLDivElement, SelectPortalProps>(
  ({ className, children }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.Portal>
        <div ref={ref} className={cn(className)}>{children}</div>
      </Select.Portal>
    )
  }
)
SelectPortal.displayName = 'SelectPortal'

export interface SelectPositionerProps {
  children: ReactNode
}

export const SelectPositioner = forwardRef<HTMLDivElement, SelectPositionerProps>(
  ({ children }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.Positioner ref={ref}>
        {children}
      </Select.Positioner>
    )
  }
)
SelectPositioner.displayName = 'SelectPositioner'

export interface SelectContentProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: ReactNode
}

export const SelectContent = forwardRef<HTMLDivElement, SelectContentProps>(
  ({ className, size = 'md', children }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.Popup>
        <div ref={ref} className={cn(contentVariants({ size }), className)}>
          <Select.List>{children}</Select.List>
          <Select.ScrollUpArrow
            className="flex h-6 items-center justify-center text-foreground-muted hover:text-foreground"
          >
            <span style={{ height: 6, width: 6, borderTop: '2px solid currentColor', borderRight: '2px solid currentColor', transform: 'rotate(-135deg)' }} />
          </Select.ScrollUpArrow>
          <Select.ScrollDownArrow
            className="flex h-6 items-center justify-center text-foreground-muted hover:text-foreground"
          >
            <span style={{ height: 6, width: 6, borderBottom: '2px solid currentColor', borderRight: '2px solid currentColor', transform: 'rotate(45deg)' }} />
          </Select.ScrollDownArrow>
        </div>
      </Select.Popup>
    )
  }
)
SelectContent.displayName = 'SelectContent'

export interface SelectItemProps {
  value: string
  disabled?: boolean
  className?: string
  children: ReactNode
}

export const SelectItem = forwardRef<HTMLButtonElement, SelectItemProps>(
  ({ className, value, disabled = false, children }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.Item
        ref={ref}
        value={value}
        disabled={disabled}
      >
        <span className={cn(itemVariants({ state: disabled ? 'disabled' : 'default' }), className)}>
          <Select.ItemIndicator className="flex h-4 w-4 items-center justify-center text-primary">
            <Check className="h-3 w-3" />
          </Select.ItemIndicator>
          <Select.ItemText>{children}</Select.ItemText>
        </span>
      </Select.Item>
    )
  }
)
SelectItem.displayName = 'SelectItem'

export interface SelectGroupProps {
  children: ReactNode
  className?: string
}

export const SelectGroup = forwardRef<HTMLDivElement, SelectGroupProps>(
  ({ className, children }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.Group>
        <div ref={ref} className={cn(className)}>{children}</div>
      </Select.Group>
    )
  }
)
SelectGroup.displayName = 'SelectGroup'

export interface SelectLabelProps {
  children: ReactNode
  className?: string
}

export const SelectLabel = forwardRef<HTMLDivElement, SelectLabelProps>(
  ({ className, children }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.GroupLabel ref={ref} className={cn('px-3 py-1.5 font-ui text-caption font-medium text-foreground-muted uppercase tracking-wider', className)}>
        {children}
      </Select.GroupLabel>
    )
  }
)
SelectLabel.displayName = 'SelectLabel'

export interface SelectSeparatorProps {
  className?: string
}

export const SelectSeparator = forwardRef<HTMLHRElement, SelectSeparatorProps>(
  ({ className }, ref) => {
    const Select = BaseSelect.Select as SelectNamespace
    return (
      <Select.Separator ref={ref}>
        <span className={cn('my-1 border-border/30', className)} />
      </Select.Separator>
    )
  }
)
SelectSeparator.displayName = 'SelectSeparator'

// Main Select namespace export for convenient usage
export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Portal: SelectPortal,
  Positioner: SelectPositioner,
  Content: SelectContent,
  Item: SelectItem,
  Group: SelectGroup,
  Label: SelectLabel,
  Separator: SelectSeparator,
}