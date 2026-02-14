import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-workshop.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="کارگاه برش و حکاکی لیزر پارس"
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/50" />
      </div>

      {/* Technological Grid */}
      <div className="absolute inset-0 z-[1] laser-grid opacity-40" />

      {/* Laser Scan Lines */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent laser-scan-line" />
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent laser-scan-line" style={{ animationDelay: '1s' }} />
        <div className="absolute left-0 top-1/3 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      {/* Corner Laser Effects */}
      <div className="absolute top-0 right-0 w-32 h-32 z-[3] pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-0.5 bg-gradient-to-l from-primary to-transparent laser-glow" />
        <div className="absolute top-0 right-0 w-0.5 h-full bg-gradient-to-b from-primary to-transparent laser-glow" />
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 z-[3] pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-accent to-transparent laser-glow" />
        <div className="absolute bottom-0 left-0 w-0.5 h-full bg-gradient-to-t from-accent to-transparent laser-glow" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <p className="text-lg md:text-xl text-muted-foreground">
            مرکز تخصصی خدمات برش و حکاکی
          </p>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="block text-primary laser-text-glow">لیزر پارس</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground font-medium">
            تکنولوژی نوین، دقت بی‌پایان
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link to="/services">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 laser-glow-strong laser-glow-hover relative overflow-hidden group"
              >
                <span className="relative z-10">مشاهده خدمات</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 border-2 hover:bg-secondary laser-border"
              >
                نمونه کارها
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Glow Elements */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-primary/15 blur-3xl rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute top-1/4 left-0 w-1/4 h-1/4 bg-accent/15 blur-3xl rounded-full animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
    </section>
  );
};

export default Hero;
