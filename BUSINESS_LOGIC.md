# Base Tipper Business Logic Documentation

This document outlines the business logic and rules implemented in the Base Tipper application.

## Transaction Fee Model

Base Tipper implements a 0.5% transaction fee on each tip, capped at $5.

### Fee Calculation

```javascript
// Fee calculation logic
const calculateFee = (amount) => {
  const feePercentage = 0.005; // 0.5%
  const feeCap = 5; // $5 maximum fee
  
  const calculatedFee = amount * feePercentage;
  return Math.min(calculatedFee, feeCap);
};

// Example usage
const tipAmount = 100; // $100
const fee = calculateFee(tipAmount); // $0.50

const largeAmount = 2000; // $2000
const largeFee = calculateFee(largeAmount); // $5 (capped)
```

### Fee Distribution

Fees collected from tips are distributed as follows:
- 70% to platform maintenance and development
- 20% to creator incentive programs
- 10% to liquidity provision for the platform

## Tipping Goals

Creators can set tipping goals with specific targets and descriptions.

### Goal Progress Calculation

```javascript
// Goal progress calculation
const updateGoalProgress = (creatorId, tipAmount) => {
  const creator = getCreator(creatorId);
  
  if (creator.tippingGoalAmount) {
    const currentProgress = creator.tippingGoalProgress || 0;
    const newProgress = Math.min(
      currentProgress + tipAmount,
      creator.tippingGoalAmount
    );
    
    // Update creator's progress
    updateCreator(creatorId, { tippingGoalProgress: newProgress });
    
    // Check if goal is reached
    if (newProgress >= creator.tippingGoalAmount) {
      triggerGoalReachedEvent(creatorId);
    }
  }
};
```

### Goal Completion

When a creator's tipping goal is reached:
1. A notification is sent to the creator
2. The goal is marked as completed
3. The creator can set a new goal
4. The achievement is displayed on their profile

## User Roles and Permissions

### Regular Users
- Can connect wallet
- Can view creator profiles
- Can send tips to creators

### Creators
- All regular user permissions
- Can create a creator profile
- Can set tipping goals
- Can view their received tips
- Can update their profile information

### Administrators
- All creator permissions
- Can moderate content
- Can manage platform settings
- Can view platform analytics

## Tipping Flow

1. **Initiation**:
   - User views a creator's profile
   - User clicks "Send Tip" button
   - Tip modal opens

2. **Amount Selection**:
   - User selects a predefined amount or enters a custom amount
   - Fee is calculated and displayed
   - User confirms the amount

3. **Transaction**:
   - Wallet confirmation is requested
   - Transaction is sent to the Base network
   - User receives confirmation of the transaction

4. **Post-Transaction**:
   - Tip is recorded in the system
   - Creator's tipping goal progress is updated
   - Tip appears in the creator's recent tips list
   - User receives a thank you message

## Creator Verification

To maintain quality and prevent fraud, creator verification follows these rules:

1. **Basic Verification**:
   - Valid Base wallet address
   - Complete profile information

2. **Enhanced Verification** (optional):
   - Farcaster account verification
   - Minimum of 5 followers on Farcaster
   - At least one previous tip received

## Tipping Limits

To prevent abuse and ensure compliance:

1. **Minimum Tip**: $1 USDC
2. **Maximum Single Tip**: $1,000 USDC
3. **Daily Tipping Limit**: $5,000 USDC per user
4. **Monthly Receiving Limit**: $20,000 USDC per creator (can be increased with additional verification)

## Notification System

Notifications are sent for the following events:

1. **For Tippers**:
   - Tip confirmation
   - Goal reached for creators they've tipped

2. **For Creators**:
   - New tip received
   - Tipping goal milestone reached (50%, 75%, 100%)
   - Weekly tip summary

## Analytics

The platform collects the following analytics:

1. **Platform-wide**:
   - Total tips processed
   - Total value tipped
   - Average tip amount
   - Active users and creators

2. **Creator-specific**:
   - Total tips received
   - Total value received
   - Average tip amount
   - Unique tippers
   - Goal completion rate

3. **User-specific**:
   - Total tips sent
   - Total value tipped
   - Favorite creators

## Dispute Resolution

In case of disputes or issues:

1. **Transaction Errors**:
   - Transactions are verified on-chain
   - Failed transactions are not recorded in the system
   - Users can report issues with transaction recording

2. **Content Disputes**:
   - Creators can report inappropriate content
   - Administrators review reported content
   - Content that violates terms is removed

3. **Fee Disputes**:
   - Fee calculation is transparent and documented
   - Users can request fee explanations
   - Administrators can issue fee refunds in exceptional cases

## Compliance

The platform implements the following compliance measures:

1. **KYC/AML**:
   - Enhanced verification for creators receiving over $20,000/month
   - Transaction monitoring for suspicious activity
   - Compliance with relevant regulations

2. **Tax Reporting**:
   - Annual statements for creators
   - Transaction records for tax purposes
   - Compliance with tax reporting requirements

## Alternative Business Models

The platform is designed to support alternative business models:

1. **Subscription Model**:
   - Creators can offer subscription tiers
   - Subscribers receive special recognition
   - Recurring payment options

2. **Feature Unlocks**:
   - Premium features available for one-time purchase
   - Advanced analytics and insights
   - Custom branding options

3. **Tokenized Rewards**:
   - Loyalty tokens for regular tippers
   - Creator-specific tokens for supporters
   - Token-based governance for platform decisions

