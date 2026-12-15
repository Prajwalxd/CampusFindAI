import Link from 'next/link'
import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import { PixelLogo } from '@/components/ui/PixelLogo'
import { Reveal } from '@/components/ui/Reveal'

const footerLinks = {
  product: [
    { name: 'Browse Found Items', href: '/browse-found' },
    { name: 'Report Lost Item', href: '/report-lost' },
    { name: 'How It Works', href: '#how-it-works' },
  ],
}

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
]

export function Footer() {
  return (
    <footer className="bg-background-alt">
      <div className="container-main pt-8 lg:pt-12 pb-16 lg:pb-20">
        <Reveal className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="CampusFind AI Home">
              <PixelLogo size={22} />
            </Link>
            <p className="font-ui text-body-sm text-foreground-muted mb-6 max-w-xs">
              The smartest way to find lost items on campus. Powered by AI matching and community collaboration.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-muted hover:text-accent transition-colors duration-fast"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <nav aria-label="Product links">
            <h3 className="font-ui text-body font-medium text-foreground mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="font-ui text-body-sm text-foreground-muted hover:text-accent transition-colors duration-fast"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-ui text-body font-medium text-foreground mb-4">Contact Us</h3>
            <address className="not-italic space-y-3 font-ui text-body-sm text-foreground-muted">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 mt-0.5 text-accent/60" />
                <a href="mailto:support@campusfind.ai" className="hover:text-accent transition-colors duration-fast">
                  support@campusfind.ai
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 mt-0.5 text-accent/60" />
                <a href="tel:+919270224563" className="hover:text-accent transition-colors duration-fast">
                  +91 9270224563
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-accent/60" />
                <span>
                  VIT Pune<br />
                  Kondhwa Campus
                </span>
              </div>
            </address>
          </div>
        </Reveal>

        <Reveal direction="fade" delay={150} className="mt-12 pt-8 border-t border-border/30">
          <p className="font-ui text-body-sm text-foreground-muted text-center md:text-left">
            © {new Date().getFullYear()} CampusFind AI. All rights reserved.
          </p>
        </Reveal>
      </div>
    </footer>
  )
}