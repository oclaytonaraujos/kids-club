import { Mail, Send, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useState } from 'react';
import { toast } from 'sonner';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Simulate API call
      setTimeout(() => {
        setIsSubmitted(true);
        toast.success('Inscrição realizada com sucesso!');
        setEmail('');
        
        // Reset after 3 seconds
        setTimeout(() => setIsSubmitted(false), 3000);
      }, 500);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] relative overflow-hidden">
      {/* Pattern Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl mx-[-50px] my-[0px]">
          {!isSubmitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6">
                  <Mail size={40} className="text-white" />
                </div>
                <h2 className="text-4xl md:text-5xl text-white mb-4">
                  Receba Novidades
                </h2>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                  Inscreva-se para receber notícias, dicas e conteúdos exclusivos do Kids Club
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                  <div className="flex-1 relative">
                    <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-12 h-14 bg-white/90 backdrop-blur-sm border-white/30 focus:border-white focus:ring-2 focus:ring-white/50 text-lg"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="h-14 px-8 bg-white hover:bg-gray-100 text-[#FF1B8D] text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  >
                    <span className="flex items-center gap-2">
                      Inscrever-se
                      <Send size={20} />
                    </span>
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/20 mb-6 animate-bounce">
                <CheckCircle size={48} className="text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl text-white mb-4">
                Bem-vindo à nossa comunidade!
              </h2>
              <p className="text-white/90 text-lg">
                Você receberá nossas notícias e conteúdos exclusivos em seu e-mail!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}