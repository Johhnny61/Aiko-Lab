import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";

const capabilities = [
  "Работаем как с готовыми изделиями и лекалами, так и с фотографиями/референсами клиента",
  "Разрабатываем лекала и градацию размеров",
  "Подбираем ткани и фурнитуру в разных ценовых категориях по запросу клиента",
  "Изготавливаем образец и отрабатываем посадку изделия",
  "Выполняем тестовую партию от 300 единиц",
  "Производственная мощность — от 3000 изделий в неделю",
  "Производим ОТК",
  "Сопровождаем готовый товар до отгрузки на карго",
  "Работаем официально: по договору, с документами, оплата на расчётный счёт (белая отгрузка)",
];

export default function Capabilities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="capabilities" className="py-20 lg:py-32 px-6 lg:px-8 bg-muted/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            [ ВОЗМОЖНОСТИ ]
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Полный цикл производства
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex gap-4 p-6 rounded-lg bg-card border border-card-border hover-elevate"
              data-testid={`capability-${index}`}
            >
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <p className="text-base lg:text-lg leading-relaxed">
                {capability}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
