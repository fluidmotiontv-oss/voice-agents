import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const DESKTOP_LINKS = [
  { label: 'Ownership', href: '#ownership' },
  { label: 'Why KAIRO', href: '#why-kairo' },
  { label: 'Demo', href: '#demo' },
  { label: 'Business Case', href: '#business-case' },
  { label: 'FAQ', href: '#faq' },
];

const MOBILE_MENU_LINKS = [
  { label: 'Ownership', href: '#ownership' },
  { label: 'Why KAIRO', href: '#why-kairo' },
  { label: 'Why AI', href: '#why-ai' },
  { label: 'Demo', href: '#demo' },
  { label: 'Business Case', href: '#business-case' },
  { label: 'Team', href: '#team' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/90 bg-[#F7F7F4]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E5B]"
        >
          KAIRO
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4E54]"
        >
          {DESKTOP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 hover:text-[#111315] hover:border-[#111315] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E5B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#consult"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0D6E5B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0A5748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
          >
            Book a Consult
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="kairo-mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-[#111315] min-h-[44px] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="kairo-mobile-menu"
          className="md:hidden border-t border-neutral-200 bg-[#F7F7F4] px-4 py-5 sm:px-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {MOBILE_MENU_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#111315] hover:bg-neutral-200/60"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <a
                href="#consult"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0D6E5B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A5748]"
              >
                Book a Consult
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
