import { Link } from 'react-router-dom';
import { Crown } from 'lucide-react';

const Header = () => {
  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#030305]/60 border-b border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-4">
        <div className="flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 group"
            data-testid="logo-link"
          >
            <Crown className="w-6 h-6 text-[#D4AF37] group-hover:text-[#E8D399] transition-colors" />
            <span className="text-2xl font-['Cormorant_Garamond',serif] font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
              AUREM8
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className="text-sm tracking-widest uppercase text-white hover:text-[#D4AF37] transition-colors"
              data-testid="nav-home"
            >
              Home
            </Link>
            <a 
              href="https://aurem8.tentary.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm tracking-widest uppercase text-white hover:text-[#D4AF37] transition-colors"
              data-testid="nav-shop"
            >
              The Shop
            </a>
            <Link 
              to="/about" 
              className="text-sm tracking-widest uppercase text-white hover:text-[#D4AF37] transition-colors"
              data-testid="nav-about"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-sm tracking-widest uppercase text-white hover:text-[#D4AF37] transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;