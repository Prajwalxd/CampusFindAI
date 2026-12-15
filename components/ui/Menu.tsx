'use client'

import { forwardRef, type ReactNode, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { cva } from 'class-variance-authority'
import * as BaseMenu from '@base-ui/react/menu'
import { Slot } from '@radix-ui/react-slot'
import { ChevronRight, Check } from 'lucide-react'

// Type for the namespaced Menu components
type MenuNamespace = typeof BaseMenu.Menu

const contentVariants = cva(
  'layer-modal rounded-xl border border-border/50 shadow-xl p-1 min-w-[180px] max-w-[280px] overscroll-contain pb-safe-bottom',
  {
    variants: {
      size: {
        sm: 'p-1',
        md: 'p-1.5',
        lg: 'p-2',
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
        destructive: 'text-destructive hover:bg-destructive/10 focus:bg-destructive/10',
      },
      size: {
        sm: 'px-2 py-1.5 text-caption min-h-[40px]',
        md: 'px-3 py-2 text-body-sm min-h-[48px]',
        lg: 'px-4 py-2.5 text-body min-h-[56px]',
      },
    },
    defaultVariants: {
      state: 'default',
      size: 'md',
    },
  }
)

const checkboxItemVariants = cva(
  'relative flex items-center gap-2 rounded-lg px-3 py-2 font-ui text-body-sm text-foreground transition-colors duration-150 min-h-[48px] touch-target',
  {
    variants: {
      state: {
        default: 'hover:bg-background-alt focus:bg-background-alt focus:outline-none',
        checked: 'bg-primary/10 text-primary hover:bg-primary/15',
        disabled: 'opacity-50 pointer-events-none',
      },
      size: {
        sm: 'px-2 py-1.5 text-caption min-h-[40px]',
        md: 'px-3 py-2 text-body-sm min-h-[48px]',
        lg: 'px-4 py-2.5 text-body min-h-[56px]',
      },
    },
    defaultVariants: {
      state: 'default',
      size: 'md',
    },
  }
)

const radioItemVariants = cva(
  'relative flex items-center gap-2 rounded-lg px-3 py-2 font-ui text-body-sm text-foreground transition-colors duration-150 min-h-[48px] touch-target',
  {
    variants: {
      state: {
        default: 'hover:bg-background-alt focus:bg-background-alt focus:outline-none',
        selected: 'bg-primary/10 text-primary hover:bg-primary/15',
        disabled: 'opacity-50 pointer-events-none',
      },
      size: {
        sm: 'px-2 py-1.5 text-caption min-h-[40px]',
        md: 'px-3 py-2 text-body-sm min-h-[48px]',
        lg: 'px-4 py-2.5 text-body min-h-[56px]',
      },
    },
    defaultVariants: {
      state: 'default',
      size: 'md',
    },
  }
)

const subTriggerVariants = cva(
  'relative flex items-center justify-between gap-2 rounded-lg px-3 py-2 font-ui text-body-sm text-foreground transition-colors duration-150 hover:bg-background-alt focus:bg-background-alt focus:outline-none min-h-[48px] touch-target',
  {
    variants: {
      size: {
        sm: 'px-2 py-1.5 text-caption min-h-[40px]',
        md: 'px-3 py-2 text-body-sm min-h-[48px]',
        lg: 'px-4 py-2.5 text-body min-h-[56px]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

const separatorVariants = cva(
  'my-1 border-border/30',
  {
    variants: {
      size: {
        sm: 'border-t',
        md: 'border-t',
        lg: 'border-t',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

const arrowVariants = cva(
  'fill-background-alt stroke-border/50',
  {
    variants: {
      size: {
        sm: 'h-2 w-2',
        md: 'h-2.5 w-2.5',
        lg: 'h-3 w-3',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

const shortcutVariants = cva(
  'ml-auto font-ui text-caption text-foreground-muted font-normal tracking-mono',
  {
    variants: {
      size: {
        sm: 'text-caption',
        md: 'text-body-sm',
        lg: 'text-body',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export interface MenuRootProps {
  children: ReactNode
  className?: string
}

export const MenuRoot = forwardRef<HTMLDivElement, MenuRootProps>(
  ({ className, children }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.Root>
        <div ref={ref} className={cn(className)}>{children}</div>
      </Menu.Root>
    )
  }
)
MenuRoot.displayName = 'MenuRoot'

export interface MenuTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  asChild?: boolean
}

export const MenuTrigger = forwardRef<HTMLButtonElement, MenuTriggerProps>(
  ({ className, children, asChild = false, ...props }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    const TriggerComponent = asChild ? Slot : Menu.Trigger
    return (
      <TriggerComponent ref={ref} {...props}>
        <span className={cn(className)}>{children}</span>
      </TriggerComponent>
    )
  }
)
MenuTrigger.displayName = 'MenuTrigger'

export interface MenuPortalProps {
  children: ReactNode
  className?: string
}

export const MenuPortal = forwardRef<HTMLDivElement, MenuPortalProps>(
  ({ className, children }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.Portal>
        <div ref={ref} className={cn(className)}>{children}</div>
      </Menu.Portal>
    )
  }
)
MenuPortal.displayName = 'MenuPortal'

export interface MenuPositionerProps {
  sideOffset?: number
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'right' | 'bottom' | 'left'
  children: ReactNode
}

export const MenuPositioner = forwardRef<HTMLDivElement, MenuPositionerProps>(
  ({ children, sideOffset, align, side }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.Positioner ref={ref} sideOffset={sideOffset} align={align} side={side}>
        {children}
      </Menu.Positioner>
    )
  }
)
MenuPositioner.displayName = 'MenuPositioner'

export interface MenuContentProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: ReactNode
}

export const MenuContent = forwardRef<HTMLDivElement, MenuContentProps>(
  ({ className, size = 'md', children }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.Popup>
        <div ref={ref} className={cn(contentVariants({ size }), className)}>
          <Menu.List>{children}</Menu.List>
          <Menu.Arrow className={cn(arrowVariants({ size }))} />
        </div>
      </Menu.Popup>
    )
  }
)
MenuContent.displayName = 'MenuContent'

export interface MenuItemProps {
  disabled?: boolean
  className?: string
  children: ReactNode
  onClick?: () => void
  variant?: 'default' | 'destructive'
}

export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(
  ({ className, disabled = false, children, onClick, variant = 'default' }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    const state = disabled ? 'disabled' : variant
    return (
      <Menu.Item
        ref={ref}
        disabled={disabled}
        onClick={onClick}
      >
        <span className={cn(itemVariants({ state, size: 'md' }), className)}>{children}</span>
        {/* Note: Base UI Menu doesn't have ItemIndicator, using custom checkmark */}
        {!disabled && variant !== 'destructive' && (
          <span className="flex h-4 w-4 items-center justify-center text-primary">
            <Check className="h-3 w-3" />
          </span>
        )}
      </Menu.Item>
    )
  }
)
MenuItem.displayName = 'MenuItem'

export interface MenuGroupProps {
  children: ReactNode
  className?: string
}

export const MenuGroup = forwardRef<HTMLDivElement, MenuGroupProps>(
  ({ className, children }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.Group>
        <div ref={ref} className={cn(className)}>{children}</div>
      </Menu.Group>
    )
  }
)
MenuGroup.displayName = 'MenuGroup'

export interface MenuGroupLabelProps {
  children: ReactNode
  className?: string
}

export const MenuGroupLabel = forwardRef<HTMLDivElement, MenuGroupLabelProps>(
  ({ className, children }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.GroupLabel ref={ref} className={cn('px-3 py-1.5 font-ui text-caption font-medium text-foreground-muted uppercase tracking-wider', className)}>
        {children}
      </Menu.GroupLabel>
    )
  }
)
MenuGroupLabel.displayName = 'MenuGroupLabel'

export interface MenuSeparatorProps {
  className?: string
}

export const MenuSeparator = forwardRef<HTMLHRElement, MenuSeparatorProps>(
  ({ className }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.Separator ref={ref}>
        <span className={cn(separatorVariants({ size: 'md' }), className)} />
      </Menu.Separator>
    )
  }
)
MenuSeparator.displayName = 'MenuSeparator'

export interface MenuSubProps {
  children: ReactNode
  className?: string
}

export const MenuSub = forwardRef<HTMLDivElement, MenuSubProps>(
  ({ className, children }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.SubmenuRoot>
        <div ref={ref} className={cn(className)}>{children}</div>
      </Menu.SubmenuRoot>
    )
  }
)
MenuSub.displayName = 'MenuSub'

export interface MenuSubTriggerProps {
  children: ReactNode
  className?: string
}

export const MenuSubTrigger = forwardRef<HTMLButtonElement, MenuSubTriggerProps>(
  ({ className, children }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.SubmenuTrigger ref={ref}>
        <span className={cn(subTriggerVariants({ size: 'md' }), className)}>{children}</span>
        <ChevronRight className="h-4 w-4 text-foreground-muted flex-shrink-0" aria-hidden="true" />
      </Menu.SubmenuTrigger>
    )
  }
)
MenuSubTrigger.displayName = 'MenuSubTrigger'

export interface MenuSubContentProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: ReactNode
}

export const MenuSubContent = forwardRef<HTMLDivElement, MenuSubContentProps>(
  ({ className, size = 'md', children }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.Popup>
        <div ref={ref} className={cn(contentVariants({ size }), className)}>
          <Menu.List>{children}</Menu.List>
          <Menu.Arrow className={cn(arrowVariants({ size }))} />
        </div>
      </Menu.Popup>
    )
  }
)
MenuSubContent.displayName = 'MenuSubContent'

export interface MenuCheckboxItemProps {
  checked?: boolean
  disabled?: boolean
  className?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export const MenuCheckboxItem = forwardRef<HTMLButtonElement, MenuCheckboxItemProps>(
  ({ className, checked = false, disabled = false, children, size = 'md' }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    const state = checked ? 'checked' : disabled ? 'disabled' : 'default'
    return (
      <Menu.Item ref={ref} disabled={disabled}>
        <span className={cn(checkboxItemVariants({ state, size }), className)}>
          <span className="flex h-4 w-4 items-center justify-center text-primary">
            {checked && <Check className="h-3 w-3" />}
          </span>
          {children}
        </span>
      </Menu.Item>
    )
  }
)
MenuCheckboxItem.displayName = 'MenuCheckboxItem'

export interface MenuRadioGroupProps {
  children: ReactNode
  className?: string
  value?: string
  onValueChange?: (value: string) => void
}

export const MenuRadioGroup = forwardRef<HTMLDivElement, MenuRadioGroupProps>(
  ({ className, children, value, onValueChange }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    return (
      <Menu.RadioGroup ref={ref} value={value} onValueChange={onValueChange}>
        <div className={cn(className)}>{children}</div>
      </Menu.RadioGroup>
    )
  }
)
MenuRadioGroup.displayName = 'MenuRadioGroup'

export interface MenuRadioItemProps {
  value: string
  disabled?: boolean
  className?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export const MenuRadioItem = forwardRef<HTMLButtonElement, MenuRadioItemProps>(
  ({ className, value, disabled = false, children, size = 'md' }, ref) => {
    const Menu = BaseMenu.Menu as MenuNamespace
    const state = disabled ? 'disabled' : 'default'
    return (
      <Menu.RadioItem ref={ref} value={value} disabled={disabled}>
        <span className={cn(radioItemVariants({ state, size }), className)}>
          <span className="flex h-4 w-4 items-center justify-center text-primary">
            <Check className="h-3 w-3" />
          </span>
          {children}
        </span>
      </Menu.RadioItem>
    )
  }
)
MenuRadioItem.displayName = 'MenuRadioItem'

export interface MenuShortcutProps {
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export const MenuShortcut = forwardRef<HTMLSpanElement, MenuShortcutProps>(
  ({ className, children, size = 'md' }, ref) => {
    return (
      <span ref={ref} className={cn(shortcutVariants({ size }), className)}>
        {children}
      </span>
    )
  }
)
MenuShortcut.displayName = 'MenuShortcut'

// Main Menu namespace export for convenient usage
export const Menu = {
  Root: MenuRoot,
  Trigger: MenuTrigger,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  Content: MenuContent,
  Item: MenuItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Shortcut: MenuShortcut,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Separator: MenuSeparator,
  Sub: MenuSub,
  SubTrigger: MenuSubTrigger,
  SubContent: MenuSubContent,
}