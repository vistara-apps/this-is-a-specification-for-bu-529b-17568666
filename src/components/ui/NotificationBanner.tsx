'use client'

import { cn } from '@/utils/cn'

interface NotificationBannerProps {
  variant: 'success' | 'info'
  title: string
  message: string
  className?: string
}

export function NotificationBanner({
  variant,
  title,
  message,
  className,
}: NotificationBannerProps) {
  return (
    <div
      className={cn(
        'p-4 rounded-md',
        {
          'bg-green-50 border border-green-200': variant === 'success',
          'bg-blue-50 border border-blue-200': variant === 'info',
        },
        className
      )}
    >
      <div
        className={cn('font-semibold mb-1', {
          'text-green-700': variant === 'success',
          'text-blue-700': variant === 'info',
        })}
      >
        {title}
      </div>
      <div
        className={cn('text-sm', {
          'text-green-600': variant === 'success',
          'text-blue-600': variant === 'info',
        })}
      >
        {message}
      </div>
    </div>
  )
}

