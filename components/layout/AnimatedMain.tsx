'use client'

import { usePathname } from 'next/navigation'

/**
 * Wraps <main> and remounts on every route change so the page-enter
 * fade fires per navigation. The layout itself stays mounted, so the
 * header/footer do not re-animate.
 */
export function AnimatedMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <main
      key={pathname}
      id="main-content"
      className="flex-1 pt-28 lg:pt-32 animate-page-enter"
      role="main"
    >
      {children}
    </main>
  )
}
