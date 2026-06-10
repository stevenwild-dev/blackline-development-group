import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/Logo';
import { COMPANY, NAV_ITEMS } from '@/lib/company';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="bg-primary text-primary-foreground py-2 text-xs">
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-4 md:gap-6 min-w-0">
            <a href={`tel:${COMPANY.phoneTel}`} className="flex items-center hover:opacity-80 transition-opacity whitespace-nowrap">
              <Phone className="h-3.5 w-3.5 mr-1.5 flex-shrink-0" />
              <span>{COMPANY.phone}</span>
            </a>
            <a href={`mailto:${COMPANY.email}`} className="hidden md:flex items-center hover:opacity-80 transition-opacity truncate">
              <Mail className="h-3.5 w-3.5 mr-1.5 flex-shrink-0" />
              <span className="truncate">{COMPANY.email}</span>
            </a>
          </div>
          <Link to="/contact" className="flex items-center hover:opacity-80 transition-opacity whitespace-nowrap flex-shrink-0">
            <MessageSquare className="h-3.5 w-3.5 mr-1.5" />
            Contact Us
          </Link>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-background/95 backdrop-blur-md border-b border-border">
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24 gap-4 min-w-0">
            <Link to="/" aria-label="Blackline Development Group home" className="flex-shrink-0">
              <Logo />
            </Link>

            {/* Desktop nav — only at xl+ so it never overflows */}
            <nav className="hidden xl:flex items-center flex-1 justify-center min-w-0">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    "px-3 py-2 text-[12.5px] font-medium transition-colors uppercase tracking-[0.06em] whitespace-nowrap",
                    isActive(item.href)
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden xl:flex items-center gap-2 flex-shrink-0">
              <Button asChild size="sm" className="rounded-none bg-foreground text-background hover:bg-foreground/90 whitespace-nowrap">
                <Link to="/contact">Contact Blackline</Link>
              </Button>
            </div>

            <div className="flex xl:hidden">
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {isOpen && (
            <div className="xl:hidden border-t border-border py-4 animate-fade-in">
              <nav className="flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "px-4 py-3 text-base font-medium uppercase tracking-wide border-b border-border",
                      isActive(item.href) ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 px-4 flex flex-col gap-2">
                <Button asChild variant="outline" className="rounded-none border-foreground w-full">
                  <Link to="/contact" onClick={() => setIsOpen(false)}>Capabilities Statement</Link>
                </Button>
                <Button asChild className="rounded-none bg-foreground text-background w-full hover:bg-foreground/90">
                  <Link to="/contact" onClick={() => setIsOpen(false)}>Contact Blackline</Link>
                </Button>
                <a
                  href={`tel:${COMPANY.phoneTel}`}
                  className="flex items-center justify-center gap-2 py-3 text-sm font-medium uppercase tracking-wide border border-border"
                >
                  <Phone className="h-4 w-4" /> {COMPANY.phone}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
