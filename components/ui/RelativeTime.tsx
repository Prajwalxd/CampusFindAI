'use client'

import { useEffect, useState } from 'react'
import { formatRelativeTime } from '@/lib/utils'

interface RelativeTimeProps {
  date: Date | string
  className?: string
}

export function RelativeTime({ date, className }: RelativeTimeProps) {
  const [time, setTime] = useState<string>('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setTime(formatRelativeTime(date))
    // Update every minute
    const interval = setInterval(() => {
      setTime(formatRelativeTime(date))
    }, 60000)
    return () => clearInterval(interval)
  }, [date])

  if (!mounted) {
    // Return a placeholder that matches the expected format to avoid layout shift
    return <time className={className} dateTime={new Date(date).toISOString()}>&nbsp;</time>
  }

  return (
    <time className={className} dateTime={new Date(date).toISOString()}>
      {time}
    </time>
  )
}