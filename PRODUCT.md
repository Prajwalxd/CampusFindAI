---
name: campusfind-ai
description: CampusFind AI - Premium lost and found campus items platform with AI-powered matching
metadata:
  type: project
  created: 2026-12-10
  updated: 2026-12-10
---

# CampusFind AI — Product Truth

## 1. Primary User & Job

**Who:** Two interconnected user groups:
- **College/university students** who have lost personal items on campus or found items belonging to others
- **Campus facilities/staff** who manage the institutional lost-and-found operation

**Situation:** A student realizes they've lost something (phone, laptop, ID, keys, backpack) somewhere across a sprawling campus — library, dining hall, lecture hall, gym, shuttle bus. They're stressed, time-pressed, and unsure where to start. Meanwhile, facilities staff are drowning in unclaimed items with no systematic way to match them to owners.

**Job to be done:** "Help me recover my lost belongings quickly and securely, or help me return what I've found to its rightful owner — without bureaucratic friction."

## 2. Meaningful Difference

**What it makes possible:** Recover lost items in **minutes, not days** — or never.

**Mechanism:** **AI-powered cross-referencing** that analyzes descriptions, images, locations, and timestamps across *both* lost reports and found submissions to surface matches humans would miss. The AI doesn't just keyword-match; it understands semantic similarity (e.g., "MacBook Pro 14" ≈ "Apple laptop silver"), visual features from photos, spatial-temporal proximity (same building, same day), and category-location patterns.

**Position:** Not a bulletin board. Not a form repository. An **active matching engine** that works while you sleep.

## 3. Durable Constraints & Assets

### Visual System (Locked for v1)
- **Light-mode-only** Stone/Indigo/Coral palette — no dark mode implementation
- **Tokens:** `tailwind.config.ts` + `app/globals.css` are authoritative
- **Backgrounds:** Zero-request SVG data URIs (noise, grid, dots, mesh hero, floating orbs)
- **Layer system:** `.layer-page`, `.layer-card`, `.layer-elevated`, `.layer-modal`
- **Glass utilities:** `.glass`, `.glass-strong`, `.glass-card`
- **Bento grid:** `.bento-grid`, `.bento-span-{2,3,4}`, `.bento-row-span-2`

### Typography System (Locked)
- **Inter** (`--font-inter`): Display + UI roles — weights 400/500/600/700
- **Instrument Serif** (`--font-instrument-serif`): Accent/editorial — weight 400, normal + italic
- **Space Mono** (`--font-mono`): Technical/mono — weights 400/700
- **Inline mixed-font utilities:** `.font-mixed-accent` (Serif italic), `.font-mixed-upright` (Serif upright), `.font-mixed-ui` (Inter), `.font-mixed-mono` (Space Mono), `.mixed-font-text` (line-height coordination)
- **Applied on:** Hero headline, CTA section, and other marketing moments

### Technical Stack (Locked)
- **Next.js 16.4.6** (App Router, Turbopack)
- **React 19.3.1**
- **Tailwind CSS v3.4**
- **TypeScript strict mode**
- **Path aliases:** `@/*` → project root
- **UI Components:** shadcn/ui-inspired patterns (Radix UI primitives) in `components/ui/`
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Notifications:** Sonner
- **Animations:** CSS only (bento-soft easing, stagger delays)

### Data & Architecture (Current State)
- **Mock data only:** `lib/mock-data.ts` — no database, auth, or external APIs
- **Production will require:** PostgreSQL/Supabase + Prisma, NextAuth.js, Mapbox token, OpenAI API key
- **Environment variables:** Documented in CLAUDE.md (`.env.local` template)

### Component Architecture
- **`components/ui/`**: Reusable primitives (Button, Card, Badge, Input, Modal, PixelLogo, BentoGrid, ParticleTag, RelativeTime, Select, DropdownMenu, Checkbox, Label, NavigationMenu, Menu, Switch)
- **`components/layout/`**: Header, Footer
- **`app/`**: App Router pages (home, auth, browse-found, report-lost, item/[id], dashboard, my-claims, settings, community)
- **`lib/`**: utils, types, mock-data

### Accessibility Baseline
- Semantic HTML5, proper heading hierarchy
- ARIA labels, roles, focus-visible states
- Skip link, reduced motion support
- Form validation with `aria-describedby`
- Touch targets (44px minimum via `.touch-target`)
- WCAG AA+ contrast on all text (verified in token definitions)

## 4. Anti-Goals (What This Is Not)

- ❌ A passive classifieds board
- ❌ A replacement for campus security/police for high-value theft
- ❌ A social network or messaging app
- ❌ A dark-mode-first product
- ❌ A multi-tenant SaaS (single-campus deployment model for v1)

## 5. Success Signals

- Median time-to-match < 30 minutes for items with photos
- >60% of lost reports receive at least one AI-suggested match within 24 hours
- >40% of matches result in verified handoff
- Student adoption: >25% of campus population active per semester
- Staff workload: >50% reduction in manual cataloging time