# Base Tipper UI/UX Documentation

This document outlines the user interface and user experience design principles, components, and flows for the Base Tipper application.

## Design System

Base Tipper uses a consistent design system based on the following principles:

### Colors

```css
:root {
  --background: hsl(220 15% 95%);
  --accent: hsl(180 70% 50%);
  --primary: hsl(240 70% 60%);
  --surface: hsl(0 0% 100%);
  --text-primary: hsl(220 15% 20%);
  --text-secondary: hsl(220 15% 50%);
}
```

- **Background**: Light gray with a hint of blue for the app background
- **Accent**: Teal for highlighting and secondary actions
- **Primary**: Purple for primary actions and branding
- **Surface**: White for cards and content areas
- **Text Primary**: Dark gray for headings and important text
- **Text Secondary**: Medium gray for secondary text and labels

### Typography

```css
.text-display {
  @apply text-3xl font-bold;
}

.text-heading {
  @apply text-xl font-semibold;
}

.text-body {
  @apply text-base leading-relaxed;
}

.text-caption {
  @apply text-sm text-secondary;
}
```

- **Display**: Large, bold text for page titles
- **Heading**: Medium, semibold text for section headings
- **Body**: Regular text for content
- **Caption**: Small text for secondary information

### Spacing

```css
.spacing-xs {
  @apply p-1;
}

.spacing-sm {
  @apply p-2;
}

.spacing-md {
  @apply p-4;
}

.spacing-lg {
  @apply p-6;
}

.spacing-xl {
  @apply p-8;
}
```

- **XS**: 4px for minimal spacing
- **SM**: 8px for tight spacing
- **MD**: 16px for standard spacing
- **LG**: 24px for generous spacing
- **XL**: 32px for section spacing

### Shadows

```css
.shadow-card {
  @apply shadow-[0_4px_12px_hsla(220,15%,15%,0.1)];
}
```

- **Card Shadow**: Subtle shadow for cards and elevated elements

### Border Radius

```css
.radius-sm {
  @apply rounded-[4px];
}

.radius-md {
  @apply rounded-[8px];
}

.radius-lg {
  @apply rounded-[12px];
}

.radius-xl {
  @apply rounded-[16px];
}
```

- **SM**: 4px for small elements
- **MD**: 8px for buttons and inputs
- **LG**: 12px for cards
- **XL**: 16px for modals and large elements

## Components

### AppShell

The AppShell component provides the overall layout structure for the application, including:

- Header with navigation
- Main content area
- Footer with information

```jsx
<AppShell>
  <div className="container max-w-screen-sm px-4 py-8">
    {/* Page content */}
  </div>
</AppShell>
```

### Button

Buttons are used for actions and come in multiple variants and sizes:

```jsx
<Button>Default Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="outline">Outline Button</Button>
<Button size="small">Small Button</Button>
```

### CreatorCard

The CreatorCard displays creator information, tipping goals, and a tip button:

```jsx
<CreatorCard creator={creator} />
```

### ProgressBar

The ProgressBar visualizes progress towards goals:

```jsx
<ProgressBar value={75} variant="green" />
```

### TipButton and TipModal

The TipButton opens a modal for sending tips:

```jsx
<TipButton creatorId="123" creatorWallet="0x..." />
```

### NotificationBanner

The NotificationBanner displays important messages to users:

```jsx
<NotificationBanner
  variant="success"
  title="Tip Sent!"
  message="Your tip has been successfully sent to the creator."
/>
```

## User Flows

### Authentication Flow

1. **Initial State**:
   - User arrives at the home page
   - "Connect Wallet" button is displayed

2. **Connection**:
   - User clicks "Connect Wallet"
   - Privy modal opens with connection options
   - User selects connection method

3. **Post-Authentication**:
   - User is authenticated
   - Profile and creator list are displayed
   - Navigation options expand

### Tipping Flow

1. **Creator Discovery**:
   - User browses creator list on home page
   - User clicks on a creator to view details

2. **Tip Initiation**:
   - User clicks "Send Tip" button
   - Tip modal opens

3. **Amount Selection**:
   - User selects predefined amount or enters custom amount
   - Fee is displayed

4. **Confirmation**:
   - User confirms the tip
   - Wallet confirmation is requested
   - Loading state is shown during transaction

5. **Completion**:
   - Success message is displayed
   - Creator's goal progress updates
   - Tip appears in recent tips list

### Creator Profile Management Flow

1. **Profile Creation**:
   - User navigates to profile page
   - User fills in profile information
   - User sets optional tipping goal

2. **Profile Editing**:
   - User clicks "Edit Profile" button
   - Form is displayed with current values
   - User makes changes and saves

3. **Goal Management**:
   - User sets or updates tipping goal
   - Goal progress is displayed
   - Completed goals can be replaced with new goals

## Responsive Design

The application is designed to be responsive across different device sizes:

### Mobile (< 640px)

- Single column layout
- Full-width cards
- Stacked navigation
- Simplified UI elements

### Tablet (640px - 1024px)

- Container with max-width
- Optimized card sizes
- Horizontal navigation
- Standard UI elements

### Desktop (> 1024px)

- Container with max-width
- Optimized for reading and interaction
- Full navigation
- Enhanced UI elements

## Accessibility

The application follows accessibility best practices:

1. **Keyboard Navigation**:
   - All interactive elements are focusable
   - Logical tab order
   - Focus styles for keyboard users

2. **Screen Readers**:
   - Semantic HTML
   - ARIA labels where needed
   - Alternative text for images

3. **Color Contrast**:
   - Text meets WCAG AA contrast requirements
   - Non-text elements have sufficient contrast
   - Color is not the only means of conveying information

4. **Responsive Text**:
   - Text scales with device size
   - Minimum font size for readability
   - Line heights optimized for readability

## Animation and Transitions

The application uses subtle animations and transitions:

```css
.transition-base {
  @apply transition-all duration-base ease-out;
}

.transition-fast {
  @apply transition-all duration-fast ease-out;
}

.transition-slow {
  @apply transition-all duration-slow ease-out;
}
```

- **Hover Effects**: Subtle scale or color changes
- **Page Transitions**: Fade in/out
- **Modal Transitions**: Fade and scale
- **Button States**: Color and shadow changes

## Loading States

The application provides feedback during loading:

1. **Skeleton Loaders**:
   - Used for content that is being fetched
   - Maintains layout structure
   - Animates to indicate loading

2. **Button Loading States**:
   - Disabled state with loading indicator
   - Prevents multiple submissions

3. **Page Loading**:
   - Initial loading indicator
   - Progressive content loading

## Error States

The application handles errors gracefully:

1. **Form Validation**:
   - Inline error messages
   - Field highlighting
   - Helpful error text

2. **Transaction Errors**:
   - Clear error messages
   - Retry options
   - Alternative actions

3. **Network Errors**:
   - Offline detection
   - Retry mechanisms
   - Cached content when possible

## Feedback and Notifications

The application provides feedback to users:

1. **Toast Notifications**:
   - Success messages
   - Error alerts
   - Information updates

2. **In-line Feedback**:
   - Form validation
   - Input formatting
   - Real-time updates

3. **Progress Indicators**:
   - Transaction progress
   - Goal progress
   - Loading progress

## User Testing Insights

Based on user testing, the following UX improvements were implemented:

1. **Simplified Tipping Process**:
   - Reduced steps from 5 to 3
   - Added predefined amounts
   - Improved confirmation messaging

2. **Enhanced Creator Profiles**:
   - More prominent tipping goals
   - Visual progress indicators
   - Recent tips display

3. **Improved Navigation**:
   - Clearer navigation labels
   - Consistent back buttons
   - Breadcrumb navigation for deeper pages

