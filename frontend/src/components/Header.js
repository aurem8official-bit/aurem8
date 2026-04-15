import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLang } from '@/context/LangContext';

const flags = { en: "EN", tr: "TR", de: "DE" };

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/70 border-b border-black/5" data-testid="header">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="group" data-testid="logo-link">
            <span className="text-2xl font-['Playfair_Display',serif] font-medium text-[#0A0A0A] tracking-tight">AUREM8</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8" data-testid="desktop-nav">
            <Link to="/" className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="nav-home">{t.nav.home}</Link>
            <a href="https://aurem8.tentary.com/" target="_blank" rel="noopener noreferrer" className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="nav-shop">{t.nav.shop}</a>
            <Link to="/about" className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="nav-about">{t.nav.about}</Link>
            <Link to="/blog" className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="nav-blog">{t.nav.blog}</Link>
            <Link to="/contact" className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="nav-contact">{t.nav.contact}</Link>
            
            {/* Language Switcher */}
            <div className="flex items-center gap-1 border border-black/10 rounded-full px-1 py-1" data-testid="lang-switcher">
              {Object.keys(flags).map(l => (
                <button 
                  key={l} 
                  onClick={() => setLang(l)} 
                  className={`text-xs font-['Outfit',sans-serif] font-medium px-2.5 py-1 rounded-full transition-colors ${lang === l ? 'bg-[#0A0A0A] text-white' : 'text-[#52525B] hover:text-[#0A0A0A]'}`}
                  data-testid={`lang-${l}`}
                >
                  {flags[l]}
                </button>
              ))}
            </div>

            <a href="https://aurem8.tentary.com/p/vXaT1E" target="_blank" rel="noopener noreferrer" className="bg-[#0A0A0A] text-white rounded-full px-6 py-2.5 text-sm font-['Outfit',sans-serif] font-medium hover:bg-[#27272A] transition-colors" data-testid="nav-cta">{t.nav.start}</a>
          </nav>

          <button className="md:hidden text-[#0A0A0A]" onClick={() => setMobileOpen(!mobileOpen)} data-testid="mobile-menu-button">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="md:hidden pt-6 pb-4 flex flex-col gap-4" data-testid="mobile-nav">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">{t.nav.home}</Link>
            <a href="https://aurem8.tentary.com/" target="_blank" rel="noopener noreferrer" className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">{t.nav.shop}</a>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">{t.nav.about}</Link>
            <Link to="/blog" onClick={() => setMobileOpen(false)} className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">{t.nav.blog}</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">{t.nav.contact}</Link>
            <div className="flex items-center gap-2 pt-2">
              {Object.keys(flags).map(l => (
                <button key={l} onClick={() => setLang(l)} className={`text-xs font-medium px-3 py-1.5 rounded-full ${lang === l ? 'bg-[#0A0A0A] text-white' : 'border border-black/10 text-[#52525B]'}`}>{flags[l]}</button>
              ))}
            </div>
            <a href="https://aurem8.tentary.com/p/vXaT1E" target="_blank" rel="noopener noreferrer" className="bg-[#0A0A0A] text-white rounded-full px-6 py-3 text-sm font-['Outfit',sans-serif] font-medium text-center">{t.nav.start}</a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
