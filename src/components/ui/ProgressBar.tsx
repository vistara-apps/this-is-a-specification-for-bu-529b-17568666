'use client'

import { cn } from '@/utils/cn'

interface ProgressBarProps {
  value: number
  variant?: 'green' | 'blue'
  className?: string
}

export function ProgressBar({ 
  value, 
  variant = 'green', 
  className 
}: ProgressBarProps) {
  // Ensure value is between 0 and 100
  const clampedValue = Math.max(0, Math.min(100, value))
  
  return (
    <div className={cn("w-full h-2 bg-background rounded-full overflow-hidden", className)}>
      <div 
        className={cn("h-full transition-all duration-slow ease-out", {
          "bg-green-500": variant === 'green',
          "bg-primary": variant === 'blue',
        })}
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  )
}

