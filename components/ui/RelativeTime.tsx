'use client'

import { useSyncExternalStore } from 'react'
import { formatRelativeTime } from '@/lib/utils'

interface RelativeTimeProps {
  date: Date | string
  className?: string
}

const TICK_MS = 60_000

function subscribe(callback: () => void) {
  const interval = setInterval(callback, TICK_MS)
  return () => clearInterval(interval)
}

// Server snapshot renders the placeholder, matching the client's hydration view
// so there is never a server/client mismatch.
function getServerSnapshot() {
  return ''
}

export function RelativeTime({ date, className }: RelativeTimeProps) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatRelativeTime(date),
    getServerSnapshot
  )

  return (
    <time className={className} dateTime={new Date(date).toISOString()}>
      {time || '\u00a0'}
    </time>
  )
}