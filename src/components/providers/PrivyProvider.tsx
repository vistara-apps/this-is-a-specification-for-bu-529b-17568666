'use client'

import { PrivyProvider as PrivyProviderBase } from '@privy-io/react-auth'
import { PrivyWagmiConnector } from '@privy-io/wagmi-connector'
import { createConfig, configureChains, WagmiConfig } from 'wagmi'
import { base } from 'wagmi/chains'
import { publicProvider } from 'wagmi/providers/public'
import { ReactNode } from 'react'

const { chains, publicClient, webSocketPublicClient } = configureChains(
  [base],
  [publicProvider()]
)

const config = createConfig({
  autoConnect: true,
  publicClient,
  webSocketPublicClient,
})

export function PrivyProvider({ children }: { children: ReactNode }) {
  return (
    <WagmiConfig config={config}>
      <PrivyProviderBase
        appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || ''}
        config={{
          loginMethods: ['email', 'wallet'],
          appearance: {
            theme: 'light',
            accentColor: 'hsl(240 70% 60%)',
            logo: '/logo.png',
          },
          embeddedWallets: {
            createOnLogin: 'users-without-wallets',
            noPromptOnSignature: true,
          },
        }}
      >
        <PrivyWagmiConnector wagmiChainsConfig={{ chains }}>
          {children}
        </PrivyWagmiConnector>
      </PrivyProviderBase>
    </WagmiConfig>
  )
}

