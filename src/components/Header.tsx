import { motion, AnimatePresence } from 'motion/react';
import { Award, FileText, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Products', id: 'catalog' },
    { label: 'About Us', id: 'story' },
    { label: 'Our Sourcing & Quality', id: 'standards' },
    { label: 'Wholesale Services', id: 'services' },
    { label: 'Contact Us', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 pointer-events-none flex justify-center transition-all duration-500 ${isScrolled ? 'px-4 sm:px-6 md:px-8' : 'px-0'
      }`}>
      <motion.div
        id="main-header"
        layout
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto w-full transition-all duration-500 flex flex-col relative ${isScrolled
          ? `${mobileMenuOpen ? 'rounded-3xl' : 'rounded-full'} max-w-5xl mt-4 border border-[#D4BDA0]/30 bg-[#FDFCF8]/90 shadow-[0_12px_40px_rgba(74,93,78,0.1)] py-2.5 px-6 blur-backdrop`
          : 'max-w-7xl mt-0 rounded-none border-none bg-gradient-to-b from-[#FDFCF8]/95 via-[#FDFCF8]/70 to-transparent py-3.5 px-6 md:px-12'
          }`}
      >
        <div className="flex items-center justify-between w-full">
          {/* Logo and Brand Name */}
          <button
            id="btn-home-logo"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="flex items-center justify-center transition-all duration-500 group-hover:scale-105">
              <img src="/images/avanti-food.png" alt="Avanti Foods Logo" className="h-10 md:h-12 w-auto object-contain drop-shadow-sm" />
            </div>
            {/* <div>
              <h1 className="font-serif font-bold text-base md:text-lg text-[#2D2926] tracking-wider leading-none group-hover:text-[#4A5D4E] transition-colors duration-300 whitespace-nowrap">
                AVANTI FOODS
              </h1>
            </div> */}
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-4 xl:gap-7">
            {menuItems.map((item, index) => (
              <button
                key={index}
                id={`nav-item-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] xl:tracking-[0.2em] text-[#2D2926]/80 hover:text-[#4A5D4E] transition-colors duration-300 cursor-pointer py-1.5 relative group focus:outline-none whitespace-nowrap"
              >
                {item.label}
                {/* Micro-interaction underline expanding from center */}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#A67B5B] transition-all duration-300 group-hover:w-8/12" />
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 lg:gap-4">
            {/* Quality Standards Badge (Premium Indicator) */}
            {/* <div className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#D4BDA0]/20 bg-[#F5F1E9]/80 text-[9px] font-mono text-[#4A5D4E] tracking-widest font-bold shadow-sm">
              <Award className="w-3.5 h-3.5 text-[#A67B5B] animate-pulse" />
              ISO 3632 GRADE I
            </div> */}

            {/* Corporate Inquiry Button */}
            <button
              id="btn-nav-inquiry"
              onClick={() => {
                onNavigate('contact');
              }}
              className="hidden sm:flex items-center gap-2 bg-[#4A5D4E] hover:bg-[#3D4D41] text-white px-5 py-2.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-widest shadow-md hover:shadow-lg transition-all duration-300 hover:translate-y-[-1px] active:translate-y-0 focus:outline-none cursor-pointer group whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 text-[#D4BDA0]" />
              <span>Request a Quote</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            {/* Mobile Menu Toggle (Animated Hamburger) */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full border border-[#D4BDA0]/20 hover:border-[#D4BDA0]/40 text-[#2D2926] hover:text-[#4A5D4E] transition-all cursor-pointer focus:outline-none flex flex-col justify-center items-center gap-1 w-9 h-9 relative overflow-hidden"
              aria-label="Toggle Menu"
            >
              <span className={`w-4 h-[2px] bg-[#2D2926] rounded-full transition-transform duration-300 ease-out origin-center ${mobileMenuOpen ? 'rotate-45 translate-y-[3px]' : ''}`} />
              <span className={`w-4 h-[2px] bg-[#2D2926] rounded-full transition-transform duration-300 ease-out origin-center ${mobileMenuOpen ? '-rotate-45 -translate-y-[3px]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu (Glassmorphic Dropdown Panel) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full bg-[#FDFCF8]/95 border-t border-[#D4BDA0]/20 pt-4 pb-2 lg:hidden flex flex-col gap-4 overflow-hidden"
            >
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate(item.id);
                  }}
                  className="text-left py-2.5 border-b border-[#E5E2D9]/40 text-[11px] font-sans font-bold uppercase tracking-widest text-[#2D2926] hover:text-[#4A5D4E] transition-colors"
                >
                  {item.label}
                </button>
              ))}

              <div className="flex items-center justify-between pt-4 pb-2">
                <span className="text-[9px] font-mono tracking-widest text-[#8B8378] uppercase font-semibold">
                  Avanti Pure Standards
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#4A5D4E] bg-[#4A5D4E]/10 px-3 py-1 rounded-full border border-[#4A5D4E]/20 font-bold">
                  Lab-Certified
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
