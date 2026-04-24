import { Check, Star, Gift, CreditCard, Sparkles, Zap, Crown } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Badge } from '../ui/badge';

export function PlansSection() {
  const plans = [
    {
      name: 'Descobridor',
      price: 'R$ 299',
      period: '/mês',
      description: 'Ideal para começar a jornada de aprendizado',
      color: '#5DD9E8',
      gradientFrom: '#5DD9E8',
      gradientTo: '#A8E063',
      icon: Sparkles,
      popular: false,
      features: [
        '2 aulas por semana',
        'Acesso à plataforma digital',
        'Acompanhamento pedagógico',
        'Relatórios mensais',
        'Gamificação básica',
      ],
    },
    {
      name: 'Explorador',
      price: 'R$ 499',
      period: '/mês',
      description: 'O plano mais popular entre nossos alunos',
      color: '#FFB84D',
      gradientFrom: '#FFB84D',
      gradientTo: '#FF3B7F',
      icon: Zap,
      popular: true,
      features: [
        '3 aulas por semana',
        'Acesso à plataforma digital',
        'Acompanhamento pedagógico individual',
        'Relatórios semanais',
        'Gamificação completa',
        'Atividades extras',
        'Suporte prioritário',
      ],
    },
    {
      name: 'Campeão',
      price: 'R$ 699',
      period: '/mês',
      description: 'Para quem busca excelência e resultados',
      color: '#FF3B7F',
      gradientFrom: '#A020F0',
      gradientTo: '#FF1B8D',
      icon: Crown,
      popular: false,
      features: [
        '5 aulas por semana',
        'Acesso à plataforma digital',
        'Acompanhamento pedagógico VIP',
        'Relatórios diários',
        'Gamificação + Competições',
        'Atividades extras ilimitadas',
        'Suporte 24/7',
        'Material didático premium',
        'Certificados especiais',
      ],
    },
  ];

  const scrollToSchedule = () => {
    const element = document.getElementById('schedule');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="plans" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#B565D8] uppercase tracking-wider text-sm mb-2 block">
            Nossos Planos
          </span>
          <h2 className="text-4xl md:text-5xl mb-4">
            Escolha o plano{' '}
            <span className="bg-gradient-to-r from-[#FFB84D] to-[#FF3B7F] bg-clip-text text-transparent">
              perfeito
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos opções flexíveis para atender às necessidades de cada família
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch pt-6">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <div key={index} className="relative group flex">
                {/* Futuristic glow effect */}
                <div
                  className="absolute -inset-1 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition-all duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                  }}
                ></div>

                <Card
                  className={`relative border-none shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-500 bg-white/95 backdrop-blur-lg w-full flex flex-col ${
                    plan.popular ? 'md:scale-105 z-10' : 'hover:scale-105'
                  }`}
                >
                  {/* Animated background gradient */}
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{
                      background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                    }}
                  ></div>

                  {/* Top accent line */}
                  <div
                    className="h-1 rounded-t-lg"
                    style={{
                      background: `linear-gradient(90deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                    }}
                  ></div>

                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                      <Badge
                        className="bg-gradient-to-r from-[#FFB84D] to-[#FF3B7F] text-white px-5 py-1.5 text-sm shadow-lg"
                      >
                        <Star size={14} className="mr-1 inline" />
                        Mais Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-4 pt-8 relative z-10">
                    {/* Icon with gradient background */}
                    <div className="relative mx-auto mb-6 w-20 h-20">
                      <div
                        className="absolute inset-0 rounded-2xl blur-md opacity-50"
                        style={{
                          background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                        }}
                      ></div>
                      <div
                        className="relative w-full h-full rounded-2xl flex items-center justify-center text-white shadow-xl transform group-hover:rotate-6 transition-transform duration-500"
                        style={{
                          background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                        }}
                      >
                        <IconComponent size={36} strokeWidth={2} />
                      </div>
                    </div>

                    <h3
                      className="text-3xl mb-2 bg-clip-text text-transparent"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                      }}
                    >
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-6 px-4 min-h-[40px]">
                      {plan.description}
                    </p>

                    {/* Price with emphasis */}
                    <div className="mb-2">
                      <div className="inline-block relative">
                        <span className="text-5xl">{plan.price}</span>
                        <span className="text-gray-500 text-lg ml-1">
                          {plan.period}
                        </span>
                        <div
                          className="absolute -bottom-2 left-0 right-0 h-1 rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="flex flex-col flex-1 relative z-10 px-6 pb-8">
                    {/* Features list with custom styling */}
                    <ul className="space-y-3.5 mb-8 flex-1">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 group/item">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm"
                            style={{
                              background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                            }}
                          >
                            <Check size={14} className="text-white" strokeWidth={3} />
                          </div>
                          <span className="text-gray-700 text-sm leading-relaxed group-hover/item:text-gray-900 transition-colors">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button with gradient */}
                    <div className="relative group/btn mt-auto">
                      <div
                        className="absolute -inset-0.5 rounded-xl blur opacity-40 group-hover/btn:opacity-70 transition-all duration-300"
                        style={{
                          background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                        }}
                      ></div>
                      <Button
                        onClick={scrollToSchedule}
                        className="relative w-full text-white text-base py-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] border-0"
                        style={{
                          background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                        }}
                      >
                        <span className="flex items-center justify-center gap-2">
                          Agendar Aula Experimental
                          <Sparkles size={16} />
                        </span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 flex items-center justify-center gap-4 flex-wrap">
            <span className="flex items-center gap-2">
              <Gift size={20} className="text-[#FF3B7F]" />
              Primeira semana grátis para novos alunos!
            </span>
            <span>|</span>
            <span className="flex items-center gap-2">
              <CreditCard size={20} className="text-[#5DD9E8]" />
              Aceitamos cartão, PIX e boleto
            </span>
          </p>
        </div>

        {/* CTA Card - Não sabe qual plano escolher? */}
        <div className="mt-12 bg-gradient-to-r from-[#FF1B8D]/10 via-[#A020F0]/10 to-[#00D9FF]/10 rounded-2xl p-8 text-center">
          <h3 className="text-2xl mb-4 text-gray-900">
            Não sabe qual plano escolher?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Agende uma visita e nossa equipe irá ajudar você a escolher o melhor plano para o perfil e objetivos do seu filho
          </p>
          <Button
            onClick={scrollToSchedule}
            className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] hover:from-[#A020F0] hover:to-[#FF1B8D] text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Agendar Visita Gratuita
          </Button>
        </div>
      </div>
    </section>
  );
}