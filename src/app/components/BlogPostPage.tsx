import { Calendar, User, Clock, Share2, BookOpen, ThumbsUp, ArrowLeft, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Footer } from './home/Footer';
import { BlogPost } from './home/BlogSection';

interface BlogPostPageProps {
  post: BlogPost;
  allPosts: BlogPost[];
  onBack: () => void;
  onPostClick: (post: BlogPost) => void;
  onNavigate?: (page: string) => void;
}

export function BlogPostPage({ post, allPosts, onBack, onPostClick, onNavigate }: BlogPostPageProps) {
  // Filter recommended posts (exclude current post) and limit to 3
  const recommendedPosts = allPosts.filter(p => p.title !== post.title).slice(0, 3);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1">
        {/* Header Image */}
        <div className="relative h-96 overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          
          {/* Back Button */}
          <button
            onClick={onBack}
            className="absolute top-8 left-8 bg-white/90 hover:bg-white rounded-full px-4 py-2 transition-colors flex items-center gap-2 shadow-lg"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Voltar</span>
          </button>

          {/* Category Badge */}
          <div className="absolute top-8 right-8">
            <Badge style={{ backgroundColor: post.color }} className="text-white text-sm px-4 py-2">
              {post.category}
            </Badge>
          </div>

          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-white">{post.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-white text-sm">
                <div className="flex items-center gap-2">
                  <User size={18} />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  <span>{post.readTime} de leitura</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-12 pb-8 border-b">
            <Button
              size="sm"
              variant="outline"
              className="flex items-center gap-2 hover:bg-gray-50"
            >
              <ThumbsUp size={16} />
              Gostei
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex items-center gap-2 hover:bg-gray-50"
            >
              <Share2 size={16} />
              Compartilhar
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex items-center gap-2 hover:bg-gray-50"
            >
              <BookOpen size={16} />
              Salvar para Ler
            </Button>
          </div>

          {/* Intro */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl text-gray-700 leading-relaxed">
              {post.content.intro}
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {post.content.sections.map((section, index) => (
              <div key={index}>
                <h2 
                  className="text-2xl md:text-3xl mb-6 flex items-center gap-3"
                  style={{ color: post.color }}
                >
                  <div 
                    className="w-1.5 h-10 rounded"
                    style={{ backgroundColor: post.color }}
                  ></div>
                  {section.title}
                </h2>
                <div className="space-y-5 pl-6">
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-gray-700 leading-relaxed text-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                {/* Section Image */}
                {section.image && (
                  <div className="mt-6 rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src={section.image}
                      alt={section.title}
                      className="w-full h-80 object-cover"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Conclusion */}
          <div className="mt-12 p-8 rounded-2xl" style={{ backgroundColor: post.color + '15' }}>
            <h3 className="text-2xl mb-4 flex items-center gap-3" style={{ color: post.color }}>
              <BookOpen size={24} />
              Conclusão
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              {post.content.conclusion}
            </p>
          </div>

          {/* Author Card */}
          <div className="mt-12 p-8 bg-gray-50 rounded-2xl">
            <div className="flex items-center gap-6">
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl flex-shrink-0"
                style={{ backgroundColor: post.color }}
              >
                {post.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-semibold text-xl mb-1">{post.author}</h4>
                <p className="text-gray-600 text-lg">Especialista em {post.category}</p>
              </div>
            </div>
          </div>

          {/* Gallery */}
          {post.gallery && post.gallery.length > 0 && (
            <div className="mt-16">
              <h3 className="text-2xl md:text-3xl mb-6 flex items-center gap-3" style={{ color: post.color }}>
                <ImageIcon size={28} />
                Galeria de Fotos
              </h3>
              
              <div className="relative">
                <div className="overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
                  <div className="flex gap-4" style={{ width: 'max-content' }}>
                    {post.gallery.map((image, index) => (
                      <div
                        key={index}
                        className="flex-shrink-0 w-80 h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
                      >
                        <img
                          src={image}
                          alt={`Foto ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Scroll Indicator */}
                <div className="text-center mt-4 text-sm text-gray-500">
                  Arraste para ver mais fotos
                </div>
              </div>
            </div>
          )}

          {/* Back Button at Bottom */}
          <div className="mt-16 text-center pb-8">
            <Button
              onClick={onBack}
              size="lg"
              className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] text-white hover:opacity-90"
            >
              <ArrowLeft className="mr-2" size={20} />
              Voltar para Blog
            </Button>
          </div>
        </div>

        {/* Recommended Posts */}
        {recommendedPosts.length > 0 && (
          <div className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="text-3xl md:text-4xl mb-8 text-center">
                Leia Também{' '}
                <span className="bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] bg-clip-text text-transparent">
                  Notícias Recomendadas
                </span>
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                {recommendedPosts.map((recommendedPost, index) => (
                  <Card
                    key={index}
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      onPostClick(recommendedPost);
                    }}
                    className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group cursor-pointer"
                  >
                    <div className="relative overflow-hidden h-56">
                      <img
                        src={recommendedPost.image}
                        alt={recommendedPost.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge style={{ backgroundColor: recommendedPost.color }} className="text-white">
                          {recommendedPost.category}
                        </Badge>
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <h4 className="text-2xl mb-3 line-clamp-2 group-hover:text-[#FF1B8D] transition-colors">
                        {recommendedPost.title}
                      </h4>
                      <p className="text-gray-600 mb-4 line-clamp-3 text-lg">{recommendedPost.excerpt}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-1">
                          <User size={16} />
                          <span>{recommendedPost.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={16} />
                          <span>{recommendedPost.readTime}</span>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        className="group/btn p-0 h-auto hover:bg-transparent"
                        style={{ color: recommendedPost.color }}
                      >
                        Ler artigo
                        <ArrowRight
                          size={16}
                          className="ml-2 group-hover/btn:translate-x-1 transition-transform"
                        />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
}