export interface User {
  id: string
  farcasterId?: string
  baseWalletAddress?: string
  createdAt: string
}

export interface CreatorProfile {
  id: string
  userId: string
  bio?: string
  tippingGoal?: string
  tippingGoalAmount?: number
  tippingGoalProgress?: number
  createdAt: string
  user: User
}

export interface Tip {
  id: string
  senderId: string
  receiverId: string
  amount: number
  currency: string
  transactionHash: string
  timestamp: string
  sender?: User
  receiver?: User
}

