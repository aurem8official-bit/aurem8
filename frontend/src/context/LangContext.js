import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    nav: { home: "Home", about: "About", owa: "OWA Academy", contact: "Contact", cta: "Start Now" },
    hero: {
      title1: "From Zero to",
      title2: "Digital Empire",
      desc: "I turned my pain into power and built a global company from London. Now it's your turn. Are you ready to seal your financial sovereignty and claim your place in this massive digital market?",
      cta: "Discover the System"
    },
    story: {
      overline: "My Story",
      title: "Meet Nihal Yayla",
      p1: "Born in Germany, I became a certified Meister (Master). After moving to Turkey, I worked as a corporate training specialist, then opened my own salon.",
      p2: "When the pandemic hit and I lost my husband, I found myself alone with two children — searching for a way out.",
      p3: "That's when I discovered OWA (Online Wealth Academy). It wasn't just education — it was a complete rescue plan. 50+ modules, automation, email marketing, and lifetime resell rights.",
      p4: "I turned my pain into power, built AUREM8 LTD from London, and now I help others build their own digital empires."
    },
    owa_intro: {
      overline: "The Key to Digital Wealth",
      title: "What is OWA?",
      desc: "OWA Academy is more than just education — it's a boundless digital asset working for you. With Master Resell Rights (MRR), once you acquire the training, you don't just own it — you have the authority to sell it thousands of times under your own brand at 100% profit.",
      features: ["Ready business model — no need to create products from scratch", "Breaks language barriers — works in Turkish, German, English & Dutch", "No hidden costs — buy once, lifetime access & community support", "No experience needed — just a smartphone and internet"]
    },
    digital: {
      overline: "Digital Products",
      title: "What Are Digital Products?",
      desc: "Products that require no shipping, stock, or storage. Your knowledge and experience packaged into e-books, videos, templates. Created once, sold thousands of times. 100% profit margin with no limits.",
      items: ["E-books & Guides", "Video Courses & Masterclasses", "Templates & Checklists", "Automation Systems"]
    },
    mrr: {
      overline: "MRR",
      title: "Master Resell Rights",
      desc: "The right to both use the product AND sell it to others at 100% profit. Buy once, resell infinitely. Your customers can also resell — creating a win-win ecosystem."
    },
    cta_section: {
      title: "Your Empire Awaits",
      desc: "You don't need to show your face, spend huge capital, or have experience. Just the right system and strategy. The time to start is now.",
      btn: "Explore the System"
    },
    contact: {
      overline: "Contact",
      title: "Let's Connect",
      desc: "Ready to start your journey? Reach out to us.",
      office: "London Office",
      address: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom"
    },
    footer: { rights: "All rights reserved.", company: "AUREM8 LTD | London, UK" }
  },
  tr: {
    nav: { home: "Ana Sayfa", about: "Hakkimda", owa: "OWA Akademi", contact: "Iletisim", cta: "Hemen Basla" },
    hero: {
      title1: "Sifirdan Dijital",
      title2: "Imparatorluga",
      desc: "Acimi guce donusturdum ve Londra'dan global bir sirket kurdum. Simdi sira sizde. Kendi finansal ozgurlugunuzu muhurlemek ve bu devasa dijital pazarda yerinizi almak icin hazir misiniz?",
      cta: "Sistemi Kesfet"
    },
    story: {
      overline: "Benim Hikayem",
      title: "Nihal Yayla",
      p1: "Almanya'da dogdum, sertifikali bir Meister (Usta) oldum. Turkiye'ye tasinip kurumsal sirkette teknik egitim uzmani olarak calistim, sonra kendi kuafor salonumu actim.",
      p2: "Pandemi vurdu ve esimi kaybettigimde, iki cocugumla tek basima kaldim — bir cikis yolu ariyordum.",
      p3: "Iste o zaman OWA (Online Wealth Academy) ile tanistim. Bu sadece bir egitim degil — tam bir Kurtulus Planiydi. 50'den fazla modul, otomasyon, e-mail pazarlamasi ve omur boyu satis hakki.",
      p4: "Acimi guce donusturdum, Londra'dan AUREM8 LTD'yi kurdum ve simdi baskalarina kendi dijital imparatorluklarini kurmalarinda yardimci oluyorum."
    },
    owa_intro: {
      overline: "Dijital Servetin Anahtari",
      title: "OWA Nedir?",
      desc: "OWA Academy bir egitimden ote, adiniza calisan sinirlari olmayan bir dijital varliktir. Master Resell Rights (MRR) sayesinde egitimi bir kez edinince, ona sahip olmakla kalmaz, kendi markaniz altinda %100 karla binlerce kez satma yetkisine sahip olursunuz.",
      features: ["Hazir is modeli — sifirdan urun uretme zahmeti yok", "Dil engelini asan guc — Turkce, Almanca, Ingilizce & Hollandaca", "Gizli maliyet yok — bir kez alin, omur boyu erisim & topluluk destegi", "Deneyime ihtiyaciniz yok — sadece bir akilli telefon ve internet yeter"]
    },
    digital: {
      overline: "Dijital Urunler",
      title: "Dijital Urunler Nedir?",
      desc: "Kargo, stok, depo gerektirmeyen urunler. Bilgi ve tecrubenizin e-kitap, video, sablon olarak paketlenmis hali. Bir kez uretilir, binlerce kez satilir. Kar marji %100, sinir yok.",
      items: ["E-Kitaplar & Rehberler", "Video Kurslar & Masterclass", "Sablonlar & Kontrol Listeleri", "Otomasyon Sistemleri"]
    },
    mrr: {
      overline: "MRR",
      title: "Master Resell Rights",
      desc: "Urunu hem kullanma hem de %100 karla baskasina satma hakki. Bir kez satin alin, sonsuz kez satin. Musterileriniz de satabilir — kazan-kazan ekosistemi."
    },
    cta_section: {
      title: "Imparatorlugunuz Sizi Bekliyor",
      desc: "Yuzunuzu gostermenize, devasa sermayeler harcamaniza veya deneyiminiz olmasina gerek yok. Sadece dogru sistem ve strateji. Baslamak icin en dogru zaman simdi.",
      btn: "Sistemi Incele"
    },
    contact: {
      overline: "Iletisim",
      title: "Baglanti Kuralim",
      desc: "Yolculugunuza baslamaya hazir misiniz? Bize ulasin.",
      office: "Londra Ofisi",
      address: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom"
    },
    footer: { rights: "Tum haklari saklidir.", company: "AUREM8 LTD | Londra, Ingiltere" }
  },
  de: {
    nav: { home: "Startseite", about: "Uber Mich", owa: "OWA Akademie", contact: "Kontakt", cta: "Jetzt Starten" },
    hero: {
      title1: "Von Null zum",
      title2: "Digitalen Imperium",
      desc: "Ich habe meinen Schmerz in Starke verwandelt und von London aus ein globales Unternehmen aufgebaut. Jetzt sind Sie dran. Sind Sie bereit, Ihre finanzielle Souveranitat zu versiegeln?",
      cta: "System Entdecken"
    },
    story: {
      overline: "Meine Geschichte",
      title: "Nihal Yayla",
      p1: "In Deutschland geboren, wurde ich zertifizierte Meisterin. Nach meinem Umzug in die Turkei arbeitete ich als Trainerin und eroffnete meinen eigenen Salon.",
      p2: "Als die Pandemie kam und ich meinen Mann verlor, stand ich allein mit zwei Kindern da — auf der Suche nach einem Ausweg.",
      p3: "Dann entdeckte ich OWA (Online Wealth Academy). Es war nicht nur Bildung — es war ein kompletter Rettungsplan. 50+ Module, Automatisierung, E-Mail-Marketing und lebenslange Wiederverkaufsrechte.",
      p4: "Ich verwandelte meinen Schmerz in Starke, grundete AUREM8 LTD in London und helfe nun anderen, ihr digitales Imperium aufzubauen."
    },
    owa_intro: {
      overline: "Der Schlussel zum Digitalen Wohlstand",
      title: "Was ist OWA?",
      desc: "OWA Academy ist mehr als Bildung — es ist ein grenzenloser digitaler Vermogenswert. Mit Master Resell Rights (MRR) konnen Sie das Training einmal erwerben und dann tausendmal unter Ihrer eigenen Marke mit 100% Gewinn verkaufen.",
      features: ["Fertiges Geschaftsmodell — keine eigene Produktentwicklung notig", "Uberwindet Sprachbarrieren — Turkisch, Deutsch, Englisch & Niederlandisch", "Keine versteckten Kosten — einmal kaufen, lebenslanger Zugang", "Keine Erfahrung notig — nur ein Smartphone und Internet"]
    },
    digital: {
      overline: "Digitale Produkte",
      title: "Was Sind Digitale Produkte?",
      desc: "Produkte ohne Versand, Lager oder Bestand. Ihr Wissen verpackt in E-Books, Videos, Vorlagen. Einmal erstellt, tausendfach verkauft. 100% Gewinnmarge ohne Grenzen.",
      items: ["E-Books & Guides", "Videokurse & Masterclasses", "Vorlagen & Checklisten", "Automatisierungssysteme"]
    },
    mrr: {
      overline: "MRR",
      title: "Master Resell Rights",
      desc: "Das Recht, das Produkt sowohl zu nutzen ALS AUCH mit 100% Gewinn weiterzuverkaufen. Einmal kaufen, unbegrenzt weiterverkaufen. Ihre Kunden konnen es auch weiterverkaufen."
    },
    cta_section: {
      title: "Ihr Imperium Wartet",
      desc: "Kein Gesicht zeigen, kein grosses Kapital, keine Erfahrung notig. Nur das richtige System und die richtige Strategie. Die Zeit zu starten ist jetzt.",
      btn: "System Entdecken"
    },
    contact: {
      overline: "Kontakt",
      title: "Verbinden Wir Uns",
      desc: "Bereit, Ihre Reise zu beginnen? Kontaktieren Sie uns.",
      office: "London Buro",
      address: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom"
    },
    footer: { rights: "Alle Rechte vorbehalten.", company: "AUREM8 LTD | London, UK" }
  }
};

const LangContext = createContext();

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState('tr');
  const t = translations[lang] || translations.en;
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
