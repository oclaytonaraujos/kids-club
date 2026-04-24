import { Waves, Users, Sparkles, Heart, Shield, Music, Dumbbell, Brain, PartyPopper, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { getFeaturedImages } from '../../data/galleryData';

interface IntroSectionProps {
  onNavigateToGallery?: () => void;
}

export function IntroSection({ onNavigateToGallery }: IntroSectionProps) {
  const activities = [
    { name: 'Natação', icon: Waves, iconBg: '#e0f7fa', iconColor: '#00D9FF' },
    { name: 'Jiu Jitsu', icon: Shield, iconBg: '#ffe0f0', iconColor: '#FF1B8D' },
    { name: 'Criarte Dance', subtitle: '(Modalidade Própria)', icon: Music, iconBg: '#f3e5f5', iconColor: '#A020F0' },
    { name: 'Funcional Lúdico Kids', icon: Dumbbell, iconBg: '#fff3e0', iconColor: '#FFB84D' },
    { name: 'Atividades Psicomotoras', icon: Brain, iconBg: '#f4fce3', iconColor: '#B4E800' },
    { name: 'Terapia em Grupo', icon: Users, iconBg: '#e0f7fa', iconColor: '#00D9FF' },
    { name: 'Clube Recreativo', subtitle: '(Recessos e Sábados)', icon: PartyPopper, iconBg: '#ffe0f0', iconColor: '#FF1B8D' },
  ];

  const featuredImages = getFeaturedImages();
  
  return (
    <section className="py-20 bg-gradient-to-br from-white via-[#FFF5F7] to-[#F0F9FF] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#FF1B8D]/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF]/10 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            1º Clube de{' '}
            <span className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] bg-clip-text text-transparent">
              Desenvolvimento Infantil
            </span>
          </h2>
          <p className="text-2xl text-gray-700 font-medium mb-6">de Itumbiara/GO</p>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
            Não somos apenas uma escola de natação, aqui criamos{' '}
            <span className="font-semibold text-[#FF1B8D]">experiências mágicas</span> onde conectamos 
            crianças e famílias com o meio aquático gerando um desenvolvimento com{' '}
            <span className="font-semibold text-[#00D9FF]">respeito e prazer!</span>
          </p>
        </div>

        {/* Activities Cards - Single Row */}
        <div className="mb-16 overflow-x-auto scrollbar-hide">
          <div className="flex gap-6 min-w-max pb-4 animate-infinite-scroll">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-lg transition-all duration-300 flex items-center gap-5 pl-6 pr-8 py-6 h-28 min-w-fit"
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: activity.iconBg }}
                >
                  <activity.icon 
                    size={32} 
                    style={{ color: activity.iconColor, strokeWidth: 2 }} 
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl text-[#101828] leading-7 whitespace-nowrap">
                    {activity.name}
                  </h3>
                  {activity.subtitle && (
                    <p className="text-sm text-[#6a7282] leading-5 whitespace-nowrap">
                      {activity.subtitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {/* Duplicate for infinite scroll effect */}
            {activities.map((activity, index) => (
              <div
                key={`duplicate-${index}`}
                className="bg-white rounded-2xl shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-lg transition-all duration-300 flex items-center gap-5 pl-6 pr-8 py-6 h-28 min-w-fit"
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: activity.iconBg }}
                >
                  <activity.icon 
                    size={32} 
                    style={{ color: activity.iconColor, strokeWidth: 2 }} 
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl text-[#101828] leading-7 whitespace-nowrap">
                    {activity.name}
                  </h3>
                  {activity.subtitle && (
                    <p className="text-sm text-[#6a7282] leading-5 whitespace-nowrap">
                      {activity.subtitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          
          @keyframes infinite-scroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }
          
          .animate-infinite-scroll {
            animation: infinite-scroll 30s linear infinite;
          }
          
          .animate-infinite-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>

        {/* Featured Gallery - 3 Images with Middle Larger */}
        <div className="max-w-6xl mx-auto mt-16">
          {/* Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center mb-8 pt-[90px] pr-[0px] pb-[0px] pl-[0px]">
            {featuredImages.map((image, index) => {
              const isMiddle = index === 1;
              return (
                <div
                  key={image.id}
                  className={`relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:scale-105 ${
                    isMiddle ? 'md:scale-110 md:-mt-8 md:mb-8' : ''
                  }`}
                  style={{
                    height: isMiddle ? '400px' : '320px',
                  }}
                >
                  <ImageWithFallback
                    src={image.thumbnail}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  {/* Image Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h4 className="text-white font-bold text-2xl md:text-3xl text-center drop-shadow-2xl">
                      {image.title}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Subtle "View Gallery" Button */}
          {onNavigateToGallery && (
            <div className="flex justify-center">
              <button
                onClick={onNavigateToGallery}
                className="group flex items-center gap-2 text-gray-600 hover:text-[#FF1B8D] transition-all duration-300 text-sm font-medium"
              >
                Ver mais na galeria
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}