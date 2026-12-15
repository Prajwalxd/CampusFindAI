---
name: CampusFind AI
description: Premium lost and found campus items platform with AI-powered matching
colors:
  primary: "#4f46e5"
  primary-hover: "#4338ca"
  primary-light: "#eef2ff"
  primary-foreground: "#ffffff"
  accent: "#ea580c"
  accent-hover: "#c2410c"
  accent-light: "#fff7ed"
  accent-foreground: "#ffffff"
  success: "#16a34a"
  success-light: "#f0fdf4"
  warning: "#f97316"
  warning-light: "#fff7ed"
  destructive: "#dc2626"
  destructive-light: "#fef2f2"
  background: "#fafaf9"
  background-alt: "#f5f5f4"
  background-elevated: "#ffffff"
  foreground: "#1c1917"
  foreground-muted: "#3f3a36"
  foreground-subtle: "#524d48"
  border: "#a8a29e"
  border-strong: "#78716c"
  ring: "#4f46e5"
  ring-offset: "#ffffff"
typography:
  display:
    fontFamily: "var(--font-inter), system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "var(--font-inter), system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "var(--font-inter), system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "var(--font-inter), system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "var(--font-inter), system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  caption:
    fontFamily: "var(--font-inter), system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  accent:
    fontFamily: "var(--font-instrument-serif), Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
    fontStyle: "italic"
rounded:
  xs: "0.25rem"
  sm: "0.375rem"
  DEFAULT: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  "2xl": "2rem"
  full: "9999px"
spacing:
  "0": "0"
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "7": "1.75rem"
  "8": "2rem"
  "10": "2.5rem"
  "12": "3rem"
  "16": "4rem"
  "20": "5rem"
  "24": "6rem"
  "32": "8rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "1.5rem 2.25rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.lg}"
    padding: "1.5rem 2.25rem"
  button-accent-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.background-elevated}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "1.5rem 2.25rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "1.5rem 2.25rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "1.5rem 2.25rem"
  button-glass:
    backgroundColor: "rgba(255,255,255,0.8)"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "1.5rem 2.25rem"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    padding: "1.5rem 2.25rem"
  card-default:
    backgroundColor: "rgba(255,255,255,0.8)"
    textColor: "{colors.foreground}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  card-elevated:
    backgroundColor: "rgba(255,255,255,0.95)"
    textColor: "{colors.foreground}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  card-glass:
    backgroundColor: "rgba(255,255,255,0.7)"
    textColor: "{colors.foreground}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  card-outlined:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  input-field:
    backgroundColor: "{colors.background-elevated}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "0.75rem 1rem"
  input-field-focus:
    borderColor: "{colors.primary}"
    ringColor: "{colors.primary}"
  badge-primary:
    backgroundColor: "{colors.primary-light}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.75rem"
  badge-accent:
    backgroundColor: "{colors.accent-light}"
    textColor: "{colors.accent}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.75rem"
  badge-success:
    backgroundColor: "{colors.success-light}"
    textColor: "{colors.success}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.75rem"
  badge-warning:
    backgroundColor: "{colors.warning-light}"
    textColor: "{colors.warning}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.75rem"
  badge-destructive:
    backgroundColor: "{colors.destructive-light}"
    textColor: "{colors.destructive}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.75rem"
  badge-outline:
    backgroundColor: "transparent"
    textColor: "{colors.foreground-muted}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.75rem"
  modal:
    backgroundColor: "{colors.background-elevated}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
---

# Design System: CampusFind AI

## Overview

**Creative North Star: "The Warm Intelligence Layer"**

CampusFind AI's design system expresses trustworthy technology wrapped in human warmth. The palette draws from warm stone neutrals—never cold slate or yellow cream—paired with indigo-violet for trust and technology, and coral for action and energy. This isn't a dark-mode-first product; light mode is the primary experience, with dark mode as a future-ready placeholder.

The system uses a layered glassmorphism language: four elevation layers (page, card, elevated, modal) built on backdrop-blur and semi-transparent whites. This creates depth without heavy shadows, fitting a campus environment that feels open and approachable. The bento grid (4-column desktop, 2-column tablet, 1-column mobile) provides a flexible spatial rhythm for content cards.

Typography pairs Inter (UI, display, body) with Instrument Serif italic for editorial moments—headlines, accent words, logo wordmark. The serif brings a human, slightly academic character that suits a campus context without feeling institutional.

Motion is purposeful: cubic-bezier "bento-soft" (0.25, 0, 0.25, 1) for hover/tap transitions. Reduced motion is respected globally.

**Key Characteristics:**
- Warm stone neutrals (stone-50 page, stone-100 cards-on-page, white elevated)
- Indigo-violet primary (#4F46E5) for trust/technology; coral accent (#EA580C) for action/warmth
- Four-layer glass elevation system with backdrop-blur
- Bento grid: 4/2/1 columns, minmax(200px, auto) rows
- Inter + Instrument Serif italic typography pairing
- Bento-soft easing (cubic-bezier); staggered entrance animations
- Zero-request background patterns (SVG data URIs for noise, grid, dots, mesh gradients)

## Colors

The palette is organized by semantic role, not hue. Light mode is the designed experience; dark mode tokens exist as placeholders in CSS variables but are not actively used.

### Primary
- **Deep Indigo-Violet** (#4F46E5 / oklch(49% 0.24 264)): Primary actions, links, focus rings, brand moments. The color of trust and technology. Used on ≤15% of any screen—its rarity is the point.
- **Indigo Hover** (#4338CA): Primary button hover, link hover.
- **Indigo Wash** (#EEF2FF): Subtle backgrounds for primary-adjacent content (badges, icon containers, section accents).

### Accent
- **Vibrant Coral** (#EA580C / oklch(63% 0.24 28)): Secondary CTAs, destructive-adjacent warnings, energy moments. Warmer than red, more energetic than orange. Used sparingly for "do this now" actions.
- **Coral Hover** (#C2410C): Accent button hover.
- **Coral Wash** (#FFF7ED): Accent badge backgrounds, subtle highlights.

### Success
- **Leaf Green** (#16A34A): Confirmed states, resolved items, positive confirmations.
- **Green Wash** (#F0FDF4): Success badge backgrounds.

### Destructive
- **Clear Red** (#DC2626): Truly destructive actions (delete, reject), lost-item status.
- **Red Wash** (#FEF2F2): Destructive badge backgrounds.

### Neutral
- **Warm Stone 50** (#FAFAF9): Page background. The canvas.
- **Warm Stone 100** (#F5F5F4): Card background on page background. Subtle separation.
- **White** (#FFFFFF): Elevated surfaces—modals, dropdowns, toasts. Maximum contrast.
- **Stone 900** (#1C1917): Primary text. High contrast on stone-50 (15.3:1).
- **Darker Stone 700** (#3F3A36): Muted text. WCAG AA+ on stone-50 (5.2:1).
- **Darker Stone 600** (#524D48): Subtle text, placeholders. WCAG AA+ on stone-50 (6.1:1).
- **Stone 400** (#A8A29E): Default borders. Visible but not loud.
- **Stone 500** (#78716C): Strong borders, focus states, input icons.

### Named Rules
**The One Voice Rule.** Primary indigo appears on ≤15% of any given screen. Its rarity is the signal. Accent coral appears on ≤8%. If everything is primary, nothing is.

**The Contrast Floor Rule.** No text on stone-50 background may be lighter than stone-600 (#524D48, 6.1:1). Muted text uses stone-700 (#3F3A36, 5.2:1). This is not a suggestion.

**The Wash Rule.** Semantic colors (primary, accent, success, destructive) never appear as raw backgrounds on the page. They appear only as washes (50/100 lightness steps) behind text or icons of the same hue. Full-saturation backgrounds are reserved for buttons and badges only.

## Typography

**Display Font:** Inter (variable, 400–700) — headlines, UI, body  
**Accent Font:** Instrument Serif (400 italic, 500 upright) — editorial moments, logo wordmark, accent words in headlines  
**Mono Font:** Space Mono (400, 700) — code, technical labels, timestamps  

**Character:** Inter provides clean, legible, modern UI neutrality. Instrument Serif italic introduces a human, slightly scholarly warmth—fitting for a campus product—without feeling dusty. The pairing reads as "smart but approachable."

### Hierarchy
- **Display XL** (700, 4.5rem/1.1, -0.02em): Hero headlines only. Paired with accent italic for mixed-font editorial moments.
- **Display LG** (700, 3.75rem/1.1, -0.02em): Page titles, major section heads.
- **Display MD** (700, 3rem/1.2, -0.01em): Section headlines.
- **Display SM** (700, 2.25rem/1.3): Card titles, subsection heads.
- **Heading XL** (600, 1.875rem/1.3): Section titles within cards.
- **Heading LG** (600, 1.5rem/1.4): Card titles.
- **Heading MD** (600, 1.25rem/1.4): Subsection titles.
- **Heading SM** (600, 1.125rem/1.4): Minor titles.
- **Body LG** (400, 1.125rem/1.6): Lead paragraphs, important body copy.
- **Body** (400, 1rem/1.6): Standard body text. Max line length 65ch via `.prose-readable`.
- **Body SM** (400, 0.875rem/1.5): Secondary UI text, form labels, metadata.
- **Caption** (400, 0.75rem/1.5): Timestamps, footnotes, badge text.
- **Accent** (400 italic, 1.5rem/1.4): Editorial words within headlines, logo wordmark.

### Named Rules
**The Mixed-Font Rule.** Instrument Serif italic appears only as accent words within Inter headlines (`.mixed-font-text > span.font-mixed-accent`), never as body copy. The logo wordmark is the one standalone exception.

**The Prose Rule.** Body text exceeding 2 lines uses `.prose-readable` (max-width 65ch, text-wrap: pretty, leading-relaxed). Headlines use `text-wrap: balance`.

## Layout

**Spatial Model:** 4px base unit (Tailwind spacing scale). Container max-width 80rem (1280px) with responsive padding: 1rem mobile, 1.5rem tablet, 2rem desktop.

**Grid System:** Bento grid — `grid-template-columns: repeat(4, minmax(0, 1fr))` desktop, `repeat(2, minmax(0, 1fr))` tablet (≥640px), `repeat(1, minmax(0, 1fr))` mobile. Auto rows: `minmax(200px, auto)`. Span utilities: `.bento-span-2/3/4`, `.bento-row-span-2`.

**Section Rhythm:** `.section` = `py-16 sm:py-24 lg:py-32` (4rem → 6rem → 8rem vertical padding). Consistent vertical rhythm across pages.

**Density:** Comfortable by default. Touch targets minimum 44×44px (`.touch-target`). Buttons: 48px (md), 40px (sm), 56px (lg). Inputs: 48px minimum.

**Responsive Breakpoints:** Tailwind defaults (sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px). Bento grid shifts at sm and lg.

## Elevation & Depth

The system uses **tonal layering with glassmorphism**, not traditional shadows. Four layers create depth:

- **Layer 0 — Page** (`.layer-page`): `bg-background` (stone-50). The canvas.
- **Layer 1 — Card** (`.layer-card`): `bg-background-elevated/80 backdrop-blur-md border border-border/60 shadow-sm`. Default cards, content containers.
- **Layer 2 — Elevated** (`.layer-elevated`): `bg-background-elevated/95 backdrop-blur-lg border border-border/40 shadow-lg`. Hover states, dropdowns, search bar, floating panels.
- **Layer 3 — Modal** (`.layer-modal`): `bg-background-elevated backdrop-blur-xl border border-border/30 shadow-2xl`. Modals, dialogs, mobile menus.

**Glass Utilities:** `.glass` (60% white, blur-md), `.glass-strong` (80% white, blur-lg), `.glass-card` (70% white, blur-md, subtle border).

**Shadow Vocabulary** (used sparingly, mostly for glow effects):
- **xs** (0 1px 2px rgb(15 15 15 / 0.04)): Subtle card rest.
- **sm** (0 1px 3px ...): Default card.
- **DEFAULT** (0 4px 6px ...): Elevated card.
- **lg** (0 20px 25px ...): Dropdowns.
- **xl** (0 25px 50px ...): Modals.
- **2xl** (0 35px 60px ...): Maximum elevation.
- **glow-sm** (0 0 15px rgb(79 70 229 / 0.25)): Primary button hover.
- **glow** (0 0 25px rgb(79 70 229 / 0.3)): Primary focus/active.
- **glow-lg** (0 0 40px rgb(79 70 229 / 0.35)): Strong primary moments.
- **glow-coral** (0 0 25px rgb(234 88 12 / 0.3)): Accent button hover.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest (Layer 1 card = subtle border + blur, no visible shadow). Shadows appear only as response to state: hover (shadow-lg), elevation (Layer 2/3), focus (glow rings). The page never feels "shadow-heavy."

**The Blur Hierarchy Rule.** Backdrop blur increases with elevation: md (card) → lg (elevated) → xl (modal). This is the primary depth cue, not shadow opacity.

## Shapes

**Corner Language:** Continuous scale from 4px (xs) to 32px (2xl), plus full (pill).
- **xs (4px)** — Pills, badges, small chips
- **sm (6px)** — Buttons, inputs, selects
- **DEFAULT (8px)** — Default card radius (overridden to 2xl in component)
- **md (12px)** — Card-lg, larger containers
- **lg (16px)** — Card-xl, hero sections
- **xl (24px)** — Full-screen sections, modals
- **2xl (32px)** — Immersive containers
- **full (9999px)** — Pills, avatar circles, floating action button

**Component Radii:**
- Buttons: lg (12px) md, md (8px) sm, xl (16px) lg
- Cards: 2xl (32px) — generous, friendly
- Inputs: lg (12px)
- Badges: full (pill)
- Modals: 2xl (32px)
- Dropdowns/floating panels: xl (24px)

**Borders:** Default 1px solid `border-border/60` (stone-400 @ 60%). Stronger borders use `border-border-strong` (stone-500). Glass borders use `border-border/30` or `border-background-elevated/50`.

**Clipping:** `overflow-hidden` on cards contains child radii. No custom clip-paths in the current system.

## Components

### Buttons
**Character:** Tactile, confident, springy. Every variant has `active:scale-[0.97]` press feedback, `transition-all duration-fast ease-bento-soft`, and focus-visible ring (2px ring-ring, 2px offset).

**Variants:**
- **Primary** (`.btn-primary`): Indigo bg, white text, indigo-hover hover + glow-sm shadow. Main CTA.
- **Accent** (`.btn-accent`): Coral bg, white text, coral-hover hover + glow-coral shadow. Secondary CTA, energetic actions.
- **Secondary** (`.btn-secondary`): White bg, stone-900 text, stone-500 border. Stone-100 hover + shadow-sm. Default non-primary actions.
- **Ghost** (`.btn-ghost`): Transparent, stone-900 text. Stone-100 hover. Subtle actions, toolbar buttons.
- **Outline** (`.btn-outline`): Transparent, stone-400 border, stone-900 text. Stone-100 hover + primary/30 border. Alternative actions.
- **Glass** (`.btn-glass`): Glass-strong bg, stone-900 text, stone-400/30 border. White/90 hover + border/50. Over imagery, header actions.
- **Destructive** (`.btn-destructive`): Red bg, white text. Red/90 hover + glow-sm. Delete, reject, remove.

**Sizes:** sm (px-4 py-2, caption, 40px h), md (px-6 py-3, body-sm, 48px h), lg (px-8 py-4, body-lg, 56px h).

**States:** Hover (bg shift + subtle shadow/glow), Active (scale 0.97), Focus-visible (2px ring), Disabled (opacity-50, no pointer).

### Cards
**Character:** Generous, glass-layered, interactive-ready. 32px radius (2xl), overflow-hidden.

**Variants:**
- **Default** (`.layer-card`): 80% white, blur-md, stone-400/60 border, shadow-sm. Standard content cards.
- **Elevated** (`.layer-elevated`): 95% white, blur-lg, stone-400/40 border, shadow-lg. Hover targets, dropdowns.
- **Glass** (`.glass-card`): 70% white, blur-md, white/50 border. Over imagery, feature highlights.
- **Outlined** (`.bg-transparent border border-border-strong`): No bg, strong border. High-contrast boundaries.

**Padding:** none / sm (1rem) / md (1.5rem) / lg (2rem).

**Interactive:** `isInteractive` prop adds `active:scale-[0.98] active:shadow-sm cursor-pointer`.

**Sub-components:** CardHeader, CardTitle (display font, heading-lg), CardDescription (body-sm, muted), CardContent, CardFooter (border-t, mt-4 pt-4).

### Badges
**Character:** Pill-shaped, semantic color washes with matching text, subtle border at 20% opacity.

**Variants:**
- **Primary** — Indigo wash + indigo text + indigo/20 border
- **Accent** — Coral wash + coral text + coral/20 border
- **Success** — Green wash + green text + green/20 border
- **Warning** — Coral wash + coral text + coral/20 border (reuses accent palette)
- **Destructive** — Red wash + red text + red/20 border
- **Outline** — Transparent, stone-500 border, muted text. Stone-100 hover.

**Status Aliases:** lost→destructive, found→success, claimed→primary, pending→warning, resolved→success, approved→success, rejected→destructive.

**Sizes:** sm (px-2 py-0.5, caption), md (px-3 py-1, caption), lg (px-4 py-1.5, body-sm).

### Inputs / Fields
**Character:** Clean, accessible, glass-ready. 48px minimum height, 12px radius, full-width.

**Base** (`.input-field`): White bg, stone-400 border, stone-900 text, stone-600 placeholder. Hover: primary/30 border. Focus: 2px primary ring, 2px offset, primary border.

**Glass Variant** (`.input-field-glass`): Glass bg, stone-400/30 border. Same focus.

**Label** (`.label-text`): Body-sm, medium, stone-900, mb-2. Required asterisk in destructive.

**Error** (`.input-error`): Destructive border, destructive focus ring.

**Helper** (`.helper-text`): Body-sm, muted, mt-1.

**Error Text** (`.error-text`): Body-sm, destructive, mt-1, flex with icon.

**Select:** Same as input, with custom SVG chevron (stone-500 stroke), `appearance-none`, `pr-10`.

### Navigation
**Header** (`.header-liquid`): Sticky, liquid glass gradient (white/85→65→45), blur(24px) saturate(180%), subtle bottom border + inner highlight + layered shadows. Scrolled state: more opaque (95→85→70), stronger shadows, darker border. Reduced motion: blur(8px), static 95% white, no gradient animation.

**Desktop Links:** Body-sm, medium, muted→foreground hover, primary when active. Active scale 0.97.

**Mobile Drawer:** Slide-down animation (250ms cubic-bezier). Full-width links with rounded-xl, active state: primary/10 bg + primary text.

**User Menu / Notifications:** Layer-modal (white, blur-xl, shadow-xl), animate-scale-in (spring), positioned from trigger.

**Footer:** Stone-100 bg, stone-400/60 top border. 5-column grid (brand + 3 nav + contact). Links: muted→primary hover.

### Pixel Logo
**Character:** Playful, distinctive, scalable. SVG search icon (circle + diagonal + crosshair) in primary, 3× size multiplier. Optional wordmark in Instrument Serif italic, heading-md, medium, foreground.

**Sizes:** `size` prop multiplies base 3× (default size=9 → 27px icon).

### Background Patterns (Zero Requests)
- **Noise** (`.bg-noise`): SVG fractal noise, 4% opacity.
- **Grid** (`.bg-grid`): 24×24px fine lines, indigo-200 stroke @ 0.5px.
- **Dots** (`.bg-dots`): 16×16px grid, 1px dots, indigo-200.
- **Mesh Hero** (`.bg-mesh-hero`): Three radial gradients (indigo-50 top-left, coral-50 top-right, stone-50 center) + stone-50 base.
- **Orbs** (`.orb-1/2/3`): Absolute, blur-3xl, opacity-20, animate-float (8s ease-in-out). Indigo-400, coral-400, indigo-300.

## Do's and Don'ts

### Do:
- **Do** use the layer system (page → card → elevated → modal) for depth. Don't invent new shadow levels.
- **Do** pair Inter headlines with Instrument Serif italic accent words via `.mixed-font-text > .font-mixed-accent`. This is the signature typographic move.
- **Do** use semantic color washes (primary-light, accent-light, etc.) behind text/icons of the same hue. Never raw saturated backgrounds.
- **Do** respect the 4px spacing base. All padding, gaps, margins come from the Tailwind scale.
- **Do** use the bento grid for multi-card layouts. Span utilities (2/3/4) handle responsive composition.
- **Do** apply `transition-all duration-fast ease-bento-soft` to interactive elements. The bento-soft curve is the brand's motion signature.
- **Do** ensure touch targets ≥44px (`.touch-target`). Buttons, inputs, links in dense areas.
- **Do** use `text-wrap: balance` on headlines, `text-wrap: pretty` on body (via `.prose-readable`).
- **Do** use StatusBadge for item statuses—it maps to the correct semantic variant automatically.

### Don't:
- **Don't** use stone-500 or lighter for text on stone-50 background. The floor is stone-600 (#524D48, 6.1:1).
- **Don't** apply primary indigo to more than ~15% of a screen. It loses its signal power.
- **Don't** use coral accent for primary actions. Coral = energy/secondary, Indigo = trust/primary.
- **Don't** add box-shadow to Layer 1 cards at rest. The border + blur is the depth cue. Shadows are for state response.
- **Don't** use Instrument Serif for body copy or UI labels. It's an accent font only.
- **Don't** create custom radii outside the defined scale (xs→2xl→full). The 32px card radius is intentional.
- **Don't** use the grid/dots/noise patterns on elevated surfaces (white bg). They're for page/section backgrounds only.
- **Don't** skip focus-visible rings. Every interactive element has `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`.
- **Don't** use the dark mode tokens in production—they're placeholders. The product is light-mode-first.

---

Impeccable found setup issues in your project. Run `/impeccable doctor` to see them. Fixing them lets Impeccable catch design problems as you build.