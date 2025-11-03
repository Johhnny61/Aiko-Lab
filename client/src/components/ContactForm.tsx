import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

export default function ContactForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !phone || !agreed) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните все обязательные поля и примите политику конфиденциальности",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // todo: remove mock functionality
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Спасибо!",
      description: "Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.",
    });
    
    setName("");
    setPhone("");
    setDetails("");
    setAgreed(false);
    setIsSubmitting(false);
  };

  return (
    <section id="contact-form" className="py-20 lg:py-32 px-6 lg:px-8" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -10 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -10 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              [ СВЯЖИТЕСЬ С НАМИ ]
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Узнайте о сотрудничестве первыми
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Мы предлагаем персональные условия для долгосрочных партнёров. 
              Оставьте свои контакты, и мы свяжемся с вами, чтобы обсудить 
              детали вашего проекта.
            </p>
            <p className="text-xl font-semibold">
              Добро пожаловать в комьюнити Aiko Lab!
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 50, rotateX: -10 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -10 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="space-y-6 p-8 rounded-lg bg-card border border-card-border"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div>
              <label htmlFor="name" className="block text-sm uppercase tracking-wider mb-2">
                Имя <span className="text-destructive">*</span>
              </label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше имя"
                className="w-full"
                data-testid="input-name"
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm uppercase tracking-wider mb-2">
                Номер WhatsApp <span className="text-destructive">*</span>
              </label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+996 700 522 578"
                className="w-full"
                data-testid="input-phone"
                required
              />
            </div>

            <div>
              <label htmlFor="details" className="block text-sm uppercase tracking-wider mb-2">
                Дополнительная информация о запросе
              </label>
              <Textarea
                id="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Расскажите подробнее о вашем проекте..."
                className="w-full min-h-[120px]"
                data-testid="textarea-details"
              />
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="policy"
                checked={agreed}
                onCheckedChange={(checked) => setAgreed(checked as boolean)}
                data-testid="checkbox-policy"
              />
              <label
                htmlFor="policy"
                className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
              >
                Ознакомлен(а) с{" "}
                <a href="/policy" target="_blank" className="text-primary hover:underline">
                  Политикой обработки персональных данных
                </a>
                {" "}и даю согласие на обработку своих персональных данных
              </label>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
              data-testid="button-submit-form"
            >
              {isSubmitting ? "Отправка..." : "Отправить"}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
