import { Target, Zap, Clock, Users } from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Target,
      title: "دقت ۱۰۰٪",
      description: "استفاده از دستگاه‌های لیزر پیشرفته برای دقت میکرونی در تمام پروژه‌ها",
    },
    {
      icon: Zap,
      title: "تحویل سریع",
      description: "تکمیل پروژه‌ها در کوتاه‌ترین زمان ممکن با حفظ کیفیت بالا",
    },
    {
      icon: Clock,
      title: "۱۰ سال تجربه",
      description: "بیش از یک دهه تجربه در صنعت لیزر و خدمت‌رسانی به هزاران مشتری",
    },
    {
      icon: Users,
      title: "پشتیبانی ۲۴/۷",
      description: "تیم متخصص ما آماده پاسخگویی و مشاوره در هر ساعت از شبانه‌روز",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            چرا <span className="text-primary">لیزر پارس</span>؟
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            مزایای همکاری با ما
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-6 inline-block p-4 rounded-lg bg-secondary group-hover:laser-glow transition-all duration-300">
                <benefit.icon className="w-8 h-8 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-0 left-0 w-12 h-12">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                <div className="absolute top-0 left-0 h-full w-0.5 bg-gradient-to-b from-primary/50 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
    </section>
  );
};

export default Benefits;
