# CampusFind AI

A premium, responsive lost and found campus items website built with Next.js 16, Tailwind CSS, and custom UI components inspired by shadcn/ui. Features AI-powered matching, interactive campus map, and a conversational AI assistant.

## ✨ Features

- **AI-Powered Matching** - Smart algorithms match lost and found items using descriptions, images, location, and time data
- **Interactive Campus Map** - Visualize lost and found locations with real-time clustering *(Planned)*
- **Conversational AI Assistant** - Natural language interface for reporting, searching, and claiming items *(Planned)*
- **Secure Claim System** - Multi-step verification process with proof-of-ownership requirements
- **Real-time Notifications** - Instant alerts for matches, claims, and messages
- **Responsive Design** - Mobile-first, works beautifully on all devices
- **Accessibility First** - WCAG 2.1 AA compliant with proper ARIA labels, focus management, and reduced motion support

## 🎨 Design System

### Color Palette (Stone + Indigo + Coral) - Light Mode Only

- **Background**: `#FAFAF9` (stone-50) - Warm off-white base
- **Background Alt**: `#F5F5F4` (stone-100) - Cards on page background
- **Background Elevated**: `#FFFFFF` (white) - Modals, dropdowns
- **Foreground**: `#1C1917` (stone-900) - Primary text
- **Foreground Muted**: `#3F3A36` (darker stone-700) - WCAG AA+ on stone-50 (5.2:1)
- **Foreground Subtle**: `#524D48` (darker stone-600) - WCAG AA+ on stone-50 (6.1:1)
- **Border**: `#A8A29E` (stone-400) - Stronger borders for visibility
- **Border Strong**: `#78716C` (stone-500)
- **Primary**: `#4F46E5` (indigo-600) - Trust, technology, innovation
- **Primary Hover**: `#4338CA` (indigo-700)
- **Primary Light**: `#EEF2FF` (indigo-50)
- **Accent**: `#EA580C` (coral-600) - Action, warmth, energy
- **Accent Hover**: `#C2410C` (coral-700)
- **Accent Light**: `#FFF7ED` (coral-50)
- **Success**: `#16A34A` (green-600)
- **Destructive**: `#DC2626` (red-600)

**Dark mode**: Not implemented. The product is light-mode-first.

### Typography

- **Display Font**: Instrument Serif (serif) - Headings, editorial text (weight 400, normal + italic)
- **UI Font**: DM Sans (sans-serif) - Body, UI elements (weights 400/500/600/700)
- **Alt UI Font**: Inter (sans-serif) - Alternative UI, display roles (weights 400/500/600/700)
- **Mono Font**: Space Mono (monospace) - Technical/mono (weights 400/700)
- **Scale**: `display-xl` (4.5rem) → `caption` (0.75rem)

### Visual Style: Bento Box Grid

- Asymmetric grid layout with varied card spans
- Rounded corners (16-24px via `rounded-2xl`)
- Layered shadow system (`xs` → `2xl` + brand glows)
- Liquid glass effects (backdrop-blur, transparency)
- Clean transitions (150-200ms, cubic-bezier easing)
- Zero-request SVG background patterns (noise, grid, dots, mesh)

## 📱 Pages

| Page | Route | Description | Status |
|------|-------|-------------|--------|
| Home | `/` | Landing page with hero, stats, features, recent activity | ✅ Complete |
| Browse Found | `/browse-found` | Searchable, filterable list of found items | ✅ Complete |
| Report Lost | `/report-lost` | 3-step guided form with photo upload | ✅ Complete |
| Item Detail | `/item/[id]` | Full item view with gallery, claims, AI tags | ✅ Complete |
| Dashboard | `/dashboard` | User dashboard with reports, claims, activity | ✅ Complete |
| My Claims | `/my-claims` | Claim management with status tracking | ✅ Complete |
| Settings | `/settings` | Profile, notifications, security tabs | ✅ Complete |
| Login | `/auth/login` | Authentication with social providers | ✅ Complete |
| Register | `/auth/register` | Account creation with password strength | ✅ Complete |
| Forgot Password | `/auth/forgot-password` | 3-step password reset flow | ✅ Complete |
| Community | `/community` | Community posts feed | ✅ Complete |

## 🛠 Tech Stack

- **Framework**: Next.js 16.4.6 (App Router) with Turbopack
- **React**: 19.3.1
- **Styling**: Tailwind CSS v3.4
- **Components**: Custom UI primitives (Radix UI patterns via @base-ui/react)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Animations**: CSS only (Framer Motion removed - unused)
- **TypeScript**: Strict mode enabled

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone and navigate
cd campusfind-ai

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
campusfind-ai/
├── app/                          # Next.js App Router pages
│   ├── auth/                     # Authentication pages
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── browse-found/             # Browse found items
│   ├── report-lost/              # Report lost item (3-step)
│   ├── item/[id]/                # Item detail page
│   ├── dashboard/                # User dashboard
│   ├── my-claims/                # Claims management
│   ├── settings/                 # User settings
│   ├── community/                # Community posts feed
│   ├── globals.css               # Global styles + design tokens
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Home page
│   ├── loading.tsx               # Loading UI
│   └── not-found.tsx             # 404 page
├── components/
│   ├── ui/                       # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Modal.tsx
│   │   ├── PixelLogo.tsx
│   │   ├── BentoGrid.tsx
│   │   ├── ParticleTag.tsx
│   │   ├── RelativeTime.tsx
│   │   ├── Select.tsx
│   │   ├── DropdownMenu.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Label.tsx
│   │   ├── NavigationMenu.tsx
│   │   ├── Menu.tsx
│   │   └── Switch.tsx
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── index.ts                  # Barrel exports
├── lib/
│   ├── utils.ts                  # Utility functions (cn, formatters, constants)
│   ├── types.ts                  # TypeScript types
│   ├── mock-data.ts              # Mock data for development
│   └── auth-context.tsx          # Auth context provider
├── public/                       # Static assets
├── tailwind.config.ts            # Tailwind configuration (design tokens)
├── tsconfig.json                 # TypeScript configuration
├── next.config.js                # Next.js configuration
├── postcss.config.js             # PostCSS configuration
├── eslint.config.mjs             # ESLint configuration
└── package.json
```

## ♿ Accessibility Features

- Semantic HTML5 elements
- Proper heading hierarchy (h1-h6)
- ARIA labels and roles
- Focus visible states
- Keyboard navigation support
- Skip to main content link
- Reduced motion support
- Color contrast ratios (WCAG AA+ documented)
- Screen reader announcements
- Form validation with `aria-describedby`
- Touch targets (44px minimum)

## 🎯 Performance Optimizations

- Next.js Image optimization (WebP/AVIF)
- Font optimization with `next/font` (Instrument Serif 400, DM Sans 400-700, Inter 400-700, Space Mono 400/700)
- Code splitting by route
- Dynamic imports for heavy components
- CSS-based animations (GPU accelerated)
- Minimal JavaScript bundle
- Proper caching headers
- Zero-request background patterns (SVG data URIs)

## 🔧 Customization

### Colors

Edit `tailwind.config.ts` to modify the color palette:

```typescript
colors: {
  indigo: { 50: '#eef2ff', ..., 950: '#1e1b4b' },
  coral: { 50: '#fff7ed', ..., 950: '#431407' },
  stone: { 50: '#fafaf9', ..., 950: '#0c0a09' },
  // Semantic aliases
  background: '#fafaf9',
  foreground: '#1c1917',
  primary: '#4f46e5',
  accent: '#ea580c',
  // ...
}
```

### Typography

Modify font families in `tailwind.config.ts`:

```typescript
fontFamily: {
  display: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
  ui: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
  inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
  mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
}
```

### Spacing & Shadows

Adjust spacing scale, shadow system, border radius, and animations in `tailwind.config.ts`.

## 📝 License

MIT License - feel free to use for your campus or organization.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting (`npm run lint`)
5. Submit a pull request

## 📞 Support

- Email: support@campusfind.ai
- Documentation: /docs
- Issues: GitHub Issues

---

Built with ❤️ for campus communities everywhere.