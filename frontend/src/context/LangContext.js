import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    nav: { home: "Home", shop: "The Shop", about: "About", contact: "Contact", start: "Start Now", blog: "Blog" },
    hero: {
      overline: "Seal Your Success",
      title1: "The Key to Your",
      title2: "Digital Empire",
      desc: "From a Hair Meister to a Digital Empire Director. Build your global wealth and seal your financial sovereignty with AUREM8 LTD.",
      cta1: "Explore Academy",
      cta2: "Get Free Guide"
    },
    vision: { quote: '"Your Digital Freedom, Sealed Globally."', author: "Nihal Yayla — Director, AUREM8 LTD, London" },
    director: {
      overline: "The Director",
      title: "Meet Nihal Yayla",
      p1: "Born in Germany, I became a certified Meister (Master). After moving to Turkey, I worked as a corporate training specialist, then opened my own salon. When the pandemic hit and I lost my husband, I found myself alone with two children — searching for a way out.",
      p2: "That's when I discovered the digital world. I turned my pain into power, built AUREM8 LTD from London, and now I help others build their own digital empires. You don't need to show your face, spend huge capital, or have experience — just the right system and strategy."
    },
    products: {
      overline: "Programs",
      title: "The Signature Collection",
      free: { title: "Free Starter Guide", desc: "Discover how to enter the world of digital products with the precision of a Meister. Your first step to financial sovereignty.", items: ['"Unlimited Freedom" E-book', '3 Critical Digital Mistakes Guide', 'AUREM8 Community Access'], cta: "Download Free Guide" },
      owa: { title: "OWA Wealth Academy", desc: "Master the power of digital assets, global marketing, and 24/7 automation. Build your own digital empire with Master Resell Rights.", items: ['Full Wealth Mastery Training', 'Master Resell Rights (100% Profit)', 'Step-by-Step Automation', 'Global Branding Strategy'], cta: "Start My Empire" },
      ugc: { title: "UGC Mastery", desc: "Become a Content Strategist that brands cannot resist. Create your own digital equity and seal global brand collaborations.", cta: "Learn More", features: ['Global Brand Collaborations', 'Pro-level Hook Formulas', 'Earn in € and $'] }
    },
    pricing: {
      overline: "Pricing",
      title: "Choose Your Path",
      desc: "Invest in your digital sovereignty today",
      starter: { title: "The Starter Blueprint", items: ['"Unlimited Freedom" E-book', '3 Critical Digital Mistakes Guide', 'Weekly Digital Wealth Insights', 'AUREM8 Community Access'], cta: "Get My Blueprint" },
      premium: { title: "OWA Wealth Academy", badge: "Most Popular", items: ['Full Wealth Mastery Training', 'Master Resell Rights (100% Profit)', 'Step-by-Step Automation Setup', 'Global Branding Strategy', 'Direct Professional Support'], cta: "Start My Empire Now" }
    },
    newsletter: { title: "Join the AUREM8 Vision", desc: "Get weekly insights on digital wealth, exclusive tips, and be the first to know about new programs.", placeholder: "Your email address", cta: "Subscribe", success: "Welcome to the AUREM8 family!" },
    trust: { t1: "London Based", t2: "Global Reach", t3: "100% Profit MRR", t4: "24/7 Automation" },
    about: {
      overline: "Our Story",
      title1: "The Visionary",
      title2: "Behind AUREM8",
      p1: "Welcome. I am Nihal Yayla, the founder and Director of London-based AUREM8 LTD. My journey is not just a career path; it is a legacy built on the foundations of German 'Meister' (Master) discipline and the grit of the global digital landscape.",
      p2: "For years, I operated in the traditional business world, mastering the art of precision and professional excellence. However, I knew that my true potential was beyond the constraints of a 9-17 grind. I decided to break free and build something that didn't just generate income, but sealed lasting financial sovereignty.",
      p3: "Combining my corporate experience with the unstoppable strategies of OWA Academy, I created AUREM8. Today, my mission is to provide you with the exact blueprints — the Golden Keys — that allowed me to scale across borders and achieve unlimited freedom.",
      p4: "I don't just sell products; I empower visionaries. Whether you are seeking a side hustle or building your own digital empire, I am here to ensure that your success is not just a wish — it is sealed. Let's write your success story together.",
      legacy_overline: "My Why",
      legacy_title: "My Legacy, My Heart",
      legacy_desc: "At AUREM8, every success is dedicated to the future of those we love most."
    },
    contact: {
      overline: "Get In Touch",
      title1: "Let's Seal Your",
      title2: "Success Together",
      desc: "Connect with AUREM8 LTD for global digital empowerment and professional guidance.",
      office: "Office",
      office_desc: "Visit our London headquarters",
      follow: "Follow The Vision",
      follow_desc: "@aurem8.digital on Instagram",
      email: "Email Us",
      email_desc: "info@aurem8.com",
      form_title: "Send Us a Message",
      form_name: "Your Name",
      form_email: "Your Email",
      form_message: "Your Message",
      form_send: "Send Message",
      form_success: "Message sent! We'll get back to you soon."
    },
    blog: { overline: "Insights", title: "The AUREM8 Blog", read: "Read More", min: "min read", back: "Back to Blog" },
    footer: { nav: "Navigation", connect: "Connect", privacy: "Privacy Policy" }
  },
  tr: {
    nav: { home: "Ana Sayfa", shop: "Magaza", about: "Hakkimizda", contact: "Iletisim", start: "Hemen Basla", blog: "Blog" },
    hero: {
      overline: "Basarinizi Muhurleyin",
      title1: "Dijital Imparatorlugunuzun",
      title2: "Anahtari",
      desc: "Bir Meister'den Dijital Imparatorluk Direktoru'ne. AUREM8 LTD ile kuresel servetinizi insa edin ve finansal egemenliginizi muhurleyin.",
      cta1: "Akademiyi Kesfet",
      cta2: "Ucretsiz Rehberi Al"
    },
    vision: { quote: '"Dijital Ozgurlugunuz, Kuresel Olarak Muhurlensin."', author: "Nihal Yayla — Direktor, AUREM8 LTD, Londra" },
    director: {
      overline: "Direktor",
      title: "Nihal Yayla",
      p1: "Almanya'da dogdum, sertifikali bir Meister (Usta) oldum. Turkiye'ye tasinip kurumsal sirkette egitim uzmani olarak calistim, sonra kendi salonumu actim. Pandemi vurdu ve esimi kaybettigimde, iki cocugumla tek basima kaldim — bir cikis yolu ariyordum.",
      p2: "Iste o zaman dijital dunyayi kesfettim. Acimi guce donusturdum, Londra'dan AUREM8 LTD'yi kurdum ve simdi baskalarina kendi dijital imparatorluklarini kurmalarinda yardimci oluyorum. Yuzunu gostermene, devasa sermayeler harcamana veya deneyimin olmasina gerek yok — sadece dogru sistem ve strateji yeterli."
    },
    products: {
      overline: "Programlar",
      title: "Ozel Koleksiyon",
      free: { title: "Ucretsiz Baslangic Rehberi", desc: "Dijital urunler dunyasina bir Meister hassasiyetiyle girmeyi kesfedin. Finansal egemenlige ilk adiminiz.", items: ['"Sinirsiz Ozgurluk" E-kitabi', '3 Kritik Dijital Hata Rehberi', 'AUREM8 Topluluk Erisimi'], cta: "Ucretsiz Indir" },
      owa: { title: "OWA Servet Akademisi", desc: "Dijital varliklarin, kuresel pazarlamanin ve 7/24 otomasyonun gucune hakim olun. Master Resell Rights ile kendi dijital imparatorlugunuzu kurun.", items: ['Tam Servet Ustaligi Egitimi', 'Master Resell Rights (%100 Kar)', 'Adim Adim Otomasyon', 'Kuresel Markalasma Stratejisi'], cta: "Imparatorlugumu Kur" },
      ugc: { title: "UGC Ustaligi", desc: "Markalarin vazgecemeyecegi bir Icerik Stratejisti olun. Kendi dijital degerinizi olusturun ve kuresel marka isbirliklerini muhurleyin.", cta: "Daha Fazla", features: ['Kuresel Marka Isbirlikleri', 'Pro Seviye Hook Formulleri', '€ ve $ ile Kazanin'] }
    },
    pricing: {
      overline: "Fiyatlandirma",
      title: "Yolunuzu Secin",
      desc: "Bugün dijital egemenliginize yatirim yapin",
      starter: { title: "Baslangic Plani", items: ['"Sinirsiz Ozgurluk" E-kitabi', '3 Kritik Dijital Hata Rehberi', 'Haftalik Dijital Servet Bilgileri', 'AUREM8 Topluluk Erisimi'], cta: "Planini Al" },
      premium: { title: "OWA Servet Akademisi", badge: "En Populer", items: ['Tam Servet Ustaligi Egitimi', 'Master Resell Rights (%100 Kar)', 'Adim Adim Otomasyon Kurulumu', 'Kuresel Markalasma Stratejisi', 'Dogrudan Profesyonel Destek'], cta: "Imparatorlugumu Kur" }
    },
    newsletter: { title: "AUREM8 Vizyonuna Katilin", desc: "Dijital servet hakkinda haftalik bilgiler, ozel ipuclari alin ve yeni programlardan ilk siz haberdar olun.", placeholder: "Email adresiniz", cta: "Abone Ol", success: "AUREM8 ailesine hos geldiniz!" },
    trust: { t1: "Londra Merkezli", t2: "Kuresel Erisim", t3: "%100 Kar MRR", t4: "7/24 Otomasyon" },
    about: {
      overline: "Hikayemiz",
      title1: "AUREM8'in",
      title2: "Arkasindaki Vizyon",
      p1: "Hos geldiniz. Ben Nihal Yayla, Londra merkezli AUREM8 LTD'nin kurucusu ve Direktoru. Yolculugum sadece bir kariyer yolu degil; Alman 'Meister' disiplini ve kuresel dijital dunyanin azmi uzerine kurulmus bir mirastir.",
      p2: "Yillarca geleneksel is dunyasinda calistim, hassasiyet ve profesyonel mukemmellik sanatinda uzmaniastim. Ancak gercek potansiyelimin 9-17 mesaisinin kisitlamalarinin otesinde oldugunu biliyordum.",
      p3: "Kurumsal deneyimimi OWA Akademisi'nin durdurulamaz stratejileriyle birlestirerek AUREM8'i yarattim. Bugün misyonum, size sinirlar otesine olceklenmemi saglayan tam planlari — Altin Anahtarlari — sunmaktir.",
      p4: "Sadece urun satmiyorum; vizyonerleri guclendiriyorum. Bir yan is arayin veya kendi dijital imparatorlugunuzu kuruyor olun, basarisinizin sadece bir dilek degil, muhurlendiginden emin olmak icin buradayim.",
      legacy_overline: "Neden Yapiyorum",
      legacy_title: "Mirasim, Kalbim",
      legacy_desc: "AUREM8'de her basari, en cok sevdiklerimizin gelecegine adanmistir."
    },
    contact: {
      overline: "Iletisime Gecin",
      title1: "Basarinizi Birlikte",
      title2: "Muhurleyelim",
      desc: "Kuresel dijital guclendirme ve profesyonel rehberlik icin AUREM8 LTD ile baglanti kurun.",
      office: "Ofis",
      office_desc: "Londra merkezimizi ziyaret edin",
      follow: "Vizyonu Takip Et",
      follow_desc: "Instagram'da @aurem8.digital",
      email: "Email Gonder",
      email_desc: "info@aurem8.com",
      form_title: "Bize Mesaj Gonderin",
      form_name: "Adiniz",
      form_email: "Email Adresiniz",
      form_message: "Mesajiniz",
      form_send: "Mesaj Gonder",
      form_success: "Mesajiniz gonderildi! En kisa surede donus yapacagiz."
    },
    blog: { overline: "Icerikler", title: "AUREM8 Blog", read: "Devamini Oku", min: "dk okuma", back: "Blog'a Don" },
    footer: { nav: "Navigasyon", connect: "Baglanti", privacy: "Gizlilik Politikasi" }
  },
  de: {
    nav: { home: "Startseite", shop: "Shop", about: "Uber Uns", contact: "Kontakt", start: "Jetzt Starten", blog: "Blog" },
    hero: {
      overline: "Versiegeln Sie Ihren Erfolg",
      title1: "Der Schlussel zu Ihrem",
      title2: "Digitalen Imperium",
      desc: "Von einer Meisterin zum Digital Empire Director. Bauen Sie Ihren globalen Wohlstand auf und versiegeln Sie Ihre finanzielle Souveranitat mit AUREM8 LTD.",
      cta1: "Akademie Entdecken",
      cta2: "Gratis Guide"
    },
    vision: { quote: '"Ihre digitale Freiheit, global versiegelt."', author: "Nihal Yayla — Direktorin, AUREM8 LTD, London" },
    director: {
      overline: "Die Direktorin",
      title: "Nihal Yayla",
      p1: "In Deutschland geboren, wurde ich zertifizierte Meisterin. Nach meinem Umzug in die Turkei arbeitete ich als Trainerin, eroffnete meinen eigenen Salon. Als die Pandemie kam und ich meinen Mann verlor, stand ich allein mit zwei Kindern da.",
      p2: "Dann entdeckte ich die digitale Welt. Ich verwandelte meinen Schmerz in Starke, grundete AUREM8 LTD in London und helfe nun anderen, ihr digitales Imperium aufzubauen. Kein Gesicht zeigen, kein grosses Kapital, keine Erfahrung notig — nur das richtige System."
    },
    products: {
      overline: "Programme",
      title: "Die Signature Collection",
      free: { title: "Kostenloser Starter Guide", desc: "Entdecken Sie die Welt der digitalen Produkte mit der Prazision einer Meisterin.", items: ['"Unbegrenzte Freiheit" E-Book', '3 Kritische Digitale Fehler Guide', 'AUREM8 Community Zugang'], cta: "Kostenlos Herunterladen" },
      owa: { title: "OWA Wealth Academy", desc: "Meistern Sie die Kraft digitaler Assets, globales Marketing und 24/7 Automatisierung.", items: ['Vollstandiges Wealth Training', 'Master Resell Rights (100% Gewinn)', 'Schritt-fur-Schritt Automatisierung', 'Globale Branding-Strategie'], cta: "Imperium Starten" },
      ugc: { title: "UGC Mastery", desc: "Werden Sie ein Content-Stratege, dem Marken nicht widerstehen konnen.", cta: "Mehr Erfahren", features: ['Globale Markenkooperationen', 'Pro-Level Hook-Formeln', 'Verdienen in € und $'] }
    },
    pricing: {
      overline: "Preise",
      title: "Wahlen Sie Ihren Weg",
      desc: "Investieren Sie heute in Ihre digitale Souveranitat",
      starter: { title: "Der Starter Blueprint", items: ['"Unbegrenzte Freiheit" E-Book', '3 Kritische Digitale Fehler Guide', 'Wochentliche Digital Wealth Insights', 'AUREM8 Community Zugang'], cta: "Blueprint Holen" },
      premium: { title: "OWA Wealth Academy", badge: "Am Beliebtesten", items: ['Vollstandiges Wealth Training', 'Master Resell Rights (100% Gewinn)', 'Schritt-fur-Schritt Automatisierung', 'Globale Branding-Strategie', 'Direkter Professioneller Support'], cta: "Jetzt Imperium Starten" }
    },
    newsletter: { title: "AUREM8 Vision beitreten", desc: "Erhalten Sie wochentliche Einblicke in digitalen Wohlstand und exklusive Tipps.", placeholder: "Ihre E-Mail-Adresse", cta: "Abonnieren", success: "Willkommen in der AUREM8 Familie!" },
    trust: { t1: "London Sitz", t2: "Globale Reichweite", t3: "100% Gewinn MRR", t4: "24/7 Automatisierung" },
    about: {
      overline: "Unsere Geschichte",
      title1: "Die Vision",
      title2: "Hinter AUREM8",
      p1: "Willkommen. Ich bin Nihal Yayla, Grunderin und Direktorin der in London ansassigen AUREM8 LTD.",
      p2: "Jahrelang war ich in der traditionellen Geschaftswelt tatig. Doch ich wusste, dass mein wahres Potenzial jenseits des 9-17-Alltags lag.",
      p3: "Durch die Kombination meiner Unternehmenserfahrung mit den Strategien der OWA Academy habe ich AUREM8 geschaffen.",
      p4: "Ich verkaufe nicht nur Produkte; ich befahige Visionare. Lassen Sie uns Ihre Erfolgsgeschichte gemeinsam schreiben.",
      legacy_overline: "Mein Warum",
      legacy_title: "Mein Vermachtnis, Mein Herz",
      legacy_desc: "Bei AUREM8 ist jeder Erfolg der Zukunft derer gewidmet, die wir am meisten lieben."
    },
    contact: {
      overline: "Kontakt",
      title1: "Versiegeln Wir Ihren",
      title2: "Erfolg Gemeinsam",
      desc: "Verbinden Sie sich mit AUREM8 LTD fur globale digitale Ermachtigung.",
      office: "Buro",
      office_desc: "Besuchen Sie unser Londoner Hauptquartier",
      follow: "Folgen Sie der Vision",
      follow_desc: "@aurem8.digital auf Instagram",
      email: "E-Mail",
      email_desc: "info@aurem8.com",
      form_title: "Nachricht Senden",
      form_name: "Ihr Name",
      form_email: "Ihre E-Mail",
      form_message: "Ihre Nachricht",
      form_send: "Nachricht Senden",
      form_success: "Nachricht gesendet! Wir melden uns bald."
    },
    blog: { overline: "Einblicke", title: "Der AUREM8 Blog", read: "Weiterlesen", min: "Min. Lesezeit", back: "Zuruck zum Blog" },
    footer: { nav: "Navigation", connect: "Verbinden", privacy: "Datenschutz" }
  }
};

const LangContext = createContext();

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState('en');
  const t = translations[lang] || translations.en;
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
