import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Maria Silva',
    role: 'Mãe do Lucas (6 anos)',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    text: 'O Kids Club transformou a vida do meu filho! Ele desenvolveu muita confiança e adora as aulas de natação. A equipe é extremamente profissional e dedicada.',
    color: '#FF1B8D',
  },
  {
    id: 2,
    name: 'João Santos',
    role: 'Pai da Ana (8 anos)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Excelente infraestrutura e professores qualificados. Minha filha está mais disciplinada e focada desde que começou as aulas de judô. Recomendo muito!',
    color: '#00D9FF',
  },
  {
    id: 3,
    name: 'Carla Oliveira',
    role: 'Mãe do Pedro (5 anos)',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    text: 'O sistema de gamificação é incrível! Meu filho está sempre motivado e animado para aprender. As aulas são super dinâmicas e eficazes.',
    color: '#FFB84D',
  },
  {
    id: 4,
    name: 'Rafael Costa',
    role: 'Pai da Julia (7 anos)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 5,
    text: 'A melhor escola de natação e atividades para crianças da região. Ambiente seguro, limpo e organizado. Minha filha adora cada momento aqui!',
    color: '#B4E800',
  },
  {
    id: 5,
    name: 'Fernanda Lima',
    role: 'Mãe do Gabriel (9 anos)',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Acompanho a evolução do meu filho e fico impressionada com o progresso. Os professores são atenciosos e sempre disponíveis para conversar.',
    color: '#A020F0',
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const visible = 3;
  const total = testimonials.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total]);

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const getVisible = () => {
    return Array.from({ length: visible }, (_, i) => testimonials[(current + i) % total]);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] mb-6 shadow-lg">
            <Quote className="text-white" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] bg-clip-text text-transparent">
            O que os pais dizem
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Depoimentos reais de famílias satisfeitas com nossos resultados
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            {getVisible().map((testimonial, idx) => (
              <Card key={`${testimonial.id}-${idx}`} className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 bg-white">
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: `${testimonial.color}20` }}>
                    <Quote size={24} style={{ color: testimonial.color }} />
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} fill={testimonial.color} stroke={testimonial.color} />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover border-2 shadow-md" style={{ borderColor: testimonial.color }} />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all hover:scale-110">
              <ChevronLeft size={24} className="text-gray-600" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-[#FF1B8D]' : 'bg-gray-300'}`} />
              ))}
            </div>
            <button onClick={next} className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all hover:scale-110">
              <ChevronRight size={24} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '500+', label: 'Alunos Felizes', color: '#FF1B8D' },
            { value: '98%', label: 'Satisfação', color: '#00D9FF' },
            { value: '15+', label: 'Anos de Experiência', color: '#FFB84D' },
            { value: '4.9/5', label: 'Avaliação Média', color: '#B4E800' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl mb-2" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
