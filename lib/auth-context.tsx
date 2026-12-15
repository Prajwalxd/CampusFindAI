'use client'

import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from 'react'
import { User } from './types'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (user: User) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = 'campusfind_user'
const AUTH_EVENT = 'campusfind-auth-change'

// Cached snapshot of the persisted session so getSnapshot returns a stable
// reference between mutations (useSyncExternalStore requires it).
let lastRaw: string | null | undefined = undefined
let lastParsed: User | null = null
let hasRead = false

function getSessionSnapshot(): User | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(STORAGE_KEY)
  if (hasRead && raw === lastRaw) return lastParsed
  hasRead = true
  lastRaw = raw
  if (raw) {
    try {
      lastParsed = JSON.parse(raw) as User
      return lastParsed
    } catch {
      localStorage.removeItem(STORAGE_KEY)
      lastParsed = null
      return null
    }
  }
  lastParsed = null
  return null
}

// Server snapshot: render the logged-out view so SSR and hydration match.
function getServerSnapshot(): User | null {
  return null
}

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(AUTH_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(AUTH_EVENT, callback)
  }
}

function notifyAuthChange() {
  // Let listeners re-read the session from storage on the next tick.
  window.dispatchEvent(new Event(AUTH_EVENT))
}

function persistUser(userData: User | null) {
  if (userData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
  } else {
    localStorage.removeItem(STORAGE_KEY)
  }
  lastRaw = null // force the cache to re-read below
  hasRead = false
  notifyAuthChange()
}

const noopSubscribe = () => () => {}
const getMountedSnapshot = () => true
const getNotMountedSnapshot = () => false

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = useSyncExternalStore(subscribe, getSessionSnapshot, getServerSnapshot)
  // Hydration-safe mounted flag: false during SSR/hydration, true right after,
  // without needing setState in an effect.
  const mounted = useSyncExternalStore(noopSubscribe, getMountedSnapshot, getNotMountedSnapshot)

  const login = useCallback((userData: User) => persistUser(userData), [])
  const logout = useCallback(() => persistUser(null), [])

  return (
    <AuthContext.Provider value={{ user, isLoading: !mounted, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}