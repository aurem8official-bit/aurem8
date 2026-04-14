const Footer = () => {
  return (
    <footer 
      className="bg-[#08080A] border-t border-white/5 py-12"
      data-testid="footer"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center">
          <p className="text-[#60606B] text-sm">
            © {new Date().getFullYear()} AUREM8 LTD. All rights reserved.
          </p>
          <a 
            href="https://aurem8.com/privacy-policy/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#D4AF37] hover:text-[#E8D399] text-sm mt-2 inline-block transition-colors"
            data-testid="privacy-policy-link"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;