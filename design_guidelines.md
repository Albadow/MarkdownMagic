# Web-to-Markdown Converter Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from premium productivity tools like Linear, Notion, and Vercel's landing pages. This utility-focused tool requires clean, minimal aesthetics that emphasize speed and efficiency while maintaining visual appeal through subtle animations and premium touches.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary gradient: 240 100% 65% → 270 100% 70% (indigo to purple hero gradient)
- Background: 0 0% 98% (soft white)
- Card backgrounds: 0 0% 100% (pure white)
- Text primary: 220 15% 15% (near black)
- Text secondary: 220 10% 45% (medium gray)
- Accent CTA: 240 100% 65% (indigo for buttons)
- Success: 145 65% 50% (green for completed states)
- Error: 0 70% 60% (red for error states)

**Dark Mode:**
- Background: 220 15% 8% (dark charcoal)
- Card backgrounds: 220 15% 12% (slightly lighter)
- Text primary: 0 0% 95% (near white)
- Text secondary: 220 10% 65% (light gray)
- Same gradient and accent colors with adjusted opacity

### Typography
- **Primary Font:** Inter or similar rounded sans-serif via Google Fonts
- **Scale:** 14px base, 1.25 ratio (18px, 22px, 28px, 36px, 48px)
- **Line Height:** 1.6 for body text, 1.2 for headings
- **Weights:** 400 (regular), 500 (medium), 600 (semibold)

### Layout System
- **Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16, 24 (p-2, m-4, gap-6, etc.)
- **Max Width:** 1200px container with 1024px for converter section
- **Mobile Breakpoints:** Full-width cards below 768px, generous padding maintained

### Component Library

#### Hero Section
- Full viewport height with animated gradient background
- Staggered fade-in-up animations for headline and subheadline
- Large CTA button with subtle shadow and hover lift
- Smooth scroll behavior to converter section

#### Converter Card
- Centered card with subtle shadow and rounded corners (12px)
- URL input with chain-link icon, generous padding
- Convert button with ripple effect and inline loading spinner
- Progress skeleton with animated shimmer effect
- Syntax-highlighted output area using Prism.js or similar
- Slide-in download button with download icon

#### Feature Tiles
- 2x2 grid on desktop, stacked on mobile
- Hover lift animation (4px transform) with subtle glow
- Clean iconography using Heroicons
- Brief, impactful copy with consistent spacing

#### Footer
- Minimal height with centered content
- Heart emoji for personality
- Dark mode toggle with smooth transition
- Social icons with subtle hover states

### Animations
- **Easing:** Spring-like cubic-bezier(0.175, 0.885, 0.32, 1.275)
- **Duration:** 300ms for micro-interactions, 600ms for page loads
- **Stagger Delay:** 100ms between elements
- **Error Animation:** Gentle 5px shake with red underline
- **Respect prefers-reduced-motion** for accessibility

### Accessibility
- Consistent dark mode across all form inputs and text fields
- Minimum 44px touch targets for mobile
- Proper focus states with visible outlines
- Screen reader friendly labels and ARIA attributes

### Performance Targets
- 60fps animations using transform and opacity only
- Lighthouse score ≥ 95 on mobile
- Optimized font loading with font-display: swap
- Minimal animation payload with CSS-only where possible

This design emphasizes premium feel through subtle animations, generous whitespace, and attention to micro-interactions while maintaining the speed and simplicity users expect from a utility tool.