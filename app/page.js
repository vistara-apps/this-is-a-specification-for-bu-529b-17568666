'use client';

import { useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import CreatorCard from './components/CreatorCard';
import TipButton from './components/TipButton';
import AppShell from './components/AppShell';

// Sample creator data
const creators = [
  {
    id: '1',
    name: 'Alex Rivera',
    walletAddress: '0x1234567890abcdef1234567890abcdef12345678',
    bio: 'Digital artist and NFT creator',
    tippingGoal: 'New drawing tablet',
    tippingGoalAmount: 500,
    tippingGoalProgress: 320,
  },
  {
    id: '2',
    name: 'Jamie Chen',
    walletAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    bio: 'Web3 developer and educator',
    tippingGoal: 'Create free coding tutorials',
    tippingGoalAmount: 1000,
    tippingGoalProgress: 750,
  },
];

export default function Home() {
  const { setFrameReady } = useMiniKit();
  
  useEffect(() => {
    // Set frame ready for MiniKit
    setFrameReady();
  }, [setFrameReady]);

  return (
    <AppShell>
      <div className="container py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Base Tipper</h1>
          <p className="text-textSecondary">Tip creators on Base, effortlessly.</p>
          <div className="mt-4">
            <ConnectWallet />
          </div>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Featured Creators</h2>
          {creators.map((creator) => (
            <CreatorCard 
              key={creator.id} 
              creator={creator} 
            />
          ))}
        </div>
      </div>
    </AppShell>
  );
}

