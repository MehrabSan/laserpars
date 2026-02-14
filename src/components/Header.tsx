import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: "خانه", href: "/" },
    { label: "خدمات", href: "/services" },
    { label: "نمونه کارها", href: "/portfolio" },
    { label: "درباره ما", href: "/about" },
    { label: "تماس با ما", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold">
              <span className="text-primary">لیزر</span>
              <span className="text-foreground"> پارس</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="منوی اصلی">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-foreground hover:text-primary transition-colors laser-line"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Button 
              variant="default" 
              className="laser-glow-hover"
              onClick={() => {
                if (location.pathname === "/") {
                  document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" });
                } else {
                  navigate("/#quote-form");
                }
              }}
            >
              استعلام قیمت فوری
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4" aria-label="منوی موبایل">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button 
                variant="default" 
                className="mt-2 w-full laser-glow-hover"
                onClick={() => {
                  setIsMenuOpen(false);
                  if (location.pathname === "/") {
                    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" });
                  } else {
                    navigate("/#quote-form");
                  }
                }}
              >
                استعلام قیمت فوری
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
