---
name: design-guide
description: Modern UI design system and guidelines for building clean, professional interfaces. Use when creating any UI component, webpage, React artifact, HTML interface, or visual design element. Ensures consistent spacing (8px grid), readable typography (Baskerville body, Raleway headers), neutral color palettes with single accent color, and modern design patterns. Apply to buttons, forms, cards, layouts, and all interactive elements.
---

# Design Guide

## Overview

Ensure every UI component follows modern, professional design principles with clean aesthetics, consistent spacing, and proper visual hierarchy.

## Core Design Principles

### 1. Clean and Minimal Design
- Embrace white space - never crowd elements together
- Remove unnecessary visual elements
- Each component should breathe with adequate spacing
- Less is more - show only what's essential

### 2. Color System

**Base Colors:**
- Primary backgrounds: White (#FFFFFF) or off-white (#FAFAFA, #F5F5F5)
- Light gray backgrounds: #F9FAFB, #F3F4F6
- Text on light: Dark gray (#2A3439) for body text
- Borders and dividers: Light gray (#E5E7EB, #D1D5DB)
- Medium gray: #6B7280 for secondary text

**Accent Color:**
- Choose ONE accent color per interface
- Use sparingly for primary actions, links, and key highlights
- Acceptable accent colors: Teal (#0D9488), Indigo (#4F46E5), Emerald (#059669), Amber (#D97706), Rose (#E11D48)
- Never use generic purple/blue gradients

**Rules:**
- Neutral grays form the foundation
- One accent color provides visual hierarchy
- Text maintains high contrast for readability
- Avoid bright, saturated colors for large areas

### 3. Spacing System (8px Grid)

Use only these spacing values:
- 8px - Minimal spacing (tight elements)
- 16px - Default spacing (between related items)
- 24px - Medium spacing (sections within a card)
- 32px - Large spacing (between cards/sections)
- 48px - Extra large spacing (major page sections)
- 64px - Maximum spacing (page margins)

**Application:**
- Padding inside elements: 16px or 24px standard
- Margins between elements: 16px, 24px, or 32px
- Page margins: 48px or 64px
- Never use arbitrary values like 13px, 27px, or 51px

### 4. Typography

**Fonts:**
- **Body text**: Baskerville, 16px, weight 300 or 400, color #2A3439
- **Headers**: Raleway, weight 300 (light), color #2A3439
  - H1: 32px
  - H2: 28px  
  - H3: 24px
  - H4: 20px
  - H5: 18px
  - H6: 18px

**Rules:**
- Minimum body text size: 16px (never smaller)
- Maximum 2 font families per interface
- Clear size hierarchy between header levels
- Line height: 1.5 for body text, 1.2-1.3 for headers
- Use font weight to create hierarchy, not just size

### 5. Shadows and Depth

Use subtle shadows only:
- Light shadow: `box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1)`
- Medium shadow: `box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1)`
- Hover shadow: `box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15)`

**Never:**
- Heavy drop shadows
- Multiple layered shadows
- Colored shadows
- Shadows on every element

### 6. Rounded Corners

- Small elements (buttons, inputs): 6px or 8px border-radius
- Medium elements (cards): 8px or 12px border-radius
- Large sections: 12px or 16px border-radius
- Not everything needs rounded corners - sharp corners are valid

## Component Guidelines

### Buttons

**Structure:**
- Padding: 12px 24px (vertical horizontal)
- Border radius: 6px or 8px
- Font: Raleway, 16px, weight 400-500
- Minimum width: 100px for action buttons

**Primary Button:**
- Background: Accent color
- Text: White
- Hover: Darken accent by 10%
- Shadow: Light shadow on hover
- No gradients

**Secondary Button:**
- Background: Transparent or #F3F4F6
- Border: 1px solid #D1D5DB
- Text: #2A3439
- Hover: Background #E5E7EB

**Disabled State:**
- Background: #F3F4F6
- Text: #9CA3AF
- Cursor: not-allowed
- No hover effects

### Cards

**Structure:**
- Padding: 24px or 32px
- Background: White
- Border: 1px solid #E5E7EB OR subtle shadow, never both
- Border radius: 8px or 12px
- Spacing between cards: 24px or 32px

**Content:**
- Internal spacing between elements: 16px
- Use consistent padding throughout
- Clear visual hierarchy with typography

### Forms

**Input Fields:**
- Height: 44px minimum (touch-friendly)
- Padding: 12px 16px
- Border: 1px solid #D1D5DB
- Border radius: 6px
- Font: Baskerville, 16px, #2A3439
- Focus state: Border color changes to accent color, add subtle shadow

**Labels:**
- Font: Raleway, 14px, weight 500, #2A3439
- Position: Above input
- Margin bottom: 8px

**Error States:**
- Border: 1px solid #EF4444 (red)
- Error message: Font 14px, color #EF4444, margin-top 8px
- Icon: Optional error icon

**Spacing:**
- Between form fields: 24px
- Between label and input: 8px
- Submit button margin-top: 32px

### Layout

**Grid System:**
- Use CSS Grid or Flexbox
- Consistent gaps: 24px or 32px
- Maximum content width: 1200px-1400px
- Center content on large screens

**Responsive Design (Mobile-First):**
- Start with mobile layout (320px+)
- Stack vertically on mobile
- Use breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Touch targets: Minimum 44px height for interactive elements
- Adequate spacing on mobile (16px minimum)

## What to Avoid

**Bad Design Patterns:**
- Rainbow gradients on buttons or backgrounds
- Purple/blue generic gradients
- Text smaller than 16px for body content
- Inconsistent spacing (mixing 15px, 22px, 41px randomly)
- Using different colors for every element
- Heavy shadows on everything
- Overly rounded corners (20px+ on small elements)
- Cluttered interfaces with no white space
- Poor contrast (light gray text on white)
- Multiple font families (more than 2)

**Common Mistakes:**
- Forgetting disabled states on buttons
- No hover effects on interactive elements
- Inconsistent button sizes across the interface
- Using both borders AND shadows on cards
- Ignoring mobile responsiveness
- Small touch targets on mobile (<44px)

## Quick Reference

When building any UI component, verify:
1. ✓ Colors: Neutral base + ONE accent color
2. ✓ Spacing: Only 8px grid values (8, 16, 24, 32, 48, 64)
3. ✓ Typography: Baskerville body (16px), Raleway headers
4. ✓ Shadows: Subtle only, not on every element
5. ✓ Corners: 6-12px, not everything rounded
6. ✓ Interactive states: Hover, active, disabled defined
7. ✓ Mobile: Touch-friendly sizes, responsive layout
8. ✓ Contrast: Text readable on backgrounds

## Implementation Examples

### HTML/CSS Button
```html
<button class="btn-primary">
  Submit
</button>

<style>
.btn-primary {
  padding: 12px 24px;
  background: #0D9488;
  color: white;
  border: none;
  border-radius: 6px;
  font-family: Raleway, sans-serif;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary:hover {
  background: #0f766e;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.btn-primary:disabled {
  background: #F3F4F6;
  color: #9CA3AF;
  cursor: not-allowed;
}
</style>
```

### React Card Component
```jsx
<div style={{
  backgroundColor: 'white',
  border: '1px solid #E5E7EB',
  borderRadius: '8px',
  padding: '24px',
  marginBottom: '24px'
}}>
  <h3 style={{
    fontFamily: 'Raleway, sans-serif',
    fontSize: '24px',
    fontWeight: 300,
    color: '#2A3439',
    marginBottom: '16px'
  }}>
    Card Title
  </h3>
  <p style={{
    fontFamily: 'Baskerville, serif',
    fontSize: '16px',
    fontWeight: 300,
    color: '#2A3439',
    lineHeight: 1.5
  }}>
    Card content with proper typography and spacing.
  </p>
</div>
```

### Form Input
```html
<div style="margin-bottom: 24px;">
  <label style="
    display: block;
    font-family: Raleway, sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: #2A3439;
    margin-bottom: 8px;
  ">
    Email Address
  </label>
  <input 
    type="email"
    style="
      width: 100%;
      height: 44px;
      padding: 12px 16px;
      font-family: Baskerville, serif;
      font-size: 16px;
      color: #2A3439;
      border: 1px solid #D1D5DB;
      border-radius: 6px;
    "
    placeholder="you@example.com"
  />
</div>
```
