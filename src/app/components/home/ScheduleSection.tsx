import { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner';

export function ScheduleSection() {
  const [formData, setFormData] = useState({
    childName: '',
    parentName: '',
    email: '',
    phone: '',
    date: '',
    period: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    if (!formData.childName || !formData.parentName || !formData.email || !formData.phone || !formData.date || !formData.period) {
      toast.error('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    // Simulate API call
    toast.success('Agendamento realizado com sucesso! Em breve entraremos em contato.', {
      description: `Aula experimental em ${formData.date} no período da ${formData.period}`,
      duration: 5000,
    });

    // Reset form
    setFormData({
      childName: '',
      parentName: '',
      email: '',
      phone: '',
      date: '',
      period: '',
      message: '',
    });
  };

  const availablePeriods = [
    { value: 'manha', label: 'Manhã' },
    { value: 'tarde', label: 'Tarde' },
    { value: 'noite', label: 'Noite' }
  ];

  return (
    <section id="schedule" className="py-20 bg-gradient-to-br from-[#E0F7FA] to-[#F3E5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Info */}
          <div>
            <span className="text-[#B565D8] uppercase tracking-wider text-sm mb-2 block">
              Agende sua Aula
            </span>
            <h2 className="text-4xl md:text-5xl mb-6">
              Experimente uma aula{' '}
              <span className="bg-gradient-to-r from-[#5DD9E8] to-[#A8E063] bg-clip-text text-transparent">
                totalmente grátis!
              </span>
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Agende uma aula experimental e conheça nossa metodologia, professores e ambiente. 
              Sem compromisso, 100% gratuita!
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: Calendar,
                  title: 'Escolha o melhor dia',
                  description: 'Horários flexíveis de segunda a sábado',
                  color: '#5DD9E8',
                },
                {
                  icon: Clock,
                  title: 'Aula de 45 minutos',
                  description: 'Tempo ideal para conhecer nossa metodologia',
                  color: '#FFB84D',
                },
                {
                  icon: MessageSquare,
                  title: 'Feedback personalizado',
                  description: 'Avaliação pedagógica gratuita após a aula',
                  color: '#A8E063',
                },
              ].map((benefit, index) => (
                <div key={index} className="flex gap-4 bg-white/80 backdrop-blur-sm rounded-xl p-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${benefit.color}20` }}
                  >
                    <benefit.icon size={24} style={{ color: benefit.color }} />
                  </div>
                  <div>
                    <h4 className="mb-1">{benefit.title}</h4>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6">
              <h4 className="mb-4 flex items-center gap-2">
                <Phone className="text-[#FF3B7F]" size={20} />
                Dúvidas? Entre em contato!
              </h4>
              <p className="text-gray-700 mb-2 flex items-center gap-2">
                <FaWhatsapp size={16} className="text-[#5DD9E8]" />
                WhatsApp: (64) 9219-6003
              </p>
              <p className="text-gray-700 mb-2 flex items-center gap-2">
                <Mail size={16} className="text-[#5DD9E8]" />
                Email: kidsclubiub@gmail.com
              </p>
              <p className="text-gray-700 flex items-center gap-2">
                <Clock size={16} className="text-[#5DD9E8]" />
                Seg-Sex: 8h às 19h | Sáb: 8h às 13h
              </p>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="relative">
            {/* Futuristic glow effects */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] rounded-2xl blur-xl opacity-30 animate-pulse"></div>
            
            <Card className="relative border-none shadow-2xl bg-white/90 backdrop-blur-xl overflow-hidden">
              {/* Animated gradient border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] opacity-20"></div>
              
              {/* Glass morphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm"></div>
              
              <CardHeader className="relative z-10 pb-6">
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] mb-4 shadow-lg">
                    <Calendar className="text-white" size={32} />
                  </div>
                  <h3 className="text-3xl bg-gradient-to-r from-[#FF1B8D] via-[#A020F0] to-[#00D9FF] bg-clip-text text-transparent">
                    Agendar Aula Experimental
                  </h3>
                  <p className="text-gray-600">Preencha os dados abaixo</p>
                  <div className="h-1 w-24 mx-auto bg-gradient-to-r from-[#FF1B8D] to-[#00D9FF] rounded-full"></div>
                </div>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Child Name */}
                  <div className="group">
                    <Label htmlFor="childName" className="text-gray-700 flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] flex items-center justify-center">
                        <User size={12} className="text-white" />
                      </div>
                      Nome da Criança *
                    </Label>
                    <div className="relative">
                      <Input
                        id="childName"
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        placeholder="Nome completo da criança"
                        required
                        className="bg-white/60 border-2 border-gray-200 focus:border-[#FF1B8D] focus:ring-2 focus:ring-[#FF1B8D]/20 transition-all duration-300 pl-4 h-12"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FF1B8D]/10 to-[#A020F0]/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </div>
                  </div>

                  {/* Parent Name */}
                  <div className="group">
                    <Label htmlFor="parentName" className="text-gray-700 flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#A020F0] to-[#00D9FF] flex items-center justify-center">
                        <User size={12} className="text-white" />
                      </div>
                      Nome do Responsável *
                    </Label>
                    <div className="relative">
                      <Input
                        id="parentName"
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        placeholder="Seu nome completo"
                        required
                        className="bg-white/60 border-2 border-gray-200 focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/20 transition-all duration-300 pl-4 h-12"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#A020F0]/10 to-[#00D9FF]/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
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
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(11) 98765-4321"
                          required
                          className="bg-white/60 border-2 border-gray-200 focus:border-[#B4E800] focus:ring-2 focus:ring-[#B4E800]/20 transition-all duration-300 pl-4 h-12"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#B4E800]/10 to-[#FFB84D]/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                      </div>
                    </div>
                  </div>

                  {/* Date & Period */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="group">
                      <Label htmlFor="date" className="text-gray-700 flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#FF1B8D] to-[#FFB84D] flex items-center justify-center">
                          <Calendar size={12} className="text-white" />
                        </div>
                        Data Preferida *
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className="bg-white/60 border-2 border-gray-200 focus:border-[#FF1B8D] focus:ring-2 focus:ring-[#FF1B8D]/20 transition-all duration-300 pl-4 h-12"
                      />
                    </div>

                    <div className="group">
                      <Label htmlFor="period" className="text-gray-700 flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#A020F0] flex items-center justify-center">
                          <Clock size={12} className="text-white" />
                        </div>
                        Período *
                      </Label>
                      <Select value={formData.period} onValueChange={(value) => setFormData({ ...formData, period: value })}>
                        <SelectTrigger className="bg-white/60 border-2 border-gray-200 focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/20 transition-all duration-300 h-12 w-full pl-[16px] pt-[8px] pr-[12px] pb-[8px]">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {availablePeriods.map((period) => (
                            <SelectItem key={period.value} value={period.label}>
                              {period.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="group">
                    <Label htmlFor="message" className="text-gray-700 mb-2 block">Mensagem (Opcional)</Label>
                    <div className="relative">
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Conte-nos um pouco sobre seu filho e suas expectativas..."
                        rows={4}
                        className="bg-white/60 border-2 border-gray-200 focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/20 transition-all duration-300 resize-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#A020F0]/10 to-[#FF1B8D]/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="relative group/btn pt-2">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#00D9FF] via-[#B4E800] to-[#00D9FF] rounded-xl blur opacity-40 group-hover/btn:opacity-70 transition duration-300"></div>
                    <Button
                      type="submit"
                      className="relative w-full bg-gradient-to-r from-[#00D9FF] to-[#B4E800] hover:from-[#B4E800] hover:to-[#00D9FF] text-white text-lg py-7 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Confirmar Agendamento
                        <Calendar size={20} />
                      </span>
                    </Button>
                  </div>

                  <p className="text-xs text-center text-gray-600 pt-2">
                    Ao enviar, você concorda com nossos <span className="text-[#FF1B8D] hover:underline cursor-pointer">termos de uso</span> e <span className="text-[#FF1B8D] hover:underline cursor-pointer">política de privacidade</span>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}