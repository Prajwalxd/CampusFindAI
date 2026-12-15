'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { LucideMenu, X, ChevronDown, User, LogOut, Settings, Bell, Tag } from 'lucide-react'
import { useState, useEffect } from 'react'
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@/components'
import { useAuth } from '@/lib/auth-context'
import { PixelLogo } from '@/components/ui/PixelLogo'
import { AnimatePresence } from 'motion/react'
import { MobileNavMenu } from '@/components/layout/MobileNavMenu'

// Navigation links array to be used in both desktop and mobile
const navigationLinks = [
  { href: '/', label: 'Home' },
  { href: '/browse-found', label: 'Browse Found' },
  { href: '/report-lost', label: 'Report Lost' },
  { href: '/report-found', label: 'Report Found' },
  { href: '/community', label: 'Community' },
]

// Common button text class for consistent font styling
const buttonTextClass = 'font-ui font-semibold text-sm'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  // Track scroll for enhanced shadow/background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menus on route change (adjust state during render — no effect needed)
  const [lastPathname, setLastPathname] = useState(pathname)
  if (lastPathname !== pathname) {
    setLastPathname(pathname)
    setMobileMenuOpen(false)
    setProfileMenuOpen(false)
  }

  // Close menus on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
        setProfileMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  const handleLogout = () => {
    logout()
    window.location.href = '/'
  }

  const handleMenuClick = (href: string) => {
    setMobileMenuOpen(false)
    setProfileMenuOpen(false)
    window.location.href = href
  }

  const handleLogoutFromMenu = () => {
    setMobileMenuOpen(false)
    handleLogout()
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 lg:px-6 transition-all duration-300 ease-out animate-header-in">
      <nav
        className={`relative header-liquid rounded-3xl ${scrolled ? 'header-liquid-scrolled' : ''} pt-safe-top glass-strong`}
        aria-label="Main navigation"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >

        <div className="relative flex h-16 lg:h-18 items-center justify-between gap-4 px-2 lg:px-4">
          {/* LEFT SIDE: Logo only */}
          <div className="flex items-center gap-4 shrink-0 min-w-[180px]">
            <Link
              href="/"
              className="font-inter font-bold tracking-tight text-foreground hover:text-primary/90 transition-colors"
              aria-label="CampusFind AI Home"
            >
              <PixelLogo size={18} className="hidden lg:inline-flex" />
              <PixelLogo size={16} className="lg:hidden" />
            </Link>
          </div>

          {/* CENTER: Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center justify-center flex-1">
            <NavigationMenu className="flex" aria-label="Main navigation">
              <NavigationMenuList className="gap-1">
                {navigationLinks.map((link) => {
                    const isActive = pathname === link.href
                    return (
                      <NavigationMenuItem key={link.label}>
                        <NavigationMenuLink
                          active={isActive}
                          className={cn(
                            'px-4 py-2 rounded-xl transition-all duration-200 ease-out',
                            isActive
                              ? 'text-accent'
                              : 'hover:bg-white/10 hover:text-accent',
                            buttonTextClass
                          )}
                          href={link.href}
                        >
                          {link.label}
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    )
                  })}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* RIGHT SIDE: User Actions / Sign In */}
          <div className="flex items-center gap-3 lg:min-w-[180px] justify-end shrink-0">

            {/* Desktop: User Actions / Sign In */}
            <div className="hidden lg:flex items-center gap-2">
              {user ? (
                // Logged in: Show Profile Dropdown
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`gap-2 h-9 rounded-xl hover:bg-background-alt ${buttonTextClass}`}
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    aria-expanded={profileMenuOpen}
                  >
                    <User className="h-4 w-4" aria-hidden="true" />
                    <span>{user.name}</span>
                    <ChevronDown className={cn('h-3 w-3 transition-transform', profileMenuOpen && 'rotate-180')} aria-hidden="true" />
                  </Button>

                  {/* Profile Dropdown */}
                  {profileMenuOpen && (
                    <div role="menu" aria-label="Account menu" className="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-border/30 glass-strong shadow-[0_8px_32px_rgba(0,0,0,0.12)] overscroll-contain py-1 z-50 origin-top-right animate-scale-in-smooth">
                      <div className="px-3 py-2 text-foreground-muted text-caption font-medium uppercase tracking-wider">Account</div>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/dashboard')}>
                        <Settings className="h-4 w-4" aria-hidden="true" />
                        Dashboard
                      </button>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/settings')}>
                        <User className="h-4 w-4" aria-hidden="true" />
                        Profile Settings
                      </button>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/my-claims')}>
                        <Bell className="h-4 w-4" aria-hidden="true" />
                        My Claims
                      </button>
                      <hr className="border-border/30 my-1" />
                      <div className="px-3 py-2 text-foreground-muted text-caption font-medium uppercase tracking-wider">Actions</div>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/report-lost')}>
                        <LucideMenu className="h-4 w-4 rotate-45" aria-hidden="true" />
                        Report Lost Item
                      </button>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/report-found')}>
                        <Tag className="h-4 w-4" aria-hidden="true" />
                        Report Found Item
                      </button>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/browse-found')}>
                        <LucideMenu className="h-4 w-4" aria-hidden="true" />
                        Browse Found Items
                      </button>
                      <hr className="border-border/30 my-1" />
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-destructive hover:bg-destructive/10 text-left text-sm font-medium" onClick={() => { setProfileMenuOpen(false); handleLogout(); }}>
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                // Not logged in: Show Sign In button
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-xl hover:bg-background-alt ${buttonTextClass}`}
                  onClick={() => window.location.href = '/auth/login'}
                >
                  Sign In
                </Button>
              )}
            </div>

            {/* Mobile: Menu trigger + Sign In */}
            <div className="lg:hidden flex items-center gap-2">
              {!user && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-xl hover:bg-background-alt"
                  onClick={() => window.location.href = '/auth/login'}
                >
                  Sign In
                </Button>
              )}
              <Button
                className="group size-11"
                size="sm"
                variant="ghost"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5 pointer-events-none" aria-hidden="true" /> : <LucideMenu className="h-5 w-5 pointer-events-none" aria-hidden="true" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown — swipe-down-to-dismiss drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <MobileNavMenu
              id="mobile-menu"
              key="mobile-menu"
              navigationLinks={navigationLinks}
              user={user}
              onClose={() => setMobileMenuOpen(false)}
              onNavigate={handleMenuClick}
              onLogout={handleLogoutFromMenu}
            />
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
