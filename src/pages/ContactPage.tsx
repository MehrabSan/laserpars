import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Phone, Clock, Send, MapPin, Instagram } from "lucide-react";

const ContactPage = () => {
  const phoneNumber1 = "09128578099";
  const phoneNumber2 = "09127030436";
  const whatsappLink = `https://wa.me/98${phoneNumber1.substring(1)}`;

  return (
    <>
      <Helmet>
        <title>تماس با لیزر پارس | استعلام قیمت و مشاوره رایگان</title>
        <meta name="description" content="تماس با لیزر پارس برای استعلام قیمت و مشاوره رایگان - تلفن: ۰۹۱۲۸۵۷۸۰۹۹ و ۰۹۱۲۷۰۳۰۴۳۶ - واتساپ و پیام سریع" />
        <link rel="canonical" href="https://lazerpars.ir/contact" />
        <meta property="og:title" content="تماس با لیزر پارس | استعلام قیمت و مشاوره رایگان" />
        <meta property="og:description" content="تماس با لیزر پارس برای استعلام قیمت و مشاوره رایگان - تلفن: ۰۹۱۲۸۵۷۸۰۹۹ و ۰۹۱۲۷۰۳۰۴۳۶ - واتساپ و پیام سریع" />
        <meta property="og:url" content="https://lazerpars.ir/contact" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        
        <main className="pt-24 pb-16 relative overflow-hidden">
          {/* Laser grid background */}
          <div className="laser-grid absolute inset-0 opacity-20" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="text-primary laser-glow-strong">تماس</span> با ما
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                برای مشاوره رایگان و استعلام قیمت با ما در ارتباط باشید
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
              {/* Phone Numbers */}
              <div className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 text-center laser-border">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-bold text-xl mb-3">تماس مستقیم</h2>
                <a href={`tel:${phoneNumber1}`} className="block text-primary text-xl font-bold hover:text-primary/80 transition-colors" dir="ltr">
                  ۰۹۱۲۸۵۷۸۰۹۹
                </a>
                <a href={`tel:${phoneNumber2}`} className="block text-primary text-xl font-bold hover:text-primary/80 transition-colors mt-1" dir="ltr">
                  ۰۹۱۲۷۰۳۰۴۳۶
                </a>
              </div>

              {/* Telegram */}
              <a
                href="https://t.me/omidkarimi1992"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 text-center laser-border group"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
                  <Send className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-bold text-xl mb-2">تلگرام</h2>
                <p className="text-primary text-lg font-medium">
                  پیام سریع و رایگان
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  ارسال فایل و استعلام قیمت
                </p>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/galerylaserpars"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 text-center laser-border group"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
                  <Instagram className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-bold text-xl mb-2">اینستاگرام</h2>
                <p className="text-primary text-lg font-medium">
                  گالری کارها
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  مشاهده نمونه کارها
                </p>
              </a>

              {/* Working Hours */}
              <div className="p-6 rounded-lg bg-card border border-border text-center laser-border">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-bold text-xl mb-2">ساعات پاسخگویی</h2>
                <p className="text-foreground font-medium">شنبه تا پنج‌شنبه</p>
                <p className="text-primary text-lg font-bold">۹ صبح - ۷ بعد از ظهر</p>
                <p className="text-sm text-muted-foreground mt-2">
                  جمعه: تعطیل
                </p>
              </div>

              {/* Address */}
              <div className="p-6 rounded-lg bg-card border border-border text-center laser-border">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-bold text-xl mb-2">آدرس</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  تهران، شهرک صنعتی چهاردانگه، خیابان ۲۱، میدان تجارت، مجتمع TSW (تجارت جنوبی)، طبقه اول، واحد ۱۲۰
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <p className="text-muted-foreground mb-6">
                برای استعلام قیمت فوری، فایل طرح خود را از طریق تلگرام ارسال کنید
              </p>
              <a
                href="https://t.me/omidkarimi1992"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-4 px-12 rounded-lg bg-primary text-primary-foreground font-bold text-xl laser-glow-hover hover:bg-primary/90 transition-colors"
              >
                استعلام قیمت فوری
              </a>
            </div>
          </div>
          
          {/* Background decorations */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default ContactPage;
