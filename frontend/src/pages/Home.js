import { ArrowRight, Crown, Key, TrendingUp, Check, Globe, Shield, Building, Zap, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '@/context/LangContext';
import Newsletter from '@/components/Newsletter';

const Home = () => {
  const { lang, t } = useLang();
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 bg-[#FDFBF7]"></div>
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-40" style={{backgroundImage: "url('https://images.unsplash.com/photo-1670934166570-1831b0b9a4ca?w=1200&q=80')", backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-r from-[#FDFBF7] to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 w-full">
          <div className="max-w-2xl pt-32 pb-24">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">{t.hero.overline}</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-none text-[#0A0A0A] mb-8">{t.hero.title1}<br /><span className="italic">{t.hero.title2}</span></h1>
            <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-10 max-w-lg">{t.hero.desc}</p>
            <div className="flex flex-wrap gap-4">
              <a href="https://aurem8.tentary.com/p/HcLtjE" target="_blank" rel="noopener noreferrer" className="bg-[#0A0A0A] text-white rounded-full px-8 py-4 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors flex items-center gap-2 text-sm" data-testid="hero-cta-primary">{t.hero.cta1}<ArrowRight className="w-4 h-4" strokeWidth={1.5} /></a>
              <a href="https://aurem8.tentary.com/p/vXaT1E" target="_blank" rel="noopener noreferrer" className="bg-white text-[#0A0A0A] border border-black/10 rounded-full px-8 py-4 font-medium font-['Outfit',sans-serif] hover:bg-black/5 transition-colors text-sm" data-testid="hero-cta-secondary">{t.hero.cta2}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-8 bg-white border-y border-black/5" data-testid="trust-strip">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[{ icon: Building, text: t.trust.t1 }, { icon: Globe, text: t.trust.t2 }, { icon: Award, text: t.trust.t3 }, { icon: Zap, text: t.trust.t4 }].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <item.icon className="w-5 h-5 text-[#C19B76]" strokeWidth={1.5} />
                <span className="text-sm font-['Outfit',sans-serif] font-medium text-[#52525B]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 bg-[#FDFBF7]" data-testid="vision-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <p className="text-xl sm:text-2xl font-light text-[#0A0A0A] font-['Playfair_Display',serif] italic">{t.vision.quote}</p>
          <p className="text-sm font-['Outfit',sans-serif] text-[#A1A1AA] mt-3">{t.vision.author}</p>
        </div>
      </section>

      {/* Director */}
      <section className="py-24 md:py-32 bg-white" data-testid="director-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-5">
              <div className="bg-[#F4F4F5] rounded-2xl overflow-hidden">
                <img src="https://customer-assets.emergentagent.com/job_lang-assist-2/artifacts/jdfld03k_ChatGPT%20Image%2024%20Nis%202026%2015_53_14.png" alt="Nihal Yayla" className="w-full h-auto object-cover" data-testid="founder-image" />
              </div>
            </div>
            <div className="md:col-span-7">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">{t.director.overline}</p>
              <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A] mb-8">{t.director.title}</h2>
              <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-4">{t.director.p1}</p>
              <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif]">{t.director.p2}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 md:py-32 bg-[#FAFAFA]" data-testid="products-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">{t.products.overline}</p>
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A]">{t.products.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Free Guide */}
            <div className="md:col-span-4 bg-white border border-black/5 rounded-2xl overflow-hidden p-8 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300" data-testid="product-free-guide">
              <Key className="w-10 h-10 text-[#C19B76] mb-6" strokeWidth={1.5} />
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0A0A0A] mb-3">{t.products.free.title}</h3>
              <p className="text-base font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">{t.products.free.desc}</p>
              <ul className="space-y-2 mb-8">{t.products.free.items.map((item, i) => (<li key={i} className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]"><Check className="w-4 h-4 text-[#C19B76] flex-shrink-0" strokeWidth={1.5} />{item}</li>))}</ul>
              <div className="mb-6"><span className="text-4xl font-['Playfair_Display',serif] text-[#0A0A0A]">0€</span></div>
              <a href="https://aurem8.tentary.com/p/vXaT1E" target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center bg-white text-[#0A0A0A] border border-black/10 rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-black/5 transition-colors text-sm" data-testid="cta-free-guide">{t.products.free.cta}</a>
            </div>
            {/* OWA */}
            <div className="md:col-span-8 bg-white border border-black/5 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 relative" data-testid="product-owa">
              <div className="absolute top-6 right-6 z-10"><span className="bg-[#C19B76] text-white text-xs px-4 py-1.5 rounded-full font-['Outfit',sans-serif] font-medium uppercase tracking-wider">Premium</span></div>
              <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                <div className="p-8 flex flex-col justify-center">
                  <Crown className="w-10 h-10 text-[#C19B76] mb-6" strokeWidth={1.5} />
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0A0A0A] mb-3">{t.products.owa.title}</h3>
                  <p className="text-base font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">{t.products.owa.desc}</p>
                  <ul className="space-y-2 mb-8">{t.products.owa.items.map((item, i) => (<li key={i} className="flex items-center gap-2 text-sm text-[#52525B] font-['Manrope',sans-serif]"><Check className="w-4 h-4 text-[#C19B76] flex-shrink-0" strokeWidth={1.5} />{item}</li>))}</ul>
                  <div className="mb-6"><span className="text-4xl font-['Playfair_Display',serif] text-[#0A0A0A]">597€</span></div>
                  <a href="https://aurem8.tentary.com/p/HcLtjE" target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center bg-[#0A0A0A] text-white rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors text-sm items-center gap-2" data-testid="cta-owa">{t.products.owa.cta}<ArrowRight className="w-4 h-4" strokeWidth={1.5} /></a>
                  <Link to="/owa" className="inline-flex w-full justify-center text-[#C19B76] hover:text-[#A6825B] text-sm font-['Outfit',sans-serif] font-medium mt-3 transition-colors" data-testid="owa-details-link">
                    {lang === 'tr' ? 'Detaylari Gor' : lang === 'de' ? 'Details Ansehen' : 'View Details'} <ArrowRight className="w-4 h-4 ml-1" strokeWidth={1.5} />
                  </Link>
                </div>
                <div className="hidden md:block bg-[#F4F4F5]"><img src="https://static.prod-images.emergentagent.com/jobs/9df2c18a-9907-4814-b04c-11dc1496a944/images/997ee5e3fd198650c452f36196f4543f336e581a34b60e16502ffb9f30ea8b87.png" alt="OWA" className="w-full h-full object-cover" /></div>
              </div>
            </div>
            {/* UGC */}
            <div className="md:col-span-12 bg-white border border-black/5 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300" data-testid="product-ugc">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                <div className="md:col-span-2">
                  <TrendingUp className="w-10 h-10 text-[#C19B76] mb-6" strokeWidth={1.5} />
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0A0A0A] mb-3">{t.products.ugc.title}</h3>
                  <p className="text-base font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6 max-w-xl">{t.products.ugc.desc}</p>
                  <a href="https://aurem8.tentary.com/p/ZiLqnQ" target="_blank" rel="noopener noreferrer" className="inline-flex bg-white text-[#0A0A0A] border border-black/10 rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-black/5 transition-colors text-sm items-center gap-2" data-testid="cta-ugc">{t.products.ugc.cta}<ArrowRight className="w-4 h-4" strokeWidth={1.5} /></a>
                </div>
                <div className="flex flex-col justify-center gap-3">{t.products.ugc.features.map((f, i) => (<div key={i} className="flex items-center gap-3"><Globe className="w-5 h-5 text-[#C19B76]" strokeWidth={1.5} /><span className="text-sm text-[#52525B] font-['Manrope',sans-serif]">{f}</span></div>))}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 md:py-32 bg-white" data-testid="pricing-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">{t.pricing.overline}</p>
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A]">{t.pricing.title}</h2>
            <p className="text-base text-[#52525B] font-['Manrope',sans-serif] font-light mt-4">{t.pricing.desc}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-[#FAFAFA] border border-black/5 rounded-2xl p-8 md:p-10 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300" data-testid="pricing-starter-card">
              <h3 className="text-2xl font-medium tracking-tight text-[#0A0A0A] mb-2">{t.pricing.starter.title}</h3>
              <div className="mb-6"><span className="text-5xl font-['Playfair_Display',serif] text-[#0A0A0A]">0€</span></div>
              <ul className="space-y-3 mb-8">{t.pricing.starter.items.map((item, i) => (<li key={i} className="flex items-center gap-3 text-sm text-[#52525B] font-['Manrope',sans-serif]"><Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />{item}</li>))}</ul>
              <a href="https://aurem8.tentary.com/p/vXaT1E" target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center bg-white text-[#0A0A0A] border border-black/10 rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-black/5 transition-colors text-sm" data-testid="pricing-starter-cta">{t.pricing.starter.cta}</a>
            </div>
            <div className="bg-white border-2 border-[#C19B76]/30 rounded-2xl p-8 md:p-10 relative hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300" data-testid="pricing-owa-card">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2"><span className="bg-[#C19B76] text-white text-xs px-4 py-1.5 rounded-full font-['Outfit',sans-serif] font-medium tracking-wide">{t.pricing.premium.badge}</span></div>
              <h3 className="text-2xl font-medium tracking-tight text-[#0A0A0A] mb-2">{t.pricing.premium.title}</h3>
              <div className="mb-6"><span className="text-5xl font-['Playfair_Display',serif] text-[#0A0A0A]">597€</span></div>
              <ul className="space-y-3 mb-8">{t.pricing.premium.items.map((item, i) => (<li key={i} className="flex items-center gap-3 text-sm text-[#52525B] font-['Manrope',sans-serif]"><Check className="w-4 h-4 text-[#C19B76]" strokeWidth={1.5} />{item}</li>))}</ul>
              <a href="https://aurem8.tentary.com/p/HcLtjE" target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center bg-[#0A0A0A] text-white rounded-full px-8 py-3.5 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors text-sm items-center gap-2" data-testid="pricing-owa-cta">{t.pricing.premium.cta}<ArrowRight className="w-4 h-4" strokeWidth={1.5} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
};

export default Home;
