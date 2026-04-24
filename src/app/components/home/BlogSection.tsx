import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image: string;
  color: string;
  readTime: string;
  content: {
    intro: string;
    sections: {
      title: string;
      paragraphs: string[];
      image?: string;
    }[];
    conclusion: string;
  };
  gallery?: string[];
}

interface BlogSectionProps {
  onPostClick: (post: BlogPost) => void;
  onViewAll?: () => void;
}

export function getAllBlogPosts(): BlogPost[] {
  return [
    {
      id: '1',
      title: '5 Dicas para Motivar seu Filho nos Estudos',
      excerpt: 'Descubra estratégias comprovadas para incentivar o aprendizado das crianças de forma natural e divertida.',
      author: 'Dra. Ana Silva',
      date: '15 de Dezembro, 2025',
      category: 'Educação',
      image: 'https://images.unsplash.com/photo-1556863402-b5d84ed0b6d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGtpZHMlMjBzY2hvb2x8ZW58MXx8fHwxNzY3NjkwMTcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#FF1B8D',
      readTime: '5 min',
      content: {
        intro: 'Motivar as crianças para os estudos é um dos maiores desafios que pais e educadores enfrentam. A boa notícia é que existem estratégias comprovadas que podem transformar o aprendizado em uma experiência prazerosa e significativa.',
        sections: [
          {
            title: '1. Crie uma Rotina de Estudos Consistente',
            paragraphs: [
              'Estabelecer horários fixos para o estudo ajuda a criar um hábito natural. As crianças funcionam melhor com rotinas previsíveis que lhes dão segurança.',
              'Escolha sempre o mesmo horário e local para os estudos. Isso condiciona o cérebro a entrar no "modo aprendizado" automaticamente.',
            ],
            image: 'https://images.unsplash.com/photo-1761604478724-13fe879468cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc3Jvb20lMjBhY3Rpdml0eSUyMGNoaWxkcmVufGVufDF8fHx8MTc2NzcyOTQwMnww&ixlib=rb-4.1.0&q=80&w=1080',
          },
          {
            title: '2. Transforme o Aprendizado em Jogo',
            paragraphs: [
              'A gamificação é uma ferramenta poderosa. Crie desafios, estabeleça metas e recompensas, e transforme cada conquista em uma celebração.',
              'Use aplicativos educativos, jogos de tabuleiro educacionais e atividades lúdicas que tornam o conteúdo mais divertido e memorável.',
            ],
          },
          {
            title: '3. Celebre Pequenas Conquistas',
            paragraphs: [
              'Não espere apenas pelas grandes vitórias. Cada tarefa concluída, cada conceito compreendido merece reconhecimento.',
              'O reforço positivo é muito mais eficaz do que a cobrança excessiva. Crianças que se sentem valorizadas tendem a se esforçar mais.',
            ],
            image: 'https://images.unsplash.com/photo-1758598737498-03850be1ad89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwbGVhcm5pbmclMjB0b2dldGhlcnxlbnwxfHx8fDE3Njc2Njg1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
          },
          {
            title: '4. Conecte o Aprendizado com Interesses Pessoais',
            paragraphs: [
              'Descubra o que seu filho ama e use isso como ponte para o aprendizado. Se gosta de dinossauros, use-os para ensinar matemática e ciências.',
              'Quando o conteúdo se conecta com os interesses da criança, o aprendizado se torna natural e prazeroso.',
            ],
          },
          {
            title: '5. Seja um Modelo de Curiosidade',
            paragraphs: [
              'As crianças aprendem pelo exemplo. Mostre entusiasmo por aprender coisas novas, leia na frente delas, faça perguntas sobre o mundo.',
              'Compartilhe suas próprias experiências de aprendizado e mostre que estudar é uma jornada contínua e emocionante.',
            ],
          },
        ],
        conclusion: 'Lembre-se: cada criança é única e o que funciona para uma pode não funcionar para outra. Experimente diferentes estratégias e observe o que ressoa melhor com seu filho. O mais importante é manter o aprendizado como uma experiência positiva e enriquecedora.',
      },
      gallery: [
        'https://images.unsplash.com/photo-1760267973986-5370a55550f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHN0dWR5aW5nJTIwYm9va3N8ZW58MXx8fHwxNzY3NzI2Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1759456629213-3db5a7bb53ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwc3R1ZGVudCUyMGludGVyYWN0aW9ufGVufDF8fHx8MTc2NzcwNzM0MHww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1565373086464-c8af0d586c0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGNoaWxkcmVuJTIwc2Nob29sfGVufDF8fHx8MTc2NzY3NTA3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1759678444821-565ff103465c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwZWR1Y2F0aW9uYWwlMjBnYW1lc3xlbnwxfHx8fDE3Njc3Mjk0MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1556863402-b5d84ed0b6d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGtpZHMlMjBzY2hvb2x8ZW58MXx8fHwxNzY3NjkwMTcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
    {
      id: '2',
      title: 'Gamificação na Educação: Por que Funciona?',
      excerpt: 'Entenda como a gamificação transforma o aprendizado e mantém as crianças engajadas e motivadas.',
      author: 'Prof. Carlos Santos',
      date: '10 de Dezembro, 2025',
      category: 'Tecnologia',
      image: 'https://images.unsplash.com/photo-1589184554780-83b3ffb9d415?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZCUyMGFjaGlldmVtZW50JTIwdHJvcGh5fGVufDF8fHx8MTc2NzcyMzgwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#00D9FF',
      readTime: '7 min',
      content: {
        intro: 'A gamificação tem revolucionado a forma como ensinamos e aprendemos. Ao incorporar elementos de jogos no processo educacional, conseguimos engajar os alunos de maneiras antes inimagináveis.',
        sections: [
          {
            title: 'O Que é Gamificação?',
            paragraphs: [
              'Gamificação é o uso de mecânicas, dinâmicas e elementos de jogos em contextos não relacionados a jogos. Na educação, isso significa transformar o aprendizado em uma experiência mais interativa e recompensadora.',
              'Não se trata de transformar tudo em um jogo, mas de usar os princípios que tornam os jogos tão envolventes para melhorar o engajamento educacional.',
            ],
          },
          {
            title: 'Por Que Funciona Tão Bem?',
            paragraphs: [
              'Os jogos ativam o sistema de recompensa do cérebro, liberando dopamina quando alcançamos objetivos. Isso cria uma associação positiva com o aprendizado.',
              'Elementos como pontos, níveis e conquistas dão feedback imediato, permitindo que os alunos vejam seu progresso de forma tangível.',
            ],
          },
          {
            title: 'Benefícios Comprovados',
            paragraphs: [
              'Estudos mostram que a gamificação pode aumentar o engajamento em até 60% e melhorar a retenção de conhecimento em 40%.',
              'Além disso, desenvolve habilidades importantes como pensamento crítico, resolução de problemas e persistência diante de desafios.',
            ],
          },
          {
            title: 'Como Implementar na Prática',
            paragraphs: [
              'Comece definindo objetivos claros e crie um sistema de progressão que permita aos alunos visualizar seu avanço.',
              'Use badges, medalhas e certificados para reconhecer conquistas. Crie desafios colaborativos que incentivem o trabalho em equipe.',
            ],
          },
        ],
        conclusion: 'A gamificação não é apenas uma tendência passageira - é uma abordagem fundamentada em neurociência e psicologia que transforma o aprendizado em uma jornada emocionante. Quando implementada corretamente, pode ser uma ferramenta poderosa para o desenvolvimento educacional.',
      },
    },
    {
      id: '3',
      title: 'Desenvolvimento Socioemocional na Infância',
      excerpt: 'A importância das habilidades socioemocionais para o sucesso acadêmico e pessoal das crianças.',
      author: 'Psic. Marina Costa',
      date: '5 de Dezembro, 2025',
      category: 'Desenvolvimento',
      image: 'https://images.unsplash.com/photo-1674049406486-4b1f6e1845fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHRlYWNoZXIlMjBhY3Rpdml0eXxlbnwxfHx8fDE3Njc3MjM4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#FFB84D',
      readTime: '6 min',
      content: {
        intro: 'O desenvolvimento socioemocional é tão importante quanto o acadêmico para o sucesso futuro das crianças. Habilidades como empatia, autorregulação e consciência social são fundamentais para uma vida plena e bem-sucedida.',
        sections: [
          {
            title: 'O Que São Habilidades Socioemocionais?',
            paragraphs: [
              'São competências que nos permitem compreender e gerenciar emoções, estabelecer relacionamentos saudáveis, tomar decisões responsáveis e demonstrar empatia.',
              'Incluem autoconsciência, autocontrole, consciência social, habilidades de relacionamento e tomada de decisão responsável.',
            ],
          },
          {
            title: 'Por Que São Tão Importantes?',
            paragraphs: [
              'Pesquisas mostram que crianças com habilidades socioemocionais bem desenvolvidas têm melhor desempenho acadêmico, relacionamentos mais saudáveis e maior bem-estar mental.',
              'Essas competências são preditoras de sucesso na vida adulta, incluindo carreira, relacionamentos e saúde mental.',
            ],
          },
          {
            title: 'Como Desenvolver na Infância',
            paragraphs: [
              'Comece criando um ambiente seguro onde as crianças se sintam confortáveis para expressar emoções. Valide seus sentimentos e ensine estratégias de regulação emocional.',
              'Use situações do cotidiano para ensinar sobre empatia, cooperação e resolução de conflitos. Modele comportamentos positivos.',
            ],
          },
          {
            title: 'O Papel da Escola',
            paragraphs: [
              'Escolas que integram o desenvolvimento socioemocional ao currículo veem melhorias significativas no clima escolar e no desempenho acadêmico.',
              'Programas estruturados de educação socioemocional ensinam habilidades específicas de forma sistemática e intencional.',
            ],
          },
        ],
        conclusion: 'Investir no desenvolvimento socioemocional das crianças é investir em seu futuro completo. Não se trata apenas de prepará-las para testes, mas para a vida. Ao cultivar essas habilidades desde cedo, damos às crianças as ferramentas necessárias para prosperar em todos os aspectos da vida.',
      },
    },
  ];
}

export function BlogSection({ onPostClick, onViewAll }: BlogSectionProps) {
  const posts = getAllBlogPosts();

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#A020F0] uppercase tracking-wider text-sm mb-2 block">
            Blog
          </span>
          <h2 className="text-4xl md:text-5xl mb-4">
            Conteúdos{' '}
            <span className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] bg-clip-text text-transparent">
              Educacionais
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Artigos, dicas e insights sobre educação infantil e desenvolvimento
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {posts.map((post, index) => (
            <Card
              key={index}
              onClick={() => onPostClick(post)}
              className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group cursor-pointer"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge style={{ backgroundColor: post.color }} className="text-white">
                    {post.category}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl mb-3 line-clamp-2 group-hover:text-[#FF1B8D] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  className="group/btn p-0 h-auto hover:bg-transparent"
                  style={{ color: post.color }}
                >
                  Ler mais
                  <ArrowRight
                    size={16}
                    className="ml-2 group-hover/btn:translate-x-1 transition-transform"
                  />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-[#A020F0] text-[#A020F0] hover:bg-[#A020F0] hover:text-white"
            onClick={onViewAll}
          >
            Ver Todos os Artigos
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}