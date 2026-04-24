export interface GalleryItem {
  id: string;
  type: 'photo' | 'video';
  thumbnail: string;
  title: string;
  date: string;
  category: string;
  likes: number;
  featured?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    type: 'photo',
    thumbnail: 'https://images.unsplash.com/photo-1560090995-01632a28895b?w=800',
    title: 'Natação',
    date: '2025-01-05',
    category: 'aulas',
    likes: 245,
    featured: true,
  },
  {
    id: '2',
    type: 'photo',
    thumbnail: 'https://images.unsplash.com/photo-1560090995-01632a28895b?w=800',
    title: 'Jiu Jitsu',
    date: '2025-01-03',
    category: 'aulas',
    likes: 189,
    featured: true,
  },
  {
    id: '3',
    type: 'photo',
    thumbnail: 'https://images.unsplash.com/photo-1560090995-01632a28895b?w=800',
    title: 'Criarte Dance',
    date: '2024-12-20',
    category: 'aulas',
    likes: 323,
    featured: true,
  },
  {
    id: '4',
    type: 'photo',
    thumbnail: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800',
    title: 'Alunos Destaque do Mês',
    date: '2025-01-01',
    category: 'conquistas',
    likes: 67,
  },
  {
    id: '5',
    type: 'photo',
    thumbnail: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    title: 'Aula de Ciências Interativa',
    date: '2024-12-28',
    category: 'aulas',
    likes: 52,
  },
  {
    id: '6',
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
    title: 'Tour Virtual pela Escola',
    date: '2024-12-15',
    category: 'videos',
    likes: 201,
  },
  {
    id: '7',
    type: 'photo',
    thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    title: 'Workshop para Pais',
    date: '2024-12-10',
    category: 'eventos',
    likes: 78,
  },
  {
    id: '8',
    type: 'photo',
    thumbnail: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800',
    title: 'Certificação STEM',
    date: '2024-12-05',
    category: 'conquistas',
    likes: 95,
  },
];

// Exporta apenas as imagens em destaque
export const getFeaturedImages = () => {
  return galleryItems.filter(item => item.featured);
};