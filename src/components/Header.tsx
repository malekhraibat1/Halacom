import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { SiteContent } from '../data/translations';
import { CompanyLogo } from './CompanyLogo';

interface HeaderProps {
  content: SiteContent;
  onToggleLanguage: () => void;
}

export function Header({ content, onToggleLanguage }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: content.nav.home },
    { href: '#product', label: content.nav.product },
    { href: '#gallery', label: content.nav.gallery },
    { href: '#products', label: content.nav.products },
    { href: '#quality', label: content.nav.quality },
    { href: '#contact', label: content.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Logo and Brand Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-display text-xl sm:text-2xl font-bold text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
        >
          <CompanyLogo className="w-10 h-10 shadow-xs rounded-lg shrink-0" />
          <span>{content.companyName}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={content.nav.mainNavLabel}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-muted"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-brand transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + single primary action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={content.nav.switchAriaLabel}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-ink hover:text-brand border border-border-hairline bg-surface rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{content.nav.switchLabel}</span>
          </button>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand"
          >
            {content.nav.orderNow}
          </a>

          <button
            type="button"
            aria-label={
              mobileOpen ? content.nav.closeMenu : content.nav.openMenu
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink border border-border-hairline rounded-md hover:bg-surface-tint transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label={content.nav.mobileNavLabel}
          className="md:hidden bg-surface border-t border-border-hairline px-5 py-4 space-y-1"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-2 text-base font-medium text-ink hover:text-brand border-b border-border-hairline/60 last:border-b-0 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-3 px-4 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors"
            >
              {content.nav.orderNow}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
