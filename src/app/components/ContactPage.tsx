import { Mail, Phone, MapPin, Clock, Send, ExternalLink, User, MessageSquare } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Footer } from './home/Footer';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { supabase } from '../../lib/supabase';

interface ContactPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function ContactPage({ onBack, onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from('contact_messages').insert([
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      },
    ]);

    if (error) {
      toast.error('Erro ao enviar mensagem. Tente novamente.');
      return;
    }

    toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactCards = [
    {
      icon: Phone,
      title: 'Telefone',
      content: '(64) 9219-6003',
      subContent: 'Clique para ligar',
      color: '#FF1B8D',
      link: 'tel:+556492196003',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'kidsclubiub@gmail.com',
      subContent: 'Clique para enviar email',
      color: '#00D9FF',
      link: 'mailto:kidsclubiub@gmail.com',
    },
    {
      icon: FaWhatsapp,
      title: 'WhatsApp',
      content: '(64) 9219-6003',
      subContent: 'Clique para conversar',
      color: '#B4E800',
      link: 'https://wa.me/556492196003',
    },
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'R. João Manoel de Souza, 881',
      subContent: 'Centro, Itumbiara - GO',
      color: '#FFB84D',
      link: 'https://www.google.com/maps/place/R.+Jo%C3%A3o+Manoel+de+Souza,+881+-+Centro,+Itumbiara+-+GO,+75503-102',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] text-white py-24">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6">
              Entre em Contato
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-95">
              Estamos aqui para ajudar! Fale conosco e tire todas as suas dúvidas sobre o Kids Club.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 mb-16 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <a
                key={index}
                href={card.link}
                target={card.title === 'WhatsApp' || card.title === 'Endereço' ? '_blank' : undefined}
                rel={card.title === 'WhatsApp' || card.title === 'Endereço' ? 'noopener noreferrer' : undefined}
                className="block"
              >
                <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white cursor-pointer h-full">
                  <CardContent className="p-6 text-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: card.color + '20' }}
                    >
                      <Icon size={32} style={{ color: card.color }} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                    <p className="text-gray-800 mb-1 font-medium">{card.content}</p>
                    <p className="text-sm flex items-center justify-center gap-1" style={{ color: card.color }}>
                      {card.subContent}
                      <ExternalLink size={14} />
                    </p>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="relative">
            {/* Futuristic glow effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] rounded-2xl blur-2xl opacity-25 mt-[0px] mr-[0px] mb-[225px] ml-[0px]"></div>
            
            <Card className="relative border-none shadow-2xl bg-white/90 backdrop-blur-xl overflow-hidden">
              {/* Animated gradient border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] opacity-20"></div>
              
              {/* Glass morphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm"></div>
              
              <CardHeader className="relative z-10 pb-6">
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] mb-4 shadow-lg">
                    <Send className="text-white" size={32} />
                  </div>
                  <h3 className="text-3xl bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] bg-clip-text text-transparent">
                    Envie sua Mensagem
                  </h3>
                  <p className="text-gray-600">Preencha o formulário abaixo e entraremos em contato o mais breve possível.</p>
                  <div className="h-1 w-24 mx-auto bg-gradient-to-r from-[#FF1B8D] to-[#00D9FF] rounded-full"></div>
                </div>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div className="group">
                    <Label htmlFor="name" className="text-gray-700 flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] flex items-center justify-center">
                        <User size={12} className="text-white" />
                      </div>
                      Nome Completo *
                    </Label>
                    <div className="relative">
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Digite seu nome completo"
                        required
                        className="bg-white/60 border-2 border-gray-200 focus:border-[#FF1B8D] focus:ring-2 focus:ring-[#FF1B8D]/20 transition-all duration-300 pl-4 h-12"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FF1B8D]/10 to-[#A020F0]/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="group">
                      <Label htmlFor="email" className="text-gray-700 flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#B4E800] flex items-center justify-center">
                          <Mail size={12} className="text-white" />
                        </div>
                        Email *
                      </Label>
                      <div className="relative">
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="seu@email.com"
                          required
                          className="bg-white/60 border-2 border-gray-200 focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/20 transition-all duration-300 pl-4 h-12"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#00D9FF]/10 to-[#B4E800]/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                      </div>
                    </div>

                    <div className="group">
                      <Label htmlFor="phone" className="text-gray-700 flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#B4E800] to-[#FFB84D] flex items-center justify-center">
                          <Phone size={12} className="text-white" />
                        </div>
                        Telefone *
                      </Label>
                      <div className="relative">
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(11) 98765-4321"
                          required
                          className="bg-white/60 border-2 border-gray-200 focus:border-[#B4E800] focus:ring-2 focus:ring-[#B4E800]/20 transition-all duration-300 pl-4 h-12"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#B4E800]/10 to-[#FFB84D]/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                      </div>
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="group">
                    <Label htmlFor="subject" className="text-gray-700 flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#A020F0] to-[#FF1B8D] flex items-center justify-center">
                        <MessageSquare size={12} className="text-white" />
                      </div>
                      Assunto *
                    </Label>
                    <Select value={formData.subject} onValueChange={(value) => setFormData({ ...formData, subject: value })}>
                      <SelectTrigger className="bg-white/60 border-2 border-gray-200 focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/20 transition-all duration-300 h-12 w-full">
                        <SelectValue placeholder="Selecione um assunto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aula-experimental">Aula Experimental</SelectItem>
                        <SelectItem value="matricula">Matrícula</SelectItem>
                        <SelectItem value="informacoes">Informações Gerais</SelectItem>
                        <SelectItem value="financeiro">Financeiro</SelectItem>
                        <SelectItem value="pedagogico">Pedagógico</SelectItem>
                        <SelectItem value="outros">Outros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Message */}
                  <div className="group">
                    <Label htmlFor="message" className="text-gray-700 mb-2 block">Mensagem *</Label>
                    <div className="relative">
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Digite sua mensagem..."
                        required
                        rows={6}
                        className="bg-white/60 border-2 border-gray-200 focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/20 transition-all duration-300 resize-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#A020F0]/10 to-[#FF1B8D]/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="relative group/btn pt-2">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#FF1B8D] rounded-xl blur opacity-40 group-hover/btn:opacity-70 transition duration-300"></div>
                    <Button
                      type="submit"
                      className="relative w-full bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] hover:from-[#A020F0] hover:to-[#FF1B8D] text-white text-lg py-7 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <Send size={20} />
                        Enviar Mensagem
                      </span>
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Map */}
            <div>
              <h3 className="text-3xl mb-6 bg-gradient-to-r from-[#FFB84D] to-[#FF1B8D] bg-clip-text text-transparent">
                Localização
              </h3>
              <Card className="border-none shadow-lg overflow-hidden">
                <div className="h-80 bg-gray-200 relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3425.544818466943!2d-49.2217!3d-18.4224!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a10d40ec49c487%3A0x953ddf3edea548bc!2sR.%20Jo%C3%A3o%20Manoel%20de%20Souza%2C%20881%20-%20Centro%2C%20Itumbiara%20-%20GO%2C%2075503-102!5e1!3m2!1spt-BR!2sbr!4v1767817049649!5m2!1spt-BR!2sbr"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localização Kids Club"
                  ></iframe>
                </div>
              </Card>
            </div>

            {/* Horários de Funcionamento */}
            <div>
              <h3 className="text-3xl mb-6 bg-gradient-to-r from-[#B4E800] to-[#00D9FF] bg-clip-text text-transparent">
                Horários de Funcionamento
              </h3>
              <Card className="border-none shadow-lg">
                <CardContent className="p-6 md:p-8">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <Clock size={18} className="text-[#FF1B8D] flex-shrink-0" />
                        <span className="font-medium">Segunda a Sexta</span>
                      </div>
                      <span className="text-gray-600">07:00 - 12:00 | 14:00 - 20:00</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <Clock size={18} className="text-[#FFB84D] flex-shrink-0" />
                        <span className="font-medium">Sábado</span>
                      </div>
                      <span className="text-gray-600">09:00 - 11:00</span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <Clock size={18} className="text-gray-400 flex-shrink-0" />
                        <span className="font-medium text-gray-400">Domingo</span>
                      </div>
                      <span className="text-gray-400">Fechado</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}