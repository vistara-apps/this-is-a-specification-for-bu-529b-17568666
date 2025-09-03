'use client'

import { useState } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { Button } from '@/components/ui/Button'
import { TipModal } from './TipModal'

interface TipButtonProps {
  creatorId: string
  creatorWallet?: string
  size?: 'default' | 'small'
}

export function TipButton({ 
  creatorId, 
  creatorWallet, 
  size = 'default' 
}: TipButtonProps) {
  const { authenticated } = usePrivy()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleTipClick = () => {
    if (!authenticated) {
      // Handle unauthenticated state
      return
    }
    
    if (!creatorWallet) {
      console.error('Creator wallet address not found')
      return
    }
    
    setIsModalOpen(true)
  }

  return (
    <>
      <Button 
        onClick={handleTipClick} 
        size={size}
        disabled={!authenticated || !creatorWallet}
        className="w-full"
      >
        Send Tip
      </Button>
      
      {isModalOpen && (
        <TipModal
          creatorId={creatorId}
          creatorWallet={creatorWallet!}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  )
}

