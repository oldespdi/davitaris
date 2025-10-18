# Design Guidelines: Oráculo do Destino - Mystical Tarot Reading Website

## Design Approach
**Reference-Based Mystical Experience**: Drawing inspiration from premium mystical apps like Co-Star, The Pattern, and luxury gaming experiences with dark, immersive aesthetics. Focus on creating an enchanting, memorable journey through each interaction.

## Core Design Principles
1. **Mystical Immersion**: Every element should feel otherworldly and sacred
2. **Dramatic Elegance**: Bold contrasts with refined details
3. **Purposeful Motion**: Animations that enhance the spiritual experience
4. **Touch-First Magic**: Optimized for mobile interaction with generous touch targets

## Color Palette

**Dark Mode Foundation** (Primary Scheme):
- Background Base: 270 25% 8% (deep purple-black)
- Background Elevated: 270 20% 12% (slightly lighter purple)
- Primary Purple: 270 60% 35% (rich mystical purple)
- Accent Gold: 45 90% 55% (radiant gold)
- Text Primary: 45 15% 95% (warm off-white)
- Text Muted: 270 10% 65% (muted lavender-gray)
- Card Back: 270 30% 15% (dark purple with depth)

**Accent Usage**:
- Gold for CTAs, selected states, and mystical highlights
- Purple gradients for backgrounds and glows
- Black for maximum contrast moments

## Typography

**Font Families**:
- Display/Mystical Headings: 'Cinzel Decorative' or 'Playfair Display' (Google Fonts) - ornate, mystical feel
- Body Text: 'Cormorant Garamond' or 'Lora' - elegant, readable serif
- UI Elements: 'Inter' - clean, modern sans-serif for buttons and labels

**Type Scale**:
- Hero Title: text-6xl md:text-7xl font-bold (mystical impact)
- Section Headings: text-3xl md:text-4xl font-semibold
- Card Names: text-2xl md:text-3xl font-medium
- Body/Meanings: text-lg md:text-xl leading-relaxed
- UI Labels: text-sm uppercase tracking-wider

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Component padding: p-6 md:p-8
- Section spacing: py-16 md:py-24
- Card gaps: gap-4 md:gap-6
- Button padding: px-8 py-4

**Viewport Strategy**:
- Home Hero: 85vh minimum with centered content
- Payment Screen: Natural height with centered card, no forced viewport
- Card Reading: Scrollable with cards fixed during interaction
- Mobile: Always stack to single column, generous vertical spacing

## Component Library

### Header (Cabeçalho)
- Fixed position with backdrop blur effect
- Logo/Title on left: "Oráculo do Destino" in mystical font with subtle gold glow
- Minimal navigation (if needed): Home, Como Funciona, Contato
- Semi-transparent dark purple background (270 25% 10% / 80% opacity)
- Thin gold border bottom (1px)
- Height: h-20, centered flex layout

### Footer (Rodapé)
- Full-width dark purple-black background
- Three columns on desktop, stacked on mobile
- Column 1: Brand statement and mystical tagline
- Column 2: Quick links (Termos, Privacidade, FAQ)
- Column 3: Social media icons in gold with hover glow
- Copyright centered at bottom in muted text
- Subtle gold top border
- Padding: py-12 md:py-16

### Buttons
**Primary CTA** (Iniciar Leitura, Confirmar Pagamento):
- Gold background with subtle shimmer effect
- Black text for maximum contrast
- Large size: px-10 py-5, rounded-full
- Hover: Slight scale (1.05) with enhanced gold glow
- Shadow: Prominent gold glow effect

**Secondary/Outline**:
- Gold border (2px), transparent background
- Gold text
- When over images: backdrop-blur-md with dark purple tint (270 20% 10% / 40%)
- No custom hover states (rely on default button styling)

### Card Components
**Tarot Cards**:
- Aspect ratio: 2:3 (classic tarot proportions)
- Mobile: w-32 h-48, Desktop: w-40 h-60
- Face Down: Deep purple gradient with ornate gold border, mystical symbol center
- Face Up: White/cream background with card image, gold decorative frame
- 3D Flip Animation: rotateY transform with perspective
- Hover: Gentle lift (translateY(-8px)) with enhanced purple glow
- Selected: Gold glow ring, pulsing animation

### Payment Card UI
- Centered card: max-w-md, rounded-2xl
- Dark purple background with gold border
- Pix logo placeholder in gold
- QR code placeholder (simulated): bordered square
- Instructions in elegant serif font
- Confirm button full width

### Meaning Display
- Each revealed card shows below the card row
- Card container: rounded-xl, dark purple background with subtle gold border
- Card name as heading with gold accent
- Meaning text in elegant serif, comfortable line-height
- Speaking indicator: Pulsing gold microphone icon when narrating

## Animations & Effects

**Particle Background**:
- Slow-moving golden particles/stars across entire background
- Small size, low opacity (10-20%)
- Subtle drift motion, no distraction from content
- Denser near edges, sparse in content areas

**Card Shuffle Animation**:
- Initial page load: Cards cascade in from top with rotation
- Duration: 1.5s with stagger effect
- Ends with cards settling into horizontal row

**Card Flip**:
- 3D perspective transform: perspective-1000
- Smooth rotation: rotateY(180deg)
- Duration: 0.6s with ease-out
- Reveal: Cross-fade content during rotation midpoint

**Page Transitions**:
- Fade in/out between pages: 0.4s
- Content slides up slightly on enter
- Minimal, elegant transitions

**Hover/Interactive**:
- Subtle scale on buttons (1.05)
- Glow intensity increase on gold elements
- Smooth transitions: transition-all duration-300

## Images

**Hero Section** (Página Inicial):
- Large mystical background image: Deep space/nebula with purple and gold tones, or ornate tarot card spread on dark velvet
- Overlay: Dark gradient (bottom to top) for text legibility
- Image treatment: Subtle blur or darkening for text contrast
- Position: Background cover, centered

**Card Images**:
- Each of 78 tarot cards requires authentic imagery
- Use placeholder service or tarot card image API
- Style: Classic Rider-Waite-Smith aesthetic preferred
- Fallback: Ornate illustrated placeholders with card names

**Payment Screen**:
- Subtle mystical icon/illustration above payment card
- Pix logo in gold
- QR code placeholder (can be decorative pattern)

**No other large images needed** - focus on dark, elegant UI with particle effects

## Accessibility & Responsiveness

**Mobile-First Breakpoints**:
- Base (mobile): Single column, full-width cards
- md (768px): Two-column layouts where appropriate
- lg (1024px): Enhanced spacing, larger cards

**Touch Targets**:
- Minimum 48px height for all interactive elements
- Cards: Large enough for easy tapping (w-32 minimum)
- Generous spacing between cards: gap-4

**Voice Narration**:
- Clear visual indicator when speaking
- Pause/stop controls accessible
- Text remains visible during narration

## Page-Specific Guidelines

**Página Inicial**:
- Hero section with mystical title (85vh)
- Centered CTA button with glow effect
- Brief mystical tagline/description above button
- Particle effect background throughout

**Tela de Pagamento**:
- Centered payment card (max-w-md)
- Clear instructions in elegant text
- Simulated Pix interface with gold accents
- Confirm button full-width, prominent

**Tela de Leitura**:
- Top section: 5 cards in horizontal row (scrollable on mobile)
- Instructions text above cards
- Bottom section: Revealed card meanings appear one by one
- Voice indicator clearly visible
- Disable unselected cards after 3 chosen (reduced opacity, no hover)