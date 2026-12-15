import type { Config } from 'tailwindcss'
import tailwindcssAnimate from 'tailwindcss-animate'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        // CampusFind AI - New Design System (Light Mode Only)
        // Primary: Indigo-Violet (Trust + Technology + Innovation)
        indigo: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        // Accent: Coral (Action + Warmth + Energy)
        coral: {
          50:  '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        // Neutral: Warm Stone (Not cold slate, not yellow cream)
        stone: {
          50:  '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
        // Semantic Aliases (Light Mode Only) - Updated for WCAG AA+ contrast
        background: '#fafaf9',        // stone-50
        'background-alt': '#f5f5f4',  // stone-100 (cards on page bg)
        'background-elevated': '#ffffff', // white (modals, dropdowns)
        foreground: '#1c1917',        // stone-900
        'foreground-muted': '#3f3a36', // darker stone-700 - WCAG AA+ on stone-50 (5.2:1)
        'foreground-subtle': '#524d48', // darker stone-600 - WCAG AA+ on stone-50 (6.1:1)
        border: '#a8a29e',            // stone-400 - stronger borders
        'border-strong': '#78716c',   // stone-500
        primary: '#4f46e5',           // indigo-600
        'primary-hover': '#4338ca',   // indigo-700
        'primary-light': '#eef2ff',   // indigo-50
        'primary-foreground': '#ffffff',
        accent: '#ea580c',            // coral-600
        'accent-hover': '#c2410c',    // coral-700
        'accent-light': '#fff7ed',    // coral-50
        'accent-foreground': '#ffffff',
        success: '#16a34a',           // green-600
        'success-light': '#f0fdf4',
        warning: '#f97316',           // coral-500 (reuse accent)
        'warning-light': '#fff7ed',
        destructive: '#dc2626',       // red-600
        'destructive-light': '#fef2f2',
        ring: '#4f46e5',              // indigo-600
        'ring-offset': '#ffffff',
        // Card
        card: {
          DEFAULT: '#ffffff',
          foreground: '#1c1917',
        },
        muted: {
          DEFAULT: '#f5f5f4',         // stone-100
          foreground: '#44403c',      // stone-700 - WCAG AA
        },
      },
      fontFamily: {
        display: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
        ui: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        accent: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
        hook: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['2.25rem', { lineHeight: '1.3' }],
        'heading-xl': ['1.875rem', { lineHeight: '1.3' }],
        'heading-lg': ['1.5rem', { lineHeight: '1.4' }],
        'heading-md': ['1.25rem', { lineHeight: '1.4' }],
        'heading-sm': ['1.125rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.5' }],
      },
      spacing: {
        '0': '0',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '7': '1.75rem',
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '32': '8rem',
      },
      borderRadius: {
        'xs': '0.25rem',    // 4px — pills, badges
        'sm': '0.375rem',   // 6px — buttons, inputs
        'DEFAULT': '0.5rem', // 8px — default card
        'md': '0.75rem',    // 12px — card-lg
        'lg': '1rem',       // 16px — card-xl
        'xl': '1.5rem',     // 24px — hero sections
        '2xl': '2rem',      // 32px — full-screen
        'full': '9999px',
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgb(15 15 15 / 0.04)',
        'sm': '0 1px 3px 0 rgb(15 15 15 / 0.06), 0 1px 2px -1px rgb(15 15 15 / 0.04)',
        'DEFAULT': '0 4px 6px -1px rgb(15 15 15 / 0.06), 0 2px 4px -2px rgb(15 15 15 / 0.04)',
        'md': '0 10px 15px -3px rgb(15 15 15 / 0.06), 0 4px 6px -4px rgb(15 15 15 / 0.04)',
        'lg': '0 20px 25px -5px rgb(15 15 15 / 0.06), 0 8px 10px -6px rgb(15 15 15 / 0.04)',
        'xl': '0 25px 50px -12px rgb(15 15 15 / 0.1), 0 12px 16px -8px rgb(15 15 15 / 0.06)',
        '2xl': '0 35px 60px -15px rgb(15 15 15 / 0.12), 0 16px 24px -10px rgb(15 15 15 / 0.08)',
        // Brand glows
        'glow-sm': '0 0 15px -3px rgb(79 70 229 / 0.25)',
        'glow': '0 0 25px -5px rgb(79 70 229 / 0.3)',
        'glow-lg': '0 0 40px -8px rgb(79 70 229 / 0.35)',
        'glow-coral': '0 0 25px -5px rgb(234 88 12 / 0.3)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',
        'slow': '300ms',
        'enter': '500ms',
        'reveal': '700ms',
      },
      transitionTimingFunction: {
        'bento': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bento-soft': 'cubic-bezier(0.25, 0, 0.25, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'out': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'reveal': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'move-in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      gridTemplateColumns: {
        'bento': 'repeat(4, minmax(0, 1fr))',
        'bento-tablet': 'repeat(2, minmax(0, 1fr))',
        'bento-mobile': 'repeat(1, minmax(0, 1fr))',
      },
      gridAutoRows: {
        'bento': 'minmax(200px, auto)',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
        'grid': "url(\"data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 24 0 L 0 0 0 24' fill='none' stroke='%23c7d2fe' stroke-width='0.5'/%3E%3C/svg%3E\")",
        'dots': "url(\"data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='8' cy='8' r='1' fill='%23c7d2fe'/%3E%3C/svg%3E\")",
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
        'scale-in': 'scaleIn 0.2s ease-out forwards',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.23, 1, 0.32, 1) both',
        'fade-in-smooth': 'fadeIn 0.7s cubic-bezier(0.23, 1, 0.32, 1) both',
        'scale-in-smooth': 'scaleIn 0.18s cubic-bezier(0.23, 1, 0.32, 1) both',
        'page-enter': 'pageEnter 0.4s cubic-bezier(0.23, 1, 0.32, 1) both',
        'modal-in': 'modalIn 0.25s cubic-bezier(0.23, 1, 0.32, 1) both',
        'backdrop-in': 'fadeIn 0.25s cubic-bezier(0.23, 1, 0.32, 1) both',
        'header-in': 'headerIn 0.5s cubic-bezier(0.23, 1, 0.32, 1) both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(30px, -20px) scale(1.05)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.97)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pageEnter: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        headerIn: {
          from: { opacity: '0', transform: 'translateY(-12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        modalIn: {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate],
}

export default config