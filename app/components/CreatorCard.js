'use client';

import { useState } from 'react';
import TipButton from './TipButton';
import ProgressBar from './ProgressBar';
import NotificationBanner from './NotificationBanner';

export default function CreatorCard({ creator }) {
  const [showSuccess, setShowSuccess] = useState(false);
  
  const handleTipSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };
  
  const progressPercentage = Math.min(
    Math.round((creator.tippingGoalProgress / creator.tippingGoalAmount) * 100),
    100
  );
  
  return (
    <div className="card">
      {showSuccess && (
        <NotificationBanner 
          variant="success"
          message="Tip sent successfully! Thank you for supporting this creator."
          onClose={() => setShowSuccess(false)}
        />
      )}
      
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
          {creator.name.charAt(0)}
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold">{creator.name}</h3>
          <p className="text-textSecondary text-sm">{creator.bio}</p>
          
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{creator.tippingGoal}</span>
              <span>{creator.tippingGoalProgress} / {creator.tippingGoalAmount} USDC</span>
            </div>
            <ProgressBar percentage={progressPercentage} variant="green" />
          </div>
          
          <div className="mt-4 flex justify-end">
            <TipButton 
              creatorAddress={creator.walletAddress} 
              onSuccess={handleTipSuccess}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

