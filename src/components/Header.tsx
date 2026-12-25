import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 hairline-b ${
        scrolled ? 'bg-limestone/95 backdrop-blur-md' : 'bg-limestone'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-[1360px] items-center justify-between gap-8 px-6 md:px-10 lg:px-14">
        <a
          href="#top"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          <span className="relative h-9 w-9 md:h-10 md:w-10 overflow-hidden rounded-xs bg-[#d6d7da] border border-stone-line/80 shrink-0">
            <img
              src="/assets/aistudio/image_d5b7a87b-797b-4793-bf92-99d5fa211f2f_0_2f7f4f93.webp"
              alt="M.K Designs — Makandar Designs logo"
              className="h-full w-full object-cover object-center"
            />
          </span>
          <span className="font-display text-2xl md:text-[26px] font-semibold tracking-tight text-slate-ink group-hover:text-brass-dark transition-colors">
            M.K Designs
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-sm text-slate-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-slate-ink transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-brass after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center bg-slate-ink px-5 py-2.5 text-xs font-medium tracking-wide text-limestone hover:bg-brass-dark transition-colors duration-150 whitespace-nowrap shrink-0 rounded-xs"
          >
            Book Consultation
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center text-slate-ink hover:bg-stone-soft rounded-xs transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-limestone hairline-t px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-base font-medium text-slate-ink hairline-b last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex w-full items-center justify-center bg-slate-ink px-5 py-3 text-sm font-medium text-limestone rounded-xs"
          >
            Book Consultation
          </a>
        </div>
      )}
    </header>
  );
}
