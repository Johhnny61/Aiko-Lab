import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Instagram, Send } from "lucide-react";

export default function Contacts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contacts" className="py-20 lg:py-32 px-6 lg:px-8 bg-muted/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: -12 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 60, rotateX: -12 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
          style={{ transformStyle: "preserve-3d" }}
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            [ КОНТАКТЫ ]
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Мы всегда на связи
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -8 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -8 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center p-6"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-3">Адрес производства</h3>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-address">
              Кыргызстан, г. Бишкек,
              <br />
              Рабочий городок,
              <br />
              переулок Островского 19А
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -8 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -8 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-center p-6"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-3">Телефон / WhatsApp</h3>
            <a
              href="https://wa.me/996700522578"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-phone"
            >
              +996 700 522 578
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -8 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -8 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-center p-6"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Send className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-3">Социальные сети</h3>
            <div className="flex items-center justify-center gap-4">
              <a
                href="https://www.instagram.com/aiko_lab.bishkek"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-instagram-contacts"
              >
                <Instagram className="w-5 h-5" />
                <span>Instagram</span>
              </a>
            </div>
            <div className="mt-3">
              <a
                href="https://t.me/aikolab_bishkek"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-telegram-contacts"
              >
                <Send className="w-5 h-5" />
                <span>Telegram</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
