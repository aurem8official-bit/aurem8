import { ArrowRight, Crown, Key, TrendingUp, Check, Globe, Shield } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center overflow-hidden"
        data-testid="hero-section"
      >
        <div className="absolute inset-0 bg-[#FDFBF7]"></div>
        <div 
          className="absolute right-0 top-0 w-1/2 h-full opacity-20"
          style={{
            backgroundImage: "url('https://static.prod-images.emergentagent.com/jobs/9df2c18a-9907-4814-b04c-11dc1496a944/images/a6d00fda885470d78bd3641127654193ef904be0577e641d980d5914c958f3b8.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 w-full">
          <div className="max-w-2xl pt-32 pb-24">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">
              Seal Your Success
            </p>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-none text-[#0A0A0A] mb-8">
              The Key to Your
              <br />
              <span className="italic">Digital Empire</span>
            </h1>
            
            <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-10 max-w-lg">
              From a Hair Meister to a Digital Empire Director. Build your global wealth and seal your financial sovereignty with AUREM8 LTD.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://aurem8.tentary.com/p/HcLtjE"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0A0A0A] text-white rounded-full px-8 py-4 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors flex items-center gap-2 text-sm"
                data-testid="hero-cta-primary"
              >
                Explore Academy
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a 
                href="https://aurem8.tentary.com/p/vXaT1E"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#0A0A0A] border border-black/10 rounded-full px-8 py-4 font-medium font-['Outfit',sans-serif] hover:bg-black/5 transition-colors text-sm"
                data-testid="hero-cta-secondary"
              >
                Get Free Guide
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Strip */}
      <section className="py-16 bg-white border-y border-black/5" data-testid="vision-strip">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <p className="text-xl sm:text-2xl font-light text-[#0A0A0A] font-['Playfair_Display',serif] italic">
            "Your Digital Freedom, Sealed Globally."
          </p>
          <p className="text-sm font-['Outfit',sans-serif] text-[#A1A1AA] mt-3">
            Nihal Yayla &mdash; Director, AUREM8 LTD, London
          </p>
        </div>
      </section>

      {/* The Director Section */}
      <section className="py-24 md:py-32 bg-white" data-testid="director-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-5">
              <div className="relative">
                <div className="bg-[#F4F4F5] rounded-2xl overflow-hidden">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_lang-assist-2/artifacts/znpynlsl_N%C4%B0HAL%20RES%C4%B0M%20LOGO%20%C5%9EEFFAF.png"
                    alt="Nihal Yayla - Founder of AUREM8"
                    className="w-full h-auto object-cover"
                    data-testid="founder-image"
                  />
                </div>
              </div>
            </div>
            
            <div className="md:col-span-7">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">
                The Director
              </p>
              
              <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A] mb-8">
                Meet Nihal Yayla
              </h2>
              
              <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-4">
                Trained with the precision of a German 'Meister' (Master) and now the visionary Director of London-based AUREM8 LTD.
              </p>
              
              <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif]">
                After breaking free from corporate constraints to build my own digital empire, my mission is to provide you with more than just training &mdash; I offer the golden keys to seal your financial sovereignty. Let's seal your success story together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products - Bento Grid */}
      <section className="py-24 md:py-32 bg-[#FAFAFA]" data-testid="products-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">
              Programs
            </p>
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A]">
              The Signature Collection
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Free Starter Guide */}
            <div 
              className="md:col-span-4 bg-white border border-black/5 rounded-2xl overflow-hidden p-8 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300"
              data-testid="product-free-guide"
            >
              <Key className="w-10 h-10 text-[#C19B76] mb-6" strokeWidth={1.5} />
              
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0A0A0A] mb-3">
                Free Starter Guide
              </h3>
              
              <p className="text-base font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">
                Discover how to enter the world of digital products with the precision of a Meister. Your first step to financial sovereignty.
              </p>

              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                  <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                  "Unlimited Freedom" E-book
                </li>
                <li className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                  <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                  3 Critical Digital Mistakes Guide
                </li>
                <li className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                  <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                  AUREM8 Community Access
                </li>
              </ul>
              
              <div className="mb-6">
                <span className="text-4xl font-['Playfair_Display',serif] text-[#0A0A0A]">0€</span>
              </div>
              
              <a 
                href="https://aurem8.tentary.com/p/vXaT1E"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full justify-center bg-white text-[#0A0A0A] border border-black/10 rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-black/5 transition-colors text-sm"
                data-testid="cta-free-guide"
              >
                Download Free Guide
              </a>
            </div>

            {/* OWA Wealth Academy - Featured */}
            <div 
              className="md:col-span-8 bg-white border border-black/5 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 relative"
              data-testid="product-owa"
            >
              <div className="absolute top-6 right-6 z-10">
                <span className="bg-[#C19B76] text-white text-xs px-4 py-1.5 rounded-full font-['Outfit',sans-serif] font-medium uppercase tracking-wider">
                  Premium
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                <div className="p-8 flex flex-col justify-center">
                  <Crown className="w-10 h-10 text-[#C19B76] mb-6" strokeWidth={1.5} />
                  
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0A0A0A] mb-3">
                    OWA Wealth Academy
                  </h3>
                  
                  <p className="text-base font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">
                    Master the power of digital assets, global marketing, and 24/7 automation. Build your own digital empire with Master Resell Rights.
                  </p>

                  <ul className="space-y-2 mb-8">
                    <li className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                      <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                      Full Wealth Mastery Training
                    </li>
                    <li className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                      <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                      Master Resell Rights (100% Profit)
                    </li>
                    <li className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                      <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                      Step-by-Step Automation
                    </li>
                    <li className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                      <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                      Global Branding Strategy
                    </li>
                  </ul>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-['Playfair_Display',serif] text-[#0A0A0A]">597€</span>
                  </div>
                  
                  <a 
                    href="https://aurem8.tentary.com/p/HcLtjE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full justify-center bg-[#0A0A0A] text-white rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors text-sm items-center gap-2"
                    data-testid="cta-owa"
                  >
                    Start My Empire
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                </div>
                
                <div className="hidden md:block bg-[#F4F4F5]">
                  <img 
                    src="https://static.prod-images.emergentagent.com/jobs/9df2c18a-9907-4814-b04c-11dc1496a944/images/997ee5e3fd198650c452f36196f4543f336e581a34b60e16502ffb9f30ea8b87.png"
                    alt="OWA Wealth Academy"
                    className="w-full h-full object-cover"
                    data-testid="owa-image"
                  />
                </div>
              </div>
            </div>

            {/* UGC Mastery - Full Width */}
            <div 
              className="md:col-span-12 bg-white border border-black/5 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300"
              data-testid="product-ugc"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                <div className="md:col-span-2">
                  <TrendingUp className="w-10 h-10 text-[#C19B76] mb-6" strokeWidth={1.5} />
                  
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0A0A0A] mb-3">
                    UGC Mastery
                  </h3>
                  
                  <p className="text-base font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6 max-w-xl">
                    Become a Content Strategist that brands cannot resist. Create your own digital equity and seal global brand collaborations. Starting rates of €150 – €500 per video, scaling to €2,000 – €7,000+ monthly.
                  </p>
                  
                  <a 
                    href="https://aurem8.tentary.com/p/ZiLqnQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex bg-white text-[#0A0A0A] border border-black/10 rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-black/5 transition-colors text-sm items-center gap-2"
                    data-testid="cta-ugc"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                </div>
                
                <div className="flex flex-col justify-center gap-3">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-[#C19B76]" strokeWidth={1.5} />
                    <span className="text-sm text-[#52525B] font-['Manrope',sans-serif]">Global Brand Collaborations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-[#C19B76]" strokeWidth={1.5} />
                    <span className="text-sm text-[#52525B] font-['Manrope',sans-serif]">Pro-level Hook Formulas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-[#C19B76]" strokeWidth={1.5} />
                    <span className="text-sm text-[#52525B] font-['Manrope',sans-serif]">Earn in € and $</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 md:py-32 bg-white" data-testid="pricing-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">
              Pricing
            </p>
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A]">
              Choose Your Path
            </h2>
            <p className="text-base text-[#52525B] font-['Manrope',sans-serif] font-light mt-4">
              Invest in your digital sovereignty today
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Starter */}
            <div 
              className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 md:p-10 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300"
              data-testid="pricing-starter-card"
            >
              <h3 className="text-2xl font-medium tracking-tight text-[#0A0A0A] mb-2">
                The Starter Blueprint
              </h3>
              
              <div className="mb-6">
                <span className="text-5xl font-['Playfair_Display',serif] text-[#0A0A0A]">0€</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                {['"Unlimited Freedom" E-book', '3 Critical Digital Mistakes Guide', 'Weekly Digital Wealth Insights', 'AUREM8 Community Access'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                    <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                    {item}
                  </li>
                ))}
              </ul>
              
              <a 
                href="https://aurem8.tentary.com/p/vXaT1E"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full justify-center bg-white text-[#0A0A0A] border border-black/10 rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-black/5 transition-colors text-sm"
                data-testid="pricing-starter-cta"
              >
                Get My Blueprint
              </a>
            </div>

            {/* OWA */}
            <div 
              className="bg-white border-2 border-[#C19B76]/30 rounded-2xl p-8 md:p-10 relative hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300"
              data-testid="pricing-owa-card"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-[#C19B76] text-white text-xs px-4 py-1.5 rounded-full font-['Outfit',sans-serif] font-medium tracking-wide">
                  Most Popular
                </span>
              </div>
              
              <h3 className="text-2xl font-medium tracking-tight text-[#0A0A0A] mb-2">
                OWA Wealth Academy
              </h3>
              
              <div className="mb-6">
                <span className="text-5xl font-['Playfair_Display',serif] text-[#0A0A0A]">597€</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                {['Full Wealth Mastery Training', 'Master Resell Rights (100% Profit)', 'Step-by-Step Automation Setup', 'Global Branding Strategy', 'Direct Professional Support'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#52525B] font-['Manrope',sans-serif]">
                    <Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />
                    {item}
                  </li>
                ))}
              </ul>
              
              <a 
                href="https://aurem8.tentary.com/p/HcLtjE"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full justify-center bg-[#0A0A0A] text-white rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors text-sm items-center gap-2"
                data-testid="pricing-owa-cta"
              >
                Start My Empire Now
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
