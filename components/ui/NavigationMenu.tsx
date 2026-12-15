'use client'

import { forwardRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import {
  NavigationMenu as BaseNavigationMenu,
  type NavigationMenuProps,
  NavigationMenuList as BaseNavigationMenuList,
  type NavigationMenuListProps,
  NavigationMenuItem as BaseNavigationMenuItem,
  type NavigationMenuItemProps,
  NavigationMenuLink as BaseNavigationMenuLink,
  type NavigationMenuLinkProps,
  NavigationMenuViewport as BaseNavigationMenuViewport,
  type NavigationMenuViewportProps,
  NavigationMenuIndicator as BaseNavigationMenuIndicator,
  type NavigationMenuIndicatorProps,
  NavigationMenuTrigger as BaseNavigationMenuTrigger,
  type NavigationMenuTriggerProps,
  NavigationMenuContent as BaseNavigationMenuContent,
  type NavigationMenuContentProps,
} from '@radix-ui/react-navigation-menu'

const viewportVariants = cn(
  'absolute left-0 top-full flex justify-center',
  'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150'
)

// Root
export interface NavigationMenuRootProps extends NavigationMenuProps {
  children: ReactNode
  className?: string
}

export const NavigationMenuRoot = forwardRef<HTMLElement, NavigationMenuRootProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenu ref={ref} className={cn(className)} {...props}>
        {children}
      </BaseNavigationMenu>
    )
  }
)
NavigationMenuRoot.displayName = 'NavigationMenuRoot'

// List
export interface NavigationMenuListCustomProps extends NavigationMenuListProps {
  children: ReactNode
  className?: string
}

export const NavigationMenuList = forwardRef<HTMLUListElement, NavigationMenuListCustomProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenuList ref={ref} className={cn('flex gap-2', className)} {...props}>
        {children}
      </BaseNavigationMenuList>
    )
  }
)
NavigationMenuList.displayName = 'NavigationMenuList'

// Item
export interface NavigationMenuItemCustomProps extends NavigationMenuItemProps {
  children: ReactNode
  className?: string
  value?: string
}

export const NavigationMenuItem = forwardRef<HTMLLIElement, NavigationMenuItemCustomProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenuItem ref={ref} className={cn(className)} {...props}>
        {children}
      </BaseNavigationMenuItem>
    )
  }
)
NavigationMenuItem.displayName = 'NavigationMenuItem'

// Link - Omit onSelect from props to avoid type conflict
type NavigationMenuLinkCustomProps = Omit<NavigationMenuLinkProps, 'onSelect'> & {
  active?: boolean
  className?: string
  children: ReactNode
}

export const NavigationMenuLink = forwardRef<HTMLAnchorElement, NavigationMenuLinkCustomProps>(
  ({ active, className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenuLink
        ref={ref}
        className={cn(
          'font-ui text-body-sm font-medium rounded-lg transition-colors duration-fast ease-bento-soft',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          active
            ? 'bg-accent/10 text-accent shadow-glow-coral'
            : 'text-foreground-muted hover:bg-background-alt hover:text-foreground',
          className
        )}
        {...props}
      >
        {children}
      </BaseNavigationMenuLink>
    )
  }
)
NavigationMenuLink.displayName = 'NavigationMenuLink'

// Viewport
export interface NavigationMenuViewportCustomProps extends NavigationMenuViewportProps {
  children: ReactNode
  className?: string
}

export const NavigationMenuViewport = forwardRef<HTMLDivElement, NavigationMenuViewportCustomProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenuViewport ref={ref} className={cn(viewportVariants, className)} {...props}>
        {children}
      </BaseNavigationMenuViewport>
    )
  }
)
NavigationMenuViewport.displayName = 'NavigationMenuViewport'

// Indicator
export interface NavigationMenuIndicatorCustomProps extends NavigationMenuIndicatorProps {
  className?: string
}

export const NavigationMenuIndicator = forwardRef<HTMLDivElement, NavigationMenuIndicatorCustomProps>(
  ({ className, ...props }, ref) => {
    return (
      <BaseNavigationMenuIndicator
        ref={ref}
        className={cn(
          'flex h-1.5 items-center justify-center overflow-hidden bg-primary data-[state=visible]:animate-in data-[state=visible]:fade-in-0 data-[state=visible]:duration-200',
          className
        )}
        {...props}
      >
        <div className="h-full w-[200%] bg-primary" />
      </BaseNavigationMenuIndicator>
    )
  }
)
NavigationMenuIndicator.displayName = 'NavigationMenuIndicator'

// Trigger
export interface NavigationMenuTriggerCustomProps extends NavigationMenuTriggerProps {
  children: ReactNode
  className?: string
}

export const NavigationMenuTrigger = forwardRef<HTMLButtonElement, NavigationMenuTriggerCustomProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenuTrigger
        ref={ref}
        className={cn(
          'group flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-body-sm font-medium text-foreground-muted transition-colors duration-fast ease-bento-soft',
          'hover:bg-background-alt hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'data-[state=open]:bg-background-alt data-[state=open]:text-foreground',
          className
        )}
        {...props}
      >
        {children}
      </BaseNavigationMenuTrigger>
    )
  }
)
NavigationMenuTrigger.displayName = 'NavigationMenuTrigger'

// Content
export interface NavigationMenuContentCustomProps extends NavigationMenuContentProps {
  children: ReactNode
  className?: string
}

export const NavigationMenuContent = forwardRef<HTMLDivElement, NavigationMenuContentCustomProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <BaseNavigationMenuContent ref={ref} className={cn(className)} {...props}>
        {children}
      </BaseNavigationMenuContent>
    )
  }
)
NavigationMenuContent.displayName = 'NavigationMenuContent'

// Main NavigationMenu namespace export for convenient usage
export const NavigationMenu = {
  Root: NavigationMenuRoot,
  List: NavigationMenuList,
  Item: NavigationMenuItem,
  Link: NavigationMenuLink,
  Viewport: NavigationMenuViewport,
  Indicator: NavigationMenuIndicator,
  Trigger: NavigationMenuTrigger,
  Content: NavigationMenuContent,
}