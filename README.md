# Base Tipper

A Base MiniApp allowing users to easily tip creators using USDC on the Base network, with optional tipping goals and recognition features.

## Features

- USDC Tipping: Send tips directly to creators' Base wallet addresses
- Tipping Goals & Progress: View creators' funding goals and progress
- Tipped Creators Showcase: See featured creators and their goals

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.local.example` to `.env.local` and fill in the required values
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Technology Stack

- Next.js 15
- React 18
- Tailwind CSS
- OnchainKit for Base integration
- Wagmi/Viem for wallet connections and transactions

## Business Model

- 0.5% transaction fee on each tip, capped at $5
- Simple to implement and scales with usage

