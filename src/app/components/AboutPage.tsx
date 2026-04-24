import { Target, Eye, Heart, Waves, Dumbbell, Users, Music, Brain, PartyPopper, Calendar, ArrowRight, Sparkles, Droplets } from 'lucide-react';
import { Button } from './ui/button';
import { Footer } from './home/Footer';

interface AboutPageProps {
  onNavigate?: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const activities = [
    { icon: Waves, name: 'Natação', subtitle: null, color: '#00D9FF', bgColor: '#e0f7fa' },
    { icon: Dumbbell, name: 'Jiu Jitsu', subtitle: null, color: '#FF1B8D', bgColor: '#ffe0f0' },
    { icon: Music, name: 'Criarte Dance', subtitle: '(Modalidade Própria)', color: '#A020F0', bgColor: '#f3e5f5' },
    { icon: Heart, name: 'Funcional Lúdico Kids', subtitle: null, color: '#FFB84D', bgColor: '#fff3e0' },
    { icon: Brain, name: 'Atividades Psicomotoras', subtitle: null, color: '#B4E800', bgColor: '#f4fce3' },
    { icon: Users, name: 'Terapia em Grupo', subtitle: null, color: '#00D9FF', bgColor: '#e0f7fa' },
    { icon: PartyPopper, name: 'Clube Recreativo', subtitle: '(Recessos e Sábados)', color: '#FF1B8D', bgColor: '#ffe0f0' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl mb-4">
            Sobre o Kids Club
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            1º Clube de Desenvolvimento Infantil de Itumbiara/GO
          </p>
        </div>
      </div>

      {/* Quem Somos - Texto Principal */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Crianças nadando no Kids Club"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00D9FF]/30 to-transparent"></div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <div>
                <span className="inline-block text-[#00D9FF] uppercase tracking-wider text-sm font-semibold mb-3 bg-[#00D9FF]/10 px-4 py-2 rounded-full">
                  Quem Somos
                </span>
                <h2 className="text-4xl md:text-5xl leading-tight mb-6">
                  Mais do que uma escola de natação
                </h2>
              </div>
              
              <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
                <p className="text-xl">
                  Não somos apenas uma escola de natação, aqui criamos{' '}
                  <span className="font-bold text-[#FF1B8D]">experiências mágicas</span> onde 
                  conectamos crianças e famílias com o meio aquático gerando um desenvolvimento 
                  com <span className="font-bold text-[#00D9FF]">respeito e prazer!</span>{' '}
                  <Droplets className="inline w-6 h-6 text-[#00D9FF]" />
                  <Heart className="inline w-6 h-6 text-[#FF1B8D] ml-1" />
                </p>
                
                <p>
                  O Kids Club é o primeiro clube de desenvolvimento infantil de Itumbiara/GO, 
                  um espaço dedicado ao crescimento integral das crianças através de atividades 
                  diversificadas que unem educação, movimento, criatividade e lazer.
                </p>
                
                <p>
                  Nossa proposta vai muito além do ensino tradicional. Criamos um ambiente 
                  onde cada criança pode explorar seu potencial, desenvolver habilidades motoras, 
                  sociais e emocionais, sempre respeitando seu ritmo individual e promovendo 
                  experiências significativas que marcam para a vida toda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nossas Modalidades - Abordagem Textual */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-[#FFF5F7] to-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#FFB84D]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#B4E800]/10 to-transparent rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="inline-block text-[#A020F0] uppercase tracking-wider text-sm font-semibold mb-3 bg-[#A020F0]/10 px-4 py-2 rounded-full">
              Nossas Atividades
            </span>
            <h2 className="text-4xl md:text-5xl leading-tight mb-6">
              Um universo completo de{' '}
              <span className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] bg-clip-text text-transparent">
                possibilidades
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Oferecemos uma variedade de modalidades cuidadosamente desenvolvidas para 
              proporcionar um desenvolvimento completo e equilibrado das crianças.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {activities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: activity.bgColor }}
                  >
                    <Icon
                      size={32}
                      style={{ color: activity.color }}
                      strokeWidth={2}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    {activity.subtitle ? (
                      <>
                        <h3 className="text-xl font-normal text-[#101828] leading-7">
                          {activity.name}
                        </h3>
                        <p className="text-sm font-normal text-[#6a7282] leading-5">
                          {activity.subtitle}
                        </p>
                      </>
                    ) : (
                      <h3 className="text-xl font-normal text-[#101828] leading-7">
                        {activity.name}
                      </h3>
                    )}
                  </div>
                </div>
              );
            })}
            
            {/* E muito mais */}
            <div className="flex items-center gap-6 bg-gradient-to-r from-[#FF1B8D]/5 via-[#A020F0]/5 to-[#00D9FF]/5 rounded-2xl p-6 border-2 border-dashed border-[#FF1B8D]/30">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-[#FFB84D]/20 to-[#FF1B8D]/20">
                <Sparkles
                  size={32}
                  className="text-[#FF1B8D]"
                  strokeWidth={2}
                />
              </div>
              <div>
                <h3 className="text-2xl font-semibold bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] bg-clip-text text-transparent">
                  E muito mais...
                </h3>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Todas as nossas atividades são conduzidas por profissionais qualificados e 
              apaixonados pelo desenvolvimento infantil. Trabalhamos com grupos pequenos, 
              garantindo atenção individualizada e respeito ao ritmo de cada criança.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Além das modalidades regulares, o nosso{' '}
              <span className="font-bold text-[#FFB84D]">Clube Recreativo</span> funciona 
              aos sábados e durante os recessos escolares, proporcionando momentos de diversão, 
              socialização e aprendizado em um ambiente seguro e estimulante.
            </p>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores - Mais Textual */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl leading-tight mb-6">
              Nossos{' '}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#B4E800] bg-clip-text text-transparent">
                pilares fundamentais
              </span>
            </h2>
          </div>

          <div className="space-y-12">
            {/* Missão */}
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF1B8D] to-[#A020F0] flex items-center justify-center shadow-lg">
                  <Target className="text-white w-10 h-10" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-4 text-gray-800">Missão</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Proporcionar um espaço rico em experiências que conectem crianças e 
                  famílias através de atividades aquáticas, esportivas e recreativas, 
                  promovendo o desenvolvimento integral com respeito, prazer e segurança. 
                  Nossa missão é criar momentos mágicos que contribuam para a formação de 
                  indivíduos confiantes, saudáveis e felizes.
                </p>
              </div>
            </div>

            {/* Visão */}
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#B4E800] flex items-center justify-center shadow-lg">
                  <Eye className="text-white w-10 h-10" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-4 text-gray-800">Visão</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Ser reconhecido como o principal centro de desenvolvimento infantil de 
                  Itumbiara e região, referência em metodologias inovadoras que integram 
                  atividades aquáticas, esportivas e recreativas. Queremos expandir nosso 
                   impacto, tocando a vida de cada vez mais famílias e crianças, tornando-nos 
                   um modelo de excelência em experiências infantis transformadoras.
                </p>
              </div>
            </div>

            {/* Valores */}
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FFB84D] to-[#FF1B8D] flex items-center justify-center shadow-lg">
                  <Heart className="text-white w-10 h-10" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-4 text-gray-800">Valores</h3>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    <span className="font-bold text-[#FF1B8D]">Respeito:</span> Valorizamos 
                    cada criança em sua individualidade, respeitando seu ritmo e suas 
                    necessidades únicas.
                  </p>
                  <p>
                    <span className="font-bold text-[#00D9FF]">Prazer e Alegria:</span>
                    {' '}Acreditamos que o aprendizado acontece de forma mais significativa 
                    quando é prazeroso e divertido.
                  </p>
                  <p>
                    <span className="font-bold text-[#FFB84D]">Segurança:</span> Priorizamos 
                    a segurança física e emocional de todas as crianças em todas as nossas 
                    atividades.
                  </p>
                  <p>
                    <span className="font-bold text-[#B4E800]">Desenvolvimento Integral:</span> 
                    {' '}Focamos no crescimento completo da criança: físico, emocional, social 
                    e cognitivo.
                  </p>
                  <p>
                    <span className="font-bold text-[#A020F0]">Conexão Familiar:</span> 
                    {' '}Valorizamos a parceria com as famílias, reconhecendo seu papel 
                    fundamental no desenvolvimento das crianças.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nosso Compromisso */}
      <section className="py-24 bg-gradient-to-br from-[#F0F9FF] via-white to-[#FFF5F7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl leading-tight mb-6">
              Nosso{' '}
              <span className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] bg-clip-text text-transparent">
                compromisso
              </span>
            </h2>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                No Kids Club, cada detalhe é pensado para criar um ambiente onde as crianças 
                se sintam acolhidas, valorizadas e estimuladas a explorar todo o seu potencial. 
                Nossas instalações são projetadas com segurança e conforto, e nossos profissionais 
                são constantemente capacitados para oferecer o melhor.
              </p>
              
              <p>
                Mantemos grupos reduzidos em todas as atividades para garantir atenção 
                individualizada e acompanhamento próximo do desenvolvimento de cada criança. 
                Trabalhamos em parceria com as famílias, mantendo comunicação transparente e 
                constante sobre o progresso e as conquistas de cada aluno.
              </p>
              
              <p>
                Acreditamos que as experiências vividas na infância moldam quem seremos no 
                futuro. Por isso, nos dedicamos a criar memórias positivas, desenvolver 
                autoconfiança e promover o amor pela atividade física e pelo aprendizado. 
                Cada aula, cada brincadeira, cada conquista é celebrada e valorizada.
              </p>
              
              <div className="flex items-center gap-4 bg-gradient-to-r from-[#00D9FF]/10 to-[#B4E800]/10 p-6 rounded-2xl mt-8 border-l-4 border-[#00D9FF]">
                <Waves className="w-12 h-12 text-[#00D9FF] flex-shrink-0" />
                <p className="text-xl font-semibold text-gray-800 italic">
                  "Nosso maior orgulho é ver o sorriso no rosto de cada criança e a 
                  confiança que desenvolvem a cada dia conosco."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Citação Inspiradora */}
      <section className="py-20 bg-gradient-to-br from-[#FFF5F7] via-white to-[#F0F9FF] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-[#FF1B8D]/10 to-transparent rounded-full blur-3xl"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="mb-8">
            <div className="inline-block">
              <Droplets className="w-16 h-16 text-[#00D9FF] mb-4 mx-auto" />
            </div>
          </div>
          <blockquote className="text-3xl md:text-4xl lg:text-5xl leading-relaxed mb-8 italic text-gray-800">
            <span className="text-[#FF1B8D] text-6xl">"</span>
            Nascido do sentimento de oferecer às pessoas um lugar rico em experiências aquáticas mágicas!
            <span className="text-[#00D9FF] text-6xl">"</span>
          </blockquote>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00D9FF]"></div>
            <Droplets className="w-5 h-5 text-[#00D9FF]" />
            <span className="text-lg font-medium">1º Clube de Desenvolvimento Aquático de Itumbiara/GO</span>
            <Droplets className="w-5 h-5 text-[#00D9FF]" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00D9FF]"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}