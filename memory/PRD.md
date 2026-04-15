# AUREM8 Website - PRD

## Original Problem Statement
Kullanici mevcut www.aurem8.com web sitesini begenmedi (uyumsuz renkler, kotu gorsel orantilar, profesyonel olmayan gorunum). Yeniden tasarlanmasini istedi. Minimalist, sik, lux ama guven veren bir tasarim istendi. 3 dil destegi, blog, newsletter ve iletisim formu eklendi.

## Architecture
- **Frontend:** React 19 + Tailwind CSS + React Router + Context API (dil)
- **Backend:** FastAPI (Python) + MongoDB (newsletter, contact, blog)
- **Pages:** Home, About, Contact, Blog, Blog Post Detail, Privacy Policy
- **Design:** Minimalist acik tema, Playfair Display + Manrope + Outfit fonts, altin aksanlar (#C19B76)
- **Languages:** EN, TR, DE (dinamik dil degistirici)
- **External Links:** Tum urun linkleri aurem8.tentary.com'a yonlendiriliyor

## What's Been Implemented (Jan 2026)
- [x] 6 sayfali cok dilli web sitesi (Home, About, Contact, Blog, Blog Post, Privacy Policy)
- [x] 3 dil destegi: Ingilizce, Turkce, Almanca (tum icerik)
- [x] Dil degistirici (header'da EN/TR/DE butonlari)
- [x] Newsletter email toplama sistemi (MongoDB'ye kayit)
- [x] Iletisim formu (ad, email, mesaj - MongoDB'ye kayit)
- [x] Blog bolumu (3 baslangic yazisi, 3 dilde)
- [x] Trust strip (London Based, Global Reach, 100% Profit MRR, 24/7 Automation)
- [x] Hero section with CTA buttons
- [x] Director/Founder section with personal photo
- [x] Product showcase (Bento Grid: Free Guide, OWA, UGC)
- [x] Pricing comparison (Starter vs OWA)
- [x] Vision/Mission section
- [x] Contact cards (Office/Google Maps, Instagram, Email mailto)
- [x] Company info section
- [x] Privacy Policy page
- [x] Mobile hamburger menu with language switcher
- [x] All external links preserved
- [x] All tests passed (Backend 100%, Frontend 100%)

## API Endpoints
- POST /api/newsletter - Email kayit
- GET /api/newsletter/count - Abone sayisi
- POST /api/contact - Iletisim formu gonderimi
- GET /api/blog - Blog yazilari listesi
- GET /api/blog/:slug - Blog yazisi detayi

## Prioritized Backlog
### P1 - Next
- SEO meta tags optimization
- Favicon/brand icon
- Email otomasyon entegrasyonu (SendGrid)
- Daha fazla blog yazisi
- Testimonial/sosyal kanit bolumu (musteri kazanildikca)

### P2 - Future
- Admin paneli (newsletter listesi, iletisim mesajlari)
- Analytics entegrasyonu
- A/B test icin farkli landing page varyantlari
- Video icerik entegrasyonu (kullanici hazir oldugunda)
