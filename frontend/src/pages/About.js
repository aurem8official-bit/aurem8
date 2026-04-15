import { useLang } from '@/context/LangContext';

const About = () => {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-white pt-24">
      <section className="py-24 md:py-32 bg-[#FDFBF7]" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">{t.about.overline}</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-none text-[#0A0A0A]">{t.about.title1}<br /><span className="italic">{t.about.title2}</span></h1>
        </div>
      </section>
      <section className="py-24 md:py-32 bg-white" data-testid="story-section">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          {[t.about.p1, t.about.p2, t.about.p3, t.about.p4].map((p, i) => (
            <p key={i} className="text-lg sm:text-xl font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">{p}</p>
          ))}
          <div className="border-l-2 border-[#C19B76] pl-6 py-2 mt-4">
            <p className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A]">Nihal Yayla</p>
            <p className="text-sm font-['Manrope',sans-serif] text-[#A1A1AA] mt-1">Director, AUREM8 LTD</p>
          </div>
        </div>
      </section>
      <section className="py-24 md:py-32 bg-[#FAFAFA]" data-testid="legacy-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="bg-white rounded-2xl overflow-hidden border border-black/5">
              <img src="https://aurem8.com/wp-content/uploads/2026/04/cocuklar-foto.png" alt="My legacy" className="w-full h-auto object-cover" data-testid="legacy-image" />
            </div>
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">{t.about.legacy_overline}</p>
              <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A] mb-6">{t.about.legacy_title}</h2>
              <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif]">{t.about.legacy_desc}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
