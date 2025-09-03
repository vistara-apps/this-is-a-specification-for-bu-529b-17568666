'use client'

import { usePrivy } from '@privy-io/react-auth'
import { AppShell } from '@/components/layout/AppShell'
import { useEffect, useState } from 'react'
import { CreatorProfile, Tip } from '@/types/creator'
import { fetchCreator, fetchTips, updateCreatorProfile } from '@/lib/api'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { NotificationBanner } from '@/components/ui/NotificationBanner'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { ready, authenticated, user, login } = usePrivy()
  const [creator, setCreator] = useState<CreatorProfile | null>(null)
  const [tips, setTips] = useState<Tip[]>([])
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  
  // Form state
  const [bio, setBio] = useState('')
  const [tippingGoal, setTippingGoal] = useState('')
  const [tippingGoalAmount, setTippingGoalAmount] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    async function loadProfile() {
      if (!user?.id) return
      
      try {
        setLoading(true)
        // In a real app, we would fetch the creator profile by user ID
        // For demo purposes, we'll use the first creator
        const creatorData = await fetchCreator('1')
        setCreator(creatorData)
        
        if (creatorData) {
          setBio(creatorData.bio || '')
          setTippingGoal(creatorData.tippingGoal || '')
          setTippingGoalAmount(creatorData.tippingGoalAmount?.toString() || '')
          
          const tipsData = await fetchTips(creatorData.id)
          setTips(tipsData)
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error)
      } finally {
        setLoading(false)
      }
    }

    if (authenticated && user) {
      loadProfile()
    } else {
      setLoading(false)
    }
  }, [authenticated, user])

  const handleEditProfile = () => {
    setIsEditing(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!creator) return
    
    setIsSubmitting(true)
    
    try {
      const updatedCreator = await updateCreatorProfile(creator.id, {
        bio,
        tippingGoal: tippingGoal || null,
        tippingGoalAmount: tippingGoalAmount ? parseFloat(tippingGoalAmount) : null,
      })
      
      setCreator(updatedCreator)
      setIsEditing(false)
      toast.success('Profile updated successfully!')
    } catch (error) {
      console.error('Failed to update profile:', error)
      toast.error('Failed to update profile. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!ready) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-pulse text-primary">Loading...</div>
        </div>
      </AppShell>
    )
  }

  if (!authenticated) {
    return (
      <AppShell>
        <div className="container max-w-screen-sm px-4 py-8">
          <div className="bg-surface p-6 rounded-lg shadow-card text-center">
            <h2 className="text-xl font-semibold mb-4">Connect to View Profile</h2>
            <p className="mb-6">Please connect your wallet to view and manage your profile.</p>
            <Button onClick={login}>Connect Wallet</Button>
          </div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="container max-w-screen-sm px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Your Profile</h1>
        
        {loading ? (
          <div className="bg-surface rounded-lg shadow-card p-6 animate-pulse">
            <div className="h-6 bg-background rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-background rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-background rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-background rounded w-full"></div>
          </div>
        ) : !creator ? (
          <div className="bg-surface rounded-lg shadow-card p-6">
            <NotificationBanner 
              variant="info"
              title="Create Your Creator Profile"
              message="Set up your profile to start receiving tips from your supporters."
              className="mb-6"
            />
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-text-secondary mb-2">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-2 border border-text-secondary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                  placeholder="Tell others about yourself..."
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-text-secondary mb-2">Tipping Goal (Optional)</label>
                <input
                  type="text"
                  value={tippingGoal}
                  onChange={(e) => setTippingGoal(e.target.value)}
                  className="w-full px-4 py-2 border border-text-secondary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary mb-2"
                  placeholder="e.g., Fund my next content series"
                />
                
                <div className="flex items-center">
                  <span className="mr-2">$</span>
                  <input
                    type="number"
                    value={tippingGoalAmount}
                    onChange={(e) => setTippingGoalAmount(e.target.value)}
                    className="w-full px-4 py-2 border border-text-secondary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Goal amount"
                    min="1"
                    step="1"
                  />
                </div>
              </div>
              
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create Profile'}
              </Button>
            </form>
          </div>
        ) : isEditing ? (
          <div className="bg-surface rounded-lg shadow-card p-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-text-secondary mb-2">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-2 border border-text-secondary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                  placeholder="Tell others about yourself..."
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-text-secondary mb-2">Tipping Goal (Optional)</label>
                <input
                  type="text"
                  value={tippingGoal}
                  onChange={(e) => setTippingGoal(e.target.value)}
                  className="w-full px-4 py-2 border border-text-secondary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary mb-2"
                  placeholder="e.g., Fund my next content series"
                />
                
                <div className="flex items-center">
                  <span className="mr-2">$</span>
                  <input
                    type="number"
                    value={tippingGoalAmount}
                    onChange={(e) => setTippingGoalAmount(e.target.value)}
                    className="w-full px-4 py-2 border border-text-secondary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Goal amount"
                    min="1"
                    step="1"
                  />
                </div>
              </div>
              
              <div className="flex space-x-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsEditing(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </div>
        ) : (
          <>
            <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-semibold">
                  {user?.farcaster?.username || user?.wallet?.address?.slice(0, 6) + '...' + user?.wallet?.address?.slice(-4)}
                </h2>
                <Button variant="outline" size="small" onClick={handleEditProfile}>
                  Edit Profile
                </Button>
              </div>
              
              {creator.bio && <p className="text-text-secondary mb-4">{creator.bio}</p>}
              
              {creator.tippingGoal && creator.tippingGoalAmount && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{creator.tippingGoal}</span>
                    <span>
                      ${creator.tippingGoalProgress || 0} / ${creator.tippingGoalAmount}
                    </span>
                  </div>
                  <ProgressBar 
                    value={Math.round(((creator.tippingGoalProgress || 0) / creator.tippingGoalAmount) * 100)} 
                    variant="green" 
                  />
                </div>
              )}
              
              <div className="text-sm text-text-secondary">
                <p>Wallet Address: {user?.wallet?.address}</p>
                <p>Joined: {new Date(creator.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="bg-surface rounded-lg shadow-card p-6">
              <h2 className="text-xl font-semibold mb-4">Recent Tips</h2>
              
              {tips.length === 0 ? (
                <p className="text-text-secondary">No tips received yet.</p>
              ) : (
                <div className="space-y-4">
                  {tips.map((tip) => (
                    <div key={tip.id} className="border-b border-text-secondary/10 pb-4 last:border-0">
                      <div className="flex justify-between">
                        <span>
                          From: {tip.sender?.farcasterId || tip.senderId}
                        </span>
                        <span className="font-semibold">${tip.amount} USDC</span>
                      </div>
                      <div className="text-sm text-text-secondary mt-1">
                        {new Date(tip.timestamp).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </AppShell>
  )
}

