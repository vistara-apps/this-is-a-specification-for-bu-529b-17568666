'use client';

import { Identity } from '@coinbase/onchainkit/identity';
import { Wallet } from '@coinbase/onchainkit/wallet';

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-surface shadow-sm">
        <div className="container py-4 flex justify-between items-center">
          <div className="font-bold text-primary text-xl">Base Tipper</div>
          <Wallet>
            {({ address }) => (
              address ? (
                <div className="flex items-center gap-2">
                  <Identity address={address} />
                </div>
              ) : null
            )}
          </Wallet>
        </div>
      </header>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-surface py-4 border-t border-gray-200">
        <div className="container text-center text-textSecondary text-sm">
          © {new Date().getFullYear()} Base Tipper • 0.5% fee capped at $5
        </div>
      </footer>
    </div>
  );
}

