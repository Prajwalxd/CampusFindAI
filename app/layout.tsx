import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Space_Mono, DM_Sans, Inter, Outfit } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AnimatedMain } from '@/components/layout/AnimatedMain'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/lib/auth-context'

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})


const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'https://campusfind.ai'),
  title: {
    default: 'CampusFind AI - Find Lost Items on Campus',
    template: '%s | CampusFind AI',
  },
  description: 'The smartest way to find lost items on campus. AI-powered matching, community collaboration, and real-time notifications.',
  keywords: ['lost and found', 'campus', 'university', 'items', 'AI matching', 'students'],
  authors: [{ name: 'CampusFind AI' }],
  creator: 'CampusFind AI',
  publisher: 'CampusFind AI',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://campusfind.ai',
    siteName: 'CampusFind AI',
    title: 'CampusFind AI - Find Lost Items on Campus',
    description: 'The smartest way to find lost items on campus. AI-powered matching, community collaboration, and real-time notifications.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CampusFind AI - Find Lost Items on Campus',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CampusFind AI - Find Lost Items on Campus',
    description: 'The smartest way to find lost items on campus. AI-powered matching, community collaboration, and real-time notifications.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0a09' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${spaceMono.variable} ${dmSans.variable} ${inter.variable} ${outfit.variable} antialiased`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Gates JS-only hidden states: SSR/no-JS renders everything visible */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <AuthProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header />
          <AnimatedMain>{children}</AnimatedMain>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              classNames: {
                toast: 'bg-background-elevated border border-border/50 text-foreground shadow-lg rounded-xl',
                description: 'text-body-sm text-foreground-muted',
                closeButton: 'text-foreground-muted hover:text-foreground',
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  )
}