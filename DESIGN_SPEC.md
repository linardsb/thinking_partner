# Thinking Partner - Design Specification

## Project Overview
A Next.js 14 app that provides an AI-powered thinking partner for users to work through problems and ideas through structured conversation.

---

## Design System

### Color Palette

**Base Colors:**
- Background Primary: `#FFFFFF`
- Background Secondary: `#FAFAFA`
- Background Tertiary: `#F9FAFB`
- Text Primary: `#2A3439`
- Text Secondary: `#6B7280`
- Border Light: `#E5E7EB`
- Border Medium: `#D1D5DB`

**Accent Color: Teal**
- Primary: `#0D9488` (buttons, links, active states)
- Hover: `#0f766e`
- Light: `#99F6E4` (backgrounds, highlights)
- Extra Light: `#F0FDFA` (subtle backgrounds)

**Status Colors:**
- Success: `#059669` (emerald)
- Error: `#EF4444` (red)
- Warning: `#D97706` (amber)
- Info: `#4F46E5` (indigo)

### Typography

**Font Families:**
```css
--font-body: 'Baskerville', 'Georgia', serif;
--font-heading: 'Raleway', 'Helvetica', sans-serif;
```

**Font Sizes:**
- H1: 32px, Raleway, weight 300
- H2: 28px, Raleway, weight 300
- H3: 24px, Raleway, weight 300
- H4: 20px, Raleway, weight 400
- Body: 16px, Baskerville, weight 300
- Small: 14px, Baskerville, weight 300
- Tiny: 12px, Raleway, weight 400

**Line Heights:**
- Headers: 1.2
- Body: 1.5
- Small: 1.4

### Spacing System (8px Grid)

```css
--space-xs: 8px;
--space-sm: 16px;
--space-md: 24px;
--space-lg: 32px;
--space-xl: 48px;
--space-2xl: 64px;
```

**Application:**
- Component padding: 16px or 24px
- Between elements: 16px or 24px
- Between sections: 32px or 48px
- Page margins: 48px desktop, 16px mobile

### Shadows

```css
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 6px 12px rgba(0, 0, 0, 0.15);
```

### Border Radius

```css
--radius-sm: 6px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
```

---

## Component Specifications

### Buttons

**Primary Button:**
```
Background: #0D9488
Text: #FFFFFF
Font: Raleway, 16px, weight 500
Padding: 12px 24px
Border radius: 6px
Min width: 100px

Hover:
  Background: #0f766e
  Shadow: 0 4px 6px rgba(0, 0, 0, 0.1)

Disabled:
  Background: #F3F4F6
  Text: #9CA3AF
  Cursor: not-allowed
```

**Secondary Button:**
```
Background: transparent
Border: 1px solid #D1D5DB
Text: #2A3439
Font: Raleway, 16px, weight 500
Padding: 12px 24px
Border radius: 6px

Hover:
  Background: #E5E7EB
```

**Ghost Button:**
```
Background: transparent
Text: #0D9488
Font: Raleway, 16px, weight 500
Padding: 12px 24px

Hover:
  Background: #F0FDFA
```

### Input Fields

**Text Input:**
```
Height: 44px
Padding: 12px 16px
Border: 1px solid #D1D5DB
Border radius: 6px
Font: Baskerville, 16px, #2A3439
Background: #FFFFFF

Focus:
  Border: 1px solid #0D9488
  Outline: 2px solid #F0FDFA

Error:
  Border: 1px solid #EF4444

Disabled:
  Background: #F9FAFB
  Cursor: not-allowed
```

**Label:**
```
Font: Raleway, 14px, weight 500
Color: #2A3439
Margin bottom: 8px
Display: block
```

**Error Message:**
```
Font: Raleway, 14px, weight 400
Color: #EF4444
Margin top: 8px
```

### Cards

**Standard Card:**
```
Background: #FFFFFF
Border: 1px solid #E5E7EB
Border radius: 8px
Padding: 24px
Margin bottom: 24px

Hover (interactive cards):
  Border: 1px solid #0D9488
  Shadow: 0 4px 6px rgba(0, 0, 0, 0.1)
  Cursor: pointer
```

**Session Card:**
```
Same as standard card
Additional:
  Title: H4, margin-bottom 8px
  Subtitle: 14px, color #6B7280, margin-bottom 16px
  Status badge: Small pill, 8px padding horizontal, 4px vertical
```

### Navigation

**Header:**
```
Height: 64px
Background: #FFFFFF
Border bottom: 1px solid #E5E7EB
Padding: 0 48px (desktop), 0 16px (mobile)
Display: flex, align-items center, justify-content space-between

Logo:
  Font: Raleway, 20px, weight 400
  Color: #2A3439

Links:
  Font: Raleway, 16px, weight 400
  Color: #6B7280
  Gap: 24px

  Hover:
    Color: #0D9488
```

### Chat Interface

**Message Bubble (User):**
```
Background: #0D9488
Color: #FFFFFF
Padding: 12px 16px
Border radius: 12px 12px 0 12px
Max width: 70%
Margin left: auto
Font: Baskerville, 16px, weight 300
Line height: 1.5
```

**Message Bubble (Assistant):**
```
Background: #F9FAFB
Color: #2A3439
Padding: 12px 16px
Border radius: 12px 12px 12px 0
Max width: 70%
Margin right: auto
Font: Baskerville, 16px, weight 300
Line height: 1.5
```

**Chat Input:**
```
Min height: 80px
Padding: 16px
Border: 1px solid #D1D5DB
Border radius: 8px
Font: Baskerville, 16px
Resize: vertical

Container:
  Position: sticky or fixed at bottom
  Background: #FFFFFF
  Padding: 16px
  Border top: 1px solid #E5E7EB
```

### Loading States

**Spinner:**
```
Size: 24px
Border: 3px solid #F3F4F6
Border top: 3px solid #0D9488
Border radius: 50%
Animation: spin 1s linear infinite
```

**Skeleton:**
```
Background: linear-gradient(90deg, #F3F4F6 0%, #E5E7EB 50%, #F3F4F6 100%)
Border radius: 6px
Animation: shimmer 2s infinite
```

---

## Page Layouts

### 1. Landing Page (/)

**Hero Section:**
```
Layout:
  - Centered content, max-width 800px
  - Padding: 64px horizontal (desktop), 24px (mobile)
  - Margin top: 64px

Title (H1):
  - "Your AI Thinking Partner"
  - Center aligned
  - Margin bottom: 24px

Subtitle (Body):
  - "Work through problems and ideas with an intelligent partner"
  - Center aligned
  - Color: #6B7280
  - Margin bottom: 48px

CTA Button:
  - Primary button
  - "Get Started"
  - Center aligned
  - Width: 200px
```

**Features Section:**
```
Layout:
  - 3 columns (desktop), 1 column (mobile)
  - Gap: 32px
  - Max width: 1200px
  - Margin: 64px auto
  - Padding: 0 48px (desktop), 0 24px (mobile)

Feature Card:
  - Icon at top (32px)
  - H3 title, margin-top 16px
  - Body text, margin-top 8px
  - No border, no shadow
  - Text center aligned
```

### 2. Sign In Page (/auth/signin)

**Layout:**
```
Centered container:
  - Max width: 400px
  - Margin: 96px auto
  - Padding: 48px
  - Background: #FFFFFF
  - Border: 1px solid #E5E7EB
  - Border radius: 12px

Title (H2):
  - "Sign in to Thinking Partner"
  - Center aligned
  - Margin bottom: 32px

Form:
  - Email input
  - Submit button (full width)
  - Spacing between: 24px

Message:
  - Small text below button
  - "We'll send you a magic link"
  - Color: #6B7280
  - Center aligned
```

### 3. Dashboard (/dashboard)

**Layout:**
```
Container:
  - Max width: 1200px
  - Margin: 0 auto
  - Padding: 48px (desktop), 24px (mobile)

Header Section:
  - Display: flex, justify-content space-between, align-items center
  - Margin bottom: 32px

  Title (H1): "Your Sessions"
  Button: Primary, "New Session"

Sessions Grid:
  - Display: grid
  - Columns: 2 (desktop), 1 (mobile)
  - Gap: 24px

Empty State:
  - Center aligned
  - Icon + text
  - "No sessions yet"
  - CTA: "Start your first session"
```

**Session Card:**
```
Card component with:
  - Title (H4)
  - Initial problem preview (2 lines max, ellipsis)
  - Status badge (Active/Completed)
  - Date (small text, #6B7280)

Hover: Border color changes to #0D9488
Click: Navigate to session
```

### 4. New Session Page (/dashboard/new)

**Layout:**
```
Container:
  - Max width: 800px
  - Margin: 48px auto
  - Padding: 48px (desktop), 24px (mobile)
  - Background: #FFFFFF
  - Border: 1px solid #E5E7EB
  - Border radius: 12px

Title (H2):
  - "Start a New Session"
  - Margin bottom: 32px

Form:
  - Title input (required)
  - Initial problem textarea (required, min-height 120px)
  - Spacing: 24px

Buttons:
  - Primary: "Start Session"
  - Secondary: "Cancel"
  - Layout: flex, gap 16px, justify-content flex-end
  - Margin top: 32px
```

### 5. Session Chat Page (/dashboard/session/[id])

**Layout:**
```
Full height layout (100vh):

Header:
  - Height: 64px
  - Border bottom: 1px solid #E5E7EB
  - Padding: 0 24px
  - Display: flex, justify-content space-between, align-items center

  Left: Back button + Session title (H4)
  Right: Status badge

Messages Area:
  - Flex: 1 (fills remaining space)
  - Padding: 24px
  - Overflow-y: auto
  - Background: #FAFAFA

  Messages:
    - Gap: 16px between messages
    - Timestamp: 12px, #6B7280, below each message

Input Area:
  - Border top: 1px solid #E5E7EB
  - Background: #FFFFFF
  - Padding: 16px 24px

  Layout:
    - Textarea (flex: 1)
    - Send button (margin-left 16px)
    - Display: flex, align-items flex-end
```

### 6. Profile Page (/profile)

**Layout:**
```
Container:
  - Max width: 800px
  - Margin: 48px auto
  - Padding: 24px

Header (H2):
  - "Your Profile"
  - Margin bottom: 32px

Form Card:
  - Standard card
  - Padding: 32px

  Fields:
    - Display name
    - Occupation
    - Bio (textarea, min-height 120px)
    - Spacing: 24px

  Buttons:
    - Primary: "Save Changes"
    - Secondary: "Cancel"
    - Layout: flex, gap 16px, justify-content flex-end
    - Margin top: 32px
```

---

## Responsive Breakpoints

```css
/* Mobile First */
--mobile: 320px;
--sm: 640px;   /* Larger phones */
--md: 768px;   /* Tablets */
--lg: 1024px;  /* Small laptops */
--xl: 1280px;  /* Desktops */
--xxl: 1366px;  /* Desktops larger */
```

**Responsive Rules:**

1. **Mobile (< 640px):**
   - Single column layouts
   - Padding: 16px
   - Font sizes: Same (minimum 16px)
   - Touch targets: Minimum 44px
   - Full width buttons
   - Hide secondary navigation

2. **Tablet (640px - 1024px):**
   - 2 columns for grids
   - Padding: 24px
   - Show simplified navigation

3. **Desktop (> 1024px):**
   - Full layouts (2-3 columns)
   - Padding: 48px
   - Full navigation
   - Max content width: 1200px

4. **Desktop (> 1366px):**
   - Full layouts (3-4 columns)
   - Padding: 48px
   - Full navigation
   - Max content width: 1342px

---

## Interaction States

### All Interactive Elements

**Hover:**
- Subtle color change or shadow
- Transition: 200ms ease

**Active/Pressed:**
- Slightly darker than hover
- Optional: scale(0.98)

**Focus:**
- Outline: 2px solid accent color
- Outline offset: 2px
- Or: border color + background tint

**Disabled:**
- Opacity: 0.5 OR gray colors
- Cursor: not-allowed
- No hover effects

### Loading States

**Button Loading:**
- Text changes to "Loading..."
- Spinner inside button
- Disabled state active

**Page Loading:**
- Skeleton screens for content
- Spinner for full-page loads
- Smooth fade-in on load complete

**Message Loading:**
- Typing indicator (3 dots animation)
- In assistant message position

---

## Error Handling

### Form Errors

**Inline Validation:**
```
Input:
  - Border: 1px solid #EF4444
  - Focus outline: #EF4444

Error Message:
  - Below input
  - Red text (#EF4444)
  - Icon: ⚠️ or similar
  - Margin top: 8px
```

**Form-level Errors:**
```
Alert box at top of form:
  - Background: #FEE2E2
  - Border: 1px solid #EF4444
  - Border radius: 6px
  - Padding: 12px 16px
  - Color: #991B1B
  - Margin bottom: 24px
```

### Page Errors

**Error State:**
```
Centered content:
  - Icon (48px)
  - H3: "Something went wrong"
  - Body: Error message
  - Button: "Try Again" or "Go Back"
  - Spacing: 24px between elements
```

### Toast Notifications

**Toast:**
```
Position: Fixed, top-right
Width: 320px
Padding: 16px
Border radius: 8px
Shadow: 0 6px 12px rgba(0, 0, 0, 0.15)
Animation: Slide in from right

Success:
  Background: #D1FAE5
  Border: 1px solid #059669
  Text: #065F46

Error:
  Background: #FEE2E2
  Border: 1px solid #EF4444
  Text: #991B1B
```

---

## Animation Guidelines

**Use Sparingly:**
- Transitions: 200ms for hover, 300ms for state changes
- Easing: ease-in-out or ease-out
- Avoid: Complex animations, long durations

**Common Animations:**

```css
/* Fade in */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide up */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Skeleton shimmer */
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

---

## Accessibility Requirements

1. **Color Contrast:**
   - Text: Minimum 4.5:1 ratio
   - Large text (18px+): Minimum 3:1 ratio
   - Interactive elements: Clear visual indication

2. **Keyboard Navigation:**
   - All interactive elements focusable
   - Visible focus indicators
   - Logical tab order
   - Escape to close modals

3. **Screen Readers:**
   - Semantic HTML
   - ARIA labels where needed
   - Alt text for images
   - Form labels properly associated

4. **Touch Targets:**
   - Minimum 44px x 44px
   - Adequate spacing between targets

---

## Implementation Notes

### Next.js 14 + Tailwind

**Recommended Approach:**
1. Create `globals.css` with CSS variables for design tokens
2. Configure Tailwind to use these variables
3. Create shadcn/ui components following this spec
4. Build page layouts with responsive utilities

**Example globals.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --color-text-primary: #2A3439;
    --color-text-secondary: #6B7280;
    --color-accent: #0D9488;
    --color-accent-hover: #0f766e;
    --color-border: #E5E7EB;

    --space-xs: 8px;
    --space-sm: 16px;
    --space-md: 24px;
    --space-lg: 32px;
    --space-xl: 48px;

    --radius-sm: 6px;
    --radius-md: 8px;
    --radius-lg: 12px;
  }

  body {
    font-family: 'Baskerville', Georgia, serif;
    font-size: 16px;
    font-weight: 300;
    color: var(--color-text-primary);
    line-height: 1.5;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Raleway', Helvetica, sans-serif;
    font-weight: 300;
    line-height: 1.2;
  }
}
```

**Tailwind Config:**
```js
theme: {
  extend: {
    colors: {
      'text-primary': '#2A3439',
      'text-secondary': '#6B7280',
      'accent': '#0D9488',
      'accent-hover': '#0f766e',
    },
    spacing: {
      'xs': '8px',
      'sm': '16px',
      'md': '24px',
      'lg': '32px',
      'xl': '48px',
    },
    fontFamily: {
      'body': ['Baskerville', 'Georgia', 'serif'],
      'heading': ['Raleway', 'Helvetica', 'sans-serif'],
    }
  }
}
```

---

## Design Checklist

Before implementing each component, verify:

- [ ] Uses neutral base colors + teal accent only
- [ ] All spacing follows 8px grid (8, 16, 24, 32, 48, 64)
- [ ] Typography: Baskerville body (16px min), Raleway headers
- [ ] Shadows are subtle, not on every element
- [ ] Border radius: 6-12px range
- [ ] All interactive states defined (hover, active, focus, disabled)
- [ ] Mobile responsive with 44px min touch targets
- [ ] High contrast text (4.5:1 minimum)
- [ ] Loading and error states designed
- [ ] Keyboard navigation supported
- [ ] Follows mobile-first approach

---

## Next Steps for Implementation

1. Set up Next.js 14 with App Router
2. Configure Tailwind CSS with design tokens
3. Install shadcn/ui and customize theme
4. Create base components (Button, Input, Card)
5. Implement layout components (Header, Container)
6. Build pages following specifications above
7. Add loading and error states
8. Test responsive breakpoints
9. Verify accessibility requirements
10. Connect to Supabase and Claude API

---

**Last Updated:** 2025-11-10
**Version:** 1.0
