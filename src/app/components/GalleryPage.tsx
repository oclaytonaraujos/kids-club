import { useState } from 'react';
import { X, Play, Calendar, Users, Award, Heart, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Footer } from './home/Footer';
import { galleryItems, GalleryItem } from '../data/galleryData';

interface GalleryPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function GalleryPage({ onBack, onNavigate }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', name: 'Todos', color: '#FF1B8D' },
    { id: 'aulas', name: 'Aulas', color: '#00D9FF' },
    { id: 'eventos', name: 'Eventos', color: '#FFB84D' },
    { id: 'conquistas', name: 'Conquistas', color: '#B4E800' },
    { id: 'videos', name: 'Vídeos', color: '#A020F0' },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl mb-4">
            Galeria Kids Club
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Momentos especiais, conquistas e a alegria de aprender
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="group cursor-pointer overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                      <Play size={24} className="text-[#FF1B8D] ml-1" fill="currentColor" />
                    </div>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <Badge className="bg-white/90 text-gray-800">
                    <Heart size={14} className="mr-1" />
                    {item.likes}
                  </Badge>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-2">{item.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar size={14} />
                  {new Date(item.date).toLocaleDateString('pt-BR')}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="max-w-5xl w-full bg-white rounded-2xl overflow-hidden">
            <div className="relative">
              {selectedItem.type === 'video' ? (
                <div className="aspect-video bg-gray-900 flex items-center justify-center">
                  <Play size={64} className="text-white" />
                </div>
              ) : (
                <img
                  src={selectedItem.thumbnail}
                  alt={selectedItem.title}
                  className="w-full h-auto"
                />
              )}
              <Button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white"
                variant="ghost"
              >
                <X size={24} />
              </Button>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">{selectedItem.title}</h2>
              <div className="flex items-center gap-6 text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  {new Date(selectedItem.date).toLocaleDateString('pt-BR')}
                </div>
                <div className="flex items-center gap-2">
                  <Heart size={18} />
                  {selectedItem.likes} curtidas
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}