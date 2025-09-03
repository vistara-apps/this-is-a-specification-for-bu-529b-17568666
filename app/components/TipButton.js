'use client';

import { useState } from 'react';
import { useWalletClient } from 'wagmi';
import { parseUnits } from 'viem';

// USDC contract address on Base
const USDC_CONTRACT_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';

export default function TipButton({ creatorAddress, onSuccess, variant = 'default' }) {
  const [amount, setAmount] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { data: walletClient } = useWalletClient();
  
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setAmount('');
  };
  
  const handleSendTip = async () => {
    if (!walletClient || !amount || !creatorAddress) return;
    
    try {
      setIsLoading(true);
      
      // This is a simplified example - in a real app, you would:
      // 1. Check for USDC allowance
      // 2. Request approval if needed
      // 3. Then transfer the tokens
      
      // Simulate a successful transaction for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsLoading(false);
      handleCloseModal();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Error sending tip:', error);
      setIsLoading(false);
    }
  };
  
  const buttonClass = variant === 'small' 
    ? 'btn btn-primary btn-small' 
    : 'btn btn-primary';
  
  return (
    <>
      <button 
        className={buttonClass}
        onClick={handleOpenModal}
      >
        Tip Creator
      </button>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold mb-4">Send a Tip</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Amount (USDC)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="0.00"
              />
            </div>
            
            <div className="text-sm text-textSecondary mb-4">
              A 0.5% fee will be applied (capped at $5).
            </div>
            
            <div className="flex justify-end gap-2">
              <button 
                className="btn bg-gray-200 hover:bg-gray-300 text-textPrimary"
                onClick={handleCloseModal}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleSendTip}
                disabled={isLoading || !amount}
              >
                {isLoading ? 'Processing...' : 'Send Tip'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

