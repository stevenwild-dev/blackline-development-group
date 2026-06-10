import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { COMPANY, NAV_ITEMS } from '@/lib/company';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-wide py-16">
        {/* CTA */}
        <div className="grid md:grid-cols-2 gap-6 items-center pb-12 mb-12 border-b border-background/15">
          <div>
            <p className="eyebrow text-background/60 mb-3">Next Step</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-balance">
              Discuss an Upcoming Public-Sector Project.
            </h2>
          </div>
          <div className="flex md:justify-end gap-3 flex-wrap">
            <Button asChild variant="outline" className="rounded-none bg-transparent border-background text-background hover:bg-background hover:text-foreground">
              <Link to="/contact">Request Capabilities Statement</Link>
            </Button>
            <Button asChild className="rounded-none bg-background text-foreground hover:bg-background/90">
              <Link to="/contact">Contact Blackline</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Logo variant="light" />
            <p className="text-background/60 text-sm mt-4 max-w-xs">
              A government-focused general contractor and land development firm built for serious public-sector work.
            </p>
          </div>

          <div>
            <h3 className="eyebrow text-background/60 mb-4">Navigate</h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-background/80 hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-background/60 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${COMPANY.phoneTel}`} className="flex items-center text-background/80 hover:text-background">
                  <Phone className="h-4 w-4 mr-2" />{COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-start text-background/80 hover:text-background">
                  <Mail className="h-4 w-4 mr-2 mt-0.5 shrink-0" />
                  <span className="break-words">{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-background/80 hover:text-background">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-background/60 mb-4">Procurement</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Certifications, insurance, bonding capacity, and procurement documentation available upon request.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/15 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-background">Privacy</Link>
            <Link to="/terms" className="hover:text-background">Terms</Link>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-background/40">
          Powered by{' '}
          <a
            href="https://rocksempirellc.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-background/70 transition-colors"
          >
            Rocks Empire LLC
          </a>
        </div>
      </div>
    </footer>
  );
}
