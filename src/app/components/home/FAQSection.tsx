import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'A partir de qual idade as crianças podem participar?',
      answer: 'Nossas turmas são organizadas por faixa etária, atendendo crianças de 3 a 12 anos. Cada grupo tem atividades específicas adequadas ao desenvolvimento cognitivo e motor da idade.',
    },
    {
      question: 'Como funciona a aula experimental?',
      answer: 'A aula experimental é totalmente gratuita e sem compromisso. A criança participa de uma aula completa junto com a turma da idade dela, permitindo conhecer nossa metodologia, professores e espaço físico antes de fazer a matrícula.',
    },
    {
      question: 'Quais são os horários disponíveis?',
      answer: 'Funcionamos de segunda a sexta, com horários flexíveis: segunda, quarta e quinta das 07h às 12h e 14h às 20h, terça das 09h às 12h e 14h às 20h, sexta das 07h às 12h e 15h às 18h, e sábado das 09h às 11h. Entre em contato para conhecer os horários disponíveis para a idade do seu filho.',
    },
    {
      question: 'Posso acompanhar o desenvolvimento do meu filho?',
      answer: 'Sim! Através da nossa plataforma digital, os pais têm acesso a relatórios de frequência, evolução nas atividades, conquistas da gamificação e podem agendar reuniões com professores. Também enviamos relatórios periódicos por e-mail.',
    },
    {
      question: 'Qual é a política de cancelamento?',
      answer: 'Você pode cancelar sua matrícula a qualquer momento com aviso prévio de 30 dias. Não cobramos multas de cancelamento e devolvemos valores proporcionais caso tenha pago antecipadamente.',
    },
    {
      question: 'O que está incluído no valor da mensalidade?',
      answer: 'A mensalidade inclui todas as aulas do plano escolhido, acesso à plataforma digital, material didático, acompanhamento pedagógico, relatórios e sistema de gamificação. Não há cobranças extras de taxa de matrícula ou materiais.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">
            Perguntas{' '}
            <span className="bg-gradient-to-r from-[#FFB84D] to-[#FF3B7F] bg-clip-text text-transparent">
              Frequentes
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            Tire suas dúvidas sobre o Kids Club
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                <span className="text-lg font-medium text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={24}
                  className={`text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180 text-[#FF3B7F]' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Não encontrou a resposta que procura?{' '}
            <button className="text-[#FF3B7F] hover:text-[#FFB84D] font-medium transition-colors">
              Entre em contato conosco
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}