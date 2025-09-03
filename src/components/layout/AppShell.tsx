'use client'

import { ReactNode } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import Link from 'next/link'
import { cn } from '@/utils/cn'

interface AppShellProps {
  children: ReactNode
  className?: string
}

export function AppShell({ children, className }: AppShellProps) {
  const { authenticated, logout, user } = usePrivy()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-surface shadow-sm">
        <div className="container max-w-screen-sm px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-primary">
            Base Tipper
          </Link>
          <nav className="flex items-center gap-4">
            {authenticated && (
              <>
                <Link href="/profile" className="text-text-secondary hover:text-primary transition duration-base">
                  Profile
                </Link>
                <button
                  onClick={() => logout()}
                  className="text-text-secondary hover:text-primary transition duration-base"
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className={cn("flex-1", className)}>
        {children}
      </main>
      <footer className="bg-surface py-6 mt-auto">
        <div className="container max-w-screen-sm px-4 text-center text-text-secondary text-sm">
          <p>Base Tipper &copy; {new Date().getFullYear()}</p>
          <p className="mt-2">0.5% transaction fee on each tip, capped at $5</p>
        </div>
      </footer>
    </div>
  )
}

