import { Mail, MapPin, Instagram } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section 
        className="relative py-32 md:py-40 overflow-hidden"
        style={{
          backgroundImage: "url('https://aurem8.com/wp-content/uploads/2026/04/dunya-foto.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        data-testid="contact-hero"
      >
        <div className="absolute inset-0 bg-black/70"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <div className="inline-block mb-6">
            <span className="text-xs tracking-[0.2em] uppercase font-medium text-[#D4AF37]">
              Get In Touch
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-none font-light text-white mb-6">
            LET'S SEAL YOUR
            <br />
            <span className="bg-gradient-to-r from-[#F9F1D8] via-[#D4AF37] to-[#A68521] bg-clip-text text-transparent">
              SUCCESS TOGETHER
            </span>
          </h1>
          
          <p className="text-lg md:text-xl leading-relaxed font-light text-[#A0AAB2] max-w-3xl mx-auto">
            Connect with AUREM8 LTD for global digital empowerment and professional guidance.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-24 md:py-32 bg-[#030305]" data-testid="contact-cards">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Office */}
            <a
              href="https://www.google.com/maps/search/71-75%20Shelton%20Street%20Covent%20Garden,%20London,%20England,%20WC2H%209JQ,,%20United%20Kingdom"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ffffff]/[0.02] backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40 transition-all duration-500 shadow-2xl p-8 group hover:-translate-y-1"
              data-testid="office-card"
            >
              <MapPin className="w-12 h-12 text-[#D4AF37] mb-4" />
              <h3 className="text-2xl font-['Cormorant_Garamond',serif] text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                OFFICE
              </h3>
              <p className="text-[#A0AAB2]">
                Visit our London headquarters
              </p>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/aurem_8/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ffffff]/[0.02] backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40 transition-all duration-500 shadow-2xl p-8 group hover:-translate-y-1"
              data-testid="instagram-card"
            >
              <Instagram className="w-12 h-12 text-[#D4AF37] mb-4" />
              <h3 className="text-2xl font-['Cormorant_Garamond',serif] text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                FOLLOW THE VISION
              </h3>
              <p className="text-[#A0AAB2]">
                @aurem_8 on Instagram
              </p>
            </a>

            {/* Email */}
            <a
              href="mailto:info@aurem8.com"
              className="bg-[#ffffff]/[0.02] backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40 transition-all duration-500 shadow-2xl p-8 group hover:-translate-y-1"
              data-testid="email-card"
            >
              <Mail className="w-12 h-12 text-[#D4AF37] mb-4" />
              <h3 className="text-2xl font-['Cormorant_Garamond',serif] text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                EMAIL US
              </h3>
              <p className="text-[#A0AAB2]">
                info@aurem8.com
              </p>
            </a>
          </div>

          {/* Company Info */}
          <div className="bg-[#08080A] border border-white/5 p-8 md:p-12" data-testid="company-info">
            <h3 className="text-xs tracking-[0.2em] uppercase font-medium text-[#D4AF37] mb-6">
              Registered Office
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-white font-medium text-lg mb-2">AUREM8 LTD</p>
                <p className="text-[#A0AAB2] leading-relaxed">
                  71-75 Shelton Street, Covent Garden,<br />
                  London, WC2H 9JQ,<br />
                  United Kingdom
                </p>
              </div>
              
              <div>
                <p className="text-white font-medium text-lg mb-2">Company Details</p>
                <p className="text-[#A0AAB2] leading-relaxed">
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