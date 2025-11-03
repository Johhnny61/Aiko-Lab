import { motion } from "framer-motion";
import { useParams, Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const models = [
  { id: "1", name: "Модель 01", description: "Скоро появится", category: "Новая коллекция" },
  { id: "2", name: "Модель 02", description: "Скоро появится", category: "Новая коллекция" },
  { id: "3", name: "Модель 03", description: "Скоро появится", category: "Новая коллекция" },
  { id: "4", name: "Модель 04", description: "Скоро появится", category: "Новая коллекция" },
  { id: "5", name: "Модель 05", description: "Скоро появится", category: "Новая коллекция" },
  { id: "6", name: "Модель 06", description: "Скоро появится", category: "Новая коллекция" },
  { id: "7", name: "Модель 07", description: "Скоро появится", category: "Новая коллекция" },
  { id: "8", name: "Модель 08", description: "Скоро появится", category: "Новая коллекция" },
  { id: "9", name: "Модель 09", description: "Скоро появится", category: "Новая коллекция" },
  { id: "10", name: "Модель 10", description: "Скоро появится", category: "Новая коллекция" },
];

export default function ModelDetail() {
  const params = useParams();
  const modelId = params.id;
  const model = models.find(m => m.id === modelId);

  if (!model) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Модель не найдена</h1>
            <Link href="/">
              <Button>На главную</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Здравствуйте! Меня интересует ${model.name}. Хотел(а) бы узнать подробнее о возможности производства.`
  );
  const whatsappUrl = `https://wa.me/996700522578?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Бегущая строка бронирования */}
      <div className="bg-primary text-primary-foreground py-3 overflow-hidden relative">
        <div className="marquee-container">
          <div className="marquee-content">
            {Array(20).fill(null).map((_, i) => (
              <a
                key={i}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mx-8 text-lg font-bold uppercase tracking-wider hover:opacity-80 transition-opacity"
                data-testid={i === 0 ? "button-book-marquee" : undefined}
              >
                ЗАБРОНИРОВАТЬ
              </a>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link href="/">
              <Button variant="ghost" className="mb-8" data-testid="button-back">
                <ArrowLeft className="w-4 h-4 mr-2" />
                На главную
              </Button>
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 50, rotateX: -10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="aspect-[3/4] rounded-lg bg-muted flex items-center justify-center">
                  <div className="text-center p-8">
                    <p className="text-2xl font-bold mb-4">{model.name}</p>
                    <p className="text-lg text-muted-foreground">{model.description}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50, rotateX: -10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
                  [ {model.category} ]
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                  {model.name}
                </h1>
                
                <div className="space-y-6 text-lg text-muted-foreground mb-12">
                  <p>
                    Этот дизайн находится в разработке. Скоро здесь появится подробная информация 
                    о модели, материалах, вариантах исполнения и ценах.
                  </p>
                  <p>
                    Заинтересовала эта модель? Свяжитесь с нами через WhatsApp, и мы расскажем 
                    все подробности о производстве и персональных условиях сотрудничества.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button size="lg" className="w-full" data-testid="button-book-whatsapp">
                      Забронировать через WhatsApp
                    </Button>
                  </a>
                  
                  <Link href="/#catalog">
                    <Button size="lg" variant="outline" className="w-full" data-testid="button-view-catalog">
                      Посмотреть другие модели
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .marquee-container {
          display: flex;
          width: 100%;
        }

        .marquee-content {
          display: flex;
          animation: marquee 30s linear infinite;
          white-space: nowrap;
        }
      `}</style>
    </div>
  );
}
