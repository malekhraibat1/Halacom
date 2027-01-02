import { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import type { SiteContent } from '../data/translations';
import { CompanyLogo } from './CompanyLogo';

interface HeaderProps {
  content: SiteContent;
  theme: 'light' | 'dark';
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

export function Header({
  content,
  theme,
  onToggleLanguage,
  onToggleTheme,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const solid = scrolled || mobileOpen;

  const navLinks = [
    { href: '#hero', label: content.nav.home },
    { href: '#product', label: content.nav.product },
    { href: '#gallery', label: content.nav.gallery },
    { href: '#products', label: content.nav.products },
    { href: '#calves', label: content.nav.calves },
    { href: '#recipes', label: content.nav.recipes },
    { href: '#quality', label: content.nav.quality },
    { href: '#faq', label: content.nav.faq },
    { href: '#contact', label: content.nav.contact },
  ];

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${solid ? 'bg-canvas/92 backdrop-blur-xl border-b border-border-hairline shadow-sm' : 'bg-gradient-to-b from-black/45 to-transparent border-b border-transparent'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[4.5rem] flex items-center justify-between gap-6">
        {/* Zone 1: Logo and Brand Wordmark */}
        <a
          href="#hero"
          className={`flex items-center gap-2.5 font-display text-xl sm:text-2xl font-bold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm ${solid ? 'text-ink' : 'text-[#f7f1e3]'}`}
        >
          <CompanyLogo className="w-12 h-12 shadow-sm rounded-lg shrink-0" />
          <span className="leading-tight">
            <span className="block">{content.companyName}</span>
            <span className="block text-xs font-sans font-medium text-brand">
              {content.productName} · {content.naturalClaim}
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={content.nav.mainNavLabel}
          className={`hidden lg:flex items-center gap-5 text-sm font-medium ${solid ? 'text-ink-muted' : 'text-[#f7f1e3]/90'}`}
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
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? content.themeToggle.toLight
                : content.themeToggle.toDark
            }
            className="inline-flex items-center justify-center w-11 h-11 text-ink hover:text-brand border border-border-hairline bg-surface rounded-md transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Moon className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={content.nav.switchAriaLabel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-bold text-brand border-2 border-brand bg-brand-soft rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{content.nav.switchLabel}</span>
          </button>

          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand"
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-ink border border-border-hairline rounded-md hover:bg-surface-tint transition-colors"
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
          className="lg:hidden bg-surface border-t border-border-hairline px-5 py-4 space-y-1"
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
