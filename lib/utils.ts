import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatRelativeTime(date: Date | string): string {
  const d = new Date(date)
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(d)
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15)
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'lost':
      return 'badge-lost'
    case 'found':
      return 'badge-found'
    case 'claimed':
      return 'badge-claimed'
    case 'pending':
      return 'badge-pending'
    case 'resolved':
      return 'badge-resolved'
    default:
      return 'badge-pending'
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'lost':
      return 'Lost'
    case 'found':
      return 'Found'
    case 'claimed':
      return 'Claimed'
    case 'pending':
      return 'Pending'
    case 'resolved':
      return 'Resolved'
    default:
      return 'Unknown'
  }
}

export const CATEGORIES = [
  'Electronics',
  'Clothing & Accessories',
  'Books & Documents',
  'Bags & Backpacks',
  'Keys & Wallets',
  'Sports Equipment',
  'Jewelry & Valuables',
  'Other',
] as const

export type Category = typeof CATEGORIES[number]

export const LOCATIONS = [
  'Library',
  'Student Center',
  'Dining Hall',
  'Gym/Rec Center',
  'Classroom Building',
  'Dormitory',
  'Parking Lot',
  'Bus Stop',
  'Campus Green',
  'Other',
] as const

export type Location = typeof LOCATIONS[number]