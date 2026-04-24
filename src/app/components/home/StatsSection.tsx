import { Trophy, Zap, Award, Users, BookCheck, Heart, Star, Calendar } from 'lucide-react';

export function StatsSection() {
  const stats = [
    {
      icon: Trophy,
      value: '1000+',
      label: 'Conquistas',
      color: '#FF1B8D',
      bgColor: 'rgba(255, 27, 141, 0.1)',
    },
    {
      icon: Zap,
      value: '95%',
      label: 'Engajamento',
      color: '#A020F0',
      bgColor: 'rgba(160, 32, 240, 0.1)',
    },
    {
      icon: Award,
      value: '200+',
      label: 'Medalhas',
      color: '#FF1B8D',
      bgColor: 'rgba(255, 27, 141, 0.1)',
    },
    {
      icon: Users,
      value: '25+',
      label: 'Professores',
      color: '#FF1B8D',
      bgColor: 'rgba(255, 27, 141, 0.1)',
    },
    {
      icon: BookCheck,
      value: '100%',
      label: 'Certificados',
      color: '#FFB84D',
      bgColor: 'rgba(255, 184, 77, 0.1)',
    },
    {
      icon: Heart,
      value: '98%',
      label: 'Satisfação',
      color: '#FF1B8D',
      bgColor: 'rgba(255, 27, 141, 0.1)',
    },
    {
      icon: Star,
      value: '500+',
      label: 'Alunos Felizes',
      color: '#B4E800',
      bgColor: 'rgba(180, 232, 0, 0.1)',
    },
    {
      icon: Star,
      value: '4.9',
      label: 'Avaliação',
      color: '#FFB84D',
      bgColor: 'rgba(255, 184, 77, 0.1)',
    },
    {
      icon: Calendar,
      value: '15',
      label: 'Anos de Experiência',
      color: '#00D9FF',
      bgColor: 'rgba(0, 217, 255, 0.1)',
    },
  ];

  // Duplicar os stats 2 vezes para criar o efeito de loop infinito perfeito
  const duplicatedStats = [...stats, ...stats];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <style>{`
        @keyframes scroll-horizontal {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .scroll-container {
          animation: scroll-horizontal 40s linear infinite;
        }
        
        .scroll-container:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <div className="relative">
        <div className="flex scroll-container gap-6 px-6">
          {duplicatedStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="flex-shrink-0 w-[200px] flex flex-col items-center text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-110"
                  style={{ backgroundColor: stat.bgColor }}
                >
                  <Icon className="w-7 h-7" style={{ color: stat.color }} />
                </div>
                <div className="text-3xl font-bold mb-1" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}