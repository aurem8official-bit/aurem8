from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class NewsletterSubscribe(BaseModel):
    email: str
    name: Optional[str] = ""
    language: str = "en"

class NewsletterResponse(BaseModel):
    id: str
    email: str
    name: str
    language: str
    subscribed_at: str
    message: str

class ContactForm(BaseModel):
    name: str
    email: str
    message: str
    language: str = "en"

class ContactResponse(BaseModel):
    id: str
    message: str

class BlogPost(BaseModel):
    id: str
    slug: str
    title_en: str
    title_tr: str
    title_de: str
    excerpt_en: str
    excerpt_tr: str
    excerpt_de: str
    content_en: str
    content_tr: str
    content_de: str
    image: str
    category: str
    read_time: int
    created_at: str

# Newsletter
@api_router.post("/newsletter", response_model=NewsletterResponse)
async def subscribe_newsletter(data: NewsletterSubscribe):
    existing = await db.newsletter.find_one({"email": data.email}, {"_id": 0})
    if existing:
        return NewsletterResponse(
            id=existing["id"],
            email=existing["email"],
            name=existing.get("name", ""),
            language=existing.get("language", "en"),
            subscribed_at=existing["subscribed_at"],
            message="Already subscribed!"
        )
    
    doc = {
        "id": str(uuid.uuid4()),
        "email": data.email,
        "name": data.name,
        "language": data.language,
        "subscribed_at": datetime.now(timezone.utc).isoformat()
    }
    await db.newsletter.insert_one(doc)
    return NewsletterResponse(**doc, message="Successfully subscribed!")

@api_router.get("/newsletter/count")
async def newsletter_count():
    count = await db.newsletter.count_documents({})
    return {"count": count}

# Contact Form
@api_router.post("/contact", response_model=ContactResponse)
async def submit_contact(data: ContactForm):
    doc = {
        "id": str(uuid.uuid4()),
        "name": data.name,
        "email": data.email,
        "message": data.message,
        "language": data.language,
        "submitted_at": datetime.now(timezone.utc).isoformat(),
        "read": False
    }
    await db.contacts.insert_one(doc)
    return ContactResponse(id=doc["id"], message="Message sent successfully!")

# Blog
@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts():
    posts = await db.blog_posts.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    if not posts:
        await seed_blog_posts()
        posts = await db.blog_posts.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return posts

@api_router.get("/blog/{slug}", response_model=BlogPost)
async def get_blog_post(slug: str):
    post = await db.blog_posts.find_one({"slug": slug}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post

async def seed_blog_posts():
    posts = [
        {
            "id": str(uuid.uuid4()),
            "slug": "digital-products-beginners-guide",
            "title_en": "Digital Products: Your Complete Beginner's Guide to Financial Freedom",
            "title_tr": "Dijital Urunler: Finansal Ozgurluge Giden Yolda Baslangic Rehberi",
            "title_de": "Digitale Produkte: Ihr Leitfaden zur finanziellen Freiheit",
            "excerpt_en": "Discover how digital products can transform your income. Learn the fundamentals of creating, marketing, and selling digital assets that work for you 24/7.",
            "excerpt_tr": "Dijital urunlerin gelirinizi nasil donusturebilecegini kesfedin. 7/24 sizin icin calisan dijital varliklar olusturmayi, pazarlamayi ve satmayi ogrenin.",
            "excerpt_de": "Entdecken Sie, wie digitale Produkte Ihr Einkommen transformieren konnen. Lernen Sie die Grundlagen des Erstellens und Verkaufens digitaler Assets.",
            "content_en": "The digital product industry is booming. In 2024 alone, the global digital goods market exceeded $500 billion. But what exactly are digital products, and how can you leverage them?\n\nDigital products are intangible assets that can be sold and distributed online. They include e-books, online courses, templates, software, and more. The beauty of digital products lies in their scalability: create once, sell infinitely.\n\nHere are the key steps to get started:\n\n1. Find Your Niche: What knowledge or skills do you have that others would pay for? Think about your professional experience, hobbies, or areas of expertise.\n\n2. Create Your Product: Start with something simple like an e-book or a mini-course. Don't aim for perfection; aim for value.\n\n3. Build Your Platform: You need a way to reach your audience. Social media, a website, and email marketing are your best tools.\n\n4. Launch and Iterate: Get your product out there, gather feedback, and improve.\n\nAt AUREM8, we've distilled years of experience into our OWA (Online Wealth Academy) program, which gives you the exact blueprint to build your digital empire. The journey of a thousand miles begins with a single step.",
            "content_tr": "Dijital urun sektoru hizla buyuyor. Yalnizca 2024'te kuresel dijital mal pazari 500 milyar dolari asti. Peki dijital urunler tam olarak nedir ve bunlardan nasil yararlanabilirsiniz?\n\nDijital urunler, cevrimici olarak satilabilen ve dagitilabilen soyut varliklardir. E-kitaplar, cevrimici kurslar, sablonlar, yazilimlar ve daha fazlasini icerirler. Dijital urunlerin guzelligi olceklenebilirliklerinde yatar: bir kez olusturun, sonsuz satin.\n\nBaslamak icin temel adimlar:\n\n1. Nisinizi Bulun: Baskalarin odeyecegi hangi bilgi veya becerilere sahipsiniz?\n\n2. Urunumuzu Olusturun: Bir e-kitap veya mini kurs gibi basit bir seyle baslayin. Mukemmellik degil, deger hedefleyin.\n\n3. Platformunuzu Kurun: Hedef kitlenize ulasmak icin sosyal medya, web sitesi ve email pazarlamasi en iyi araclarinizdir.\n\n4. Baslatin ve Gelistirin: Urunumuzu piyasaya surun, geri bildirim toplayin ve iyilestirin.\n\nAUREM8'de yillarin deneyimini OWA (Online Wealth Academy) programimiza aktardik. Bu program size dijital imparatorlugunuzu kurmak icin tam bir yol haritasi sunar.",
            "content_de": "Die Branche fur digitale Produkte boomt. Allein im Jahr 2024 uberstieg der globale Markt fur digitale Guter 500 Milliarden Dollar. Aber was genau sind digitale Produkte?\n\nDigitale Produkte sind immaterielle Vermogenswerte, die online verkauft werden konnen. Dazu gehoren E-Books, Online-Kurse, Vorlagen und Software. Das Schone an digitalen Produkten ist ihre Skalierbarkeit.\n\nHier sind die wichtigsten Schritte:\n\n1. Finden Sie Ihre Nische: Welches Wissen oder welche Fahigkeiten haben Sie?\n\n2. Erstellen Sie Ihr Produkt: Beginnen Sie mit etwas Einfachem wie einem E-Book.\n\n3. Bauen Sie Ihre Plattform auf: Social Media, eine Website und E-Mail-Marketing sind Ihre besten Tools.\n\n4. Starten Sie: Bringen Sie Ihr Produkt auf den Markt und verbessern Sie es.\n\nBei AUREM8 haben wir jahrelange Erfahrung in unser OWA-Programm einfliessen lassen.",
            "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
            "category": "digital-products",
            "read_time": 5,
            "created_at": "2026-01-10T10:00:00Z"
        },
        {
            "id": str(uuid.uuid4()),
            "slug": "master-resell-rights-explained",
            "title_en": "Master Resell Rights: The Secret to 100% Profit Margins",
            "title_tr": "Master Resell Rights: %100 Kar Marjinin Sirri",
            "title_de": "Master Resell Rights: Das Geheimnis der 100% Gewinnmarge",
            "excerpt_en": "What if you could buy a product once and resell it infinitely, keeping 100% of the profits? That's the power of Master Resell Rights.",
            "excerpt_tr": "Bir urunu bir kez satin alip sonsuz kez satabilseniz ve karin %100'unu elinizde tutabilseniz? Master Resell Rights'in gucu budur.",
            "excerpt_de": "Was ware, wenn Sie ein Produkt einmal kaufen und unendlich oft weiterverkaufen konnten? Das ist die Kraft von Master Resell Rights.",
            "content_en": "Master Resell Rights (MRR) is one of the most powerful business models in the digital world. Here's why:\n\nWhen you purchase a product with MRR, you don't just get the product itself. You get the legal right to resell that exact product to others, keeping 100% of the revenue.\n\nThink about it: No product development costs. No inventory. No shipping. Just pure profit.\n\nHow MRR Works:\n1. You purchase the product (one-time investment)\n2. You receive the product + resell rights\n3. You sell it at any price you choose\n4. You keep 100% of every sale\n5. Your customers can also resell it\n\nThis creates a win-win ecosystem. Our OWA program operates on this exact model. When you invest in OWA at 597 euros, you receive not just world-class digital business training, but the right to resell the entire program and keep every euro.\n\nThe math is simple: Sell just one copy and you've recovered your investment. Every sale after that is pure profit. Many of our members are generating 1,000 to 10,000+ euros per month using this model.",
            "content_tr": "Master Resell Rights (MRR), dijital dunyada en guclu is modellerinden biridir. Iste nedeni:\n\nMRR ile bir urun satin aldiginizda, sadece urunu degil, o urunu baskalarina satma hakkini da elde edersiniz. Ve gelirin %100'unu kendinize alirsiniz.\n\nDusunun: Urun gelistirme maliyeti yok. Envanter yok. Kargo yok. Sadece saf kar.\n\nMRR Nasil Calisir:\n1. Urunu satin alirsiniz (tek seferlik yatirim)\n2. Urun + satis hakki alirsiniz\n3. Istediginiz fiyattan satarsiniz\n4. Her satisin %100'unu alirsiniz\n5. Musterileriniz de satabilir\n\nOWA programimiz tam olarak bu modelle calisir. 597 Euro'ya OWA'ya yatirim yaptiginizda, sadece dijital is egitimi degil, tum programi yeniden satma hakkini da alirsiniz.\n\nMatematik basit: Tek bir kopya satin ve yatiriminizi kurtarin. Sonraki her satis saf kardir.",
            "content_de": "Master Resell Rights (MRR) ist eines der machtigsten Geschaftsmodelle der digitalen Welt.\n\nWenn Sie ein Produkt mit MRR kaufen, erhalten Sie das Recht, dieses Produkt weiterzuverkaufen und 100% des Umsatzes zu behalten.\n\nWie MRR funktioniert:\n1. Sie kaufen das Produkt (einmalige Investition)\n2. Sie erhalten das Produkt + Wiederverkaufsrechte\n3. Sie verkaufen es zum Preis Ihrer Wahl\n4. Sie behalten 100% jedes Verkaufs\n\nUnser OWA-Programm arbeitet genau nach diesem Modell. Bei einer Investition von 597 Euro erhalten Sie erstklassiges Training und das Recht, das gesamte Programm weiterzuverkaufen.",
            "image": "https://images.unsplash.com/photo-1600262300671-295cb21f4d06?w=800&q=80",
            "category": "business",
            "read_time": 4,
            "created_at": "2026-01-15T10:00:00Z"
        },
        {
            "id": str(uuid.uuid4()),
            "slug": "escape-9-to-5-digital-freedom",
            "title_en": "How I Escaped the 9-to-5 and Built a Digital Empire",
            "title_tr": "9-5 Mesaiden Nasil Kurtuldum ve Dijital Imparatorlugumu Kurdum",
            "title_de": "Wie ich dem 9-to-5 entkam und ein digitales Imperium aufbaute",
            "excerpt_en": "My personal journey from a traditional Meister in Germany to building a global digital business from London. Here's exactly how I did it.",
            "excerpt_tr": "Almanya'da geleneksel bir Meister'den Londra'dan kuresel bir dijital is kurmaya giden kisisel yolculugum. Iste tam olarak nasil yaptim.",
            "excerpt_de": "Meine personliche Reise von einer traditionellen Meisterin in Deutschland zum Aufbau eines globalen digitalen Geschafts von London aus.",
            "content_en": "I still remember the day I made the decision. I was standing in my salon in Germany, a certified Meister, respected in my field. But something was missing.\n\nI was trading hours for money. No matter how skilled I became, there was a ceiling. I could only serve so many clients in a day. I was exhausted, and my income was limited by the clock.\n\nThat's when I discovered the world of digital products. The idea that you could create something once and sell it to people all over the world, 24 hours a day, 7 days a week, was revolutionary to me.\n\nI started learning everything I could. I invested in courses, mentors, and tools. I made mistakes. I failed. But I kept going.\n\nFast forward to today: I run AUREM8 LTD from London. My products sell while I sleep. I have clients in over 30 countries. And most importantly, I have the freedom to be present for my children.\n\nThe key lessons I learned:\n\n1. Start before you're ready. Perfection is the enemy of progress.\n2. Invest in yourself. Every euro I spent on education came back tenfold.\n3. Build systems, not just products. Automation is your best employee.\n4. Share your story. People connect with authenticity.\n5. Never give up. The path is not linear, but every step counts.\n\nIf you're reading this and feeling stuck in your current situation, know that change is possible. It starts with a single decision.",
            "content_tr": "O karar verdim gunu hala hatirliyorum. Almanya'da salonumda duruyordum, sertifikali bir Meister, alaninda saygin. Ama bir seyler eksikti.\n\nSaatlerimi parayla takas ediyordum. Ne kadar yetenekli olursam olayim, bir tavan vardi. Gunde sadece belirli sayida musteriye hizmet verebilirdim. Yorgundum ve gelirim saate bagliydi.\n\nIste o zaman dijital urunler dunyasini kesfettim. Bir seyi bir kez olusturup dunyanin her yerine, haftanin 7 gunu, gunun 24 saati satabilme fikri benim icin devrimciydi.\n\nHer seyi ogrenmeye basladim. Kurslara, mentorlere ve araclara yatirim yaptim. Hatalar yaptim. Basarisiz oldum. Ama devam ettim.\n\nBugune hizli gecis: Londra'dan AUREM8 LTD'yi yonetiyorum. Urunlerim ben uyurken satiliyor. 30'dan fazla ulkede musterim var. Ve en onemlisi, cocuklarim icin orada olma ozgurlugune sahibim.\n\nOgrendigim temel dersler:\n\n1. Hazir olmadan baslayin. Mukemmellik ilerlemenin dusmanidir.\n2. Kendinize yatirim yapin. Egitime harcadigim her Euro on kat geri dondu.\n3. Sistemler kurun, sadece urunler degil. Otomasyon en iyi calisaninizdir.\n4. Hikayenizi paylasin. Insanlar samimiyetle baglanir.\n5. Asla pes etmeyin. Yol duz degildir ama her adim onemlidir.",
            "content_de": "Ich erinnere mich noch an den Tag, an dem ich die Entscheidung traf. Ich stand in meinem Salon in Deutschland, eine zertifizierte Meisterin.\n\nIch tauschte Stunden gegen Geld. Es gab eine Obergrenze. Dann entdeckte ich die Welt der digitalen Produkte.\n\nHeute leite ich AUREM8 LTD von London aus. Meine Produkte verkaufen sich, wahrend ich schlafe. Ich habe Kunden in uber 30 Landern.\n\nDie wichtigsten Lektionen:\n\n1. Starten Sie, bevor Sie bereit sind.\n2. Investieren Sie in sich selbst.\n3. Bauen Sie Systeme auf, nicht nur Produkte.\n4. Teilen Sie Ihre Geschichte.\n5. Geben Sie niemals auf.",
            "image": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
            "category": "personal",
            "read_time": 6,
            "created_at": "2026-01-20T10:00:00Z"
        }
    ]
    for post in posts:
        await db.blog_posts.insert_one(post)

# Health
@api_router.get("/")
async def root():
    return {"message": "AUREM8 API Running"}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
