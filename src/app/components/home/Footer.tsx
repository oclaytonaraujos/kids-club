import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../../../assets/983eabfa59a70b0779475fe9930007a8dbc6f21b.png';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps = {}) {
  const handleNavigation = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Column 1 - Logo & Description */}
          <div className="col-span-1">
            <img src={logo} alt="Kids Club" className="h-36 w-auto mb-[15px] mt-[-30px] mr-[0px] ml-[0px]" />
            <p className="text-sm leading-relaxed">
              Transformando o futuro através da educação infantil com amor, dedicação e inovação.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#FF3B7F] transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#5DD9E8] transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#FFB84D] transition-colors"
              >
                <Twitter size={16} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#A8E063] transition-colors"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-white mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-[#5DD9E8] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#5DD9E8] transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('methodology')} 
                  className="hover:text-[#5DD9E8] transition-colors text-left"
                >
                  Nossa Metodologia
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('team')} 
                  className="hover:text-[#5DD9E8] transition-colors text-left"
                >
                  Nossa Equipe
                </button>
              </li>
              <li>
                <a href="#plans" className="hover:text-[#5DD9E8] transition-colors">
                  Planos
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#5DD9E8] transition-colors">
                  Agendar Aula
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Resources */}
          <div>
            <h4 className="text-white mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => handleNavigation('gallery')} 
                  className="hover:text-[#FFB84D] transition-colors text-left"
                >
                  Galeria de Fotos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('events')} 
                  className="hover:text-[#FFB84D] transition-colors text-left"
                >
                  Eventos e Calendário
                </button>
              </li>
              <li>
                <a href="#blog" className="hover:text-[#FFB84D] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('faq')} 
                  className="hover:text-[#FFB84D] transition-colors text-left"
                >
                  Perguntas Frequentes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('contact')} 
                  className="hover:text-[#FFB84D] transition-colors text-left"
                >
                  Contato e Suporte
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h4 className="text-white mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-[#A8E063] flex-shrink-0" />
                <span>(64) 9219-6003</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-[#A8E063] flex-shrink-0" />
                <span>kidsclubiub@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={18} className="text-[#A8E063] flex-shrink-0" />
                <span>R. João Manoel de Souza, 881<br />Centro, Itumbiara - GO, 75503-102</span>
              </li>
            </ul>
            
            {/* Mapa */}
            <div className="mt-4 rounded-lg overflow-hidden border-2 border-gray-800 hover:border-[#A8E063] transition-colors">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3425.544818466943!2d-49.2217!3d-18.4224!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a10d40ec49c487%3A0x953ddf3edea548bc!2sR.%20Jo%C3%A3o%20Manoel%20de%20Souza%2C%20881%20-%20Centro%2C%20Itumbiara%20-%20GO%2C%2075503-102!5e1!3m2!1spt-BR!2sbr!4v1767817683536!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="140" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Kids Club"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2025 Kids Club. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookies
              </a>
            </div>
            <p className="text-gray-500">
              Desenvolvido por <span className="text-[#5DD9E8]">Codify Desenvolvimento</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}