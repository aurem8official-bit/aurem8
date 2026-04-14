import { Crown, Globe, Key, Shield, TrendingUp, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('https://static.prod-images.emergentagent.com/jobs/9df2c18a-9907-4814-b04c-11dc1496a944/images/977f6b14e3dd773c81007d269e59f82acc15c64a99e8157d6bc7d316782878e9.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        data-testid="hero-section"
      >
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <div className="inline-block mb-6">
            <span className="text-xs tracking-[0.2em] uppercase font-medium text-[#D4AF37]">
              Digital Empire Awaits
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-none font-light text-white mb-6">
            THE KEY TO YOUR
            <br />
            <span className="bg-gradient-to-r from-[#F9F1D8] via-[#D4AF37] to-[#A68521] bg-clip-text text-transparent">
              DIGITAL EMPIRE
            </span>
          </h1>
          
          <p className="text-lg md:text-xl leading-relaxed font-light text-[#A0AAB2] max-w-3xl mx-auto mb-10">
            From a Hair Meister to a Digital Empire Director. Build your global wealth and seal your financial sovereignty with AUREM8 LTD.
          </p>
          
          <a 
            href="https://aurem8.tentary.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#D4AF37] text-black font-medium tracking-wide hover:bg-[#E8D399] transition-colors px-8 py-4 uppercase text-sm"
            data-testid="hero-cta"
          >
            Get My Free Guide
          </a>
        </div>
      </section>

      {/* The Director Section */}
      <section className="py-24 md:py-32 bg-[#030305]" data-testid="director-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block mb-4">
                <span className="text-xs tracking-[0.2em] uppercase font-medium text-[#D4AF37]">
                  The Visionary
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl tracking-tight leading-tight font-medium text-white mb-6">
                THE DIRECTOR
              </h2>
              
              <p className="text-base leading-relaxed font-light text-[#A0AAB2] mb-4">
                Hello, I am Nihal Yayla. Trained with the precision of a German 'Meister' (Master) and now the visionary Director of London-based AUREM8 LTD.
              </p>
              
              <p className="text-base leading-relaxed font-light text-[#A0AAB2]">
                After breaking free from corporate constraints to build my own digital empire, my mission is to provide you with more than just training—I offer the golden keys to seal your financial sovereignty. Let's seal your success story together.
              </p>
            </div>
            
            <div className="order-1 md:order-2">
              <img 
                src="https://images.unsplash.com/photo-1771072428365-f0f97d0d25b7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXQlMjBkYXJrJTIwYmFja2dyb3VuZHxlbnwwfHx8fDE3NzYxNzYwMjV8MA&ixlib=rb-4.1.0&q=85"
                alt="Nihal Yayla"
                className="w-full h-auto object-cover rounded-lg border border-white/10"
                data-testid="founder-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Signature Collection */}
      <section className="py-24 md:py-32 bg-[#08080A]" data-testid="products-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.2em] uppercase font-medium text-[#D4AF37] mb-4 inline-block">
              Premium Collection
            </span>
            <h2 className="text-4xl md:text-5xl tracking-tight leading-tight font-medium text-white">
              THE SIGNATURE COLLECTION
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Starter Guide */}
            <div 
              className="bg-[#ffffff]/[0.02] backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40 transition-all duration-500 shadow-2xl relative overflow-hidden p-8 md:p-12 group hover:-translate-y-1"
              data-testid="product-free-guide"
            >
              <div className="mb-6">
                <Key className="w-12 h-12 text-[#D4AF37]" />
              </div>
              
              <h3 className="text-2xl md:text-3xl tracking-tight leading-snug font-normal text-white mb-4">
                Free Starter Guide
              </h3>
              
              <p className="text-base leading-relaxed font-light text-[#A0AAB2] mb-6">
                Are you ready to stop trading your time for money and establish your own financial sovereignty? Discover how to enter the world of digital products with precision.
              </p>
              
              <div className="mb-6">
                <span className="text-4xl font-['Cormorant_Garamond',serif] text-[#D4AF37]">0€</span>
              </div>
              
              <a 
                href="https://aurem8.tentary.com/p/vXaT1E"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-transparent border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors px-8 py-4 uppercase text-sm tracking-wide w-full text-center"
                data-testid="cta-free-guide"
              >
                Download Now
              </a>
            </div>

            {/* OWA Academy */}
            <div 
              className="bg-[#ffffff]/[0.02] backdrop-blur-md border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] transition-all duration-500 shadow-2xl relative overflow-hidden p-8 md:p-12 group hover:-translate-y-1"
              data-testid="product-owa"
            >
              <div className="absolute top-4 right-4">
                <span className="bg-[#D4AF37] text-black text-xs px-3 py-1 uppercase tracking-wide">
                  Premium
                </span>
              </div>
              
              <div className="mb-6">
                <Crown className="w-12 h-12 text-[#D4AF37]" />
              </div>
              
              <h3 className="text-2xl md:text-3xl tracking-tight leading-snug font-normal text-white mb-4">
                OWA Wealth Academy
              </h3>
              
              <p className="text-base leading-relaxed font-light text-[#A0AAB2] mb-6">
                Master the power of digital assets, global marketing, and 24/7 automation. Build your own digital empire with step-by-step guidance and Master Resell Rights.
              </p>
              
              <div className="mb-6">
                <span className="text-4xl font-['Cormorant_Garamond',serif] text-[#D4AF37]">597€</span>
              </div>
              
              <a 
                href="https://aurem8.tentary.com/p/HcLtjE"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#D4AF37] text-black font-medium tracking-wide hover:bg-[#E8D399] transition-colors px-8 py-4 uppercase text-sm w-full text-center"
                data-testid="cta-owa"
              >
                Start My Empire
              </a>
            </div>

            {/* UGC Mastery */}
            <div 
              className="bg-[#ffffff]/[0.02] backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40 transition-all duration-500 shadow-2xl relative overflow-hidden p-8 md:p-12 group hover:-translate-y-1"
              data-testid="product-ugc"
            >
              <div className="mb-6">
                <TrendingUp className="w-12 h-12 text-[#D4AF37]" />
              </div>
              
              <h3 className="text-2xl md:text-3xl tracking-tight leading-snug font-normal text-white mb-4">
                UGC Mastery
              </h3>
              
              <p className="text-base leading-relaxed font-light text-[#A0AAB2] mb-6">
                Become a Content Strategist that brands cannot resist. Create your own digital equity and seal global brand collaborations with high earnings potential.
              </p>
              
              <div className="mb-6">
                <span className="text-base text-[#A0AAB2]">Starting at €150 - €500 per video</span>
              </div>
              
              <a 
                href="https://aurem8.tentary.com/p/ZiLqnQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-transparent border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors px-8 py-4 uppercase text-sm tracking-wide w-full text-center"
                data-testid="cta-ugc"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section 
        className="relative py-32 md:py-40 overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1683023635325-25312d10ccfb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBsb25kb24lMjBhcmNoaXRlY3R1cmUlMjBkYXJrfGVufDB8fHx8MTc3NjE3NjA0NXww&ixlib=rb-4.1.0&q=85')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
        data-testid="vision-section"
      >
        <div className="absolute inset-0 bg-black/80"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <h2 className="text-4xl md:text-5xl tracking-tight leading-tight font-medium text-white mb-6">
            AUREM8 VISION
          </h2>
          
          <blockquote className="text-2xl md:text-3xl font-['Cormorant_Garamond',serif] text-[#D4AF37] italic mb-8">
            "YOUR DIGITAL FREEDOM, SEALED GLOBALLY."
          </blockquote>
          
          <p className="text-base text-[#A0AAB2] font-light">
            NIHAL YAYLA | Director of AUREM8 LTD | London, UK
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 md:py-32 bg-[#030305]" data-testid="pricing-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.2em] uppercase font-medium text-[#D4AF37] mb-4 inline-block">
              Investment Options
            </span>
            <h2 className="text-4xl md:text-5xl tracking-tight leading-tight font-medium text-white">
              CHOOSE YOUR SUCCESS PATH
            </h2>
            <p className="text-lg text-[#A0AAB2] mt-4">
              Invest in your digital sovereignty today
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Starter Blueprint */}
            <div 
              className="bg-[#ffffff]/[0.02] backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40 transition-all duration-500 shadow-2xl p-8 md:p-12"
              data-testid="pricing-starter-card"
            >
              <h3 className="text-2xl md:text-3xl tracking-tight leading-snug font-normal text-white mb-2">
                THE STARTER BLUEPRINT
              </h3>
              
              <div className="mb-6">
                <span className="text-5xl font-['Cormorant_Garamond',serif] text-[#D4AF37]">0€</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">"Unlimited Freedom" E-book</span>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">3 Critical Digital Mistakes Guide</span>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">Weekly Digital Wealth Insights</span>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">AUREM8 Community Access</span>
                </li>
              </ul>
              
              <a 
                href="https://aurem8.tentary.com/p/vXaT1E"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-transparent border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors px-8 py-4 uppercase text-sm tracking-wide w-full text-center"
                data-testid="pricing-starter-cta"
              >
                Get My Blueprint
              </a>
            </div>

            {/* OWA Wealth Academy */}
            <div 
              className="bg-[#ffffff]/[0.02] backdrop-blur-md border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] transition-all duration-500 shadow-2xl p-8 md:p-12 relative"
              data-testid="pricing-owa-card"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-[#D4AF37] text-black text-xs px-4 py-2 uppercase tracking-wide">
                  Most Popular
                </span>
              </div>
              
              <h3 className="text-2xl md:text-3xl tracking-tight leading-snug font-normal text-white mb-2">
                OWA WEALTH ACADEMY
              </h3>
              
              <div className="mb-6">
                <span className="text-5xl font-['Cormorant_Garamond',serif] text-[#D4AF37]">597€</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <Crown className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">Full Wealth Mastery Training</span>
                </li>
                <li className="flex items-start gap-3">
                  <Crown className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">Master Resell Rights (100% Profit)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Crown className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">Step-by-Step Automation Setup</span>
                </li>
                <li className="flex items-start gap-3">
                  <Crown className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">Global Branding Strategy</span>
                </li>
                <li className="flex items-start gap-3">
                  <Crown className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#A0AAB2]">Direct Professional Support</span>
                </li>
              </ul>
              
              <a 
                href="https://aurem8.tentary.com/p/HcLtjE"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#D4AF37] text-black font-medium tracking-wide hover:bg-[#E8D399] transition-colors px-8 py-4 uppercase text-sm w-full text-center"
                data-testid="pricing-owa-cta"
              >
                Start My Empire Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
