import { Mail, Linkedin, Award, Star, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Footer } from './home/Footer';

interface TeamPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  email: string;
  linkedin?: string;
  image: string;
  color: string;
  quote: string;
}

export function TeamPage({ onBack, onNavigate }: TeamPageProps) {
  const team: TeamMember[] = [
    {
      id: '1',
      name: 'Ana Carolina Santos',
      role: 'Diretora Pedagógica',
      bio: 'Pedagoga com 15 anos de experiência em educação infantil e mestrado em Tecnologia Educacional.',
      specialties: ['Pedagogia', 'STEAM', 'Gestão Educacional'],
      email: 'ana.santos@kidsclub.com',
      linkedin: 'anacarolina',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      color: '#FF1B8D',
      quote: 'Acredito que cada criança tem seu próprio ritmo e potencial único.'
    },
    {
      id: '2',
      name: 'Roberto Oliveira',
      role: 'Professor de Matemática',
      bio: 'Matemático apaixonado por tornar os números divertidos e acessíveis para todas as crianças.',
      specialties: ['Matemática', 'Raciocínio Lógico', 'Gamificação'],
      email: 'roberto.oliveira@kidsclub.com',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      color: '#00D9FF',
      quote: 'Matemática não é apenas números, é resolver problemas da vida real!'
    },
    {
      id: '3',
      name: 'Mariana Costa',
      role: 'Professora de Ciências',
      bio: 'Bióloga e educadora, especialista em metodologias ativas e aprendizagem baseada em projetos.',
      specialties: ['Ciências', 'Biologia', 'Experimentos'],
      email: 'mariana.costa@kidsclub.com',
      linkedin: 'marianacosta',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      color: '#B4E800',
      quote: 'A curiosidade é o primeiro passo para grandes descobertas.'
    },
    {
      id: '4',
      name: 'Felipe Almeida',
      role: 'Professor de Tecnologia',
      bio: 'Engenheiro de Software dedicado a ensinar programação e robótica de forma lúdica.',
      specialties: ['Programação', 'Robótica', 'Design Thinking'],
      email: 'felipe.almeida@kidsclub.com',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      color: '#A020F0',
      quote: 'O futuro pertence aos que sabem criar com tecnologia.'
    },
    {
      id: '5',
      name: 'Juliana Ferreira',
      role: 'Professora de Artes',
      bio: 'Artista plástica e arte-educadora, acredita no poder transformador da criatividade.',
      specialties: ['Artes Plásticas', 'Música', 'Expressão Criativa'],
      email: 'juliana.ferreira@kidsclub.com',
      linkedin: 'julianaferreira',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
      color: '#FFB84D',
      quote: 'Arte é a linguagem universal da criança.'
    },
    {
      id: '6',
      name: 'Carlos Mendes',
      role: 'Professor de Educação Física',
      bio: 'Educador físico especializado em psicomotricidade e desenvolvimento infantil.',
      specialties: ['Educação Física', 'Psicomotricidade', 'Jogos'],
      email: 'carlos.mendes@kidsclub.com',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      color: '#FF1B8D',
      quote: 'Um corpo ativo desenvolve uma mente saudável.'
    },
    {
      id: '7',
      name: 'Patricia Lima',
      role: 'Psicopedagoga',
      bio: 'Psicopedagoga dedicada ao acompanhamento individualizado e inclusão.',
      specialties: ['Psicopedagogia', 'Inclusão', 'Desenvolvimento'],
      email: 'patricia.lima@kidsclub.com',
      linkedin: 'patricialima',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      color: '#00D9FF',
      quote: 'Cada criança aprende de um jeito especial.'
    },
    {
      id: '8',
      name: 'Lucas Rodrigues',
      role: 'Professor de Inglês',
      bio: 'Professor bilíngue com certificação internacional e experiência em imersão linguística.',
      specialties: ['Inglês', 'Conversação', 'Cultura Global'],
      email: 'lucas.rodrigues@kidsclub.com',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      color: '#B4E800',
      quote: 'Learning a new language opens new worlds!'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl mb-4">
            Nossa Equipe
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Conheça os profissionais apaixonados que fazem a diferença na vida das crianças
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] bg-clip-text text-transparent mb-2">
                25+
              </div>
              <div className="text-gray-600">Profissionais</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#B4E800] bg-clip-text text-transparent mb-2">
                150+
              </div>
              <div className="text-gray-600">Anos de Experiência</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-[#FFB84D] to-[#FF1B8D] bg-clip-text text-transparent mb-2">
                100%
              </div>
              <div className="text-gray-600">Pós-Graduados</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-[#B4E800] to-[#00D9FF] bg-clip-text text-transparent mb-2">
                98%
              </div>
              <div className="text-gray-600">Satisfação</div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <Card
              key={member.id}
              className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3"
                  style={{ backgroundColor: member.color + 'E6' }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white"
                    onClick={() => window.location.href = `mailto:${member.email}`}
                  >
                    <Mail size={20} />
                  </Button>
                  {member.linkedin && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white"
                    >
                      <Linkedin size={20} />
                    </Button>
                  )}
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-sm" style={{ color: member.color }}>
                      {member.role}
                    </p>
                  </div>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: member.color + '20' }}
                  >
                    <Award size={20} style={{ color: member.color }} />
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {member.bio}
                </p>

                <div className="mb-4 flex flex-wrap gap-2">
                  {member.specialties.map((specialty, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="text-xs"
                      style={{
                        backgroundColor: member.color + '15',
                        color: member.color,
                      }}
                    >
                      {specialty}
                    </Badge>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-start gap-2 text-sm text-gray-600 italic">
                    <Heart size={16} className="flex-shrink-0 mt-0.5" style={{ color: member.color }} />
                    <span className="line-clamp-2">"{member.quote}"</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Join Team CTA */}
        <Card className="mt-16 bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] text-white border-none">
          <CardContent className="p-12 text-center">
            <Star size={48} className="mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Quer fazer parte do nosso time?</h2>
            <p className="text-xl text-white/90 mb-6 max-w-2xl mx-auto">
              Estamos sempre em busca de educadores apaixonados e talentosos
            </p>
            <Button
              className="bg-white text-[#A020F0] hover:bg-gray-100 text-lg px-8 py-6"
            >
              Ver Vagas Disponíveis
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}