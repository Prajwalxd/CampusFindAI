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

// Navigation links array to be used in both desktop and mobile
const navigationLinks = [
  { active: true, href: '/', label: 'Home' },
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
  const { user, logout } = useAuth()

  // Track scroll for enhanced shadow/background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Close menus on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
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
    window.location.href = href
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 lg:px-6 transition-all duration-300 ease-out">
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
                {navigationLinks.map((link, _index) => {
                    const isActive = pathname === link.href || (link.active && pathname === '/')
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
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  >
                    <User className="h-4 w-4" />
                    <span>{user.name}</span>
                    <ChevronDown className="h-3 w-3" />
                  </Button>

                  {/* Profile Dropdown */}
                  {mobileMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-border/30 glass-strong shadow-[0_8px_32px_rgba(0,0,0,0.12)] overscroll-contain py-1 z-50">
                      <div className="px-3 py-2 text-foreground-muted text-caption font-medium uppercase tracking-wider">Account</div>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => { setMobileMenuOpen(false); window.location.href = '/dashboard'; }}>
                        <Settings className="h-4 w-4" />
                        Dashboard
                      </button>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => { setMobileMenuOpen(false); window.location.href = '/settings'; }}>
                        <User className="h-4 w-4" />
                        Profile Settings
                      </button>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => { setMobileMenuOpen(false); window.location.href = '/my-claims'; }}>
                        <Bell className="h-4 w-4" />
                        My Claims
                      </button>
                      <hr className="border-border/30 my-1" />
                      <div className="px-3 py-2 text-foreground-muted text-caption font-medium uppercase tracking-wider">Actions</div>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => { setMobileMenuOpen(false); window.location.href = '/report-lost'; }}>
                        <LucideMenu className="h-4 w-4 rotate-45" />
                        Report Lost Item
                      </button>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => { setMobileMenuOpen(false); window.location.href = '/report-found'; }}>
                        <Tag className="h-4 w-4" />
                        Report Found Item
                      </button>
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => { setMobileMenuOpen(false); window.location.href = '/browse-found'; }}>
                        <LucideMenu className="h-4 w-4" />
                        Browse Found Items
                      </button>
                      <hr className="border-border/30 my-1" />
                      <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-destructive hover:bg-destructive/10 text-left text-sm font-medium" onClick={() => { setMobileMenuOpen(false); handleLogout(); }}>
                        <LogOut className="h-4 w-4" />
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
                className="group size-8"
                size="sm"
                variant="ghost"
                aria-label="Open menu"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5 pointer-events-none" /> : <LucideMenu className="h-5 w-5 pointer-events-none" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-4 right-4 mt-2 rounded-2xl border border-border/30 glass-strong shadow-[0_8px_32px_rgba(0,0,0,0.12)] overscroll-contain py-2 z-50 animate-slide-down">
            <div className="px-3 py-2 text-foreground-muted text-caption font-medium uppercase tracking-wider">Navigation</div>
            {navigationLinks.map((link) => (
              <button
                key={link.label}
                className="w-full flex items-center px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium"
                onClick={() => handleMenuClick(link.href)}
              >
                {link.label}
              </button>
            ))}
            <hr className="border-border/30 my-2" />
            {user ? (
              <>
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/dashboard')}>
                  <Settings className="h-4 w-4" />
                  Dashboard
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/settings')}>
                  <User className="h-4 w-4" />
                  Profile Settings
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/my-claims')}>
                  <Bell className="h-4 w-4" />
                  My Claims
                </button>
                <hr className="border-border/30 my-2" />
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/report-lost')}>
                  <LucideMenu className="h-4 w-4 rotate-45" />
                  Report Lost Item
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/report-found')}>
                  <Tag className="h-4 w-4" />
                  Report Found Item
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/browse-found')}>
                  <LucideMenu className="h-4 w-4" />
                  Browse Found Items
                </button>
                <hr className="border-border/30 my-2" />
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-destructive hover:bg-destructive/10 text-left text-sm font-medium" onClick={() => { setMobileMenuOpen(false); handleLogout(); }}>
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/auth/login')}>
                  Sign In
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium" onClick={() => handleMenuClick('/auth/register')}>
                  Create Account
                </button>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}