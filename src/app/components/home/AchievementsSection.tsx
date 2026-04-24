import { Users, Award, Trophy, Target } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const achievements = [
  {
    icon: Users,
    value: 2500,
    suffix: '+',
    label: 'Alunos Formados',
    color: '#FF1B8D',
    description: 'Desde 2008',
  },
  {
    icon: Trophy,
    value: 150,
    suffix: '+',
    label: 'Medalhas Conquistadas',
    color: '#00D9FF',
    description: 'Em competições',
  },
  {
    icon: Award,
    value: 98,
    suffix: '%',
    label: 'Taxa de Aprovação',
    color: '#FFB84D',
    description: 'Em certificações',
  },
  {
    icon: Target,
    value: 15,
    suffix: '+',
    label: 'Anos de Experiência',
    color: '#B4E800',
    description: 'No mercado',
  },
];

function useCountUp(end: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(end / (duration * 60));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [active, end, duration]);
  return count;
}

function AnimatedNumber({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const count = useCountUp(value, 2.5, active);
  return <span>{count.toLocaleString('pt-BR')}{suffix}</span>;
}

export function AchievementsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] relative overflow-hidden"
    >
      {/* Pattern Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Nossos Números
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Conquistas que refletem nosso compromisso com a excelência
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 border border-white/20"
              >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div
                    className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  >
                    <Icon size={40} className="text-white" />
                  </div>
                </div>

                {/* Number */}
                <div className="text-center">
                  <div className="text-5xl md:text-6xl text-white mb-2">
                    {isVisible
                      ? <AnimatedNumber value={achievement.value} suffix={achievement.suffix} active={isVisible} />
                      : <span>0{achievement.suffix}</span>}
                  </div>
                  <h3 className="text-xl text-white mb-2">
                    {achievement.label}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {achievement.description}
                  </p>
                </div>

                {/* Decorative Line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 rounded-b-2xl group-hover:h-2 transition-all duration-300"
                  style={{ backgroundColor: `${achievement.color}80` }}
                ></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Text */}
        <div className="mt-16 text-center">
          <p className="text-xl md:text-2xl text-white/90">
            Cada número representa uma história de{' '}
            <strong className="text-white">sucesso, dedicação e superação</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
