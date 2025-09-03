'use client'

import { CreatorProfile } from '@/types/creator'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { TipButton } from '@/components/tipping/TipButton'
import Link from 'next/link'

interface CreatorCardProps {
  creator: CreatorProfile
}

export function CreatorCard({ creator }: CreatorCardProps) {
  const hasGoal = !!creator.tippingGoal && !!creator.tippingGoalAmount
  const progress = hasGoal
    ? Math.round(((creator.tippingGoalProgress || 0) / creator.tippingGoalAmount!) * 100)
    : 0

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold">
            {creator.user.farcasterId || `Creator ${creator.id}`}
          </h3>
          {creator.bio && <p className="text-text-secondary mt-1">{creator.bio}</p>}
        </div>
        <Link
          href={`/creator/${creator.id}`}
          className="text-sm text-primary hover:underline"
        >
          View
        </Link>
      </div>

      {hasGoal && (
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span>{creator.tippingGoal}</span>
            <span>
              ${creator.tippingGoalProgress || 0} / ${creator.tippingGoalAmount}
            </span>
          </div>
          <ProgressBar value={progress} variant="green" />
        </div>
      )}

      <TipButton creatorId={creator.id} creatorWallet={creator.user.baseWalletAddress} />
    </div>
  )
}

