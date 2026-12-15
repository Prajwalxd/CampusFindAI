# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**CampusFind AI** - A premium lost and found campus items platform with AI-powered matching, interactive campus map, and conversational AI assistant.

- **Framework**: Next.js 16.4.6 (App Router) with Turbopack
- **React**: 19.3.1
- **Styling**: Tailwind CSS v3.4
- **Language**: TypeScript (strict mode)
- **UI Components**: Custom components inspired by shadcn/ui patterns (Radix UI primitives)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Animations**: CSS only (Framer Motion removed - unused)

## Common Commands

```bash
# Development
npm run dev          # Start dev server (Turbopack) at http://localhost:3000

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint (Next.js config with TypeScript rules)
```

## Architecture & Structure

### App Router (Next.js 16)
All pages use the App Router with Server Components by default. Client components are marked with `'use client'`.

```
app/
├── layout.tsx           # Root layout: providers, fonts, SEO, Header/Footer
├── page.tsx             # Home page
├── globals.css          # Design tokens + component styles (Tailwind @layer)
├── loading.tsx          # Global loading UI
├── not-found.tsx        # 404 page
├── auth/                # Auth pages (login, register, forgot-password)
├── browse-found/        # Searchable found items list
├── report-lost/         # 3-step guided form with photo upload
├── item/[id]/           # Dynamic item detail page
├── dashboard/           # User dashboard with sidebar navigation
├── my-claims/           # Claims management
├── settings/            # Profile, notifications, security tabs
└── community/           # Community posts feed
```

### Components
```
components/
├── ui/                  # Reusable UI primitives
│   ├── Button.tsx       # Variants: primary, accent, secondary, ghost, outline, glass, destructive | Sizes: sm, md, lg
│   ├── Card.tsx         # Variants: default, elevated, glass, outlined | Padding: none, sm, md, lg | Interactive flag
│   ├── Badge.tsx        # Status badges + variant system (primary, accent, success, warning, destructive, outline)
│   ├── Input.tsx        # Input, Textarea, Select with label/error/helper text
│   ├── Modal.tsx        # Modal + AlertDialog with focus management
│   └── PixelLogo.tsx    # CampusFind AI pixel art logo component
├── layout/
│   ├── Header.tsx       # Responsive nav, user menu, mobile drawer (liquid glass style)
│   └── Footer.tsx       # Link groups, contact info, social links
└── index.ts             # Barrel exports
```

### Library
```
lib/
├── utils.ts             # cn() helper, formatters, constants (CATEGORIES, LOCATIONS), status helpers
├── types.ts             # TypeScript interfaces (Item, User, Claim, Notification, AiMatch, SearchFilters)
└── mock-data.ts         # Mock data + helper functions (search, filter, getById)
```

### Configuration
- `tailwind.config.ts` - Design system tokens (colors, typography, spacing, shadows, animations, grid, background images)
- `tsconfig.json` - Strict TypeScript, path aliases `@/*`
- `next.config.js` - Image optimization (AVIF/WebP), package import optimization
- `eslint.config.mjs` - Next.js core-web-vitals + TypeScript configs
- `postcss.config.js` - PostCSS configuration

## Key Patterns & Conventions

### Path Aliases
```typescript
// tsconfig.json: "@/*": ["./*"]
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
```

### Client Components
All interactive components use `'use client'` directive at top of file.

### Form Handling
```typescript
// React Hook Form + Zod
const schema = z.object({ field: z.string().min(1) })
const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })
```

### Styling Approach
- Tailwind utility classes with `@layer components` for reusable patterns (`.layer-card`, `.btn-primary`, `.input-field`, `.bento-grid`)
- CSS variables for theming (light/dark mode via `:root` and `.dark`)
- Design tokens in `tailwind.config.ts` extended theme
- Bento box grid system: `.bento-grid`, `.bento-span-{2,3,4}`, `.bento-row-span-2`
- Layer system: `.layer-page`, `.layer-card`, `.layer-elevated`, `.layer-modal`
- Glass utilities: `.glass`, `.glass-strong`, `.glass-card`

### State Management
- React `useState`/`useReducer` for local state
- No global state library (Context used sparingly for theme/auth)
- Mock data in `lib/mock-data.ts` for development

### Accessibility
- Semantic HTML5, proper heading hierarchy
- ARIA labels, roles, focus-visible states
- Skip to main content link (`.skip-link`)
- Reduced motion support (`prefers-reduced-motion`)
- Form validation with `aria-describedby`
- Touch targets (44px minimum via `.touch-target`)

## Design System (from tailwind.config.ts)

### Colors (Light Mode Only - Stone/Indigo/Coral Palette)
- **Background**: `#FAFAF9` (stone-50)
- **Background Alt**: `#F5F5F4` (stone-100) - cards on page bg
- **Background Elevated**: `#FFFFFF` (white) - modals, dropdowns
- **Foreground**: `#1C1917` (stone-900)
- **Foreground Muted**: `#3F3A36` (darker stone-700) - WCAG AA+ on stone-50 (5.2:1)
- **Foreground Subtle**: `#524D48` (darker stone-600) - WCAG AA+ on stone-50 (6.1:1)
- **Border**: `#A8A29E` (stone-400) - stronger borders for visibility
- **Border Strong**: `#78716C` (stone-500)
- **Primary**: `#4F46E5` (indigo-600)
- **Primary Hover**: `#4338CA` (indigo-700)
- **Primary Light**: `#EEF2FF` (indigo-50)
- **Accent**: `#EA580C` (coral-600)
- **Accent Hover**: `#C2410C` (coral-700)
- **Accent Light**: `#FFF7ED` (coral-50)
- **Success**: `#16A34A` (green-600)
- **Destructive**: `#DC2626` (red-600)
- **Ring**: `#4F46E5` (indigo-600)

### Dark Mode (Placeholder - Ready for Future)
CSS variables defined in `.dark` class but not actively used.

### Typography
- **Display Font**: Instrument Serif (serif) - headings, editorial text (weight 400, normal + italic)
- **UI Font**: DM Sans (sans-serif) - body, UI elements (weights 400/500/600/700)
- **Alt UI Font**: Inter (sans-serif) - alternative UI, display roles (weights 400/500/600/700)
- **Mono Font**: Space Mono (monospace) - technical/mono (weights 400/700)
- **Scale**: `display-xl` (4.5rem) → `caption` (0.75rem)

### Shadows
- `xs` → `2xl` (layered, subtle)
- Brand glows: `glow-sm`, `glow`, `glow-lg` (indigo), `glow-coral` (coral)

### Animations
- `fadeIn`, `slideUp`, `slideDown`, `scaleIn`, `float`
- Stagger delays: `stagger-1` through `stagger-6`
- Reduced motion respected

### Grid System
- `bento`: `repeat(4, minmax(0, 1fr))` desktop
- `bento-tablet`: `repeat(2, minmax(0, 1fr))`
- `bento-mobile`: `repeat(1, minmax(0, 1fr))`
- Auto rows: `minmax(200px, auto)`

### Background Patterns (Zero Requests - SVG Data URIs)
- `bg-noise`: Subtle noise texture
- `bg-grid`: Fine grid lines
- `bg-dots`: Dot pattern
- `bg-mesh-hero`: Radial gradient mesh for hero sections
- Floating orbs: `.orb`, `.orb-1`, `.orb-2`, `.orb-3`

## Important Notes

### Next.js 16 Breaking Changes
This project uses Next.js 16 (not 14 as referenced in some docs). APIs, conventions, and file structure may differ from older versions. Check `node_modules/next/dist/docs/` for current guides.

### Mock Data Only
All data comes from `lib/mock-data.ts`. No database, auth, or external APIs are configured. For production, you'll need to:
- Add database (PostgreSQL/Supabase/Prisma)
- Implement NextAuth.js for authentication
- Add Mapbox token for real map
- Add OpenAI key for AI assistant
- Configure environment variables in `.env.local`

### Dev Server
- Runs on port 3000 (falls back to 3001 if busy)
- Uses Turbopack (`next dev` shows "Turbopack" badge)
- Hot module replacement enabled

### No Tests Configured
No test framework (Jest/Vitest/Playwright) is currently set up. Add if needed.

### Design System Evolution
The current implementation uses a **Stone/Indigo/Coral** palette (light mode only) which differs from the teal/orange palette documented in README.md. The CLAUDE.md reflects the actual implementation in `tailwind.config.ts` and `globals.css`.

## Environment Variables (for production)
Create `.env.local` with:
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
# DATABASE_URL=...
# NEXT_PUBLIC_MAPBOX_TOKEN=...
# OPENAI_API_KEY=...
# NEXTAUTH_SECRET=...
# NEXTAUTH_URL=...
```