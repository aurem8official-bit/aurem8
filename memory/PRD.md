# AUREM8 Website - PRD

## Original Problem Statement
Kullanıcı mevcut www.aurem8.com web sitesini beğenmedi (uyumsuz renkler, kötü görsel orantılar, profesyonel olmayan görünüm). Yeniden tasarlanmasını istedi. Önce koyu lüks tema denendi, sonra kullanıcı minimalist (açık/beyaz) temaya geçmek istedi.

## Architecture
- **Frontend:** React 19 + Tailwind CSS + React Router
- **Backend:** FastAPI (Python) + MongoDB (basit status API - henüz kullanılmıyor)
- **Pages:** Home, About, Contact, Privacy Policy
- **Design:** Minimalist, açık tema, Playfair Display + Manrope + Outfit fonts
- **External Links:** Tüm ürün linkleri aurem8.tentary.com'a yönlendiriliyor

## User Personas
- **Nihal Yayla (Founder):** AUREM8 LTD direktörü, Londra merkezli
- **Target Audience:** Dijital ürünler ile gelir elde etmek isteyen girişimciler

## Core Requirements
- ✅ Profesyonel, minimalist tasarım
- ✅ Uyumlu renk paleti
- ✅ Dengeli görsel orantılar
- ✅ Tüm dış linklerin korunması (Shop, Ürünler, Instagram, Email, Office)
- ✅ Founder'ın kendi fotoğrafının kullanılması
- ✅ Privacy Policy sayfası
- ✅ Mobil responsive tasarım
- ✅ Mobil menü

## What's Been Implemented (Jan 2026)
- [x] 4 sayfalı minimalist web sitesi (Home, About, Contact, Privacy Policy)
- [x] Glassmorphism header, responsive footer
- [x] Hero section with CTA buttons
- [x] Director/Founder section with personal photo
- [x] Product showcase (Bento Grid: Free Guide, OWA, UGC)
- [x] Pricing comparison (Starter vs OWA)
- [x] Vision/Mission strip
- [x] Contact cards (Office, Instagram, Email)
- [x] Company info section
- [x] Privacy Policy page
- [x] Mobile hamburger menu
- [x] All external links preserved
- [x] All tests passed (100%)

## Prioritized Backlog
### P0 - Done
- All core pages implemented and tested

### P1 - Next
- SEO meta tags optimization
- Open Graph/Twitter card meta tags
- Favicon/brand icon
- Loading animation/skeleton

### P2 - Future
- Blog/content section
- Testimonials/social proof carousel
- Multi-language support (TR/EN/DE)
- Analytics integration
- Newsletter signup form

## Next Tasks
1. Domain bağlama (www.aurem8.com) - Deployment gerekli
2. SEO optimizasyonu
3. Kullanıcı geri bildirimlerine göre ince ayarlar
