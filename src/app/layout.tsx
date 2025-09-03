import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { PrivyProvider } from '@/components/providers/PrivyProvider'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Base Tipper - Tip creators on Base, effortlessly',
  description: 'A Base MiniApp allowing users to easily tip creators using USDC on the Base network, with optional tipping goals and recognition features.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <PrivyProvider>
          {children}
          <Toaster position="bottom-center" />
        </PrivyProvider>
      </body>
    </html>
  )
}

