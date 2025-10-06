# 카파인드 (CaFind) Design Guidelines

## Design Approach

**Reference-Based Design**: Drawing inspiration from Airbnb's local discovery patterns, Instagram's visual card aesthetics, and Notion's clean, student-friendly interface. This approach balances youthful energy with trustworthy functionality for Seoul's college cafe-hunting community.

**Core Principle**: Create an approachable, vibrant experience that feels like a friend recommending cafes, not a corporate directory.

---

## Color Palette

### Primary Colors
- **Brand Primary**: 25 85% 55% - Warm, energetic orange-coral that evokes cafe warmth and youth
- **Dark Mode Primary**: 25 75% 60% - Slightly lighter for dark backgrounds

### Accent & Supporting
- **Accent**: 45 90% 65% - Sunny yellow for highlights, ratings, and CTAs (sparingly used)
- **Success/Available**: 145 60% 50% - Green for outlet availability, open status
- **Warning**: 15 85% 60% - Amber for limited seating alerts

### Neutrals
- **Light Mode**: Warm whites (30 15% 98%) with soft gray text (220 10% 25%)
- **Dark Mode**: Deep charcoal (220 15% 12%) with warm off-white text (30 10% 92%)
- **Card Backgrounds**: Light mode uses 0 0% 100%, dark mode uses 220 12% 16%

---

## Typography

**Font Stack**: 
- Primary: 'Pretendard', 'Inter', -apple-system, sans-serif (excellent Korean support)
- Fallback ensures consistent rendering across devices

**Hierarchy**:
- **Hero Headline**: text-5xl md:text-6xl font-bold tracking-tight
- **Section Titles**: text-3xl md:text-4xl font-semibold
- **Card Titles**: text-xl font-semibold
- **Body**: text-base leading-relaxed
- **Captions/Meta**: text-sm text-gray-600 dark:text-gray-400

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 8, 12, 16** consistently
- Micro spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, my-8 (16px, 32px)
- Section spacing: py-12 md:py-16 lg:py-20
- Container max-width: max-w-6xl mx-auto px-4

**Grid System**: 
- Desktop: grid-cols-3 for cafe cards
- Tablet: grid-cols-2
- Mobile: grid-cols-1
- Gap: gap-6 md:gap-8

---

## Component Library

### Hero Section
- **Layout**: Full-width background with centered content, 70vh height
- **Content**: Bold headline addressing student cafe struggles ("눈치 보지 말고 공부하세요"), subtext, and location selector CTA
- **Visual**: Warm gradient overlay (from transparent to primary/20) over soft cafe ambiance photo
- **CTA**: Large primary button (px-8 py-4 rounded-full) with shadow-lg

### Location Selector Form
- **Style**: Card-based (bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8)
- **Inputs**: Select dropdowns with rounded-lg borders, focus:ring-2 ring-primary
- **Layout**: Stack on mobile, flex row on md+ screens with gap-4
- **Submit Button**: Full-width on mobile, auto width on desktop, primary color with hover lift effect

### Cafe Result Cards
- **Structure**: Vertical card with image top (aspect-ratio-4/3), content padding p-6
- **Borders**: rounded-xl with subtle shadow-md, hover:shadow-xl transition
- **Image**: Object-cover with slight zoom on hover (transition-transform)
- **Content**:
  - Cafe name: text-xl font-semibold mb-2
  - Address: text-sm text-gray-600 flex items-center gap-1 (map pin icon)
  - Meta row: Flex wrap with badges (콘센트, 좌석수) using rounded-full px-3 py-1 bg-gray-100
  - Rating: Star icons in primary color + review count text
- **Link**: Entire card clickable with cursor-pointer

### Submission Forms
- **Container**: max-w-2xl mx-auto, card style matching location selector
- **Labels**: text-sm font-medium mb-2 block
- **Inputs**: w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary transition
- **Submit**: Primary button, full-width on mobile

### Ranking Section
- **Layout**: Horizontal scroll on mobile, grid on desktop
- **Cards**: Compact horizontal cards with rank badge, cafe name, and quick stats
- **Badge**: Circular rank number with gradient background (top 3 use gold/silver/bronze tones)

### Navigation
- **Style**: Sticky top navbar, backdrop-blur-md bg-white/90 dark:bg-gray-900/90
- **Logo**: text-2xl font-bold in primary color
- **Links**: Minimal - "홈", "랭킹", "제보하기", "관리자" with hover underline

### Footer
- **Layout**: py-12 bg-gray-50 dark:bg-gray-900 border-t
- **Content**: Two-column on desktop (Business info left, links right), stacked on mobile
- **Text**: text-sm text-gray-600

---

## Images

### Hero Section
**Image Description**: Warm, inviting cafe interior with natural light streaming through windows, showing students working on laptops with coffee cups. Soft focus background with sharp foreground elements. Warm color grading with oranges and browns.
**Placement**: Full-width background image with gradient overlay

### Cafe Cards (Search Results)
**Image Description**: High-quality photos of cafe interiors, emphasizing study spaces, outlets, seating arrangements. Mix of wide shots and detail shots (coffee, workspace setup).
**Placement**: Top of each result card, 4:3 aspect ratio

---

## Interaction Patterns

- **Hover States**: Subtle lift (transform translateY(-2px)) with enhanced shadow
- **Loading**: Skeleton screens for search results using animate-pulse
- **Transitions**: Use transition-all duration-200 for smooth interactions
- **Empty States**: Friendly illustrations with encouraging copy ("아직 이 지역 카페를 준비 중이에요!")

---

## Accessibility & Dark Mode

- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Dark mode: Consistent implementation across all form inputs, cards, and text fields
- Focus indicators: ring-2 ring-offset-2 ring-primary on all interactive elements
- Icon + text labels for clarity (don't rely on icons alone)

---

## Mobile Responsiveness

- Touch targets: Minimum 44x44px for buttons
- Stack cards vertically on mobile
- Location selector: Stacked inputs with full-width buttons
- Horizontal scroll for ranking section on mobile with snap-scroll
- Bottom sheet pattern for filters on mobile (if needed)

---

## Key Differentiators

1. **Youthful Energy**: Vibrant primary color, friendly micro-copy, relatable problem statements
2. **Trust Signals**: Star ratings, review counts, outlet/seating badges prominently displayed
3. **Speed**: Instant visual feedback, optimistic UI updates
4. **Localization**: Korean-first design with proper typography and cultural context