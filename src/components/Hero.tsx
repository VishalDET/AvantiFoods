import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, CheckCircle, ChevronLeft, ChevronRight, Compass, ShieldCheck } from 'lucide-react';

const HERO_SLIDES = [
  {
    image: '/images/saffron_threads_1783066400769.jpg',
    subtitle: 'The Gold Standard of Culinary Art',
    title: 'Super Negin Saffron',
    description: 'Direct from our trusted high-altitude growers. Lab-certified Grade I Super Negin filaments, hand-harvested at dawn to preserve unparalleled crocin density, aroma, and rich crimson hue.',
    badge: 'Category I ISO 3632 Verified',
    specs: [
      { label: 'Origin', value: 'Herat High Valleys' },
      { label: 'Grade', value: 'ISO 3632 Cat I' },
      { label: 'Crocin', value: '272 USP' }
    ]
  },
  {
    image: '/images/basmati_rice_1783066413157.jpg',
    subtitle: 'Featured Product',
    title: 'Aged Basmati Rice',
    description: 'Carefully selected basmati rice with the distinctive aroma and long, separate grains valued by chefs, retailers and food businesses. Available in a range of grades and pack sizes, subject to availability.',
    badge: 'Aged Basmati Rice',
    specs: []
  },
  {
    image: '/images/cardamom_pods_1783066425658.jpg',
    subtitle: 'Featured Product',
    title: 'Premium Green Cardamom',
    description: 'Aromatic whole green cardamom, selected for its appearance, fragrance and suitability for a wide range of food applications. Ask our team about available grades, sizes, origins and pack formats.',
    badge: 'Premium Green Cardamom',
    specs: []
  },
  {
    image: '/images/sidr_honey_1783066438076.jpg',
    subtitle: 'Liquid Gold Sourced from Wilderness',
    title: 'Monofloral Sidr Honey',
    description: 'Sourced from legendary ancient Sidr forests in unpolluted remote canyons. Exceedingly rare, raw, and unheated, prized worldwide for its rich medical enzyme activity and warm floral-herbal flavor notes.',
    badge: 'Yemeni Origin Monofloral',
    specs: [
      { label: 'Harvest', value: 'Wadi Doan' },
      { label: 'Type', value: '100% Monofloral' },
      { label: 'Bioactive', value: 'Raw Unheated' }
    ]
  }
];

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8500);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const heroTagline = "Bringing the World's Finest Ingredients to You.";
  const heroSupportingLine = 'Carefully sourced. Quality assured. Reliably delivered.';
  const heroIntroduction =
    'We source and supply a wide range of food ingredients from trusted producers and suppliers around the world. From everyday essentials to specialist ingredients, we help businesses find the products they need, with a focus on quality, competitive pricing and dependable service.';

  return (
    <section 
      id="hero-section" 
      className="relative min-h-[calc(100vh-4rem)] w-full bg-[#FDFCF8] overflow-hidden flex flex-col lg:flex-row border-b border-[#E5E2D9]"
    >
      {/* Decorative background grid */}
      <div className="absolute left-0 top-0 w-full lg:w-[45%] h-full opacity-[0.04] bg-[radial-gradient(#4A5D4E_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none z-0" />

      {/* Left Panel: Content */}
      <div className="w-full lg:w-[45%] flex flex-col justify-between p-6 sm:p-10 lg:p-16 xl:p-20 relative z-10 bg-[#FDFCF8]/95 self-stretch min-h-[550px] lg:min-h-0">
        
        {/* Saffron line at top edge */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4BDA0] via-[#4A5D4E] to-[#D4BDA0]/20" />

        {/* Slide Counter for Desktop */}
        <div className="hidden lg:flex items-center gap-4 text-xs font-mono tracking-widest text-[#8B8378]">
          <span className="text-[#4A5D4E] font-bold">0{currentSlide + 1}</span>
          <span className="w-12 h-px bg-[#E5E2D9]" />
          <span>0{HERO_SLIDES.length}</span>
          <span className="ml-auto text-[10px] uppercase font-bold text-[#A67B5B] bg-[#A67B5B]/10 px-2 py-1 rounded">
            Avanti Reserve
          </span>
        </div>

        {/* Active Slide Text Content Area */}
        <div className="my-auto py-8 lg:py-0 space-y-6 max-w-xl w-full">
          <div className="space-y-4 sm:space-y-6">
            {/* Badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 bg-[#4A5D4E]/10 border border-[#4A5D4E]/20 px-3 py-1.5 rounded-full shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A5D4E] animate-pulse" />
                <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.2em] text-[#4A5D4E] uppercase font-bold">
                  {HERO_SLIDES[currentSlide].badge}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Majestic Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[clamp(0.95rem,1.45vw,1.75rem)] lg:whitespace-nowrap font-serif text-[#2D2926] font-bold tracking-tight leading-[1.18]">
              {heroTagline}
            </h1>

            {/* Subtitle */}
            <span className="text-[10px] sm:text-xs font-sans tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#A67B5B] block font-bold">
              {heroSupportingLine}
            </span>

            {/* Descriptive Storytelling Copy */}
            <p className="text-sm sm:text-base text-[#5C5751] leading-relaxed font-sans font-light">
              {heroIntroduction}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full">
              <button
                onClick={onExploreClick}
                className="flex items-center justify-center gap-2 bg-[#4A5D4E] text-white font-sans font-bold uppercase tracking-wider text-xs px-6 py-4 rounded-full shadow-lg hover:bg-[#3D4D41] hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 w-full sm:w-auto focus:outline-none"
              >
                <Compass className="w-4 h-4" />
                Explore Our Products
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('standards');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center gap-2 bg-[#F5F1E9] border border-[#E5E2D9] text-[#2D2926] font-sans font-semibold uppercase tracking-wider text-xs px-6 py-4 rounded-full shadow-md hover:bg-[#EAE3D5] hover:border-[#D4BDA0] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 w-full sm:w-auto focus:outline-none"
              >
                <CheckCircle className="w-4 h-4 text-[#4A5D4E]" />
                Quality Standards
              </button>
            </div>
          </div>
        </div>

        {/* Footer of Left Panel: Controls */}
        <div className="pt-5 sm:pt-6 border-t border-[#E5E2D9] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 mt-4 sm:mt-0">
          
          <div className="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-4">
            {/* Slider Controllers */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handlePrev}
                className="p-2.5 sm:p-3 rounded-full border border-[#E5E2D9] text-[#4A5D4E] hover:border-[#4A5D4E] hover:bg-[#F5F1E9] transition-all cursor-pointer focus:outline-none active:scale-95"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 sm:p-3 rounded-full border border-[#E5E2D9] text-[#4A5D4E] hover:border-[#4A5D4E] hover:bg-[#F5F1E9] transition-all cursor-pointer focus:outline-none active:scale-95"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Slide dots */}
            <div className="flex gap-1.5 sm:gap-2">
              {HERO_SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 sm:h-2.5 rounded-full transition-all duration-500 cursor-pointer focus:outline-none ${
                    index === currentSlide ? 'w-6 sm:w-8 bg-[#4A5D4E]' : 'w-2 sm:w-2.5 bg-[#E5E2D9] hover:bg-[#A67B5B]'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Desktop scroll down anchor */}
          <button
            onClick={onExploreClick}
            className="hidden sm:flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-[#4A5D4E] hover:text-[#A67B5B] transition-colors uppercase cursor-pointer"
          >
            Scroll <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>

      {/* Right Panel: Image */}
      <div className="w-full lg:w-[55%] h-[400px] sm:h-[450px] md:h-[550px] lg:h-auto relative overflow-hidden self-stretch bg-[#2D2926]">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={HERO_SLIDES[currentSlide].image}
              alt={HERO_SLIDES[currentSlide].title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/30 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent pointer-events-none lg:hidden" />
          </motion.div>
        </AnimatePresence>

        {/* Floating specification certificate HUD */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-auto sm:right-6 max-w-md z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="backdrop-blur-md bg-[#2D2926]/85 border border-[#E5E2D9]/20 p-4 sm:p-5 rounded-xl shadow-2xl text-white"
            >
              <div className="flex items-center gap-2 pb-2.5 sm:pb-3 mb-2.5 sm:mb-3 border-b border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4BDA0]" />
                <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-[#D4BDA0] font-bold truncate">
                  {HERO_SLIDES[currentSlide].specs.length > 0
                    ? 'Pristine Lab Traceability'
                    : HERO_SLIDES[currentSlide].title}
                </span>
              </div>

              {HERO_SLIDES[currentSlide].specs.length > 0 ? (
                <div className="flex justify-between items-center sm:grid sm:grid-cols-3 gap-2 sm:gap-4">
                  {HERO_SLIDES[currentSlide].specs.map((spec, i) => (
                    <div key={i} className="space-y-0.5 sm:space-y-1">
                      <span className="block text-[7px] sm:text-[8px] font-mono uppercase text-[#8B8378] tracking-wider truncate">
                        {spec.label}
                      </span>
                      <span className="block text-[10px] sm:text-xs font-serif font-semibold text-white tracking-wide truncate">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] sm:text-xs font-sans font-light text-white/90 leading-relaxed">
                  {HERO_SLIDES[currentSlide].description}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Corners */}
        <div className="absolute top-4 right-4 w-8 h-8 sm:w-12 sm:h-12 border-t-2 border-r-2 border-[#D4BDA0]/40 pointer-events-none rounded-tr" />
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#D4BDA0]/40 pointer-events-none rounded-bl hidden lg:block" />

        {/* Rapid specs label */}
        <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 bg-[#FDFCF8]/90 backdrop-blur-sm border border-[#E5E2D9] px-2 sm:px-3 py-1 sm:py-1.5 rounded text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-[#2D2926] shadow-md hidden sm:block font-bold">
          Batch: {1000 + (currentSlide * 147)} / Origin Secure
        </div>
      </div>
    </section>
  );
}
