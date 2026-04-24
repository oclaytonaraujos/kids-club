import { Menu, X, ChevronDown, Image, Calendar, BookOpen, HelpCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Button } from './ui/button';
import { useAuth } from '../../lib/AuthContext';
import logo from '../../assets/983eabfa59a70b0779475fe9930007a8dbc6f21b.png';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { appUser } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isHomePage = location.pathname === '/';
  const currentSection = location.pathname.replace('/', '') || 'home';

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('.dropdown-container')) {
        setOpenDropdown(null);
      }
    };
    if (openDropdown) document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [openDropdown]);

  const handleNavigate = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const isActive = (section: string) => currentSection === section;
  const isDropdownActive = (sections: string[]) => sections.includes(currentSection);
  const toggleDropdown = (name: string) =>
    setOpenDropdown(openDropdown === name ? null : name);

  const dashboardPath = appUser
    ? appUser.role === 'admin'
      ? '/dashboard/admin'
      : appUser.role === 'teacher'
      ? '/dashboard/professor'
      : '/dashboard/aluno'
    : '/login';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center cursor-pointer">
            <img src={logo} alt="Kids Club" className="h-18 w-auto mx-[0px] my-[-15px]" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => scrollToSection('home')}
              className="relative text-gray-700 hover:text-[#FF1B8D] transition-colors group pb-1"
            >
              Início
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FF1B8D] transition-all duration-300 ${isActive('home') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </button>

            {/* Institucional */}
            <div className="relative dropdown-container">
              <button
                onClick={() => toggleDropdown('institucional')}
                className={`flex items-center gap-1 text-gray-700 hover:text-[#00D9FF] transition-colors pb-1 ${isDropdownActive(['sobre', 'metodologia', 'equipe']) ? 'text-[#00D9FF]' : ''}`}
              >
                Institucional
                <ChevronDown size={16} className={`transition-transform ${openDropdown === 'institucional' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openDropdown === 'institucional' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                  >
                    <button onClick={() => handleNavigate('/sobre')} className="w-full text-left px-4 py-2 hover:bg-[#00D9FF]/10 hover:text-[#00D9FF] transition-colors">Sobre Nós</button>
                    <button onClick={() => handleNavigate('/metodologia')} className="w-full text-left px-4 py-2 hover:bg-[#A020F0]/10 hover:text-[#A020F0] transition-colors">Nossa Metodologia</button>
                    <button onClick={() => handleNavigate('/equipe')} className="w-full text-left px-4 py-2 hover:bg-[#FFB84D]/10 hover:text-[#FFB84D] transition-colors">Nossa Equipe</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => scrollToSection('plans')} className="relative text-gray-700 hover:text-[#FFB84D] transition-colors group pb-1">
              Planos
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFB84D] transition-all duration-300 ${isActive('plans') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </button>

            {/* Recursos */}
            <div className="relative dropdown-container">
              <button
                onClick={() => toggleDropdown('recursos')}
                className={`flex items-center gap-1 text-gray-700 hover:text-[#B4E800] transition-colors pb-1 ${isDropdownActive(['galeria', 'eventos', 'blog', 'faq']) ? 'text-[#B4E800]' : ''}`}
              >
                Recursos
                <ChevronDown size={16} className={`transition-transform ${openDropdown === 'recursos' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openDropdown === 'recursos' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                  >
                    <button onClick={() => handleNavigate('/galeria')} className="w-full text-left px-4 py-2 hover:bg-[#FF1B8D]/10 hover:text-[#FF1B8D] transition-colors"><Image size={16} className="inline-block mr-2" />Galeria</button>
                    <button onClick={() => handleNavigate('/eventos')} className="w-full text-left px-4 py-2 hover:bg-[#B4E800]/10 hover:text-[#B4E800] transition-colors"><Calendar size={16} className="inline-block mr-2" />Eventos</button>
                    <button onClick={() => handleNavigate('/blog')} className="w-full text-left px-4 py-2 hover:bg-[#A020F0]/10 hover:text-[#A020F0] transition-colors"><BookOpen size={16} className="inline-block mr-2" />Blog</button>
                    <button onClick={() => handleNavigate('/faq')} className="w-full text-left px-4 py-2 hover:bg-[#00D9FF]/10 hover:text-[#00D9FF] transition-colors"><HelpCircle size={16} className="inline-block mr-2" />FAQ</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => scrollToSection('schedule')} className="relative text-gray-700 hover:text-[#B4E800] transition-colors group pb-1">
              Agendar Aula
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#B4E800] transition-all duration-300 ${isActive('schedule') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </button>

            <button onClick={() => handleNavigate('/contato')} className="relative text-gray-700 hover:text-[#FF1B8D] transition-colors group pb-1">
              Contato
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FF1B8D] transition-all duration-300 ${isActive('contato') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </button>
          </nav>

          {/* Login/Dashboard Button */}
          <div className="hidden lg:block">
            <Button
              onClick={() => navigate(dashboardPath)}
              className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] hover:opacity-90 text-white"
            >
              {appUser ? 'Meu Painel' : 'Área do Aluno'}
            </Button>
          </div>

          {/* Mobile menu button */}
          <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden py-4 border-t overflow-hidden"
            >
              <div className="flex flex-col gap-3">
                <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-[#FF1B8D] text-left py-2">Início</button>

                <div className="border-l-2 border-gray-200 pl-4">
                  <p className="text-sm font-semibold text-gray-500 mb-2">Institucional</p>
                  <button onClick={() => handleNavigate('/sobre')} className="block text-gray-700 hover:text-[#00D9FF] text-left py-2">Sobre Nós</button>
                  <button onClick={() => handleNavigate('/metodologia')} className="block text-gray-700 hover:text-[#A020F0] text-left py-2">Nossa Metodologia</button>
                  <button onClick={() => handleNavigate('/equipe')} className="block text-gray-700 hover:text-[#FFB84D] text-left py-2">Nossa Equipe</button>
                </div>

                <button onClick={() => scrollToSection('plans')} className="text-gray-700 hover:text-[#FFB84D] text-left py-2">Planos</button>

                <div className="border-l-2 border-gray-200 pl-4">
                  <p className="text-sm font-semibold text-gray-500 mb-2">Recursos</p>
                  <button onClick={() => handleNavigate('/galeria')} className="block text-gray-700 hover:text-[#FF1B8D] text-left py-2"><Image size={16} className="inline-block mr-2" />Galeria</button>
                  <button onClick={() => handleNavigate('/eventos')} className="block text-gray-700 hover:text-[#B4E800] text-left py-2"><Calendar size={16} className="inline-block mr-2" />Eventos</button>
                  <button onClick={() => handleNavigate('/blog')} className="block text-gray-700 hover:text-[#A020F0] text-left py-2"><BookOpen size={16} className="inline-block mr-2" />Blog</button>
                  <button onClick={() => handleNavigate('/faq')} className="block text-gray-700 hover:text-[#00D9FF] text-left py-2"><HelpCircle size={16} className="inline-block mr-2" />FAQ</button>
                </div>

                <button onClick={() => scrollToSection('schedule')} className="text-gray-700 hover:text-[#B4E800] text-left py-2">Agendar Aula</button>
                <button onClick={() => handleNavigate('/contato')} className="text-gray-700 hover:text-[#FF1B8D] text-left py-2">Contato</button>

                <Button onClick={() => navigate(dashboardPath)} className="bg-gradient-to-r from-[#FF1B8D] to-[#A020F0] hover:opacity-90 text-white w-full mt-2">
                  {appUser ? 'Meu Painel' : 'Área do Aluno'}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
