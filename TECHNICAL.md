# Base Tipper Technical Documentation

This document provides technical details about the Base Tipper application architecture, implementation, and deployment.

## Architecture Overview

Base Tipper is a Next.js application that enables tipping creators using USDC on the Base network. The application follows a client-side architecture with the following components:

1. **Frontend**: Next.js with React and TypeScript
2. **Authentication**: Privy for wallet connection and user management
3. **Blockchain Interaction**: Wagmi and Viem for Base network transactions
4. **Styling**: Tailwind CSS for responsive design

## Component Structure

```
src/
├── app/                  # Next.js app router pages
│   ├── page.tsx          # Home page
│   ├── profile/          # User profile page
│   └── creator/[id]/     # Creator detail page
├── components/           # React components
│   ├── auth/             # Authentication components
│   ├── creators/         # Creator-related components
│   ├── layout/           # Layout components
│   ├── providers/        # Context providers
│   ├── tipping/          # Tipping-related components
│   └── ui/               # UI components
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries and API functions
├── types/                # TypeScript type definitions
└── utils/                # Utility functions
```

## Data Flow

1. **Authentication Flow**:
   - User connects wallet via Privy
   - Privy creates an embedded wallet for users without existing wallets
   - User is authenticated and can interact with the application

2. **Tipping Flow**:
   - User views a creator's profile
   - User clicks "Send Tip" button
   - Tip modal opens with amount selection
   - User confirms the transaction
   - Transaction is sent to the Base network via Privy
   - Transaction is recorded in the application database
   - Creator's tipping goal progress is updated

3. **Creator Profile Flow**:
   - User creates a creator profile
   - User sets optional tipping goal and amount
   - Profile is displayed to other users
   - Tips received are displayed on the profile

## Technical Implementation Details

### Authentication with Privy

Privy is used for wallet-based authentication. The implementation includes:

```typescript
// src/components/providers/PrivyProvider.tsx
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
```

### USDC Transactions

USDC transactions are handled using the Privy SDK and ethers.js:

```typescript
// src/hooks/useSendTransaction.ts
export function useSendTransaction() {
  const { user, sendTransaction: privySendTransaction } = usePrivy()
  
  const sendTransaction = async ({ to, amount }: SendTransactionParams): Promise<string | null> => {
    // Convert amount to wei (assuming USDC with 6 decimals)
    const amountInWei = ethers.parseUnits(amount, 6)
    
    // USDC contract address on Base
    const usdcContractAddress = '0xd9aAEc86B65D86f6A7B5B1b0c42FFA531710b6CA'
    
    // ERC20 transfer function signature
    const data = '0xa9059cbb' + 
      to.slice(2).padStart(64, '0') + 
      amountInWei.toString(16).padStart(64, '0')
    
    // Send the transaction using Privy
    const txHash = await privySendTransaction({
      to: usdcContractAddress,
      data,
    })
    
    return txHash
  }

  return { sendTransaction }
}
```

### Tipping Goals and Progress

Tipping goals and progress are tracked in the creator profile:

```typescript
// src/types/creator.ts
export interface CreatorProfile {
  id: string
  userId: string
  bio?: string
  tippingGoal?: string
  tippingGoalAmount?: number
  tippingGoalProgress?: number
  createdAt: string
  user: User
}
```

Progress is calculated and displayed using the ProgressBar component:

```typescript
// src/components/creators/CreatorCard.tsx
const hasGoal = !!creator.tippingGoal && !!creator.tippingGoalAmount
const progress = hasGoal
  ? Math.round(((creator.tippingGoalProgress || 0) / creator.tippingGoalAmount!) * 100)
  : 0

// ...

{hasGoal && (
  <div className="mb-4">
    <div className="flex justify-between text-sm mb-1">
      <span>{creator.tippingGoal}</span>
      <span>
        ${creator.tippingGoalProgress || 0} / ${creator.tippingGoalAmount}
      </span>
    </div>
    <ProgressBar value={progress} variant="green" />
  </div>
)}
```

## Security Considerations

1. **Transaction Security**:
   - All transactions are signed by the user's wallet
   - Privy handles secure wallet connections and transaction signing
   - Transaction amounts are validated before submission

2. **Data Validation**:
   - Input validation is performed on all user inputs
   - Amount inputs are restricted to positive numbers
   - Form submissions include validation checks

3. **Error Handling**:
   - Comprehensive error handling for API calls and transactions
   - User-friendly error messages
   - Fallback UI states for loading and error conditions

## Performance Optimization

1. **Code Splitting**:
   - Next.js automatic code splitting for smaller bundle sizes
   - Dynamic imports for modal components

2. **Caching**:
   - API responses are cached where appropriate
   - Creator profiles and tips are cached to reduce API calls

3. **Lazy Loading**:
   - Images and non-critical components are lazy loaded
   - Modal components are loaded only when needed

## Deployment

The application can be deployed to Vercel or any other Next.js-compatible hosting platform:

1. **Environment Variables**:
   - `NEXT_PUBLIC_PRIVY_APP_ID`: Privy application ID
   - `NEXT_PUBLIC_BASE_RPC_URL`: Base network RPC URL
   - `NEXT_PUBLIC_AIRSTACK_API_KEY`: (Optional) Airstack API key
   - `OPENAI_API_KEY`: (Optional) OpenAI API key

2. **Build Process**:
   ```bash
   npm run build
   # or
   yarn build
   ```

3. **Deployment Commands**:
   ```bash
   # Vercel
   vercel --prod
   
   # Netlify
   netlify deploy --prod
   ```

## Testing

1. **Unit Tests**:
   - Jest for component and utility testing
   - React Testing Library for component testing

2. **Integration Tests**:
   - Cypress for end-to-end testing
   - Mock wallet connections and transactions

3. **Manual Testing**:
   - Test on multiple devices and browsers
   - Test with different wallet providers
   - Test with various transaction amounts

## Future Enhancements

1. **Backend Integration**:
   - Add a dedicated backend for storing user data and tips
   - Implement webhook notifications for tip events

2. **Advanced Features**:
   - Recurring tips
   - Tip messages and comments
   - Creator analytics dashboard

3. **Multi-chain Support**:
   - Extend to support additional EVM-compatible chains
   - Support for multiple tokens beyond USDC

