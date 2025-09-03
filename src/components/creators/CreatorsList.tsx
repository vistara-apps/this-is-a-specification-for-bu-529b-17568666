'use client'

import { CreatorProfile } from '@/types/creator'
import { CreatorCard } from './CreatorCard'
import Link from 'next/link'

interface CreatorsListProps {
  creators: CreatorProfile[]
  loading: boolean
}

export function CreatorsList({ creators, loading }: CreatorsListProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-surface rounded-lg shadow-card p-6 animate-pulse">
            <div className="h-6 bg-background rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-background rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-background rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-background rounded w-full"></div>
          </div>
        ))}
      </div>
    )
  }

  if (creators.length === 0) {
    return (
      <div className="bg-surface rounded-lg shadow-card p-6 text-center">
        <h2 className="text-xl font-semibold mb-2">No Creators Found</h2>
        <p className="text-text-secondary mb-4">
          Be the first to set up your creator profile!
        </p>
        <Link 
          href="/profile" 
          className="inline-block bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition duration-base"
        >
          Create Profile
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Creators</h2>
      <div className="space-y-4">
        {creators.map((creator) => (
          <CreatorCard key={creator.id} creator={creator} />
        ))}
      </div>
    </div>
  )
}

