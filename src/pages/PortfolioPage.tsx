import { Helmet } from "react-helmet-async";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { portfolioItems } from "@/data/portfolioData";

const PortfolioImageSlider = ({ images, altTexts, title }: { images: string[]; altTexts?: string[]; title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-full">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={altTexts?.[index] || title}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? "bg-primary w-4" 
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`تصویر ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const BASE_URL = "https://lazerpars.ir";
const portfolioItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "نمونه کارهای لیزر پارس",
  description: "پروژه‌های برش و حکاکی لیزر روی پلکسی، چوب، MDF و متریال‌های مختلف",
  url: `${BASE_URL}/portfolio`,
  numberOfItems: portfolioItems.length,
  itemListElement: portfolioItems.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      name: item.title,
      description: item.description,
      identifier: item.id,
    },
  })),
};

const PortfolioPage = () => {

  return (
    <>
      <Helmet>
        <title>نمونه کارهای لیزر پارس | پروژه‌های برش و حکاکی لیزر</title>
        <meta name="description" content="نمونه کارهای لیزر پارس - بررسی کیفیت و دقت در پروژه‌های برش و حکاکی لیزر روی پلکسی، چوب، MDF و متریال‌های مختلف" />
        <link rel="canonical" href="https://lazerpars.ir/portfolio" />
        <meta property="og:title" content="نمونه کارهای لیزر پارس | پروژه‌های برش و حکاکی لیزر" />
        <meta property="og:description" content="نمونه کارهای لیزر پارس - بررسی کیفیت و دقت در پروژه‌های برش و حکاکی لیزر روی پلکسی، چوب، MDF و متریال‌های مختلف" />
        <meta property="og:url" content="https://lazerpars.ir/portfolio" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(portfolioItemListSchema)}</script>
      </Helmet>
      <div className="min-h-screen">
        <Header />
        
        <main className="pt-24 pb-16 relative">
          {/* Laser grid background */}
          <div className="laser-grid absolute inset-0 opacity-20" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                نمونه <span className="text-primary laser-glow-strong">کارها</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                بررسی کیفیت و دقت در آخرین خروجی‌های کارگاه
              </p>
            </div>

            {/* Portfolio Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {portfolioItems.map((item) => (
                <article
                  key={item.id}
                  className="group relative bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer laser-border"
                >
                  <div className="aspect-square overflow-hidden">
                    <PortfolioImageSlider 
                      images={item.images} 
                      altTexts={item.altTexts}
                      title={item.title} 
                    />
                  </div>

                  {/* Project Code Badge */}
                  <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded text-sm font-bold">
                    {item.id}
                  </div>

                  {/* Info Section */}
                  <div className="p-6 bg-card">
                    <h2 className="text-lg font-bold mb-2 line-clamp-2">{item.title}</h2>
                    <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                  </div>

                  {/* Laser line effect on hover */}
                  <div className="absolute top-0 right-0 w-0 h-0.5 bg-gradient-to-l from-primary to-transparent group-hover:w-full transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-accent to-transparent group-hover:w-full transition-all duration-500" />
                </article>
              ))}
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default PortfolioPage;
