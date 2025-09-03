'use client'

import { useState } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { ethers } from 'ethers'

interface SendTransactionParams {
  to: string
  amount: string
}

export function useSendTransaction() {
  const { user, sendTransaction: privySendTransaction } = usePrivy()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const sendTransaction = async ({ to, amount }: SendTransactionParams): Promise<string | null> => {
    if (!user?.wallet?.address) {
      setError(new Error('Wallet not connected'))
      return null
    }

    setIsLoading(true)
    setError(null)

    try {
      // Convert amount to wei (assuming USDC with 6 decimals)
      const amountInWei = ethers.parseUnits(amount, 6)
      
      // In a real app, this would be the USDC contract address on Base
      const usdcContractAddress = '0xd9aAEc86B65D86f6A7B5B1b0c42FFA531710b6CA' // Base USDC
      
      // ERC20 transfer function signature
      const data = '0xa9059cbb' + 
        to.slice(2).padStart(64, '0') + 
        amountInWei.toString(16).padStart(64, '0')
      
      // Send the transaction using Privy
      const txHash = await privySendTransaction({
        to: usdcContractAddress,
        data,
      })
      
      return txHash
    } catch (err) {
      console.error('Transaction error:', err)
      setError(err instanceof Error ? err : new Error('Transaction failed'))
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return {
    sendTransaction,
    isLoading,
    error,
  }
}

