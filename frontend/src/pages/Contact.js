import { Mail, MapPin, Instagram, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-[#FDFBF7]" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">
            Get In Touch
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-none text-[#0A0A0A] mb-6">
            Let's Seal Your
            <br />
            <span className="italic">Success Together</span>
          </h1>
          <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] max-w-xl mx-auto">
            Connect with AUREM8 LTD for global digital empowerment and professional guidance.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-24 md:py-32 bg-white" data-testid="contact-cards">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {/* Office */}
            <a
              href="https://www.google.com/maps/search/71-75%20Shelton%20Street%20Covent%20Garden,%20London,%20England,%20WC2H%209JQ,,%20United%20Kingdom"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 block"
              data-testid="office-card"
            >
              <div className="flex items-center justify-between mb-4">
                <MapPin className="w-8 h-8 text-[#C19B76]" strokeWidth={1.5} />
                <ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#0A0A0A] transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A] mb-2">
                Office
              </h3>
              <p className="text-sm font-['Manrope',sans-serif] text-[#52525B]">
                Visit our London headquarters
              </p>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/aurem_8/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 block"
              data-testid="instagram-card"
            >
              <div className="flex items-center justify-between mb-4">
                <Instagram className="w-8 h-8 text-[#C19B76]" strokeWidth={1.5} />
                <ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#0A0A0A] transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A] mb-2">
                Follow The Vision
              </h3>
              <p className="text-sm font-['Manrope',sans-serif] text-[#52525B]">
                @aurem_8 on Instagram
              </p>
            </a>

            {/* Email */}
            <a
              href="mailto:info@aurem8.com"
              className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 block"
              data-testid="email-card"
            >
              <div className="flex items-center justify-between mb-4">
                <Mail className="w-8 h-8 text-[#C19B76]" strokeWidth={1.5} />
                <ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#0A0A0A] transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A] mb-2">
                Email Us
              </h3>
              <p className="text-sm font-['Manrope',sans-serif] text-[#52525B]">
                info@aurem8.com
              </p>
            </a>
          </div>

          {/* Company Info */}
          <div className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 md:p-12" data-testid="company-info">
            <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">
              Registered Office
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-lg font-medium text-[#0A0A0A] font-['Manrope',sans-serif] mb-2">AUREM8 LTD</p>
                <p className="text-sm font-light text-[#52525B] font-['Manrope',sans-serif] leading-relaxed">
                  71-75 Shelton Street, Covent Garden,<br />
                  London, WC2H 9JQ,<br />
                  United Kingdom
                </p>
              </div>
              
              <div>
                <p className="text-lg font-medium text-[#0A0A0A] font-['Manrope',sans-serif] mb-2">Company Details</p>
                <p className="text-sm font-light text-[#52525B] font-['Manrope',sans-serif] leading-relaxed">
                  Company No: 17045301<br />
                  Director: Nihal Yayla
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
