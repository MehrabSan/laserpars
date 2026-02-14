import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Target, Zap, Clock, Award } from "lucide-react";

const AboutPage = () => {
  const benefits = [
    {
      icon: Target,
      title: "دقت بالا",
      description: "استفاده از دستگاه‌های لیزر پیشرفته برای دقت میکرونی در تمام پروژه‌ها",
    },
    {
      icon: Zap,
      title: "تحویل سریع",
      description: "تکمیل پروژه‌ها در کوتاه‌ترین زمان ممکن با حفظ کیفیت بالا",
    },
    {
      icon: Clock,
      title: "مشاوره رایگان",
      description: "ارائه مشاوره فنی و طراحی رایگان قبل از شروع پروژه",
    },
    {
      icon: Award,
      title: "کیفیت تضمینی",
      description: "تضمین کیفیت برش و حکاکی با استانداردهای بالا",
    },
  ];

  return (
    <>
      <Helmet>
        <title>درباره لیزر پارس | مرکز تخصصی برش و حکاکی لیزر</title>
        <meta name="description" content="لیزر پارس - مرکز تخصصی خدمات برش و حکاکی لیزر با تکنولوژی نوین و دقت بی‌پایان" />
        <link rel="canonical" href="https://lazerpars.ir/about" />
        <meta property="og:title" content="درباره لیزر پارس | مرکز تخصصی برش و حکاکی لیزر" />
        <meta property="og:description" content="لیزر پارس - مرکز تخصصی خدمات برش و حکاکی لیزر با تکنولوژی نوین و دقت بی‌پایان" />
        <meta property="og:url" content="https://lazerpars.ir/about" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        
        <main className="pt-24 pb-16 relative overflow-hidden">
          {/* Laser grid background */}
          <div className="laser-grid absolute inset-0 opacity-20" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Hero Section */}
            <div className="text-center mb-20">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                درباره <span className="text-primary laser-glow-strong">لیزر پارس</span>
              </h1>
              <p className="text-2xl text-foreground font-medium mb-4">
                تکنولوژی نوین، دقت بی‌پایان
              </p>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                لیزر پارس مرکز تخصصی خدمات برش و حکاکی لیزر است. ما با بهره‌گیری از جدیدترین تکنولوژی‌های روز دنیا و تیمی متخصص، آماده ارائه بهترین خدمات به مشتریان هستیم.
              </p>
            </div>

            {/* Services Overview */}
            <div className="grid md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto">
              <div className="p-8 rounded-lg bg-card border border-border laser-border">
                <h2 className="text-2xl font-bold mb-4 text-primary">برش لیزری</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• برش تمامی متریال‌ها به جز فلز</li>
                  <li>• ام‌دی‌اف تا ۱۲ میل</li>
                  <li>• پلکسی تا ۲۰ میل</li>
                  <li>• چرم، پارچه و مولتی استایل</li>
                </ul>
              </div>
              <div className="p-8 rounded-lg bg-card border border-border laser-border">
                <h2 className="text-2xl font-bold mb-4 text-primary">حکاکی لیزری</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• حکاکی روی تمامی متریال‌ها</li>
                  <li>• حکاکی بارکد و QR کد</li>
                  <li>• حکاکی چهره روی چوب و شیشه</li>
                  <li>• کیفیت بصری عالی و ماندگاری دائمی</li>
                </ul>
              </div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-12">
                چرا <span className="text-primary">لیزر پارس</span>؟
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="group relative bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 laser-border text-center"
                  >
                    <div className="mb-6 inline-block p-4 rounded-lg bg-secondary group-hover:laser-glow transition-all duration-300">
                      <benefit.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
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

export default AboutPage;
