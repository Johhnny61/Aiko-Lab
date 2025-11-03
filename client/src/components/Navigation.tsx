import { useState, useEffect } from "react";
import { Menu, X, Instagram, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl lg:text-2xl font-bold tracking-tight"
            >
              Aiko Lab
            </motion.div>

            <nav className="hidden lg:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm uppercase tracking-wider hover:text-primary transition-colors"
                data-testid="link-about"
              >
                О проекте
              </button>
              <button
                onClick={() => scrollToSection("capabilities")}
                className="text-sm uppercase tracking-wider hover:text-primary transition-colors"
                data-testid="link-capabilities"
              >
                Возможности
              </button>
              <button
                onClick={() => scrollToSection("contacts")}
                className="text-sm uppercase tracking-wider hover:text-primary transition-colors"
                data-testid="link-contacts"
              >
                Контакты
              </button>
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="https://www.instagram.com/aiko_lab.bishkek"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://t.me/aikolab_bishkek"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                data-testid="link-telegram"
              >
                <Send className="w-5 h-5" />
              </a>
              <Button
                onClick={() => scrollToSection("contact-form")}
                variant="outline"
                className="backdrop-blur-sm"
                data-testid="button-contact-nav"
              >
                Написать нам
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(true)}
              data-testid="button-menu-open"
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="text-xl font-bold">Aiko Lab</div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMenuOpen(false)}
                  data-testid="button-menu-close"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>

              <nav className="flex flex-col gap-2 p-6 flex-1">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left text-2xl font-semibold py-4 hover:text-primary transition-colors"
                  data-testid="link-about-mobile"
                >
                  О проекте
                </button>
                <button
                  onClick={() => scrollToSection("capabilities")}
                  className="text-left text-2xl font-semibold py-4 hover:text-primary transition-colors"
                  data-testid="link-capabilities-mobile"
                >
                  Возможности
                </button>
                <button
                  onClick={() => scrollToSection("contacts")}
                  className="text-left text-2xl font-semibold py-4 hover:text-primary transition-colors"
                  data-testid="link-contacts-mobile"
                >
                  Контакты
                </button>
                <button
                  onClick={() => scrollToSection("contact-form")}
                  className="text-left text-2xl font-semibold py-4 hover:text-primary transition-colors"
                  data-testid="link-contact-mobile"
                >
                  Написать нам
                </button>
              </nav>

              <div className="flex items-center gap-6 p-6 border-t border-border">
                <a
                  href="https://www.instagram.com/aiko_lab.bishkek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="link-instagram-mobile"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="https://t.me/aikolab_bishkek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="link-telegram-mobile"
                >
                  <Send className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
