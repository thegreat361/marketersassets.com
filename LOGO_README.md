# MarketersAssets.com Logo

## Overview
Professional logo system for the Sovereign AI Marketing OS platform featuring a fortress-shield design with brand colors.

## Design Elements

### Shield Symbol
- Represents sovereignty, ownership, and protection
- Fortress walls symbolize the platform's security and permanence
- Letter "M" stylized as fortress towers

### Color Palette
- **Gold** (#f59e0b, #fbbf24, #d97706) - Premium, wealth, ownership
- **Purple** (#7c3aed, #a855f7) - Innovation, technology, creativity
- **Red** (#ef4444) - Power, action, energy

### Visual Effects
- Gradient fills for depth and premium feel
- Glow effects for modern tech aesthetic
- Crown accent symbolizing sovereignty

## Files Created

### 1. Logo Component (`src/components/Logo.tsx`)
React component with multiple size variants and optional text display.

**Usage:**
```tsx
import Logo from '../components/Logo'

// With text (default)
<Logo size="md" />

// Icon only
<Logo size="lg" showText={false} />

// Sizes: 'sm' | 'md' | 'lg' | 'xl'
```

**Sizes:**
- `sm`: 32px icon, small text
- `md`: 48px icon, medium text (default)
- `lg`: 64px icon, large text
- `xl`: 80px icon, extra large text

### 2. SVG Logo (`public/logo.svg`)
Standalone SVG file (100x100px) for use outside React components.

**Use cases:**
- Email signatures
- Print materials
- Third-party integrations
- Social media profiles

### 3. Favicon (`public/favicon.svg`)
Optimized 32x32px version for browser tabs.

## Brand Guidelines

### Logo Usage
1. Always maintain minimum clear space around logo
2. Do not distort or skew the logo
3. Use on dark backgrounds for best visibility
4. Maintain aspect ratio when resizing

### Color Combinations
- Primary: Gold on black background
- Secondary: Purple glow with gold accents
- Accent: Red details for emphasis

### Typography
Logo text uses:
- Font weight: Black (900)
- Letter spacing: Widest
- Text transform: Uppercase

## Integration Points

The logo is integrated in:
- ✓ Homepage navigation
- ✓ Homepage footer
- ✓ Dashboard navigation
- ✓ Browser favicon
- ✓ Meta tags for social sharing

## Technical Details

**Format:** SVG (Scalable Vector Graphics)
**Viewport:** 100x100 units
**Gradients:** Linear gradients with multiple stops
**Effects:** Gaussian blur for glow effect
**Accessibility:** Proper semantic HTML structure

## Export Options

The Logo component can be easily exported in different formats:
- React component (already implemented)
- SVG file (available in `/public`)
- Can be converted to PNG/JPG using any SVG converter
- Can be imported into design tools (Figma, Illustrator, etc.)
