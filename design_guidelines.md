# Design Guidelines for Aiko Lab Website

## Design Approach

**Reference-Based Design:** Direct inspiration from venstella.com
- Sophisticated, dark-themed aesthetic with premium feel
- Smooth scroll-triggered animations throughout
- Fashion-forward yet professional presentation
- High-end typography and generous spacing
- Mobile-first responsive design with elegant transitions

## Core Design Principles

1. **Premium Minimalism:** Clean, spacious layouts with purposeful negative space
2. **Smooth Interactions:** Gentle fade-in and slide-up animations on scroll
3. **Visual Hierarchy:** Large, bold typography contrasting with refined body text
4. **Professional Elegance:** Sophisticated dark palette conveying manufacturing expertise

## Typography System

**Primary Font:** Inter or similar modern sans-serif (Google Fonts)
**Secondary Font:** System font stack for body text

**Hierarchy:**
- Hero Headline: 3xl to 6xl (responsive), font-weight 700, letter-spacing tight
- Section Headers: 2xl to 4xl, font-weight 600-700, uppercase with tracking-wide
- Subsection Titles: xl to 2xl, font-weight 600
- Body Text: base to lg, font-weight 400, leading-relaxed
- Small Labels: sm to base, font-weight 500, uppercase

## Layout System

**Spacing Scale:** Tailwind units: 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Container max-width: max-w-6xl to max-w-7xl
- Consistent gutters: px-6 to px-8

**Grid Structure:**
- Single column for hero and text-heavy sections
- Two-column layout for capabilities list (desktop only)
- Full-width sections with centered content containers

## Page Structure & Sections

### 1. Navigation (Fixed Header)
- Minimal, transparent initially, solid on scroll
- Logo "Aiko Lab" on left
- Horizontal menu (desktop): О проекте, Возможности, Контакты
- Burger menu icon (mobile) - smooth slide-in drawer
- Social media icons (Instagram, Telegram) on right
- "Написать нам" CTA button with subtle backdrop blur

### 2. Hero Section
- Full viewport height (min-h-screen)
- Large hero image: Modern, high-quality manufacturing facility or fabric details
- Overlay gradient for text readability
- Centered content:
  - "Aiko Lab" logo/wordmark
  - H1: "Швейное производство под ключ" (3xl-6xl, bold)
  - Subtitle: "Производственная мощность — от 3000 изделий в неделю"
  - Primary CTA: "Написать нам" with blurred background
  - Secondary link: "О проекте"
- Scroll indicator arrow at bottom
- Staggered fade-in animations for text elements

### 3. О Проекте Section
- Centered text block, max-w-4xl
- Section label: "[ О ПРОЕКТЕ ]" (uppercase, tracked)
- Large heading about partnership values
- Body text emphasizing quality, deadlines, long-term relationships
- Slide-up animation on scroll

### 4. Наши Возможности Section
- Section label: "[ ВОЗМОЖНОСТИ ]" 
- Heading: "Полный цикл производства"
- Grid layout (2 columns on lg, 1 on mobile)
- Each capability as a card/item:
  - Icon or number prefix
  - Bold capability title
  - Brief description if needed
- Items: 9 capabilities from user's list
- Sequential fade-in animation (stagger delay)

### 5. Преимущества Section (Additional context)
- Highlight production capacity: "3000+ изделий в неделю"
- Emphasize: Official work, white delivery, full documentation
- Test batch capability: "от 300 единиц"
- Visual stats or numbers presentation

### 6. Contact Form Section
- Two-column layout (desktop):
  - Left: Form with WhatsApp field, checkbox for privacy policy
  - Right: Motivational text about partnership community
- Mobile: Stacked single column
- Form styling matches venstella.com aesthetic
- "Отправить" submit button

### 7. Контакты Section
- Section label: "[ КОНТАКТЫ ]"
- Three-column grid (stacks on mobile):
  - Address block with icon
  - Phone/WhatsApp with icon
  - Social media links (Instagram, Telegram)
- Map embed or stylized location visual

### 8. Footer
- Dark background
- Three columns (stacks on mobile):
  - Logo and tagline
  - Quick links (О проекте, Возможности, Контакты)
  - Social media and contact
- Copyright notice
- Privacy policy link

## Component Library

**Buttons:**
- Primary: Medium padding (px-8 py-3), rounded-lg, backdrop-blur on images
- Hover: Subtle scale and opacity shift
- All interactions smooth (transition-all duration-300)

**Cards (for capabilities):**
- Minimal borders or subtle backgrounds
- Generous padding (p-6 to p-8)
- Hover: Subtle elevation or glow effect

**Forms:**
- Input fields: Understated borders, focus states with accent glow
- Labels: Small, uppercase, tracked
- Validation states clearly indicated

**Navigation Drawer (Mobile):**
- Full-screen overlay with slide-in animation
- Large menu items with spacing
- Social links at bottom
- Close icon (X) in corner

## Animation Patterns (Mirroring venstella.com)

**Scroll Animations:**
- Fade-in from opacity 0 to 1
- Slide-up transform: translateY(30px) to translateY(0)
- Duration: 600-800ms
- Easing: ease-out or cubic-bezier
- Stagger delays for list items (100-150ms apart)

**Navigation:**
- Smooth color/background transitions on scroll
- Mobile menu slide-in: transform translateX(-100%) to translateX(0)

**Hover States:**
- Links: Subtle underline animation
- Buttons: Scale (1.02-1.05) and brightness shift
- Cards: Elevation increase or border glow

**Page Load:**
- Hero elements: Sequential fade-in (logo → heading → subtitle → CTA)
- Total sequence: 1.2-1.5 seconds

## Images

**Hero Image:** 
- Large, high-quality photograph of modern garment manufacturing (sewing machines, fabric, professional workspace)
- Alternative: Close-up of high-quality fabric or garment details
- Dark overlay for text contrast
- Position: Full-width, center-cropped, object-fit: cover

**Optional Section Images:**
- Production facility photos for credibility
- Fabric textures as background elements
- Quality control process visuals

## Accessibility

- Sufficient contrast ratios for all text
- Focus indicators for keyboard navigation
- ARIA labels for icon-only buttons
- Form labels properly associated
- Semantic HTML structure

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column, stacked elements)
- Tablet: 768px - 1024px (2 columns where appropriate)
- Desktop: > 1024px (full multi-column layouts)

**Key Adaptations:**
- Hero text scales down gracefully
- Grid columns collapse to single column
- Navigation transforms to burger menu
- Section padding reduces on mobile
- Font sizes scale responsively

This design creates a sophisticated, premium manufacturing website that mirrors venstella.com's elegant aesthetic while clearly communicating Aiko Lab's production capabilities and professional approach.