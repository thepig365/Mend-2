# Mend UI Mood Board & Design System

## Color Palette

### Primary Colors
```
Tiffany Blue: #0ABAB5 (Primary brand color - trust, calm)
Tiffany Light: #4DD4CF (Secondary - lighter accents)
Tiffany Soft: #E0F7F6 (Background tints)
Tiffany Cream: #F8F6F3 (Main background)
```

### Emotional Color Mapping
```
Light Emotions (Disappointment, Regret):
  - Soft Gray: #94A3B8
  - Lavender: #A78BFA
  - Background: #F8F9FA

Medium Emotions (Fear, Loneliness, Sadness):
  - Blue: #3B82F6 (Anxiety)
  - Indigo: #6366F1 (Fear)
  - Amber: #F59E0B (Loneliness)
  - Slate: #64748B (Sadness)

Medium-Heavy Emotions (Envy, Resentment, Guilt):
  - Purple: #8B5CF6 (Envy, Guilt)
  - Deep Purple: #A855F7 (Resentment)

Heavy Emotions (Shame, Anger, Betrayal):
  - Purple: #A855F7 (Shame)
  - Red: #EF4444 (Anger)
  - Dark Red: #DC2626 (Betrayal)

Very Heavy Emotions (Grief, Despair):
  - Indigo: #6366F1 (Grief)
  - Dark Slate: #1E293B (Despair)
```

### Spiritual/Christian Mode Colors
```
Scripture Background: #EFF6FF (Soft blue)
Prayer Background: #F3E8FF (Soft purple)
Healing Section: Gradient from #EFF6FF to #F3E8FF
Accent: #9B8FB8 (Spiritual purple)
```

### Neutral Colors
```
Text Primary: #1A1A1A
Text Secondary: #4B5563
Text Muted: #6B7280
Border: #E5E7EB
Background: #F8F6F3
White: #FFFFFF
```

## Typography

### Font Families
```css
Primary: 'Inter', system-ui, -apple-system, sans-serif
  - Clean, modern, highly readable
  - Used for: UI elements, navigation, body text

Serif: 'Georgia', 'Times New Roman', serif
  - Elegant, traditional
  - Used for: Bible verses, quotes, important passages

Display: 'Inter', bold weights
  - Impactful, attention-grabbing
  - Used for: Headlines, hero text
```

### Type Scale
```
Hero: 4.5rem (72px) - font-bold
H1: 3rem (48px) - font-bold
H2: 2.25rem (36px) - font-bold
H3: 1.875rem (30px) - font-semibold
H4: 1.5rem (24px) - font-semibold
Body Large: 1.125rem (18px) - font-normal
Body: 1rem (16px) - font-normal
Body Small: 0.875rem (14px) - font-normal
Caption: 0.75rem (12px) - font-normal
```

### Line Heights
```
Tight: 1.2 (Headlines)
Normal: 1.5 (Body text)
Relaxed: 1.75 (Long-form content, reflections)
Loose: 2.0 (Poetry, quotes)
```

## Spacing System

```
xs: 0.25rem (4px)
sm: 0.5rem (8px)
md: 1rem (16px)
lg: 1.5rem (24px)
xl: 2rem (32px)
2xl: 3rem (48px)
3xl: 4rem (64px)
4xl: 6rem (96px)
```

## Component Patterns

### Cards
```
- Border radius: 20px (large), 12px (small)
- Shadow: Subtle, soft
- Hover: Lift effect (translateY(-2px))
- Padding: 1.5rem - 2rem
- Background: White with subtle gradient on hover
```

### Buttons
```
Primary:
  - Gradient: from-tiffany-blue to-tiffany-light
  - Text: White
  - Padding: 1rem 2.5rem
  - Border radius: 12px
  - Hover: Scale 1.05, shadow-lg

Secondary:
  - Border: 2px solid gray-200
  - Background: White
  - Text: Gray-700
  - Hover: Border color changes to tiffany-blue

Ghost:
  - No background
  - Text: Gray-600
  - Hover: Background gray-50
```

### Emotion Cards
```
- Large, touch-friendly (min 120px)
- Color-coded by emotion intensity
- Emoji prominently displayed
- Hover: Scale 1.05, shadow increase
- Active: Scale 0.98
```

### Reflection Display
```
- Clean white background
- Generous padding (2rem)
- Clear section dividers
- Collapsible sections with smooth animations
- Prominent "Healing by Praying" section
```

## Animation Principles

### Timing
```
Fast: 150ms (Micro-interactions)
Medium: 300ms (Standard transitions)
Slow: 500ms (Page transitions, major changes)
```

### Easing
```
Ease-out: For entrances (feels natural)
Ease-in-out: For state changes
Cubic-bezier(0.4, 0, 0.2, 1): Material design standard
```

### Effects
```
Fade in: Opacity 0 → 1
Slide up: translateY(20px) → 0
Scale: scale(0.95) → 1
Hover lift: translateY(0) → translateY(-2px)
```

## Layout Patterns

### Hero Section
```
- Full viewport height (min)
- Centered content
- Large, bold typography
- Clear CTA buttons
- Subtle background animations
```

### Grid Layouts
```
2 columns: md:grid-cols-2 (Features, cards)
3 columns: md:grid-cols-3 (How it works, benefits)
4 columns: md:grid-cols-4 (Emotion selection)
Responsive: Stacks on mobile
```

### Content Sections
```
Max width: 1280px (7xl)
Padding: 2rem - 4rem
Gap between sections: 6rem
```

## Visual Elements

### Icons
```
Style: Lucide React (already in use)
Size: 20px (small), 24px (medium), 32px (large)
Color: Match context (emotion color or gray)
```

### Illustrations
```
Style: Soft, friendly, hand-drawn feel
Use: Empty states, onboarding, celebrations
Color: Match brand palette
```

### Gradients
```
Primary: from-tiffany-blue to-tiffany-light
Background: from-[#F8F6F3] via-white to-[#F8F6F3]
Spiritual: from-purple-50 via-blue-50 to-purple-50
```

### Shadows
```
Small: 0 1px 3px rgba(0,0,0,0.1)
Medium: 0 4px 12px rgba(0,0,0,0.1)
Large: 0 8px 24px rgba(0,0,0,0.15)
Colored: 0 8px 24px rgba(10,186,181,0.25) (tiffany-blue)
```

## Accessibility

### Contrast Ratios
```
Text on white: Minimum 4.5:1
Large text: Minimum 3:1
Interactive elements: Clear focus states
```

### Touch Targets
```
Minimum: 44px × 44px
Recommended: 48px × 48px
Emotion cards: 120px × 120px
```

### Focus States
```
Visible outline: 2px solid tiffany-blue
Offset: 2px from element
High contrast: Always visible
```

## Inspiration Sources

### Calm App
- Serene nature imagery
- Soft, breathing animations
- Minimal distractions
- Focus on present moment

### Headspace
- Playful illustrations
- Clear progress indicators
- Friendly, approachable tone
- Card-based navigation

### Daylio
- One-tap interactions
- Color-coded emotions
- Simple, uncluttered
- Quick data entry

### Reflectly
- Beautiful gradients
- Smooth animations
- Typography-focused
- Distraction-free writing

## Implementation Notes

### Responsive Breakpoints
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

### Performance
```
- Lazy load images
- Optimize animations (use transform, opacity)
- Minimize layout shifts
- Fast initial load (< 3s)
```

### Browser Support
```
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile Safari iOS 12+
- Chrome Android 8+
```

