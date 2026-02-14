import { Link } from "react-router-dom";
import { Phone, Instagram, Send, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold inline-block">
              <span className="text-primary">لیزر</span>
              <span className="text-foreground"> پارس</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              مرکز تخصصی خدمات برش و حکاکی لیزر
            </p>
            <p className="text-sm text-muted-foreground">
              تکنولوژی نوین، دقت بی‌پایان
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="دسترسی سریع">
            <h3 className="text-lg font-bold mb-4">دسترسی سریع</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors laser-line">
                  خانه
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors laser-line">
                  خدمات
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-muted-foreground hover:text-primary transition-colors laser-line">
                  نمونه کارها
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors laser-line">
                  درباره ما
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors laser-line">
                  تماس با ما
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">خدمات</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>برش لیزری</li>
              <li>حکاکی لیزری</li>
              <li>تولید قطعات</li>
              <li>خدمات جانبی</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">تماس با ما</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:09128578099" className="hover:text-primary transition-colors ltr">۰۹۱۲۸۵۷۸۰۹۹</a>
                  <a href="tel:09127030436" className="hover:text-primary transition-colors ltr">۰۹۱۲۷۰۳۰۴۳۶</a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <span>۹ صبح - ۷ بعد از ظهر</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-sm leading-relaxed">تهران، شهرک صنعتی چهاردانگه، خیابان ۲۱، میدان تجارت، مجتمع TSW، طبقه اول، واحد ۱۲۰</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-muted-foreground text-sm">
            © ۱۴۰۳ لیزر پارس. تمامی حقوق محفوظ است.
          </div>

          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/galerylaserpars"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-background transition-all duration-300 laser-glow-hover"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://t.me/omidkarimi1992"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-background transition-all duration-300 laser-glow-hover"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
