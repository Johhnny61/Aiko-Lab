import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";

// todo: remove mock functionality - replace with real models data
const models = [
  { id: 1, name: "Модель 1", status: "" },
  { id: 2, name: "Модель 2", status: "" },
  { id: 3, name: "Модель 3", status: "забронировано" },
  { id: 4, name: "Модель 4", status: "" },
  { id: 5, name: "Модель 5", status: "" },
  { id: 6, name: "Модель 6", status: "забронировано" },
  { id: 7, name: "Модель 7", status: "" },
  { id: 8, name: "Модель 8", status: "" },
  { id: 9, name: "Модель 9", status: "" },
  { id: 10, name: "Модель 10", status: "" },
];

export default function Catalog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [, setLocation] = useLocation();

  return (
    <section id="catalog" className="py-20 lg:py-32 px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: -12 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 60, rotateX: -12 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
          style={{ transformStyle: "preserve-3d" }}
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            [ МОДЕЛИ ]
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Коллекция
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl">
            Мы регулярно обновляем каталог готовых моделей. 
            Здесь вы можете выбрать понравившийся дизайн для своего производства.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {models.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -10 }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => setLocation(`/model/${model.id}`)}
            >
              <Card className="aspect-[3/4] relative overflow-hidden hover-elevate cursor-pointer group" data-testid={`model-card-${model.id}`}>
                <div className="absolute inset-0 bg-muted flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-sm font-medium mb-1">{model.name}</p>
                    {model.status && (
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">
                        {model.status}
                      </span>
                    )}
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-muted-foreground mb-4">
            Узнавайте о новых моделях первыми
          </p>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Часть новинок публикуем на этом сайте; но некоторые – рассылаем партнёрам персонально.
            Хотите, чтобы мы уведомляли вас лично об эксклюзивных моделях на лучших условиях, 
            оставьте свои контакты в форме ниже.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
