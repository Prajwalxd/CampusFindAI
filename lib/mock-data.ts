import { Item, Claim, Notification, AiMatch } from './types'

export const mockItems: Item[] = [
  {
    id: '1',
    title: 'MacBook Pro 14" Space Gray',
    description: 'Left in Library Study Room 3B around 2 PM. Has a small scratch on the bottom right corner and a red sticker on the lid.',
    category: 'Electronics',
    location: 'Library',
    status: 'lost',
    date: '2024-11-10',
    time: '14:00',
    reporterId: 'user1',
    reporterName: 'Alex Chen',
    reporterEmail: 'alex.chen@university.edu',
    contactMethod: 'email',
    contactValue: 'alex.chen@university.edu',
    aiTags: ['laptop', 'apple', 'space gray', 'sticker'],
  },
  {
    id: '2',
    title: 'Black North Face Backpack',
    description: 'Found near the Student Center entrance. Contains a water bottle, notebook, and some pens. No ID inside.',
    category: 'Bags & Backpacks',
    location: 'Student Center',
    status: 'found',
    date: '2024-11-11',
    time: '10:30',
    reporterId: 'user2',
    reporterName: 'Maria Santos',
    reporterEmail: 'maria.santos@university.edu',
    contactMethod: 'in-app',
    contactValue: '',
    aiTags: ['backpack', 'black', 'north face', 'water bottle'],
  },
  {
    id: '3',
    title: 'AirPods Pro (2nd Gen) White Case',
    description: 'Lost near the Gym entrance. Case has a small dent on the back. Left in the locker room.',
    category: 'Electronics',
    location: 'Gym/Rec Center',
    status: 'lost',
    date: '2024-11-09',
    time: '18:45',
    reporterId: 'user3',
    reporterName: 'Jordan Kim',
    reporterEmail: 'jordan.kim@university.edu',
    contactMethod: 'phone',
    contactValue: '(555) 123-4567',
    aiTags: ['airpods', 'apple', 'white', 'dent'],
  },
  {
    id: '4',
    title: 'Calculus Textbook - Stewart 8th Edition',
    description: 'Found on a table in the Dining Hall. Name "Sarah M." written on the first page.',
    category: 'Books & Documents',
    location: 'Dining Hall',
    status: 'found',
    date: '2024-11-12',
    time: '12:15',
    reporterId: 'user4',
    reporterName: 'David Park',
    reporterEmail: 'david.park@university.edu',
    contactMethod: 'in-app',
    contactValue: '',
    aiTags: ['textbook', 'calculus', 'stewart', 'math'],
  },
  {
    id: '5',
    title: 'Silver iPhone 15 Pro',
    description: 'Lost in Classroom Building A, Room 204. Has a clear case with MagSafe. Screen protector has a crack in the corner.',
    category: 'Electronics',
    location: 'Classroom Building',
    status: 'lost',
    date: '2024-11-08',
    time: '11:20',
    reporterId: 'user5',
    reporterName: 'Taylor Brooks',
    reporterEmail: 'taylor.brooks@university.edu',
    contactMethod: 'email',
    contactValue: 'taylor.brooks@university.edu',
    aiTags: ['iphone', 'apple', 'silver', 'magsafe'],
  },
  {
    id: '6',
    title: 'Set of Car Keys with Toyota Fob',
    description: 'Found in Parking Lot C near the elevator. Keychain has a small leather tag.',
    category: 'Keys & Wallets',
    location: 'Parking Lot',
    status: 'found',
    date: '2024-11-11',
    time: '08:00',
    reporterId: 'user6',
    reporterName: 'Casey Rivera',
    reporterEmail: 'casey.rivera@university.edu',
    contactMethod: 'in-app',
    contactValue: '',
    aiTags: ['keys', 'toyota', 'fob', 'leather tag'],
  },
  {
    id: '7',
    title: 'Gold Chain Necklace with Heart Pendant',
    description: 'Lost near Campus Green during the concert event. Very sentimental value.',
    category: 'Jewelry & Valuables',
    location: 'Campus Green',
    status: 'lost',
    date: '2024-11-07',
    time: '20:30',
    reporterId: 'user7',
    reporterName: 'Morgan Lee',
    reporterEmail: 'morgan.lee@university.edu',
    contactMethod: 'phone',
    contactValue: '(555) 987-6543',
    aiTags: ['necklace', 'gold', 'heart', 'pendant', 'jewelry'],
  },
  {
    id: '8',
    title: 'Gray Patagonia Hoodie (Size M)',
    description: 'Found in the Dormitory laundry room. Clean, folded on top of the dryer.',
    category: 'Clothing & Accessories',
    location: 'Dormitory',
    status: 'found',
    date: '2024-11-12',
    time: '16:00',
    reporterId: 'user8',
    reporterName: 'Riley Thompson',
    reporterEmail: 'riley.thompson@university.edu',
    contactMethod: 'in-app',
    contactValue: '',
    aiTags: ['hoodie', 'patagonia', 'gray', 'medium'],
  },
  {
    id: '9',
    title: 'Brown Leather Wallet',
    description: 'Lost at the Bus Stop near the main entrance. Contains student ID, credit cards, and cash.',
    category: 'Keys & Wallets',
    location: 'Bus Stop',
    status: 'lost',
    date: '2024-11-06',
    time: '07:45',
    reporterId: 'user9',
    reporterName: 'Avery Martinez',
    reporterEmail: 'avery.martinez@university.edu',
    contactMethod: 'email',
    contactValue: 'avery.martinez@university.edu',
    aiTags: ['wallet', 'leather', 'brown', 'id', 'cards'],
  },
  {
    id: '10',
    title: 'Yoga Mat - Purple Manduka',
    description: 'Found in the Gym/Rec Center yoga studio. Rolled up in the corner with a strap.',
    category: 'Sports Equipment',
    location: 'Gym/Rec Center',
    status: 'found',
    date: '2024-11-10',
    time: '19:00',
    reporterId: 'user10',
    reporterName: 'Quinn Wilson',
    reporterEmail: 'quinn.wilson@university.edu',
    contactMethod: 'in-app',
    contactValue: '',
    aiTags: ['yoga mat', 'purple', 'manduka', 'strap'],
  },
]

export const mockClaims: Claim[] = [
  {
    id: 'claim1',
    itemId: '2',
    claimantId: 'user1',
    claimantName: 'Alex Chen',
    claimantEmail: 'alex.chen@university.edu',
    message: 'This is my backpack! The water bottle inside is a blue Hydro Flask with a dent on the bottom.',
    status: 'pending',
    createdAt: '2024-11-11T14:30:00Z',
  },
  {
    id: 'claim2',
    itemId: '4',
    claimantId: 'user11',
    claimantName: 'Sarah Mitchell',
    claimantEmail: 'sarah.mitchell@university.edu',
    message: 'That\'s my calculus textbook! My name is written on the first page - Sarah M. with a small heart doodle.',
    status: 'approved',
    createdAt: '2024-11-12T13:00:00Z',
    verifiedAt: '2024-11-12T15:45:00Z',
  },
  {
    id: 'claim3',
    itemId: '5',
    claimantId: 'user1',
    claimantName: 'Alex Chen',
    claimantEmail: 'alex.chen@university.edu',
    message: 'That\'s my iPhone 15 Pro! The screen protector has a crack in the top right corner, and there\'s a small dent on the back near the camera.',
    status: 'approved',
    createdAt: '2024-11-10T10:00:00Z',
    verifiedAt: '2024-11-10T14:30:00Z',
  },
  {
    id: 'claim4',
    itemId: '7',
    claimantId: 'user1',
    claimantName: 'Alex Chen',
    claimantEmail: 'alex.chen@university.edu',
    message: 'Those are my car keys! The Toyota key fob has a brown leather keychain with my initials.',
    status: 'rejected',
    createdAt: '2024-11-09T16:45:00Z',
  },
]

export const mockNotifications: Notification[] = [
  {
    id: 'notif1',
    userId: 'user1',
    type: 'match',
    title: 'Potential Match Found!',
    message: 'We found a black North Face backpack that matches your lost item description.',
    read: false,
    createdAt: '2024-11-11T11:00:00Z',
    relatedItemId: '2',
  },
  {
    id: 'notif2',
    userId: 'user1',
    type: 'claim',
    title: 'Claim Submitted',
    message: 'Your claim for the Calculus Textbook has been approved!',
    read: true,
    createdAt: '2024-11-12T15:45:00Z',
    relatedItemId: '4',
    relatedClaimId: 'claim2',
  },
  {
    id: 'notif3',
    userId: 'user1',
    type: 'message',
    title: 'New Message',
    message: 'Maria Santos sent you a message about the black North Face backpack.',
    read: false,
    createdAt: '2024-11-11T16:20:00Z',
    relatedItemId: '2',
  },
]

export const mockAiMatches: AiMatch[] = [
  {
    itemId: '1',
    matchedItemId: '2',
    confidence: 0.87,
    reasons: ['Similar location (Library vs Student Center)', 'Both reported within 24 hours', 'Electronics category match'],
  },
  {
    itemId: '3',
    matchedItemId: '10',
    confidence: 0.65,
    reasons: ['Same location (Gym/Rec Center)', 'Different categories but same area'],
  },
]

export function getItemsByStatus(status: Item['status']): Item[] {
  return mockItems.filter(item => item.status === status)
}

export function getItemsByCategory(category: string): Item[] {
  return mockItems.filter(item => item.category === category)
}

export function getItemsByLocation(location: string): Item[] {
  return mockItems.filter(item => item.location === location)
}

export function searchItems(query: string): Item[] {
  const lowerQuery = query.toLowerCase()
  return mockItems.filter(item =>
    item.title.toLowerCase().includes(lowerQuery) ||
    item.description.toLowerCase().includes(lowerQuery) ||
    item.category.toLowerCase().includes(lowerQuery) ||
    item.location.toLowerCase().includes(lowerQuery) ||
    item.aiTags?.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}

export function getItemById(id: string): Item | undefined {
  return mockItems.find(item => item.id === id)
}

export function getClaimsForItem(itemId: string): Claim[] {
  return mockClaims.filter(claim => claim.itemId === itemId)
}

export function getNotificationsForUser(userId: string): Notification[] {
  return mockNotifications.filter(notif => notif.userId === userId)
}