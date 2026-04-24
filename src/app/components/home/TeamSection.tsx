import { Instagram, Award, GraduationCap } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

const team = [
  {
    id: 1,
    name: 'Prof. Carlos Eduardo',
    role: 'Diretor Técnico de Natação',
    specialization: 'CREF 123456 - Especialista em Natação Infantil',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    instagram: '@prof.carloseduardo',
    achievements: ['10 anos de experiência', 'Ex-atleta profissional', 'Formação em Educação Física'],
    color: '#FF1B8D',
  },
  {
    id: 2,
    name: 'Profa. Ana Paula',
    role: 'Coordenadora Pedagógica',
    specialization: 'Mestre em Pedagogia do Esporte',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    instagram: '@profa.anapaula',
    achievements: ['15 anos de experiência', 'Especialista em desenvolvimento infantil', 'Certificação internacional'],
    color: '#00D9FF',
  },
  {
    id: 3,
    name: 'Prof. Ricardo Mendes',
    role: 'Instrutor de Judô',
    specialization: 'Faixa Preta 3º Dan - CBJ',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=400&fit=crop',
    instagram: '@prof.ricardojudo',
    achievements: ['Campeão brasileiro', '8 anos de docência', 'Formado em Artes Marciais'],
    color: '#FFB84D',
  },
  {
    id: 4,
    name: 'Profa. Marina Costa',
    role: 'Professora de Inglês',
    specialization: 'Cambridge CELTA Certified',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    instagram: '@teacher.marina',
    achievements: ['Morou 5 anos nos EUA', 'Certificação internacional', 'Metodologia imersiva'],
    color: '#B4E800',
  },
];

export function TeamSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] mb-6 shadow-lg">
            <GraduationCap className="text-white" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] bg-clip-text text-transparent">
            Nossa Equipe
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Profissionais qualificados e apaixonados pelo desenvolvimento das crianças
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <Card
              key={member.id}
              className="group border-none shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
            >
              <CardContent className="p-0">
                {/* Avatar */}
                <div className="relative overflow-hidden">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                  ></div>
                  
                  {/* Instagram Badge */}
                  <a
                    href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors duration-300"
                  >
                    <Instagram size={20} className="text-white" />
                  </a>

                  {/* Name Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl text-white mb-1">{member.name}</h3>
                    <p className="text-sm text-white/90">{member.instagram}</p>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div
                    className="inline-block px-3 py-1 rounded-full text-xs mb-4"
                    style={{ backgroundColor: `${member.color}20`, color: member.color }}
                  >
                    {member.role}
                  </div>

                  <p className="text-sm text-gray-600 mb-4 flex items-start gap-2">
                    <Award size={16} className="flex-shrink-0 mt-0.5" style={{ color: member.color }} />
                    <span>{member.specialization}</span>
                  </p>

                  {/* Achievements */}
                  <div className="space-y-2">
                    {member.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                          style={{ backgroundColor: member.color }}
                        ></div>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 mb-6">
            Todos os nossos profissionais são certificados e possuem vasta experiência
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FF1B8D]/10 to-[#A020F0]/10 rounded-full">
              <Award size={20} className="text-[#FF1B8D]" />
              <span className="text-gray-700">100% Certificados</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00D9FF]/10 to-[#B4E800]/10 rounded-full">
              <GraduationCap size={20} className="text-[#00D9FF]" />
              <span className="text-gray-700">Formação Continuada</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
