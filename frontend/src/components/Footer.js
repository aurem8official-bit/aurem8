import { Link } from 'react-router-dom';
import { useLang } from '@/context/LangContext';

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="bg-[#FAFAFA] border-t border-black/5 py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <span className="text-3xl font-['Playfair_Display',serif] font-medium text-[#0A0A0A]">AUREM8</span>
            <p className="text-sm font-['Manrope',sans-serif] font-light text-[#52525B] mt-4 max-w-sm leading-relaxed">{t.hero.desc}</p>
          </div>
          <div>
            <h4 className="text-xs font-['Outfit',sans-serif] uppercase tracking-[0.2em] font-medium text-[#C19B76] mb-4">{t.footer.nav}</h4>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-home">{t.nav.home}</Link>
              <a href="https://aurem8.tentary.com/" target="_blank" rel="noopener noreferrer" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-shop">{t.nav.shop}</a>
              <Link to="/about" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-about">{t.nav.about}</Link>
              <Link to="/blog" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-blog">{t.nav.blog}</Link>
              <Link to="/contact" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-contact">{t.nav.contact}</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-['Outfit',sans-serif] uppercase tracking-[0.2em] font-medium text-[#C19B76] mb-4">{t.footer.connect}</h4>
            <div className="flex flex-col gap-3">
              <a href="https://www.instagram.com/aurem8.digital/" target="_blank" rel="noopener noreferrer" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-instagram">Instagram</a>
              <a href="https://tr.pinterest.com/aurem8official/" target="_blank" rel="noopener noreferrer" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-pinterest">Pinterest</a>
              <a href="mailto:info@aurem8.com" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-email">info@aurem8.com</a>
              <Link to="/privacy-policy" className="text-sm font-['Manrope',sans-serif] text-[#52525B] hover:text-[#0A0A0A] transition-colors" data-testid="footer-privacy">{t.footer.privacy}</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-black/5 pt-8">
          <p className="text-xs font-['Manrope',sans-serif] text-[#A1A1AA]">&copy; {new Date().getFullYear()} AUREM8 LTD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
