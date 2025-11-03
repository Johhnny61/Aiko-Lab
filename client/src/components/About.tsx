import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 lg:py-32 px-6 lg:px-8" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: -12 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 60, rotateX: -12 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
          style={{ transformStyle: "preserve-3d" }}
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            [ О ПРОЕКТЕ ]
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            Aiko Lab — это надёжность в каждом стежке
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: -8 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -8 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl leading-relaxed text-muted-foreground space-y-6"
          style={{ transformStyle: "preserve-3d" }}
        >
          <p data-testid="text-about-1">
            Мы ценим долгосрочные партнёрские отношения, строго соблюдаем сроки 
            и гарантируем стабильное качество изделий.
          </p>
          <p data-testid="text-about-2">
            Наше производство оснащено современным оборудованием и укомплектовано 
            опытными специалистами. Мы работаем официально, с полным пакетом документов, 
            что гарантирует прозрачность и безопасность для вашего бизнеса.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
