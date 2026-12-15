export interface Item {
  id: string
  title: string
  description: string
  category: string
  location: string
  status: 'lost' | 'found' | 'claimed' | 'pending' | 'resolved'
  date: string
  time: string
  images?: string[]
  reporterId: string
  reporterName: string
  reporterEmail: string
  contactMethod: 'email' | 'phone' | 'in-app'
  contactValue: string
  aiTags?: string[]
  matchScore?: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'student' | 'staff' | 'admin'
  createdAt: string
}

export interface Claim {
  id: string
  itemId: string
  claimantId: string
  claimantName: string
  claimantEmail: string
  message: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  verifiedAt?: string
}

export interface Notification {
  id: string
  userId: string
  type: 'match' | 'claim' | 'message' | 'update' | 'system'
  title: string
  message: string
  read: boolean
  createdAt: string
  relatedItemId?: string
  relatedClaimId?: string
}

export interface AiMatch {
  itemId: string
  matchedItemId: string
  confidence: number
  reasons: string[]
}

export interface SearchFilters {
  query?: string
  category?: string
  location?: string
  status?: string
  dateFrom?: string
  dateTo?: string
}