'use client'

import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'default' | 'small'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 disabled:pointer-events-none',
          {
            'bg-primary text-white hover:bg-primary/90': variant === 'primary',
            'bg-accent text-text-primary hover:bg-accent/90': variant === 'secondary',
            'border border-text-secondary/20 hover:bg-background': variant === 'outline',
            'h-10 px-4 py-2': size === 'default',
            'h-8 px-3 py-1 text-sm': size === 'small',
          },
          className
        )}
        {...props}
      />
    )
  }
)

