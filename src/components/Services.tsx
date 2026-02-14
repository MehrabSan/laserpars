import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import serviceCuttingTextile from "@/assets/laser-cutting-textile-floral-design.webp";
import serviceCuttingWood from "@/assets/laser-cutting-intricate-islamic-design-wood.webp";
import serviceEngravingPortrait from "@/assets/laser-engraving-detailed-portrait-wood.webp";
import serviceEngravingLeather from "@/assets/laser-engraving-brown-leather-celtic-design.webp";
import serviceEngravingQr from "@/assets/laser-engraving-qr-code-barcode-metal.webp";
import serviceProductionGifts from "@/assets/laser-engraved-corporate-gifts-variety.webp";
import serviceProductionAwards from "@/assets/awards-trophies-laser-engraving-collection.webp";
import serviceSupportDesignReview from "@/assets/design-review-laser-cutting-lazer-pars.webp";
import serviceSupportPrepress from "@/assets/customer-design-prepress-support.webp";

const ServiceCard = ({ 
  images, 
  title, 
  features,
  imageAlts 
}: { 
  images: string[]; 
  title: string; 
  features: string[];
  imageAlts?: string[];
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <Card className="group bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 overflow-hidden">
      <div className="aspect-[4/3] overflow-hidden relative">
        {images.map((image, idx) => (
          <img
            key={idx}
            src={image}
            alt={imageAlts?.[idx] ?? `${title} - تصویر ${idx + 1}`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Image indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentImageIndex 
                  ? "bg-primary w-4" 
                  : "bg-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
      <CardContent className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
        <ul className="space-y-2">
          {features.map((feature, idx) => (
            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

const Services = () => {
  const services: Array<{ images: string[]; title: string; features: string[]; imageAlts?: string[] }> = [
    {
      images: [serviceCuttingTextile, serviceCuttingWood],
      title: "برش لیزری",
      imageAlts: [
        "برش لیزری پارچه و منسوجات - دستگاه لیزر در حال برش طرح گل‌وگیاهی روی پارچه قرمز در کارگاه لیزر پارس",
        "برش لیزری چوب و MDF با طرح هندسی و اسلامی - دقت بالا در کارگاه لیزر پارس",
      ],
      features: [
        "برش تمامی متریال‌ها (به جز فلز)",
        "ام‌دی‌اف تا ۱۲ میل و پلکسی تا ۲۰ میل",
        "برش دقیق چرم، پارچه و مولتی استایل",
        "دقت و سرعت بالا با کیفیت عالی",
      ],
    },
    {
      images: [serviceEngravingPortrait, serviceEngravingLeather, serviceEngravingQr],
      title: "حکاکی لیزری",
      imageAlts: [
        "حکاکی لیزری پرتره روی چوب - دستگاه لیزر در حال حکاکی پرتره با جزئیات بالا روی چوب در کارگاه لیزر پارس",
        "حکاکی لیزری چرم - حکاکی طرح سلتیک روی چرم قهوه‌ای با دقت بالا در لیزر پارس",
        "حکاکی لیزری QR کد و بارکد روی فلز - نشانه‌گذاری و برندینگ دقیق در کارگاه لیزر پارس",
      ],
      features: [
        "حکاکی روی تمامی متریال‌ها",
        "حکاکی بارکد و QR کد محصولات",
        "حکاکی چهره روی چوب و شیشه",
        "کیفیت بصری عالی و ماندگاری دائمی",
      ],
    },
    {
      images: [serviceProductionGifts, serviceProductionAwards],
      title: "تولید قطعات",
      imageAlts: [
        "هدایای تبلیغاتی و سازمانی حکاکی‌شده با لیزر - زیرلیوانی چوبی، کلیددان چرمی، قلم فلزی و اکسسوری برندشده در کارگاه لیزر پارس",
        "تندیس و لوح تقدیر حکاکی لیزری - تندیس طلایی، لوح چوبی با طرح هندسی و مجسمه شیشه‌ای برای هدایای سازمانی",
      ],
      features: [
        "طراحی و ساخت انواع استند محصول",
        "تولید تندیس و لوح تقدیر اختصاصی",
        "ساخت هدایای تبلیغاتی سفارشی",
        "دقت مونتاژ بسیار بالا",
      ],
    },
    {
      images: [serviceSupportDesignReview, serviceSupportPrepress],
      title: "خدمات جانبی",
      imageAlts: [
        "مشاوره فنی و بررسی طرح برش لیزر در لیزر پارس - دو متخصص در حال بررسی نمونه‌های چوبی حکاکی‌شده و نقشه فنی در کارگاه",
        "پشتیبانی طراحی و آماده‌سازی فایل برای برش لیزر - تیم پشتیبانی در حال مشاوره و بررسی فایل‌های طراحی مشتری",
      ],
      features: [
        "مشاوره فنی رایگان پروژه‌ها",
        "طراحی حرفه‌ای و پیش‌نمایش",
        "تحویل سریع در تهران",
        "پشتیبانی تلفنی و واتساپ",
      ],
    },
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">خدمات</span> ما
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ارائه کامل‌ترین خدمات برش و حکاکی لیزر با بهره‌گیری از جدیدترین تکنولوژی‌های روز دنیا
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              images={service.images}
              title={service.title}
              features={service.features}
              imageAlts={service.imageAlts}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services">
            <Button size="lg" className="laser-glow-hover">
              مشاهده همه خدمات
            </Button>
          </Link>
        </div>
      </div>

      {/* Decorative Lines */}
      <div className="absolute top-1/2 right-0 w-1/4 h-px bg-gradient-to-l from-primary/50 to-transparent" />
      <div className="absolute top-1/2 left-0 w-1/4 h-px bg-gradient-to-r from-accent/50 to-transparent" />
    </section>
  );
};

export default Services;
