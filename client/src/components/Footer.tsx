import { Instagram, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Aiko Lab</h3>
            <p className="text-sm text-muted-foreground">
              Швейное производство полного цикла в Бишкеке
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Навигация
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-primary transition-colors" data-testid="link-footer-about">
                  О проекте
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-primary transition-colors" data-testid="link-footer-capabilities">
                  Возможности
                </a>
              </li>
              <li>
                <a href="#contacts" className="hover:text-primary transition-colors" data-testid="link-footer-contacts">
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Социальные сети
            </h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/aiko_lab.bishkek"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                data-testid="link-footer-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://t.me/aikolab_bishkek"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                data-testid="link-footer-telegram"
              >
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2024 Aiko Lab. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
