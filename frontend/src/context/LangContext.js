import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    nav: { home: "Home", about: "About", owa: "OWA Academy", contact: "Contact", cta: "Start Now" },
    hero: {
      title1: "From Zero to",
      title2: "Digital Empire",
      desc: "I didn't start this journey with a perfect plan. I started with questions, challenges, and the desire to build a better life. Today, I generate online income through digital systems and AI. If you're here, you probably want more too — more freedom, more income, more control.",
      cta: "Discover the System"
    },
    story: {
      overline: "My Story",
      title: "Meet Nihal Yayla",
      p1: "Hello, I'm Nihal. I didn't start this with a perfect plan. I started with questions, challenges, and the desire to build a better life.",
      p2: "Today, I generate online income through digital systems and AI. Many people start by creating additional income with this system. Some reach levels of 1,000 to 3,000 euros per month.",
      p3: "With the right system and consistency, this can grow over time. You don't have to be perfect. You just have to start.",
      p4: "Your journey starts here. I'm not here just to sell you something. I'm here to show you step by step how to begin this process."
    },
    owa_intro: {
      overline: "The Key to Digital Wealth",
      title: "What is OWA?",
      desc: "OWA Academy is more than just education — it's a boundless digital asset working for you. With Master Resell Rights (MRR), once you acquire the training, you don't just own it — you have the authority to sell it thousands of times under your own brand at 100% profit.",
      features: ["Ready business model — no need to create products from scratch", "Breaks language barriers — works in Turkish, German, English and Dutch", "No hidden costs — buy once, lifetime access and community support", "No experience needed — just a smartphone and internet"]
    },
    digital: {
      overline: "Digital Products",
      title: "What Are Digital Products?",
      desc: "Products that require no shipping, stock, or storage. Your knowledge and experience packaged into e-books, videos, and templates. Created once, sold thousands of times. 100% profit margin with no limits.",
      items: ["E-books and Guides", "Video Courses and Masterclasses", "Templates and Checklists", "Automation Systems"]
    },
    mrr: {
      overline: "MRR",
      title: "Master Resell Rights",
      desc: "The right to both use the product and sell it to others at 100% profit. Buy once, resell infinitely. Your customers can also resell — creating a win-win ecosystem."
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
      desc: "Bu ise mukemmel bir planla baslamadim. Sorularla, zorluklarla ve daha iyi bir hayat kurma istegiyle basladim. Bugum dijital sistemler ve AI sayesinde online gelir olusturuyorum. Eger buradaysan, muhtemelen sen de daha fazlasini istiyorsun.",
      cta: "Sistemi Kesfet"
    },
    story: {
      overline: "Benim Hikayem",
      title: "Nihal Yayla",
      p1: "Merhaba, ben Nihal. Bu ise mukemmel bir planla baslamadim. Sorularla, zorluklarla ve daha iyi bir hayat kurma istegiyle basladim.",
      p2: "Bugun dijital sistemler ve AI sayesinde online gelir olusturuyorum. Bircok kisi bu sistemle ek gelir olusturarak baslar. Bazilari aylik 1.000 - 3.000 Euro seviyelerine ulasir.",
      p3: "Dogru sistem ve istikrarla bu zamanla buyuyebilir. Mukemmel olmak zorunda degilsin. Sadece baslaman yeterli.",
      p4: "Senin yolculugun burada basliyor. Sana sadece bir sey satmak icin burada degilim. Sana bu surece nasil baslayacagini adim adim gostermek icin buradayim."
    },
    owa_intro: {
      overline: "Dijital Servetin Anahtari",
      title: "OWA Nedir?",
      desc: "OWA Academy bir egitimden ote, adiniza calisan sinirlari olmayan bir dijital varliktir. Master Resell Rights (MRR) sayesinde egitimi bir kez edinince, ona sahip olmakla kalmaz, kendi markaniz altinda yuzde yuz karla binlerce kez satma yetkisine sahip olursunuz.",
      features: ["Hazir is modeli — sifirdan urun uretme zahmeti yok", "Dil engelini asan guc — Turkce, Almanca, Ingilizce ve Hollandaca", "Gizli maliyet yok — bir kez alin, omur boyu erisim ve topluluk destegi", "Deneyime ihtiyaciniz yok — sadece bir akilli telefon ve internet yeter"]
    },
    digital: {
      overline: "Dijital Urunler",
      title: "Dijital Urunler Nedir?",
      desc: "Kargo, stok, depo gerektirmeyen urunler. Bilgi ve tecrubenizin e-kitap, video, sablon olarak paketlenmis hali. Bir kez uretilir, binlerce kez satilir. Kar marji yuzde yuz, sinir yok.",
      items: ["E-Kitaplar ve Rehberler", "Video Kurslar ve Masterclass", "Sablonlar ve Kontrol Listeleri", "Otomasyon Sistemleri"]
    },
    mrr: {
      overline: "MRR",
      title: "Master Resell Rights",
      desc: "Urunu hem kullanma hem de yuzde yuz karla baskasina satma hakki. Bir kez satin alin, sonsuz kez satin. Musterileriniz de satabilir — kazan-kazan ekosistemi."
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
      desc: "Ich habe diese Reise nicht mit einem perfekten Plan begonnen. Ich begann mit Fragen, Herausforderungen und dem Wunsch, ein besseres Leben aufzubauen. Heute generiere ich Online-Einkommen durch digitale Systeme und KI.",
      cta: "System Entdecken"
    },
    story: {
      overline: "Meine Geschichte",
      title: "Nihal Yayla",
      p1: "Hallo, ich bin Nihal. Ich habe nicht mit einem perfekten Plan angefangen. Ich begann mit Fragen, Herausforderungen und dem Wunsch nach einem besseren Leben.",
      p2: "Heute generiere ich Online-Einkommen durch digitale Systeme und KI. Viele Menschen beginnen damit, mit diesem System ein zusaetzliches Einkommen aufzubauen. Manche erreichen 1.000 bis 3.000 Euro im Monat.",
      p3: "Mit dem richtigen System und Bestaendigkeit kann dies mit der Zeit wachsen. Du musst nicht perfekt sein. Du musst nur anfangen.",
      p4: "Deine Reise beginnt hier. Ich bin nicht hier, um dir etwas zu verkaufen. Ich bin hier, um dir Schritt fuer Schritt zu zeigen, wie du diesen Prozess starten kannst."
    },
    owa_intro: {
      overline: "Der Schluessel zum Digitalen Wohlstand",
      title: "Was ist OWA?",
      desc: "OWA Academy ist mehr als Bildung — es ist ein grenzenloser digitaler Vermoegenswert. Mit Master Resell Rights (MRR) koennen Sie das Training einmal erwerben und dann tausendmal unter Ihrer eigenen Marke mit 100 Prozent Gewinn verkaufen.",
      features: ["Fertiges Geschaeftsmodell — keine eigene Produktentwicklung noetig", "Ueberwindet Sprachbarrieren — Tuerkisch, Deutsch, Englisch und Niederlaendisch", "Keine versteckten Kosten — einmal kaufen, lebenslanger Zugang", "Keine Erfahrung noetig — nur ein Smartphone und Internet"]
    },
    digital: {
      overline: "Digitale Produkte",
      title: "Was Sind Digitale Produkte?",
      desc: "Produkte ohne Versand, Lager oder Bestand. Ihr Wissen verpackt in E-Books, Videos und Vorlagen. Einmal erstellt, tausendfach verkauft. 100 Prozent Gewinnmarge ohne Grenzen.",
      items: ["E-Books und Guides", "Videokurse und Masterclasses", "Vorlagen und Checklisten", "Automatisierungssysteme"]
    },
    mrr: {
      overline: "MRR",
      title: "Master Resell Rights",
      desc: "Das Recht, das Produkt sowohl zu nutzen als auch mit 100 Prozent Gewinn weiterzuverkaufen. Einmal kaufen, unbegrenzt weiterverkaufen. Ihre Kunden koennen es auch weiterverkaufen."
    },
    cta_section: {
      title: "Ihr Imperium Wartet",
      desc: "Kein Gesicht zeigen, kein grosses Kapital, keine Erfahrung noetig. Nur das richtige System und die richtige Strategie. Die Zeit zu starten ist jetzt.",
      btn: "System Entdecken"
    },
    contact: {
      overline: "Kontakt",
      title: "Verbinden Wir Uns",
      desc: "Bereit, Ihre Reise zu beginnen? Kontaktieren Sie uns.",
      office: "London Buero",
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
