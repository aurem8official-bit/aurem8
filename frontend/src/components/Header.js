import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/70 border-b border-black/5"
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="group" data-testid="logo-link">
            <span className="text-2xl font-['Playfair_Display',serif] font-medium text-[#0A0A0A] tracking-tight">
              AUREM8
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10" data-testid="desktop-nav">
            <Link 
              to="/" 
              className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors tracking-wide"
              data-testid="nav-home"
            >
              Home
            </Link>
            <a 
              href="https://aurem8.tentary.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors tracking-wide"
              data-testid="nav-shop"
            >
              The Shop
            </a>
            <Link 
              to="/about" 
              className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors tracking-wide"
              data-testid="nav-about"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B] hover:text-[#0A0A0A] transition-colors tracking-wide"
              data-testid="nav-contact"
            >
              Contact
            </Link>
            <a 
              href="https://aurem8.tentary.com/p/vXaT1E"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0A0A0A] text-white rounded-full px-6 py-2.5 text-sm font-['Outfit',sans-serif] font-medium hover:bg-[#27272A] transition-colors"
              data-testid="nav-cta"
            >
              Start Now
            </a>
          </nav>

          <button 
            className="md:hidden text-[#0A0A0A]"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="mobile-menu-button"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="md:hidden pt-6 pb-4 flex flex-col gap-4" data-testid="mobile-nav">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">Home</Link>
            <a href="https://aurem8.tentary.com/" target="_blank" rel="noopener noreferrer" className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">The Shop</a>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">About</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="text-base font-['Outfit',sans-serif] text-[#0A0A0A]">Contact</Link>
            <a 
              href="https://aurem8.tentary.com/p/vXaT1E"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0A0A0A] text-white rounded-full px-6 py-3 text-sm font-['Outfit',sans-serif] font-medium text-center"
            >
              Start Now
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
