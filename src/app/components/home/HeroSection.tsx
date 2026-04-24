import { useState, useEffect } from 'react';
import { ArrowRight, Waves, Sparkles, Heart, Users, Trophy, Shield } from 'lucide-react';
import { Button } from '../ui/button';
import { motion, AnimatePresence } from 'motion/react';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

const banners = [
  {
    id: 1,
    title: 'Experiências Aquáticas Mágicas',
    subtitle: 'Mais do que uma escola de natação',
    description: 'Conectamos crianças e famílias com o meio aquático gerando desenvolvimento com respeito e prazer',
    ctaText: 'Agendar Aula Experimental',
    icon: Waves,
    gradient: 'from-[#00D9FF] via-[#5DD9E8] to-[#B4E800]',
    bgGradient: 'from-[#E0F7FA] via-[#F0F9FF] to-[#F4FCE3]',
    badge: '1º Clube de Desenvolvimento Infantil',
  },
  {
    id: 2,
    title: 'Um Universo de Possibilidades',
    subtitle: '7 modalidades para o desenvolvimento completo',
    description: 'Natação, Jiu Jitsu, Criarte Dance, Funcional Lúdico Kids, Atividades Psicomotoras, Terapia em Grupo e Clube Recreativo',
    ctaText: 'Conheça as Modalidades',
    icon: Sparkles,
    gradient: 'from-[#FF1B8D] via-[#A020F0] to-[#FFB84D]',
    bgGradient: 'from-[#FFF5F7] via-[#F3E5F5] to-[#FFF3E0]',
    badge: 'Desenvolvimento Integral',
  },
  {
    id: 3,
    title: 'Metodologia Exclusiva de Natação',
    subtitle: 'Do Baby I ao Kids Training',
    description: 'Níveis estruturados que respeitam o ritmo de cada criança, da estimulação aquática ao condicionamento avançado',
    ctaText: 'Conheça Nossa Metodologia',
    icon: Trophy,
    gradient: 'from-[#FFB84D] via-[#FF1B8D] to-[#00D9FF]',
    bgGradient: 'from-[#FFF8E5] via-[#FFE5F0] to-[#E5F9FF]',
    badge: 'Metodologia Kids Club',
  },
  {
    id: 4,
    title: 'Respeito, Prazer e Segurança',
    subtitle: 'Nossos valores em cada aula',
    description: 'Ambiente seguro com grupos reduzidos, profissionais qualificados e atenção individualizada para cada criança',
    ctaText: 'Saiba Mais',
    icon: Heart,
    gradient: 'from-[#FF1B8D] via-[#B565D8] to-[#00D9FF]',
    bgGradient: 'from-[#FFE5F0] via-[#F0E5FF] to-[#E0F7FA]',
    badge: 'Excelência no Cuidado',
  },
  {
    id: 5,
    title: 'Parceria com as Famílias',
    subtitle: 'Juntos no desenvolvimento das crianças',
    description: 'Comunicação transparente, acompanhamento próximo e celebração de cada conquista do seu filho',
    ctaText: 'Fazer Parte',
    icon: Users,
    gradient: 'from-[#B4E800] via-[#A8E063] to-[#00D9FF]',
    bgGradient: 'from-[#F4FCE3] via-[#F1F8E9] to-[#E0F7FA]',
    badge: 'Conexão Familiar',
  },
  {
    id: 6,
    title: 'Desde o Primeiro Dia de Vida',
    subtitle: 'Natação para todas as idades',
    description: 'Programas especializados desde bebês até adolescentes, com turmas reduzidas e ambiente 100% seguro',
    ctaText: 'Começar Agora',
    icon: Shield,
    gradient: 'from-[#A020F0] via-[#FF1B8D] to-[#FFB84D]',
    bgGradient: 'from-[#F3E5F5] via-[#FFF5F7] to-[#FFF3E0]',
    badge: 'Ambiente Seguro e Monitorado',
  },
];

export function HeroSection({ onScheduleClick }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 15000); // 15 seconds

    return () => clearInterval(timer);
  }, []);

  const scrollToSchedule = () => {
    const element = document.getElementById('schedule');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    onScheduleClick();
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const goToPrev = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const currentBanner = banners[currentSlide];
  const IconComponent = currentBanner.icon;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 1,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 1,
    }),
  };

  return (
    <section id="home" className="relative bg-gradient-to-br overflow-hidden">
      <AnimatePresence mode="popLayout" custom={direction} initial={false}>
        <motion.div
          key={currentBanner.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'tween', ease: 'easeInOut', duration: 0.6 },
            opacity: { duration: 0.6 },
          }}
          className={`relative bg-gradient-to-br ${currentBanner.bgGradient} py-20`}
        >
          {/* Decorative bubbles */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-[#5DD9E8] rounded-full opacity-20 blur-xl"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-[#FFB84D] rounded-full opacity-20 blur-xl"></div>
          <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-[#FF3B7F] rounded-full opacity-20 blur-xl"></div>
          <div className="absolute bottom-40 right-1/4 w-28 h-28 bg-[#A8E063] rounded-full opacity-20 blur-xl"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Content */}
              <div className="text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block mb-4"
                >
                  <span className={`bg-gradient-to-r ${currentBanner.gradient} text-white px-4 py-2 rounded-full text-sm flex items-center gap-2`}>
                    <IconComponent size={16} />
                    {currentBanner.badge}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-5xl lg:text-6xl mb-4"
                >
                  {currentBanner.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl md:text-2xl text-gray-600 mb-4"
                >
                  {currentBanner.subtitle}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-lg text-gray-600 mb-8"
                >
                  {currentBanner.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
                >
                  <Button
                    size="lg"
                    onClick={scrollToSchedule}
                    className={`bg-gradient-to-r ${currentBanner.gradient} text-white hover:opacity-90 text-lg px-8 py-6`}
                  >
                    {currentBanner.ctaText}
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </motion.div>
              </div>

              {/* Right Column - Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative hidden lg:block"
              >
                <div className="relative h-[500px]">
                  {/* Central illustration placeholder */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${currentBanner.gradient} opacity-10 rounded-3xl`}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <IconComponent size={200} className={`bg-gradient-to-r ${currentBanner.gradient} bg-clip-text text-transparent opacity-30`} style={{ strokeWidth: 1 }} />
                  </div>

                  {/* Floating badge */}
                  <div className={`absolute bottom-4 left-4 bg-gradient-to-r ${currentBanner.gradient} text-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2`}>
                    <Waves size={16} />
                    <span className="text-sm">Itumbiara/GO</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4">
            {/* Dots Indicators */}
            <div className="flex gap-2">
              {banners.map((banner, index) => (
                <button
                  key={banner.id}
                  onClick={() => goToSlide(index)}
                  className={`transition-all rounded-full ${
                    index === currentSlide
                      ? 'w-8 h-3 bg-gradient-to-r ' + currentBanner.gradient
                      : 'w-3 h-3 bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Ir para banner ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}