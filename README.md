# Base Tipper

A Base MiniApp allowing users to easily tip creators using USDC on the Base network, with optional tipping goals and recognition features.

## Features

- **USDC Tipping**: Enables users to send tips in USDC directly to a creator's Base wallet address within the Base MiniApp frame.
- **Tipping Goals & Progress**: Creators can set specific tipping goals (e.g., 'Fund next content series') and display their progress towards that goal.
- **Tipped Creators Showcase**: Displays a list of recently tipped creators or top tippers on a creator's profile.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Authentication**: Privy for wallet connection and authentication
- **Blockchain**: Base network, USDC token
- **APIs**: Privy API, Base RPC, Airstack (optional), OpenAI (optional)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- A Privy account and API key
- Base network access

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/base-tipper.git
   cd base-tipper
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Create a `.env.local` file in the root directory with the following variables:
   ```
   NEXT_PUBLIC_PRIVY_APP_ID=your-privy-app-id
   NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
   # Optional
   NEXT_PUBLIC_AIRSTACK_API_KEY=your-airstack-api-key
   OPENAI_API_KEY=your-openai-api-key
   ```

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## API Documentation

### Privy API

Used for wallet connection and authentication. The app uses Privy to:
- Connect users' wallets
- Create embedded wallets for users without existing wallets
- Handle transactions securely

Documentation: [https://docs.privy.io/](https://docs.privy.io/)

### Base RPC

Used for interacting with the Base blockchain:
- Query balances
- Confirm transaction status
- Interact with smart contracts

Documentation: [https://docs.base.org/rpc](https://docs.base.org/rpc)

### Airstack API (Optional)

Used for fetching user profile data:
- Get Farcaster profile details
- Verify creator status
- Enrich user profiles with on-chain data

Documentation: [https://docs.airstack.xyz/](https://docs.airstack.xyz/)

### OpenAI API (Optional)

Used for AI-powered features:
- Help creators craft tipping messages
- Suggest tipping goals based on user engagement

Documentation: [https://platform.openai.com/docs/api-reference](https://platform.openai.com/docs/api-reference)

## Business Model

- **Transaction Fee**: 0.5% on each tip, capped at $5
- **Alternative Models**:
  - Subscription for advanced creator features (goals, analytics)
  - One-time purchase for feature unlocks
  - Tokenized rewards for tipping

## Data Model

### User
- farcasterId
- baseWalletAddress (optional)
- createdAt
- Relationships: has many TipsSent, has many TipsReceived

### CreatorProfile
- userId
- bio
- tippingGoal
- tippingGoalProgress
- createdAt
- Relationships: belongs to User

### Tip
- id
- senderId
- receiverId
- amount
- currency
- transactionHash
- timestamp
- Relationships: sent by User, received by User

## License

This project is licensed under the MIT License - see the LICENSE file for details.

