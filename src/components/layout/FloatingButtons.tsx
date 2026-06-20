import React, { useEffect, useState } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { cn } from '../../utils/cn';
export function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-4">
      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={cn(
          'w-12 h-12 bg-white text-apple-darkGray rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-gray-50 border border-gray-100',
          isVisible ?
          'opacity-100 translate-y-0' :
          'opacity-0 translate-y-10 pointer-events-none'
        )}
        aria-label="Scroll to top">
        
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* WhatsApp button */}
      <a
        href="https://wa.me/94771234567"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
        aria-label="Chat on WhatsApp">
        
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>);

}