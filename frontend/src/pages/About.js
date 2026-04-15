const About = () => {
  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-[#FDFBF7]" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-6">
            Our Story
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-none text-[#0A0A0A]">
            The Visionary
            <br />
            <span className="italic">Behind AUREM8</span>
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 md:py-32 bg-white" data-testid="story-section">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <p className="text-lg sm:text-xl font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">
            Welcome. I am <span className="text-[#0A0A0A] font-medium">Nihal Yayla</span>, the founder and Director of London-based AUREM8 LTD. My journey is not just a career path; it is a legacy built on the foundations of German 'Meister' (Master) discipline and the grit of the global digital landscape.
          </p>
          
          <p className="text-lg sm:text-xl font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">
            For years, I operated in the traditional business world, mastering the art of precision and professional excellence. However, I knew that my true potential was beyond the constraints of a 9-17 grind. I decided to break free and build something that didn't just generate income, but sealed lasting financial sovereignty.
          </p>
          
          <p className="text-lg sm:text-xl font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">
            Combining my corporate experience with the unstoppable strategies of OWA Academy, I created AUREM8. Today, my mission is to provide you with the exact blueprints &mdash; the Golden Keys &mdash; that allowed me to scale across borders and achieve unlimited freedom.
          </p>
          
          <p className="text-lg sm:text-xl font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-10">
            I don't just sell products; I empower visionaries. Whether you are seeking a side hustle or building your own digital empire, I am here to ensure that your success is not just a wish &mdash; it is sealed. Let's write your success story together.
          </p>
          
          <div className="border-l-2 border-[#C19B76] pl-6 py-2">
            <p className="text-xl font-['Playfair_Display',serif] text-[#0A0A0A]">Nihal Yayla</p>
            <p className="text-sm font-['Manrope',sans-serif] text-[#A1A1AA] mt-1">Director, AUREM8 LTD</p>
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-24 md:py-32 bg-[#FAFAFA]" data-testid="legacy-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="bg-white rounded-2xl overflow-hidden border border-black/5">
                <img 
                  src="https://aurem8.com/wp-content/uploads/2026/04/cocuklar-foto.png"
                  alt="My legacy"
                  className="w-full h-auto object-cover"
                  data-testid="legacy-image"
                />
              </div>
            </div>
            
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">
                My Why
              </p>
              
              <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#0A0A0A] mb-6">
                My Legacy, <span className="italic">My Heart</span>
              </h2>
              
              <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif]">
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
