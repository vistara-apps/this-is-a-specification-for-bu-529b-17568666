'use client'

import { usePrivy } from '@privy-io/react-auth'
import { AppShell } from '@/components/layout/AppShell'
import { useEffect, useState } from 'react'
import { CreatorProfile, Tip } from '@/types/creator'
import { fetchCreator, fetchTips } from '@/lib/api'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { TipButton } from '@/components/tipping/TipButton'
import { useParams } from 'next/navigation'

export default function CreatorDetailPage() {
  const { ready, authenticated } = usePrivy()
  const params = useParams()
  const creatorId = params.id as string
  
  const [creator, setCreator] = useState<CreatorProfile | null>(null)
  const [tips, setTips] = useState<Tip[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadCreator() {
      try {
        setLoading(true)
        const creatorData = await fetchCreator(creatorId)
        setCreator(creatorData)
        
        if (creatorData) {
          const tipsData = await fetchTips(creatorData.id)
          setTips(tipsData)
        }
      } catch (error) {
        console.error('Failed to fetch creator:', error)
      } finally {
        setLoading(false)
      }
    }

    if (creatorId) {
      loadCreator()
    }
  }, [creatorId])

  const hasGoal = creator?.tippingGoal && creator?.tippingGoalAmount
  const progress = hasGoal
    ? Math.round(((creator.tippingGoalProgress || 0) / creator.tippingGoalAmount!) * 100)
    : 0

  if (!ready || loading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-pulse text-primary">Loading...</div>
        </div>
      </AppShell>
    )
  }

  if (!creator) {
    return (
      <AppShell>
        <div className="container max-w-screen-sm px-4 py-8">
          <div className="bg-surface p-6 rounded-lg shadow-card text-center">
            <h2 className="text-xl font-semibold mb-4">Creator Not Found</h2>
            <p className="text-text-secondary">
              The creator you're looking for doesn't exist or has been removed.
            </p>
          </div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="container max-w-screen-sm px-4 py-8">
        <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
          <h1 className="text-2xl font-bold mb-2">
            {creator.user.farcasterId || `Creator ${creator.id}`}
          </h1>
          
          {creator.bio && <p className="text-text-secondary mb-6">{creator.bio}</p>}
          
          {hasGoal && (
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-1">
                <span>{creator.tippingGoal}</span>
                <span>
                  ${creator.tippingGoalProgress || 0} / ${creator.tippingGoalAmount}
                </span>
              </div>
              <ProgressBar value={progress} variant="green" />
            </div>
          )}
          
          <TipButton 
            creatorId={creator.id} 
            creatorWallet={creator.user.baseWalletAddress} 
          />
        </div>
        
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Tips</h2>
          
          {tips.length === 0 ? (
            <p className="text-text-secondary">No tips received yet. Be the first to tip!</p>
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
      </div>
    </AppShell>
  )
}

