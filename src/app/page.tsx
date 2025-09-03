'use client'

import { usePrivy } from '@privy-io/react-auth'
import { AppShell } from '@/components/layout/AppShell'
import { LoginButton } from '@/components/auth/LoginButton'
import { CreatorsList } from '@/components/creators/CreatorsList'
import { useEffect, useState } from 'react'
import { CreatorProfile } from '@/types/creator'
import { fetchCreators } from '@/lib/api'

export default function Home() {
  const { ready, authenticated } = usePrivy()
  const [creators, setCreators] = useState<CreatorProfile[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadCreators() {
      try {
        const data = await fetchCreators()
        setCreators(data)
      } catch (error) {
        console.error('Failed to fetch creators:', error)
      } finally {
        setLoading(false)
      }
    }

    if (authenticated) {
      loadCreators()
    } else {
      setLoading(false)
    }
  }, [authenticated])

  if (!ready) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-pulse text-primary">Loading...</div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="container max-w-screen-sm px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Base Tipper</h1>
        <p className="text-text-secondary mb-8">
          Support your favorite creators with USDC tips on Base.
        </p>

        {!authenticated ? (
          <div className="bg-surface p-6 rounded-lg shadow-card text-center">
            <h2 className="text-xl font-semibold mb-4">Get Started</h2>
            <p className="mb-6">Connect your wallet to start tipping creators on Base.</p>
            <LoginButton />
          </div>
        ) : (
          <CreatorsList creators={creators} loading={loading} />
        )}
      </div>
    </AppShell>
  )
}

