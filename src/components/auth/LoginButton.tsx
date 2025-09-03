'use client'

import { usePrivy } from '@privy-io/react-auth'
import { Button } from '@/components/ui/Button'

export function LoginButton() {
  const { login } = usePrivy()

  return (
    <Button onClick={login} className="w-full">
      Connect Wallet
    </Button>
  )
}

