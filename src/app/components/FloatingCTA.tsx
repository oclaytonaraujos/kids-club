import { MessageCircle, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // Show CTA after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
      // Show message bubble after 1 more second
      setTimeout(() => setShowMessage(true), 1000);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/556492196003?text=Olá! Gostaria de saber mais sobre o Kids Club.', '_blank');
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Message Bubble */}
      {showMessage && (
        <div className="fixed bottom-28 right-6 z-40 animate-in slide-in-from-bottom-4 fade-in duration-500">
          <div className="relative max-w-xs">
            <button
              onClick={() => setShowMessage(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors duration-200"
            >
              <X size={14} className="text-white" />
            </button>
            <div className="bg-white rounded-2xl shadow-2xl p-4 border-2 border-[#B4E800]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#B4E800] to-[#FFB84D] flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Olá! 👋
                  </h4>
                  <p className="text-sm text-gray-600">
                    Está com dúvidas? Fale conosco no WhatsApp!
                  </p>
                </div>
              </div>
            </div>
            {/* Triangle */}
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r-2 border-b-2 border-[#B4E800] transform rotate-45"></div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Fale conosco no WhatsApp"
      >
        {/* Pulsing Ring */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></div>
        
        {/* Button */}
        <div className="relative w-16 h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
          <FaWhatsapp size={32} className="text-white" />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="bg-gray-900 text-white text-sm py-2 px-4 rounded-lg whitespace-nowrap shadow-xl">
            Fale conosco no WhatsApp
            <div className="absolute top-full right-6 w-3 h-3 bg-gray-900 transform rotate-45 -mt-1.5"></div>
          </div>
        </div>
      </button>
    </>
  );
}
