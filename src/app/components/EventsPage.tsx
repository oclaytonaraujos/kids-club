import { useState } from 'react';
import { Calendar as CalendarIcon, MapPin, Clock, Users, ChevronLeft, ChevronRight, Star, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Footer } from './home/Footer';

interface EventsPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  enrolled: number;
  category: 'workshop' | 'festa' | 'apresentacao' | 'competicao' | 'outros';
  color: string;
  image: string;
  isFree: boolean;
  isHighlight: boolean;
}

export function EventsPage({ onBack, onNavigate }: EventsPageProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 0)); // Janeiro 2025
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'Todos', color: '#FF1B8D' },
    { id: 'workshop', name: 'Workshops', color: '#00D9FF' },
    { id: 'festa', name: 'Festas', color: '#FFB84D' },
    { id: 'apresentacao', name: 'Apresentações', color: '#B4E800' },
    { id: 'competicao', name: 'Competições', color: '#A020F0' },
  ];

  const events: Event[] = [
    {
      id: '1',
      title: 'Workshop de Programação para Pais',
      description: 'Aprenda como a programação pode ajudar no desenvolvimento do seu filho',
      date: '2025-01-15',
      time: '19:00',
      location: 'Auditório Kids Club',
      capacity: 50,
      enrolled: 32,
      category: 'workshop',
      color: '#00D9FF',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
      isFree: true,
      isHighlight: true,
    },
    {
      id: '2',
      title: 'Festa Junina Kids Club',
      description: 'Arraiá com muita diversão, comidas típicas e apresentações dos alunos',
      date: '2025-06-21',
      time: '14:00',
      location: 'Quadra Coberta',
      capacity: 200,
      enrolled: 145,
      category: 'festa',
      color: '#FFB84D',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
      isFree: false,
      isHighlight: true,
    },
    {
      id: '3',
      title: 'Apresentação de Teatro - Turma Exploradores',
      description: 'Peça teatral "O Mágico de Oz" apresentada pelos nossos alunos',
      date: '2025-02-28',
      time: '16:00',
      location: 'Teatro Municipal',
      capacity: 300,
      enrolled: 187,
      category: 'apresentacao',
      color: '#B4E800',
      image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800',
      isFree: true,
      isHighlight: false,
    },
    {
      id: '4',
      title: 'Olimpíada de Matemática Kids Club',
      description: 'Competição amigável de raciocínio lógico e matemática',
      date: '2025-03-15',
      time: '09:00',
      location: 'Salas de Aula',
      capacity: 80,
      enrolled: 64,
      category: 'competicao',
      color: '#A020F0',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800',
      isFree: false,
      isHighlight: true,
    },
    {
      id: '5',
      title: 'Workshop de Robótica - Pais e Filhos',
      description: 'Construa e programe robôs junto com seu filho',
      date: '2025-01-20',
      time: '10:00',
      location: 'Lab de Tecnologia',
      capacity: 20,
      enrolled: 18,
      category: 'workshop',
      color: '#00D9FF',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      isFree: true,
      isHighlight: false,
    },
    {
      id: '6',
      title: 'Dia das Crianças - Gincana',
      description: 'Dia especial com jogos, brincadeiras e muitos prêmios',
      date: '2025-10-12',
      time: '13:00',
      location: 'Todas as instalações',
      capacity: 150,
      enrolled: 98,
      category: 'festa',
      color: '#FFB84D',
      image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800',
      isFree: false,
      isHighlight: false,
    },
    {
      id: '7',
      title: 'Mostra de Ciências',
      description: 'Apresentação dos projetos científicos desenvolvidos pelos alunos',
      date: '2025-04-22',
      time: '15:00',
      location: 'Pátio Central',
      capacity: 250,
      enrolled: 156,
      category: 'apresentacao',
      color: '#B4E800',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
      isFree: true,
      isHighlight: true,
    },
    {
      id: '8',
      title: 'Torneio de Xadrez',
      description: 'Campeonato interno de xadrez para todas as idades',
      date: '2025-05-10',
      time: '14:00',
      location: 'Sala Multiuso',
      capacity: 40,
      enrolled: 35,
      category: 'competicao',
      color: '#A020F0',
      image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=800',
      isFree: false,
      isHighlight: false,
    },
  ];

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const filteredEvents = selectedCategory === 'all'
    ? events
    : events.filter(event => event.category === selectedCategory);

  const monthName = currentMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl mb-4">
            Calendário de Eventos
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Participe dos nossos eventos, workshops e atividades especiais
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              className="whitespace-nowrap"
              style={{
                backgroundColor: selectedCategory === category.id ? category.color : 'transparent',
                borderColor: category.color,
                color: selectedCategory === category.id ? 'white' : category.color,
              }}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* All Events */}
        {filteredEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Card
                key={event.id}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-40">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 flex gap-2">
                    {event.isFree && (
                      <Badge className="bg-[#B4E800] text-white">
                        <Gift size={14} className="mr-1" />
                        Gratuito
                      </Badge>
                    )}
                    {event.isHighlight && (
                      <Badge className="bg-[#FFB84D] text-white">
                        <Star size={14} className="mr-1" />
                        Destaque
                      </Badge>
                    )}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold mb-2 line-clamp-2">{event.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{event.description}</p>
                  
                  <div className="space-y-1 mb-3 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <CalendarIcon size={14} style={{ color: event.color }} />
                      {new Date(event.date).toLocaleDateString('pt-BR')}
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="w-full text-white"
                    style={{ backgroundColor: event.color }}
                  >
                    Inscrever-se
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <CalendarIcon size={48} className="mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 text-lg">
              Nenhum evento encontrado para este período
            </p>
          </Card>
        )}
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}