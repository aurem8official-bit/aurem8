import { ArrowRight, Check, Crown, Globe, BookOpen, Zap, Users, ShieldCheck, Layers, Monitor, TrendingUp, Mail, Sparkles } from 'lucide-react';
import { useLang } from '@/context/LangContext';

const modules = [
  {
    category: { en: "Introduction & Foundations", tr: "Giris & Temeller", de: "Einfuhrung & Grundlagen" },
    color: "bg-amber-50 border-amber-200",
    icon: BookOpen,
    items: [
      { en: "Welcome to OWA – Overview of the academy, content & goals", tr: "OWA'ya Hos Geldin - Akademi, icerikler ve hedeflere genel bakis", de: "Willkommen bei OWA - Uberblick uber Akademie, Inhalte & Ziele" },
      { en: "Where to Start at OWA – First steps & navigation", tr: "Where to Start at OWA - Ilk adimlar ve kurs icinde yon bulma", de: "Wo anfangen bei OWA - Erste Schritte & Navigation" },
      { en: "Introduction to Digital Marketing", tr: "Dijital Pazarlamaya Giris", de: "Einfuhrung ins Digitale Marketing" },
      { en: "The Right Mindset – The foundation of success", tr: "Dogru Zihniyet - Basarinin temeli", de: "Das Richtige Mindset - Die Grundlage des Erfolgs" }
    ]
  },
  {
    category: { en: "Business & Brand Building", tr: "Business & Marka Olusturma", de: "Business & Markenaufbau" },
    color: "bg-rose-50 border-rose-200",
    icon: Crown,
    items: [
      { en: "Create Your Own Brand – Building from scratch", tr: "Kendi Markani Yarat - Bastan marka insasi", de: "Erstelle Deine Eigene Marke" },
      { en: "From Your Vision to Your Business", tr: "Vizyonundan Kendi Isine - Fikri gercege donusturmek", de: "Von Deiner Vision zu Deinem Business" },
      { en: "Business Fundamentals – Solid foundation for growth", tr: "Isin Temelleri - Surdurulebilir buyume icin saglam bir temel", de: "Business Grundlagen - Solide Basis fur Wachstum" },
      { en: "Build a Strong Business Infrastructure", tr: "Guclu bir Is Altyapisi Kur", de: "Baue eine starke Business-Infrastruktur auf" }
    ]
  },
  {
    category: { en: "Digital Products & Funnel Systems", tr: "Dijital Urunler & Funnel Sistemleri", de: "Digitale Produkte & Funnel-Systeme" },
    color: "bg-violet-50 border-violet-200",
    icon: Layers,
    items: [
      { en: "Create your first digital product (e.g. e-Book with Canva)", tr: "Ilk dijital urununu olustur (orn. Canva ile e-Kitap)", de: "Erstelle dein erstes digitales Produkt" },
      { en: "From Idea to Finished Product – Step-by-step", tr: "Fikirden Tamamlanmis Urune - Adim adim uygulama", de: "Von der Idee zum fertigen Produkt" },
      { en: "Funnel / Store Setup (Stanstore, Tentary or Shopier)", tr: "Funnel / Magaza Kurulumu (Stanstore, Tentary veya Shopier ile)", de: "Funnel / Shop Setup (Stanstore, Tentary oder Shopier)" },
      { en: "Ready-made Funnel Templates", tr: "Senin icin hazirlanmis Funnel - Hemen kullanima hazir sablonlar", de: "Fertige Funnel-Vorlagen - Sofort einsatzbereit" }
    ]
  },
  {
    category: { en: "Online Marketing & Social Media", tr: "Online Marketing & Sosyal Medya", de: "Online Marketing & Social Media" },
    color: "bg-sky-50 border-sky-200",
    icon: Monitor,
    items: [
      { en: "Online Marketing Fundamentals", tr: "Online Marketing Temelleri", de: "Online Marketing Grundlagen" },
      { en: "Use Social Media Right – A to Z strategies", tr: "Sosyal Medyayi Dogru Kullan - A'dan Z'ye stratejiler", de: "Social Media richtig nutzen - Strategien von A bis Z" },
      { en: "Instagram Optimization", tr: "Instagram Optimizasyonu", de: "Instagram Optimierung" },
      { en: "Reels Guide – Short videos for your business", tr: "Reels Rehberi - Kisa videolari isin icin kullan", de: "Reels Guide - Kurzvideos fur dein Business" },
      { en: "Faceless Marketing – Earn without showing your face", tr: "Faceless Marketing - Yuzunu gostermeden para kazanma yollari", de: "Faceless Marketing - Geld verdienen ohne Gesicht zeigen" },
      { en: "TikTok as a Sales Machine", tr: "TikTok'u Satis Makinesi Olarak Kullan", de: "TikTok als Verkaufsmaschine" },
      { en: "Pinterest & Facebook – Organic sales strategies", tr: "Pinterest & Facebook - Organik satis stratejileri", de: "Pinterest & Facebook - Organische Verkaufsstrategien" }
    ]
  },
  {
    category: { en: "Sales & Automation", tr: "Satis & Otomasyon", de: "Verkauf & Automatisierung" },
    color: "bg-emerald-50 border-emerald-200",
    icon: Zap,
    items: [
      { en: "Customer Relations – Building & maintaining trust", tr: "Musteri Iliskilerinin Onemi - Guven olusturmak ve surdurmek", de: "Kundenbeziehungen - Vertrauen aufbauen" },
      { en: "Marketing & Sales Strategies", tr: "Dogru Pazarlama ve Satis Stratejileri", de: "Marketing & Verkaufsstrategien" },
      { en: "Business Automations – Put your business on autopilot", tr: "Is Otomasyonlari - Isini otomatik pilota almak", de: "Business Automatisierungen - Autopilot" },
      { en: "Affiliate Marketing (Basic & Advanced)", tr: "Affiliate Marketing (Temel & Ileri Seviye)", de: "Affiliate Marketing (Basis & Fortgeschritten)" },
      { en: "Email Marketing & Newsletter Strategies", tr: "E-Mail Marketing & Bulten Stratejileri", de: "E-Mail Marketing & Newsletter Strategien" }
    ]
  },
  {
    category: { en: "Specializations & Expansions", tr: "Uzmanliklar & Genisletmeler", de: "Spezialisierungen & Erweiterungen" },
    color: "bg-orange-50 border-orange-200",
    icon: Sparkles,
    items: [
      { en: "Amazon KDP – Publish & scale your own books", tr: "Amazon KDP - Kendi kitaplarini yayinla ve olceklendir", de: "Amazon KDP - Eigene Bucher veroffentlichen" },
      { en: "Google Ads (+ ChatGPT) – AI-powered performance marketing", tr: "Google Ads (+ ChatGPT) - Yapay zeka destekli performans pazarlamasi", de: "Google Ads (+ ChatGPT) - KI-gestutztes Performance Marketing" },
      { en: "Mentoring Guide – Start your own mentoring", tr: "Mentorluk Rehberi - Kendi mentorluğunu baslat", de: "Mentoring Guide - Starte dein eigenes Mentoring" },
      { en: "UGC & Content Creator Strategies", tr: "Network Marketing & Kullanici Uretimli Icerik (UGC)", de: "UGC & Content Creator Strategien" }
    ]
  }
];

const OWAPage = () => {
  const { lang } = useLang();
  const t = (obj) => obj[lang] || obj.en;

  const txt = {
    overline: { en: "Premium Program", tr: "Premium Program", de: "Premium Programm" },
    title: { en: "Online Wealth Academy", tr: "Online Wealth Academy", de: "Online Wealth Academy" },
    subtitle: { en: "Digital Marketing Course", tr: "Dijital Pazarlama Kursu", de: "Digital Marketing Kurs" },
    desc: {
      en: "Online Wealth Academy (OWA) is a comprehensive training program in digital products, business and online marketing. The program provides participants with practical knowledge and concrete strategies to systematically develop themselves and acquire the skills needed to build their own online business in the digital age.",
      tr: "Online Wealth Academy (OWA), dijital urunler, is dunyasi ve online pazarlama alaninda kapsamli bir egitim programidir. Program, katilimcilara pratik bilgiler ve somut stratejiler sunarak onlarin sistemli bir sekilde kendilerini gelistirmelerini ve dijital cagda kendi online islerini kurmak icin gerekli becerileri edinmelerini saglar.",
      de: "Die Online Wealth Academy (OWA) ist ein umfassendes Schulungsprogramm fur digitale Produkte, Business und Online-Marketing. Das Programm vermittelt praktisches Wissen und konkrete Strategien."
    },
    not_get_rich: {
      en: "OWA is consciously positioned not as a \"Get Rich Quick Product\" but as a solid education that provides sustainable knowledge and real competencies.",
      tr: "OWA bilincli olarak bir \"Hizli Para Kazanma Urunu\" olarak degil, surdurulebilir bilgi ve gercek yetkinlikler kazandiran saglam bir egitim olarak konumlandirilir.",
      de: "OWA ist bewusst nicht als \"Schnell-Reich-Werden-Produkt\" positioniert, sondern als solide Ausbildung mit nachhaltigem Wissen."
    },
    modules_title: { en: "30+ Modules & Growing", tr: "30+ Modul & Buyuyor", de: "30+ Module & Wachsend" },
    modules_desc: {
      en: "All members automatically have access to all content. Future modules, strategies and expansions are included in the membership free of charge.",
      tr: "Tum uyeler, otomatik olarak butun iceriklere erisim hakkina sahiptir. Gelecekte eklenecek yeni moduller, stratejiler ve genisletmeler uyelige ucretsiz olarak dahildir.",
      de: "Alle Mitglieder haben automatisch Zugang zu allen Inhalten. Zukunftige Module und Erweiterungen sind kostenlos inklusive."
    },
    benefits_title: { en: "Why OWA?", tr: "Neden OWA?", de: "Warum OWA?" },
    benefits: [
      { en: "Education, Not Quick Fix: Solid knowledge & practical strategies for sustainable success", tr: "Egitim, Hizli Cozum Degil: Surdurulebilir basari icin saglam bilgi ve pratik stratejiler", de: "Bildung, keine Schnelllosung: Solides Wissen fur nachhaltigen Erfolg" },
      { en: "30+ Modules + Updates: New content & strategies at no extra cost", tr: "30+ Modul + Guncellemeler: Surrekli yeni icerikler, ekstra maliyet yok", de: "30+ Module + Updates: Neue Inhalte ohne Extrakosten" },
      { en: "Practical Application: Step-by-step guides for direct implementation", tr: "Pratik Uygulama: Adim adim rehberler ile dogrudan uygulama imkani", de: "Praktische Anwendung: Schritt-fur-Schritt Anleitungen" },
      { en: "Learn at Your Pace: No scheduled sessions or live class obligations", tr: "Kendi Hizinda Ogren: Canli ders zorunlulugu yok", de: "Lerne in deinem Tempo: Keine Pflicht-Live-Sessions" },
      { en: "Community: Active community with 10,000+ members", tr: "Topluluk: 10.000'den fazla uyenin bulundugu aktif topluluk", de: "Community: Aktive Gemeinschaft mit 10.000+ Mitgliedern" },
      { en: "Multiple Income Streams: Digital products, affiliate, social media & automation", tr: "Cesitli Gelir Kaynaklari: Dijital urunler, affiliate, sosyal medya & otomasyon", de: "Mehrere Einkommensquellen: Digitale Produkte, Affiliate & Automatisierung" },
      { en: "Multilingual: Available in German, English, Turkish and Dutch", tr: "Cok Dilli: Almanca, Ingilizce, Turkce ve Hollandaca erisim", de: "Mehrsprachig: Deutsch, Englisch, Turkisch und Niederlandisch" },
      { en: "100% Master Resell Rights: Buy once, resell infinitely for total profit", tr: "%100 Master Resell Rights: Bir kez satin al, sonsuz sat, tum kar senin", de: "100% Master Resell Rights: Einmal kaufen, unbegrenzt weiterverkaufen" }
    ],
    cta: { en: "Start My Empire — 597€", tr: "Imparatorlugumu Kur — 597€", de: "Mein Imperium Starten — 597€" },
    guarantee: { en: "One-time investment. Lifetime access. No hidden fees.", tr: "Tek seferlik yatirim. Omur boyu erisim. Gizli ucret yok.", de: "Einmalige Investition. Lebenslanger Zugang. Keine versteckten Kosten." }
  };

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-[#FDFBF7]" data-testid="owa-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">{t(txt.overline)}</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-none text-[#0A0A0A] mb-2">{t(txt.title)}</h1>
            <p className="text-2xl sm:text-3xl font-['Playfair_Display',serif] italic text-[#C19B76] mb-8">{t(txt.subtitle)}</p>
            <p className="text-base sm:text-lg font-light leading-relaxed text-[#52525B] font-['Manrope',sans-serif] mb-6">{t(txt.desc)}</p>
            <p className="text-base font-medium text-[#0A0A0A] font-['Manrope',sans-serif] mb-10 border-l-2 border-[#C19B76] pl-4">{t(txt.not_get_rich)}</p>
            <a href="https://aurem8.tentary.com/p/HcLtjE" target="_blank" rel="noopener noreferrer" className="inline-flex bg-[#0A0A0A] text-white rounded-full px-10 py-4 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors items-center gap-2 text-sm" data-testid="owa-hero-cta">{t(txt.cta)}<ArrowRight className="w-4 h-4" strokeWidth={1.5} /></a>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-24 md:py-32 bg-white" data-testid="owa-modules">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#C19B76] font-['Outfit',sans-serif] mb-4">{t(txt.modules_title)}</p>
            <p className="text-base text-[#52525B] font-['Manrope',sans-serif] font-light max-w-2xl mx-auto">{t(txt.modules_desc)}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((mod, idx) => (
              <div key={idx} className={`border rounded-2xl p-6 md:p-8 ${mod.color}`} data-testid={`module-${idx}`}>
                <div className="flex items-center gap-3 mb-5">
                  <mod.icon className="w-6 h-6 text-[#C19B76]" strokeWidth={1.5} />
                  <h3 className="text-lg font-medium text-[#0A0A0A] font-['Manrope',sans-serif]">{t(mod.category)}</h3>
                </div>
                <ul className="space-y-2.5">
                  {mod.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#52525B] font-['Manrope',sans-serif] font-light">
                      <Check className="w-4 h-4 text-[#C19B76] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 md:py-32 bg-[#FAFAFA]" data-testid="owa-benefits">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-[#0A0A0A] text-center mb-16">{t(txt.benefits_title)}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {txt.benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-3 bg-white border border-black/5 rounded-xl p-5">
                <ShieldCheck className="w-5 h-5 text-[#C19B76] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-sm text-[#52525B] font-['Manrope',sans-serif] font-light">{t(b)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 bg-white" data-testid="owa-final-cta">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-[#0A0A0A] mb-4">597€</h2>
          <p className="text-sm text-[#A1A1AA] font-['Manrope',sans-serif] mb-8">{t(txt.guarantee)}</p>
          <a href="https://aurem8.tentary.com/p/HcLtjE" target="_blank" rel="noopener noreferrer" className="inline-flex bg-[#0A0A0A] text-white rounded-full px-10 py-4 font-medium font-['Outfit',sans-serif] hover:bg-[#27272A] transition-colors items-center gap-2 text-sm" data-testid="owa-final-cta-btn">{t(txt.cta)}<ArrowRight className="w-4 h-4" strokeWidth={1.5} /></a>
        </div>
      </section>
    </div>
  );
};

export default OWAPage;
