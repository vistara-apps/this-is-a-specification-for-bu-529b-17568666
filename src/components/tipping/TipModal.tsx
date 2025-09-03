'use client'

import { useState } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { Button } from '@/components/ui/Button'
import { sendTip } from '@/lib/api'
import toast from 'react-hot-toast'
import { useSendTransaction } from '@/hooks/useSendTransaction'

interface TipModalProps {
  creatorId: string
  creatorWallet: string
  onClose: () => void
}

const PREDEFINED_AMOUNTS = [5, 10, 25, 50, 100]

export function TipModal({ creatorId, creatorWallet, onClose }: TipModalProps) {
  const { user } = usePrivy()
  const [amount, setAmount] = useState<number | ''>('')
  const [customAmount, setCustomAmount] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const { sendTransaction, isLoading: isTransactionLoading } = useSendTransaction()

  const handleAmountSelect = (value: number) => {
    setAmount(value)
    setCustomAmount(false)
  }

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === '') {
      setAmount('')
    } else {
      const numValue = parseFloat(value)
      if (!isNaN(numValue) && numValue > 0) {
        setAmount(numValue)
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount')
      return
    }
    
    if (!user?.wallet?.address) {
      toast.error('Wallet not connected')
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Send the transaction
      const txHash = await sendTransaction({
        to: creatorWallet,
        amount: amount.toString(),
      })
      
      if (!txHash) {
        throw new Error('Transaction failed')
      }
      
      // Record the tip in our system
      await sendTip(
        user.id,
        creatorId,
        typeof amount === 'number' ? amount : parseFloat(amount.toString()),
        txHash
      )
      
      toast.success('Tip sent successfully!')
      onClose()
    } catch (error) {
      console.error('Error sending tip:', error)
      toast.error('Failed to send tip. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-card max-w-md w-full p-6">
        <h2 className="text-xl font-semibold mb-4">Send a Tip</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-text-secondary mb-2">
              Select Amount (USDC)
            </label>
            
            <div className="grid grid-cols-3 gap-2 mb-4">
              {PREDEFINED_AMOUNTS.map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`py-2 px-4 rounded-md border transition duration-base ${
                    !customAmount && amount === value
                      ? 'bg-primary text-white border-primary'
                      : 'border-text-secondary/20 hover:bg-background'
                  }`}
                  onClick={() => handleAmountSelect(value)}
                >
                  ${value}
                </button>
              ))}
            </div>
            
            <div className="flex items-center mb-2">
              <input
                type="checkbox"
                id="customAmount"
                checked={customAmount}
                onChange={() => setCustomAmount(!customAmount)}
                className="mr-2"
              />
              <label htmlFor="customAmount">Custom amount</label>
            </div>
            
            {customAmount && (
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={handleCustomAmountChange}
                  placeholder="Enter amount"
                  className="w-full pl-8 pr-4 py-2 border border-text-secondary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  min="0.01"
                  step="0.01"
                  autoFocus
                />
              </div>
            )}
          </div>
          
          <div className="text-sm text-text-secondary mb-6">
            <p>Transaction fee: 0.5% (capped at $5)</p>
            {amount && typeof amount === 'number' && (
              <p className="mt-1">
                Fee amount: ${Math.min(amount * 0.005, 5).toFixed(2)}
              </p>
            )}
          </div>
          
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting || isTransactionLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!amount || isSubmitting || isTransactionLoading}
            >
              {isSubmitting || isTransactionLoading ? 'Processing...' : 'Send Tip'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

