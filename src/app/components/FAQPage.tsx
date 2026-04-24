import { useState } from 'react';
import { ChevronDown, Search, HelpCircle, BookOpen, CreditCard, Calendar, Users, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Footer } from './home/Footer';

interface FAQPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export function FAQPage({ onBack, onNavigate }: FAQPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const categories = [
    { id: 'all', name: 'Todas', icon: HelpCircle, color: '#FF1B8D' },
    { id: 'geral', name: 'Informações Gerais', icon: BookOpen, color: '#00D9FF' },
    { id: 'matricula', name: 'Matrícula', icon: Users, color: '#FFB84D' },
    { id: 'pagamento', name: 'Pagamentos', icon: CreditCard, color: '#B4E800' },
    { id: 'aulas', name: 'Aulas', icon: Calendar, color: '#A020F0' },
    { id: 'metodologia', name: 'Metodologia', icon: Award, color: '#FF1B8D' },
  ];

  const faqItems: FAQItem[] = [
    {
      id: '1',
      category: 'geral',
      question: 'O que é o Kids Club?',
      answer: 'O Kids Club é uma plataforma de educação infantil que combina aprendizado presencial e digital, oferecendo uma metodologia inovadora e gamificada para crianças de 4 a 12 anos.'
    },
    {
      id: '2',
      category: 'geral',
      question: 'Qual a idade recomendada?',
      answer: 'Atendemos crianças de 4 a 12 anos, com turmas separadas por faixa etária e nível de desenvolvimento para garantir o melhor aproveitamento.'
    },
    {
      id: '3',
      category: 'geral',
      question: 'Qual o horário de funcionamento?',
      answer: 'Segunda-feira: 07:00 às 12:00 e 14:00 às 20:00 | Terça-feira: 09:00 às 12:00 e 14:00 às 20:00 | Quarta-feira: 07:00 às 12:00 e 14:00 às 20:00 | Quinta-feira: 07:00 às 12:00 e 14:00 às 20:00 | Sexta-feira: 07:00 às 12:00 e 15:00 às 18:00 | Sábado: 09:00 às 11:00 | Domingo: Fechado'
    },
    {
      id: '4',
      category: 'matricula',
      question: 'Como faço a matrícula?',
      answer: 'Você pode agendar uma aula experimental através do nosso site, conhecer nossa estrutura e metodologia, e depois realizar a matrícula online ou presencialmente.'
    },
    {
      id: '5',
      category: 'matricula',
      question: 'Quais documentos são necessários?',
      answer: 'Para matrícula são necessários: RG e CPF do responsável, certidão de nascimento da criança, comprovante de residência, cartão de vacinação e 1 foto 3x4.'
    },
    {
      id: '6',
      category: 'matricula',
      question: 'Posso fazer a matrícula em qualquer época do ano?',
      answer: 'Sim! Aceitamos matrículas durante todo o ano, sujeito à disponibilidade de vagas nas turmas.'
    },
    {
      id: '7',
      category: 'pagamento',
      question: 'Quais formas de pagamento são aceitas?',
      answer: 'Aceitamos cartão de crédito, PIX, boleto bancário e débito em conta. Para pagamentos anuais, oferecemos descontos especiais.'
    },
    {
      id: '8',
      category: 'pagamento',
      question: 'Existe desconto para irmãos?',
      answer: 'Sim! Oferecemos 15% de desconto na mensalidade do segundo filho e 20% de desconto a partir do terceiro filho.'
    },
    {
      id: '9',
      category: 'pagamento',
      question: 'Qual a política de cancelamento?',
      answer: 'Você pode cancelar a qualquer momento com aviso prévio de 30 dias. Não cobramos multas de cancelamento.'
    },
    {
      id: '10',
      category: 'aulas',
      question: 'Como funcionam as aulas?',
      answer: 'Nossas aulas são interativas e gamificadas, combinando atividades práticas, digitais e físicas. Cada aula dura 60 minutos e segue um plano pedagógico estruturado.'
    },
    {
      id: '11',
      category: 'aulas',
      question: 'Quantos alunos por turma?',
      answer: 'Mantemos turmas reduzidas com no máximo 12 alunos para garantir atenção individualizada e melhor aproveitamento.'
    },
    {
      id: '12',
      category: 'aulas',
      question: 'E se meu filho faltar em uma aula?',
      answer: 'Disponibilizamos gravações das aulas e materiais complementares na plataforma digital para que seu filho possa acompanhar o conteúdo perdido.'
    },
    {
      id: '13',
      category: 'aulas',
      question: 'Posso acompanhar o progresso do meu filho?',
      answer: 'Sim! Na Área do Aluno você tem acesso a relatórios semanais, frequência, notas, conquistas e pode agendar reuniões com os professores.'
    },
    {
      id: '14',
      category: 'metodologia',
      question: 'Qual a metodologia de ensino?',
      answer: 'Utilizamos uma metodologia híbrida baseada em gamificação, aprendizado por projetos e STEAM (Science, Technology, Engineering, Arts, Mathematics).'
    },
    {
      id: '15',
      category: 'metodologia',
      question: 'Como funciona a gamificação?',
      answer: 'Os alunos ganham pontos, badges e recompensas ao completar desafios, melhorar o desempenho e participar ativamente das aulas. Isso torna o aprendizado mais engajante e divertido.'
    },
    {
      id: '16',
      category: 'metodologia',
      question: 'Os professores são qualificados?',
      answer: 'Todos nossos professores são pedagogos ou especialistas em suas áreas, com formação continuada em metodologias ativas e tecnologia educacional.'
    },
  ];

  const toggleItem = (id: string) => {
    setExpandedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const filteredItems = faqItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl mb-4">
            Perguntas Frequentes
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Tire suas dúvidas sobre o Kids Club
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Buscar perguntas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                className="whitespace-nowrap flex items-center gap-2"
                style={{
                  backgroundColor: selectedCategory === category.id ? category.color : 'transparent',
                  borderColor: category.color,
                  color: selectedCategory === category.id ? 'white' : category.color,
                }}
              >
                <Icon size={18} />
                {category.name}
              </Button>
            );
          })}
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredItems.length === 0 ? (
            <Card className="p-12 text-center">
              <HelpCircle size={48} className="mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 text-lg">Nenhuma pergunta encontrada</p>
            </Card>
          ) : (
            filteredItems.map((item) => {
              const isExpanded = expandedItems.includes(item.id);
              const category = categories.find(c => c.id === item.category);
              
              return (
                <Card
                  key={item.id}
                  className="border-none shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <CardContent className="p-0">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full p-6 flex items-start gap-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                        style={{ backgroundColor: category?.color + '20' }}
                      >
                        <HelpCircle size={20} style={{ color: category?.color }} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">{item.question}</h3>
                        {isExpanded && (
                          <p className="text-gray-600 mt-3 leading-relaxed">
                            {item.answer}
                          </p>
                        )}
                      </div>
                      <ChevronDown
                        size={24}
                        className={`text-gray-400 transition-transform flex-shrink-0 mt-1 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Contact CTA */}
        <Card className="mt-12 bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] text-white border-none">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Não encontrou sua resposta?</h3>
            <p className="text-white/90 mb-6">
              Entre em contato conosco e teremos prazer em ajudar!
            </p>
            <Button
              onClick={onBack}
              className="bg-white text-[#FF1B8D] hover:bg-gray-100"
            >
              Falar com a Equipe
            </Button>
          </CardContent>
        </Card>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}