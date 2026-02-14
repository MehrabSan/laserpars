import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

import serviceCutting from "@/assets/laser-cutting-intricate-islamic-design-wood.webp";
import serviceEngraving from "@/assets/laser-engraving-detailed-portrait-wood.webp";
import serviceProduction from "@/assets/laser-engraved-corporate-gifts-variety.webp";
import serviceSupport from "@/assets/design-review-laser-cutting-lazer-pars.webp";

const ServicesPage = () => {
  const services: Array<{ image: string; title: string; description: string; features: string[]; imageAlt?: string }> = [
    {
      image: serviceCutting,
      title: "برش لیزری",
      imageAlt: "برش لیزری چوب و MDF با طرح هندسی و اسلامی - دستگاه لیزر در حال برش دقیق در کارگاه لیزر پارس",
      description: "برش تمامی متریال‌ها به جز فلز با دقت و کیفیت بالا",
      features: [
        "برش تمامی متریال‌ها (به جز فلز)",
        "ام‌دی‌اف تا ۱۲ میل و پلکسی تا ۲۰ میل",
        "برش دقیق چرم، پارچه و مولتی استایل",
        "دقت و سرعت بالا با کیفیت عالی",
      ],
    },
    {
      image: serviceEngraving,
      title: "حکاکی لیزری",
      imageAlt: "حکاکی لیزری پرتره روی چوب - دستگاه لیزر در حال حکاکی پرتره با جزئیات بالا روی چوب در کارگاه لیزر پارس",
      description: "حکاکی روی تمامی متریال‌ها با کیفیت بصری عالی",
      features: [
        "حکاکی روی تمامی متریال‌ها",
        "حکاکی بارکد و QR کد محصولات",
        "حکاکی چهره روی چوب و شیشه",
        "کیفیت بصری عالی و ماندگاری دائمی",
      ],
    },
    {
      image: serviceProduction,
      title: "تولید قطعات",
      imageAlt: "تولید قطعات و هدایای تبلیغاتی حکاکی لیزری - زیرلیوانی چوبی، کلیددان چرمی، قلم فلزی و اکسسوری برندشده در لیزر پارس",
      description: "طراحی و ساخت انواع استند، تندیس و هدایای تبلیغاتی",
      features: [
        "طراحی و ساخت انواع استند محصول",
        "تولید تندیس و لوح تقدیر اختصاصی",
        "ساخت هدایای تبلیغاتی سفارشی",
        "دقت مونتاژ بسیار بالا",
      ],
    },
    {
      image: serviceSupport,
      title: "خدمات جانبی",
      imageAlt: "مشاوره فنی رایگان و بررسی طرح برش لیزر در لیزر پارس - متخصصان در حال بررسی نمونه‌های چوبی حکاکی‌شده و نقشه فنی در کارگاه",
      description: "مشاوره فنی، طراحی حرفه‌ای و تحویل سریع در تهران",
      features: [
        "مشاوره فنی رایگان پروژه‌ها",
        "طراحی حرفه‌ای و پیش‌نمایش",
        "تحویل سریع در تهران",
        "پشتیبانی تلفنی و واتساپ",
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>خدمات برش و حکاکی لیزر | لیزر پارس</title>
        <meta name="description" content="خدمات تخصصی برش لیزری ام‌دی‌اف تا ۱۲ میل، پلکسی تا ۲۰ میل، حکاکی لیزری، تولید تندیس و لوح تقدیر - لیزر پارس" />
        <link rel="canonical" href="https://lazerpars.ir/services" />
        <meta property="og:title" content="خدمات برش و حکاکی لیزر | لیزر پارس" />
        <meta property="og:description" content="خدمات تخصصی برش لیزری ام‌دی‌اف تا ۱۲ میل، پلکسی تا ۲۰ میل، حکاکی لیزری، تولید تندیس و لوح تقدیر - لیزر پارس" />
        <meta property="og:url" content="https://lazerpars.ir/services" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        
        <main className="pt-24 pb-16 relative">
          {/* Laser grid background */}
          <div className="laser-grid absolute inset-0 opacity-30" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="text-primary laser-glow-strong">خدمات</span> ما
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                ارائه کامل‌ترین خدمات برش و حکاکی لیزر با بهره‌گیری از جدیدترین تکنولوژی‌های روز دنیا
              </p>
            </div>

            <div className="space-y-16 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <Card
                  key={index}
                  className="group bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden laser-border"
                >
                  <CardContent className="p-0">
                    <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                      <div className="aspect-video md:aspect-auto overflow-hidden">
                        <img 
                          src={service.image} 
                          alt={service.imageAlt ?? service.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-8 md:p-12 space-y-6 flex flex-col justify-center">
                        <h2 className="text-3xl font-bold">{service.title}</h2>
                        <p className="text-muted-foreground leading-relaxed text-lg">
                          {service.description}
                        </p>
                        <div className="space-y-3">
                          {service.features.map((feature, featureIndex) => (
                            <div
                              key={featureIndex}
                              className="flex items-center gap-3 text-muted-foreground"
                            >
                              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-1/4 right-0 w-1/4 h-px bg-gradient-to-l from-primary/50 to-transparent" />
          <div className="absolute top-3/4 left-0 w-1/4 h-px bg-gradient-to-r from-accent/50 to-transparent" />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default ServicesPage;
