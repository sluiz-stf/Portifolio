import React from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { Language } from '../../shared/types';
import { COPY } from '../../i18n/translations';

interface PublicHeaderProps {
  lang: Language;
  onToggleLang: () => void;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({ lang, onToggleLang }) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const t = COPY[lang].nav;

  const links = [
    { href: '#featured', label: t.featured },
    { href: '#engineering-lab', label: 'Lab' },
    { href: '#decisions', label: t.decisions },
    { href: '#research', label: t.research },
    { href: '#credentials', label: t.credentials },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#e5dfd5] bg-[#faf8f5]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-3 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-editorial text-base sm:text-lg font-medium tracking-tight text-[#1f2933] whitespace-nowrap shrink-0"
        >
          Stênia Luiz Santos
        </a>

        {/* Zone 2: 6 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4a5568]"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#1f2933] hover:underline underline-offset-4 decoration-[#3d684a] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Language switcher) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Portuguese' : 'Mudar idioma para inglês'}
            className="inline-flex items-center gap-1.5 px-2 sm:px-3.5 py-2 rounded-lg border border-[#d6cfc3] bg-white text-xs font-semibold text-[#1f2933] hover:border-[#3d684a] hover:text-[#2f523a] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d684a]"
          >
            <Globe className="h-3.5 w-3.5 text-[#3d684a]" />
            <span>{lang === 'en' ? 'EN / PT' : 'PT / EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg text-[#4a5568] hover:text-[#1f2933] hover:bg-[#f0ece5] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#e5dfd5] bg-[#faf8f5] px-5 py-3 flex flex-col gap-1"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-medium text-[#1f2933] border-b border-[#ece7df] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
