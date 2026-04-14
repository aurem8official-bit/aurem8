import { Crown } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-[#030305]" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <div className="inline-block mb-6">
            <span className="text-xs tracking-[0.2em] uppercase font-medium text-[#D4AF37]">
              Our Story
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-none font-light text-white mb-6">
            THE VISIONARY
            <br />
            <span className="bg-gradient-to-r from-[#F9F1D8] via-[#D4AF37] to-[#A68521] bg-clip-text text-transparent">
              BEHIND AUREM8
            </span>
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 md:py-32 bg-[#08080A]" data-testid="story-section">
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg md:text-xl leading-relaxed font-light text-[#A0AAB2] mb-6">
              Welcome. I am <span className="text-[#D4AF37] font-medium">Nihal Yayla</span>, the founder and Director of London-based AUREM8 LTD. My journey is not just a career path; it is a legacy built on the foundations of German 'Meister' (Master) discipline and the grit of the global digital landscape.
            </p>
            
            <p className="text-lg md:text-xl leading-relaxed font-light text-[#A0AAB2] mb-6">
              For years, I operated in the traditional business world, mastering the art of precision and professional excellence. However, I knew that my true potential was beyond the constraints of a 9-17 grind. I decided to break free and build something that didn't just generate income, but sealed lasting financial sovereignty.
            </p>
            
            <p className="text-lg md:text-xl leading-relaxed font-light text-[#A0AAB2] mb-6">
              Combining my corporate experience with the unstoppable strategies of OWA Academy, I created AUREM8. Today, my mission is to provide you with the exact blueprints—the Golden Keys—that allowed me to scale across borders and achieve unlimited freedom.
            </p>
            
            <p className="text-lg md:text-xl leading-relaxed font-light text-[#A0AAB2] mb-8">
              I don't just sell products; I empower visionaries. Whether you are seeking a side hustle or building your own digital empire, I am here to ensure that your success is not just a wish—it is sealed. Let's write your success story together.
            </p>
            
            <div className="flex flex-col items-start gap-2 border-l-2 border-[#D4AF37] pl-6 py-4">
              <p className="text-xl font-['Cormorant_Garamond',serif] text-white">Nihal Yayla</p>
              <p className="text-[#A0AAB2]">Director, AUREM8 LTD</p>
            </div>
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-24 md:py-32 bg-[#030305]" data-testid="legacy-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://aurem8.com/wp-content/uploads/2026/04/cocuklar-foto.png"
                alt="My legacy"
                className="w-full h-auto object-cover rounded-lg border border-white/10"
                data-testid="legacy-image"
              />
            </div>
            
            <div>
              <div className="inline-block mb-4">
                <span className="text-xs tracking-[0.2em] uppercase font-medium text-[#D4AF37]">
                  My Why
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl tracking-tight leading-tight font-medium text-white mb-6">
                My Legacy, My Heart
              </h2>
              
              <p className="text-lg leading-relaxed font-light text-[#A0AAB2]">
                At AUREM8, every success is dedicated to the future of those we love most. My legacy, my heart, my 'Why'.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;