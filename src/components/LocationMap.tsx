import { Phone, Send, Clock, MapPin } from "lucide-react";

const LocationMap = () => {
  const phoneNumber1 = "09128578099";
  const phoneNumber2 = "09127030436";
  const whatsappLink = `https://wa.me/98${phoneNumber1.substring(1)}`;
  
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 laser-grid opacity-30" />
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-primary/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-accent/10 blur-3xl rounded-full" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary laser-text-glow">تماس</span>{" "}
            <span className="text-foreground">با ما</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            برای مشاوره رایگان و استعلام قیمت با ما در ارتباط باشید
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Phone Numbers */}
          <div className="p-6 rounded-lg bg-card/80 backdrop-blur-sm laser-border group hover:bg-card transition-colors text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-3">تماس مستقیم</h3>
            <a href={`tel:${phoneNumber1}`} className="block text-primary text-lg font-bold hover:text-primary/80 transition-colors" dir="ltr">
              ۰۹۱۲۸۵۷۸۰۹۹
            </a>
            <a href={`tel:${phoneNumber2}`} className="block text-primary text-lg font-bold hover:text-primary/80 transition-colors mt-1" dir="ltr">
              ۰۹۱۲۷۰۳۰۴۳۶
            </a>
          </div>

          {/* WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-lg bg-card/80 backdrop-blur-sm laser-border group hover:bg-card transition-colors text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
              <Send className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">واتساپ</h3>
            <p className="text-muted-foreground">
              پیام سریع و رایگان
            </p>
          </a>

          {/* Working Hours */}
          <div className="p-6 rounded-lg bg-card/80 backdrop-blur-sm laser-border group hover:bg-card transition-colors text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
              <Clock className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">ساعات پاسخگویی</h3>
            <p className="text-muted-foreground text-sm">شنبه تا پنج‌شنبه</p>
            <p className="text-primary font-bold">۹ صبح - ۷ بعد از ظهر</p>
          </div>

          {/* Address */}
          <div className="p-6 rounded-lg bg-card/80 backdrop-blur-sm laser-border group hover:bg-card transition-colors text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">آدرس</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              تهران، شهرک صنعتی چهاردانگه، خیابان ۲۱، میدان تجارت، مجتمع TSW (تجارت جنوبی)، طبقه اول، واحد ۱۲۰
            </p>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-12 rounded-lg overflow-hidden laser-border">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3245.1862243424066!2d51.30145767625478!3d35.57379513586754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f9201a4e1a2e9cf%3A0xed48f692ae982928!2z2K7Yr9mF2KfYqiDZhNuM2LLYsSDZvtin2LHYsw!5e0!3m2!1sen!2s!4v1766998256598!5m2!1sen!2s" 
            width="100%" 
            height="400" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="موقعیت لیزر پارس"
            className="w-full"
          />
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-4 px-8 rounded-lg bg-primary text-primary-foreground font-bold text-lg laser-glow-hover hover:bg-primary/90 transition-colors"
          >
            استعلام قیمت فوری
          </a>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
