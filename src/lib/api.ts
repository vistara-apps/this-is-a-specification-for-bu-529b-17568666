import { CreatorProfile, Tip, User } from '@/types/creator'

// Mock data for demonstration purposes
// In a real application, these would be API calls to a backend service

const mockUsers: User[] = [
  {
    id: '1',
    farcasterId: 'user1.farcaster',
    baseWalletAddress: '0x1234567890123456789012345678901234567890',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    farcasterId: 'user2.farcaster',
    baseWalletAddress: '0x2345678901234567890123456789012345678901',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    farcasterId: 'user3.farcaster',
    baseWalletAddress: '0x3456789012345678901234567890123456789012',
    createdAt: new Date().toISOString(),
  },
]

const mockCreators: CreatorProfile[] = [
  {
    id: '1',
    userId: '1',
    bio: 'Creator of amazing content about Base and web3',
    tippingGoal: 'Fund my next tutorial series',
    tippingGoalAmount: 500,
    tippingGoalProgress: 250,
    createdAt: new Date().toISOString(),
    user: mockUsers[0],
  },
  {
    id: '2',
    userId: '2',
    bio: 'Artist and NFT creator',
    tippingGoal: 'New art collection',
    tippingGoalAmount: 1000,
    tippingGoalProgress: 750,
    createdAt: new Date().toISOString(),
    user: mockUsers[1],
  },
  {
    id: '3',
    userId: '3',
    bio: 'DeFi educator and content creator',
    createdAt: new Date().toISOString(),
    user: mockUsers[2],
  },
]

const mockTips: Tip[] = [
  {
    id: '1',
    senderId: '2',
    receiverId: '1',
    amount: 50,
    currency: 'USDC',
    transactionHash: '0x123456789abcdef',
    timestamp: new Date().toISOString(),
    sender: mockUsers[1],
    receiver: mockUsers[0],
  },
  {
    id: '2',
    senderId: '3',
    receiverId: '1',
    amount: 25,
    currency: 'USDC',
    transactionHash: '0x234567890abcdef',
    timestamp: new Date().toISOString(),
    sender: mockUsers[2],
    receiver: mockUsers[0],
  },
]

// API functions
export async function fetchCreators(): Promise<CreatorProfile[]> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCreators)
    }, 500)
  })
}

export async function fetchCreator(id: string): Promise<CreatorProfile | null> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const creator = mockCreators.find((c) => c.id === id) || null
      resolve(creator)
    }, 500)
  })
}

export async function fetchTips(creatorId: string): Promise<Tip[]> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const tips = mockTips.filter((t) => t.receiverId === creatorId)
      resolve(tips)
    }, 500)
  })
}

export async function fetchUserProfile(userId: string): Promise<User | null> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = mockUsers.find((u) => u.id === userId) || null
      resolve(user)
    }, 500)
  })
}

export async function updateCreatorProfile(
  id: string,
  data: Partial<CreatorProfile>
): Promise<CreatorProfile> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = mockCreators.findIndex((c) => c.id === id)
      if (index !== -1) {
        mockCreators[index] = { ...mockCreators[index], ...data }
        resolve(mockCreators[index])
      } else {
        throw new Error('Creator not found')
      }
    }, 500)
  })
}

export async function sendTip(
  senderId: string,
  receiverId: string,
  amount: number,
  transactionHash: string
): Promise<Tip> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const newTip: Tip = {
        id: `tip-${Date.now()}`,
        senderId,
        receiverId,
        amount,
        currency: 'USDC',
        transactionHash,
        timestamp: new Date().toISOString(),
      }
      
      // Update creator's tipping goal progress
      const creatorIndex = mockCreators.findIndex((c) => c.userId === receiverId)
      if (creatorIndex !== -1 && mockCreators[creatorIndex].tippingGoalAmount) {
        const currentProgress = mockCreators[creatorIndex].tippingGoalProgress || 0
        mockCreators[creatorIndex].tippingGoalProgress = Math.min(
          currentProgress + amount,
          mockCreators[creatorIndex].tippingGoalAmount!
        )
      }
      
      mockTips.push(newTip)
      resolve(newTip)
    }, 500)
  })
}

