import { Award, Shield, Trophy, CheckCircle } from 'lucide-react';

const partners = [
  {
    name: 'CBDA',
    description: 'Confederação Brasileira de Desportos Aquáticos',
    icon: Trophy,
    color: '#FF1B8D',
  },
  {
    name: 'CBJ',
    description: 'Confederação Brasileira de Judô',
    icon: Award,
    color: '#00D9FF',
  },
  {
    name: 'Cambridge',
    description: 'Cambridge English Qualifications',
    icon: CheckCircle,
    color: '#FFB84D',
  },
  {
    name: 'ISO 9001',
    description: 'Certificação de Qualidade',
    icon: Shield,
    color: '#B4E800',
  },
];

const certifications = [
  'Professores certificados e especializados',
  'Ambiente 100% seguro e monitorado',
  'Metodologia aprovada internacionalmente',
  'Instalações com padrão olímpico',
];

export function PartnersSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#FF1B8D]/5 via-[#A020F0]/5 to-[#00D9FF]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] bg-clip-text text-transparent">
            Parceiros e Certificações
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Reconhecimento e qualidade garantidos pelas principais entidades do setor
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Gradient Border Effect */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                  style={{ background: `linear-gradient(135deg, ${partner.color}40, ${partner.color}20)` }}
                ></div>

                {/* Content */}
                <div className="relative z-10">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: `${partner.color}20` }}
                  >
                    <Icon size={32} style={{ color: partner.color }} />
                  </div>
                  <h3
                    className="text-xl mb-2 text-center"
                    style={{ color: partner.color }}
                  >
                    {partner.name}
                  </h3>
                  <p className="text-sm text-gray-600 text-center leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-[#FF1B8D]/10 to-[#A020F0]/10 px-8 py-4 rounded-full">
            <Shield size={24} className="text-[#FF1B8D]" />
            <span className="text-gray-700">
              Mais de <strong className="text-[#FF1B8D]">15 anos</strong> de excelência e confiança
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}