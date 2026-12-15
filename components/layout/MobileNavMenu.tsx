'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useDragControls, animate } from 'motion/react'
import { Settings, User as UserIcon, Bell, LucideMenu, Tag, LogOut } from 'lucide-react'
import type { User } from '@/lib/types'

interface MobileNavMenuProps {
  id?: string
  navigationLinks: { href: string; label: string }[]
  user: User | null
  onClose: () => void
  onNavigate: (href: string) => void
  onLogout: () => void
}

// Spring tuned for snap-back: stiff enough to feel responsive, soft enough to
// settle without visible bouncing.
const SNAP_BACK = { type: 'spring' as const, stiffness: 480, damping: 32 }
// Dismissal threshold: ~40% of a typical menu height.
const DISMISS_DISTANCE = 90
const DISMISS_VELOCITY = 500 // px/s — fast flick dismisses regardless of distance

export function MobileNavMenu({ id, navigationLinks, user, onClose, onNavigate, onLogout }: MobileNavMenuProps) {
  const reduceMotion = useReducedMotion()
  const y = useMotionValue(0)
  const dragControls = useDragControls()
  const panelRef = useRef<HTMLDivElement>(null)

  const startDrag = (e: React.PointerEvent) => {
    dragControls.start(e)
  }

  const handleDragEnd = (_event: never, info: { offset: { y: number }; velocity: { y: number } }) => {
    const shouldDismiss = info.offset.y > DISMISS_DISTANCE || info.velocity.y > DISMISS_VELOCITY

    if (shouldDismiss) {
      // Release phase: the unmount animation (slide-down fade, see exit) plays
      // from the dragged position and finishes the dismissal.
      onClose()
      return
    }

    // Snap back to rest. Velocity is seeded from the gesture so the release
    // continues the finger's motion rather than stopping dead.
    if (reduceMotion) {
      animate(y, 0, { duration: 0.15, ease: 'easeOut' })
    } else {
      animate(y, 0, { ...SNAP_BACK, velocity: info.velocity.y })
    }
  }

  const buttonClass =
    'w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-background-alt text-left text-sm font-medium min-h-[44px]'

  return (
    <motion.div
      ref={panelRef}
      id={id}
      role="dialog"
      aria-modal="false"
      aria-label="Mobile menu"
      initial={{ y: -12, opacity: 0 }}
      animate={{
        y: 0,
        opacity: 1,
        transition: reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.32, 0.72, 0, 1] },
      }}
      exit={{
        y: '110%',
        opacity: 0,
        transition: reduceMotion ? { duration: 0 } : { duration: 0.18, ease: [0.32, 0.72, 0, 1] },
      }}
      style={{ y }}
      drag="y"
      dragListener={false}
      dragControls={dragControls}
      dragConstraints={{ top: 0 }}
      dragElastic={0.15}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      className="lg:hidden absolute top-full left-4 right-4 mt-2 rounded-2xl border border-border/30 glass-strong shadow-[0_8px_32px_rgba(0,0,0,0.12)] overscroll-contain py-2 z-50 flex flex-col max-h-[min(75vh,480px)] overflow-hidden"
    >
      {/* Drag surface — the grabber and the navigation caption. The list of
          buttons below stays scrollable and clickable. */}
      <div
        className="touch-none select-none cursor-grab active:cursor-grabbing shrink-0"
        onPointerDown={startDrag}
        role="button"
        aria-label="Drag down to close menu"
        tabIndex={-1}
      >
        <div className="flex justify-center pt-1.5 pb-1" aria-hidden="true">
          <div className="h-1.5 w-11 rounded-full bg-foreground-muted/30" />
        </div>
        <div className="px-3 py-1 text-foreground-muted text-caption font-medium uppercase tracking-wider">Navigation</div>
      </div>

      {/* Scrollable content */}
      <div className="overflow-y-auto overscroll-contain px-1 pb-1">
        {navigationLinks.map((link) => (
          <button key={link.label} className={buttonClass} onClick={() => onNavigate(link.href)}>
            {link.label}
          </button>
        ))}
        <hr className="border-border/30 my-2" />
        {user ? (
          <>
            <button className={buttonClass} onClick={() => onNavigate('/dashboard')}>
              <Settings className="h-4 w-4" aria-hidden="true" />
              Dashboard
            </button>
            <button className={buttonClass} onClick={() => onNavigate('/settings')}>
              <UserIcon className="h-4 w-4" aria-hidden="true" />
              Profile Settings
            </button>
            <button className={buttonClass} onClick={() => onNavigate('/my-claims')}>
              <Bell className="h-4 w-4" aria-hidden="true" />
              My Claims
            </button>
            <hr className="border-border/30 my-2" />
            <button className={buttonClass} onClick={() => onNavigate('/report-lost')}>
              <LucideMenu className="h-4 w-4 rotate-45" aria-hidden="true" />
              Report Lost Item
            </button>
            <button className={buttonClass} onClick={() => onNavigate('/report-found')}>
              <Tag className="h-4 w-4" aria-hidden="true" />
              Report Found Item
            </button>
            <button className={buttonClass} onClick={() => onNavigate('/browse-found')}>
              <LucideMenu className="h-4 w-4" aria-hidden="true" />
              Browse Found Items
            </button>
            <hr className="border-border/30 my-2" />
            <button className={`${buttonClass} text-destructive hover:bg-destructive/10`} onClick={onLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out
            </button>
          </>
        ) : (
          <>
            <button className={buttonClass} onClick={() => onNavigate('/auth/login')}>
              Sign In
            </button>
            <button className={buttonClass} onClick={() => onNavigate('/auth/register')}>
              Create Account
            </button>
          </>
        )}
      </div>
    </motion.div>
  )
}
