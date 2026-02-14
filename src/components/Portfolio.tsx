import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { portfolioItems } from "@/data/portfolioData";

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-secondary/30">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            نمونه <span className="text-primary">کارها</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            بررسی کیفیت و دقت در آخرین خروجی‌های کارگاه
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioItems.slice(0, 8).map((item) => (
            <article key={item.id} className="group relative aspect-square bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300">
              <Link to="/portfolio" className="block w-full h-full cursor-pointer">
                <img
                  src={item.images[0]}
                  alt={item.altTexts?.[0] || item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start justify-end p-6">
                <span className="text-sm font-bold text-primary mb-2">{item.id}</span>
                <h3 className="text-base font-bold text-foreground leading-snug">{item.title}</h3>
              </div>

              {/* Project Code Badge */}
              <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded text-sm font-bold">
                {item.id}
              </div>

              {/* Laser line effect on hover */}
              <div className="absolute top-0 right-0 w-0 h-0.5 bg-gradient-to-l from-primary to-transparent group-hover:w-full transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-accent to-transparent group-hover:w-full transition-all duration-500" />
              </Link>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/portfolio">
            <Button size="lg" variant="outline" className="laser-border">
              مشاهده همه نمونه کارها
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
