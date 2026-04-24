import { Brain, Target, Trophy, Zap, Heart, Lightbulb, Users, Rocket, Baby, Waves, Droplets, Fish, Activity, Award, TrendingUp, Flame } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Footer } from './home/Footer';

interface MethodologyPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function MethodologyPage({ onBack, onNavigate }: MethodologyPageProps) {
  const principles = [
    {
      icon: Brain,
      title: 'Aprendizagem Ativa',
      description: 'Crianças aprendem fazendo, experimentando e descobrindo por si mesmas',
      color: '#FF1B8D',
    },
    {
      icon: Target,
      title: 'Personalização',
      description: 'Cada criança tem seu ritmo e recebe acompanhamento individualizado',
      color: '#00D9FF',
    },
    {
      icon: Trophy,
      title: 'Gamificação',
      description: 'Transformamos o aprendizado em uma jornada divertida e recompensadora',
      color: '#FFB84D',
    },
    {
      icon: Zap,
      title: 'STEAM',
      description: 'Integramos Ciência, Tecnologia, Engenharia, Artes e Matemática',
      color: '#B4E800',
    },
  ];

  const methodology = [
    {
      phase: '1',
      title: 'Despertar a Curiosidade',
      description: 'Apresentamos desafios e problemas reais que estimulam o interesse natural das crianças',
      icon: Lightbulb,
      color: '#FF1B8D',
    },
    {
      phase: '2',
      title: 'Exploração Guiada',
      description: 'As crianças investigam, experimentam e descobrem soluções com o suporte dos educadores',
      icon: Users,
      color: '#00D9FF',
    },
    {
      phase: '3',
      title: 'Aplicação Prática',
      description: 'Colocam o conhecimento em prática através de projetos, jogos e atividades',
      icon: Rocket,
      color: '#FFB84D',
    },
    {
      phase: '4',
      title: 'Reflexão e Evolução',
      description: 'Avaliamos o aprendizado, celebramos conquistas e planejamos novos desafios',
      icon: Trophy,
      color: '#B4E800',
    },
  ];

  const differentials = [
    {
      title: 'Turmas Reduzidas',
      description: 'Máximo de 12 alunos por turma para garantir atenção individualizada',
      stat: '12',
      color: '#FF1B8D',
    },
    {
      title: 'Tecnologia Integrada',
      description: 'Plataforma digital gamificada complementa as aulas presenciais',
      stat: '100%',
      color: '#00D9FF',
    },
    {
      title: 'Acompanhamento',
      description: 'Relatórios semanais detalhados sobre o progresso de cada criança',
      stat: '7',
      color: '#FFB84D',
    },
    {
      title: 'Professores Qualificados',
      description: 'Equipe 100% pós-graduada com formação continuada',
      stat: '25+',
      color: '#B4E800',
    },
  ];

  const swimmingLevels = {
    baby: [
      {
        title: 'BABY I',
        subtitle: 'Estimulação Aquática',
        description: 'Fase das descobertas, as atividades ajudam a acelerar o desenvolvimento dos bebês, através de exercícios de estimulação e fortalecimento com foco nas vivências aquáticas.',
        icon: Baby,
        color: '#FF1B8D',
      },
      {
        title: 'BABY II',
        subtitle: 'Estimulação Aquática',
        description: 'Nesse nível as vivências aquáticas se tornam mais interessantes, porque o bebê começa a ter uma relação mais intensa com a água. E o estímulo começa dar vez a resposta motora voluntária.',
        icon: Droplets,
        color: '#00D9FF',
      },
      {
        title: 'BABY III',
        subtitle: 'Adaptação e Independência Aquática',
        description: 'Nessa fase preparamos o bebê para o próximo nível, dando lhe mais independência nas atividades. Fase de transição: de bebê, para a fase infantil.',
        icon: Waves,
        color: '#FFB84D',
      },
    ],
    kids: [
      {
        title: 'KIDS I - Adaptação',
        subtitle: 'Adaptação e Desenvolvimento',
        description: 'Esse nível é muito importante pois é a base, onde a criança irá aprender a desenvolver as habilidades aquáticas de base, além de noções básicas de segurança aquática. Nesse nível é essencial ensinarmos a criança a gostar da água, de forma lúdica criamos essa familiaridade.',
        icon: Fish,
        color: '#B4E800',
      },
      {
        title: 'KIDS I - Transição Técnica',
        subtitle: 'Independência e Transição Técnica',
        description: 'Após adaptadas e já com habilidades desenvolvidas, preparamos-as para a fase técnica dos nados. A criança adquirirá independência e autonomia com noções de segurança e sobrevivência aquática.',
        icon: Activity,
        color: '#A020F0',
      },
      {
        title: 'KIDS II',
        subtitle: 'Iniciação Esportiva dos Nados',
        description: 'Após ser feita a adaptação e com o domínio das habilidades aquáticas básicas, iniciamos os fundamentos técnicos dos nados iniciais: Crawl e costas (rudimentar). Os alunos aprenderão a movimentação e deslocamento dos nados e seus respectivos fundamentos além de dar continuidade no desenvolvimento das habilidades aquáticas.',
        icon: Waves,
        color: '#FF1B8D',
      },
      {
        title: 'KIDS III',
        subtitle: 'Aperfeiçoamento Técnico',
        description: 'Nesse nível inicia-se um aperfeiçoamento dos nados iniciados e os outros dois nados são introduzidos: Peito e Borboleta. O repertório de exercícios de fortalecimento e combinação coordenativa, fará com que a criança melhore a execução técnica dos nados.',
        icon: Award,
        color: '#00D9FF',
      },
      {
        title: 'KIDS TÉCNICO',
        subtitle: 'Funil Técnico e Condicionamento',
        description: 'Aqui é realizado um afunilamento técnico dos 4 nados bem como todos os fundamentos. E inicia-se um trabalho de resistência aeróbica.',
        icon: TrendingUp,
        color: '#FFB84D',
      },
      {
        title: 'KIDS TRAINING',
        subtitle: 'Condicionamento',
        description: 'Já com as técnicas desenvolvidas, realizamos exercícios de fortalecimento e de resistência aeróbica, a fim de melhorar o condicionamento.',
        icon: Flame,
        color: '#B4E800',
      },
    ],
  };

  const results = [
    { metric: '95%', label: 'Melhoria no Desempenho Acadêmico' },
    { metric: '98%', label: 'Satisfação dos Pais' },
    { metric: '92%', label: 'Aumento no Engajamento' },
    { metric: '100%', label: 'Desenvolvimento Socioemocional' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl mb-4">
            Nossa Metodologia
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Uma abordagem inovadora que transforma o aprendizado em uma jornada de descobertas
          </p>
        </div>
      </div>

      {/* Principles */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-[#FFF5F7] to-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#FFB84D]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#B4E800]/10 to-transparent rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="inline-block text-[#A020F0] uppercase tracking-wider text-sm font-semibold mb-3 bg-[#A020F0]/10 px-4 py-2 rounded-full">
              Nossos Princípios
            </span>
            <h2 className="text-4xl md:text-5xl leading-tight mb-6">
              Fundamentos que guiam nossa{' '}
              <span className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] bg-clip-text text-transparent">
                abordagem educacional
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.title}
                  className="flex items-start gap-5 bg-white rounded-2xl p-6 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: principle.color + '20' }}
                  >
                    <Icon
                      size={32}
                      style={{ color: principle.color }}
                      strokeWidth={2}
                    />
                  </div>
                  <div className="flex flex-col gap-2 pt-2">
                    <h3 className="text-xl font-normal text-[#101828] leading-7">
                      {principle.title}
                    </h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Methodology Steps */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="inline-block text-[#00D9FF] uppercase tracking-wider text-sm font-semibold mb-3 bg-[#00D9FF]/10 px-4 py-2 rounded-full">
              Nossa Metodologia
            </span>
            <h2 className="text-4xl md:text-5xl leading-tight mb-6">
              Nosso processo em{' '}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#B4E800] bg-clip-text text-transparent">
                4 etapas
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Cada fase é cuidadosamente planejada para maximizar o aprendizado e o desenvolvimento
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {methodology.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.phase}
                  className="bg-white rounded-2xl p-8 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.phase}
                    </div>
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: step.color + '20' }}
                    >
                      <Icon size={32} style={{ color: step.color }} strokeWidth={2} />
                    </div>
                  </div>
                  <h3 className="text-2xl font-normal text-[#101828] leading-7 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Swimming Levels - BABY */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="inline-block text-[#FF1B8D] uppercase tracking-wider text-sm font-semibold mb-3 bg-[#FF1B8D]/10 px-4 py-2 rounded-full">
              Metodologia de Natação
            </span>
            <h2 className="text-4xl md:text-5xl leading-tight mb-6">
              Níveis de{' '}
              <span className="bg-gradient-to-r from-[#FF1B8D] to-[#00D9FF] bg-clip-text text-transparent">
                Desenvolvimento
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Conheça os níveis da metodologia Kids Club de natação, do estímulo aquático ao condicionamento avançado
            </p>
          </div>

          {/* Fase Baby */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-1 bg-gradient-to-r from-[#FF1B8D] to-[#FFB84D] rounded-full"></div>
              <h3 className="text-3xl font-normal text-[#101828]">
                Fase Baby
              </h3>
              <div className="flex-1 h-1 bg-gradient-to-r from-[#FFB84D] to-transparent rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {swimmingLevels.baby.map((level) => {
                const Icon = level.icon;
                return (
                  <div
                    key={level.title}
                    className="bg-white rounded-2xl p-6 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                  >
                    <div 
                      className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl"
                      style={{ backgroundColor: level.color }}
                    />
                    <div className="flex items-center gap-4 mb-4 mt-2">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: level.color + '20' }}
                      >
                        <Icon size={28} style={{ color: level.color }} strokeWidth={2} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#101828]">
                          {level.title}
                        </h4>
                        <p className="text-sm" style={{ color: level.color }}>
                          {level.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {level.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fase Kids */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-1 bg-gradient-to-r from-[#B4E800] to-[#00D9FF] rounded-full"></div>
              <h3 className="text-3xl font-normal text-[#101828]">
                Fase Kids
              </h3>
              <div className="flex-1 h-1 bg-gradient-to-r from-[#00D9FF] to-transparent rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {swimmingLevels.kids.map((level) => {
                const Icon = level.icon;
                return (
                  <div
                    key={level.title}
                    className="bg-white rounded-2xl p-6 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                  >
                    <div 
                      className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl"
                      style={{ backgroundColor: level.color }}
                    />
                    <div className="flex items-center gap-4 mb-4 mt-2">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: level.color + '20' }}
                      >
                        <Icon size={28} style={{ color: level.color }} strokeWidth={2} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#101828]">
                          {level.title}
                        </h4>
                        <p className="text-sm" style={{ color: level.color }}>
                          {level.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {level.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-24 bg-gradient-to-br from-[#F0F9FF] via-white to-[#FFF5F7] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#A020F0]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF]/10 to-transparent rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="inline-block text-[#B4E800] uppercase tracking-wider text-sm font-semibold mb-3 bg-[#B4E800]/10 px-4 py-2 rounded-full">
              Nossos Resultados
            </span>
            <h2 className="text-4xl md:text-5xl leading-tight mb-6">
              Resultados{' '}
              <span className="bg-gradient-to-r from-[#B4E800] to-[#00D9FF] bg-clip-text text-transparent">
                comprovados
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Dados baseados em mais de 500 alunos que fazem parte da nossa família
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((result, idx) => {
              const colors = ['#FF1B8D', '#00D9FF', '#FFB84D', '#B4E800'];
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-8 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center relative overflow-hidden"
                >
                  <div 
                    className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl"
                    style={{ backgroundColor: colors[idx] }}
                  />
                  <div 
                    className="text-7xl font-bold mb-4 mt-2"
                    style={{ color: colors[idx] }}
                  >
                    {result.metric}
                  </div>
                  <div className="text-base text-gray-700 leading-relaxed">
                    {result.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#FFF5F7] via-white to-[#F0F9FF] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-[#FF1B8D]/10 to-transparent rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="mb-8">
            <div className="inline-block">
              <Heart className="w-16 h-16 text-[#FF1B8D] mb-4 mx-auto" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl leading-tight mb-6">
            Pronto para transformar o{' '}
            <span className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] bg-clip-text text-transparent">
              futuro do seu filho?
            </span>
          </h2>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
            Agende uma aula experimental gratuita e conheça nossa metodologia na prática
          </p>
          <Button
            onClick={onBack}
            className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] text-white text-lg px-8 py-6 hover:shadow-xl"
          >
            Agendar Aula Experimental
          </Button>
        </div>
      </section>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}