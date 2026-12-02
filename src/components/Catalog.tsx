import React, { useState, useMemo, useEffect, useRef } from 'react';
import { CATEGORIES, PRODUCTS } from '../data';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, SlidersHorizontal, MapPin, Star, Eye, Compass, ClipboardList, Info,
  ChefHat, Sparkles, Flame, Wheat, Nut, Layers, Cookie, Leaf, Droplets, GlassWater, Crown,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import AnimatedHeading from './AnimatedHeading';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  ChefHat,
  Sparkles,
  Flame,
  Wheat,
  Nut,
  Layers,
  Cookie,
  Leaf,
  Droplets,
  GlassWater,
  Crown,
  Compass
};

const CATEGORY_DESCRIPTIONS: Record<string, { heading?: string; text: string }[]> = {
  'spices-seasonings': [
    {
      heading: 'Whole Spices',
      text: 'A selection of whole spices chosen for their characteristic aroma, flavour and versatility across food manufacturing, retail and catering.'
    },
    {
      heading: 'Ground Spices',
      text: 'Ground spices for use in food production, commercial kitchens and retail packs. Ask about available grades, blends, pack sizes and product specifications.'
    }
  ],
  'pulses-lentils': [
    {
      text: 'A range of popular pulses and lentils for wholesale, retail, food manufacturing and catering. Available options include whole and split varieties, subject to stock and specification.'
    }
  ],
  rice: [
    {
      text: 'A range of rice varieties, including basmati and parboiled options, for wholesalers, retailers and food service customers.'
    }
  ],
  'flour-milling': [
    {
      heading: 'Wheat Flours',
      text: 'Flours for a variety of food applications, including traditional cooking, baking and food manufacturing.'
    }
  ],
  'nuts-seeds-dried-fruit': [
    {
      heading: 'Nuts',
      text: 'A selection of nuts and kernels available in different grades and pack formats, subject to availability.'
    }
  ]
};

interface CatalogProps {
  onOpenProduct: (product: Product) => void;
}

export default function Catalog({ onOpenProduct }: CatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('curated');

  // Carousel ref and arrows state
  const categoryRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const updateArrows = () => {
    if (categoryRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoryRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const el = categoryRef.current;
    if (el) {
      el.addEventListener('scroll', updateArrows);
      // Wait for mount check
      setTimeout(updateArrows, 150);
      window.addEventListener('resize', updateArrows);
    }
    return () => {
      if (el) el.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
    };
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (categoryRef.current) {
      const scrollAmount = 240; // width of card + gap
      categoryRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search Query Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section id="catalog" className="py-24 px-6 md:px-12 bg-[#FDFCF8] text-[#2D2926] relative overflow-hidden border-t border-[#E5E2D9]">
      {/* Dynamic Background Grid Pattern */}
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      <div className="absolute top-1/4 -left-1/4 w-[50vw] h-[50vw] rounded-full bg-[#D4BDA0]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[50vw] h-[50vw] rounded-full bg-[#EAE3D5]/20 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Heading */}
        <AnimatedHeading 
          badgeText="Global Agricultural Purveyors"
          badgeIcon={<Compass className="w-3.5 h-3.5" />}
          title="Our Premium Product Portfolio"
          highlightWord="Portfolio"
          description="Explore our range of food ingredients, supplied to meet the needs of wholesalers, retailers, manufacturers and food service businesses. Product grades, origins, pack sizes and availability may vary. Contact us for current specifications and pricing."
        />

        {/* Search, Filter, & Sort Controls */}
        <div className="p-4 rounded-xl border border-[#E5E2D9] bg-[#F5F1E9] flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">

          {/* Search Input */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8B8378]" />
            <input
              id="search-products"
              type="text"
              placeholder="Search by variety, origin, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E5E2D9] rounded-md py-3 pl-11 pr-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all shadow-inner"
            />
          </div>

          {/* Sorter */}
          <div className="flex flex-wrap items-center justify-end gap-3 w-full md:w-auto">
            {/* <div className="flex items-center gap-2 border border-[#E5E2D9] rounded px-3 py-2 bg-white shadow-sm">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#4A5D4E]" />
              <span className="text-[10px] font-mono uppercase text-[#4A5D4E] font-bold">Sort By</span>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs text-[#2D2926] font-sans border-none focus:outline-none cursor-pointer font-semibold"
              >
                <option value="curated" className="bg-white text-[#2D2926]">Curated Reference</option>
                <option value="rating" className="bg-white text-[#2D2926]">Quality Rating</option>
              </select>
            </div> */}
            <div className="text-[10px] font-mono text-[#4A5D4E] bg-[#4A5D4E]/10 border border-[#E5E2D9] px-4 py-2.5 rounded-full font-bold shadow-sm">
              SHOWING <span className="text-[#A67B5B]">{filteredProducts.length}</span> PREMIUM PRODUCTS
            </div>
          </div>
        </div>

        {/* Category Horizontal Scrolling Navigation with Carousel Controls */}
        <div className="relative group/carousel -mx-6 px-6">
          {/* Left Navigation Arrow */}
          <AnimatePresence>
            {showLeftArrow && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => handleScroll('left')}
                className="absolute left-8 top-12 -translate-y-1/2 z-20 p-2.5 rounded-full border border-[#D4BDA0]/40 bg-[#FDFCF8]/95 text-[#4A5D4E] hover:text-[#A67B5B] shadow-lg hover:bg-[#F5F1E9] transition-all cursor-pointer focus:outline-none flex items-center justify-center pointer-events-auto"
                aria-label="Scroll Left"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Right Navigation Arrow */}
          <AnimatePresence>
            {showRightArrow && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => handleScroll('right')}
                className="absolute right-8 top-12 -translate-y-1/2 z-20 p-2.5 rounded-full border border-[#D4BDA0]/40 bg-[#FDFCF8]/95 text-[#4A5D4E] hover:text-[#A67B5B] shadow-lg hover:bg-[#F5F1E9] transition-all cursor-pointer focus:outline-none flex items-center justify-center pointer-events-auto"
                aria-label="Scroll Right"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Left & Right Fade Masks for Liquid Glass Look */}
          <div className="absolute left-6 top-0 bottom-4 w-16 bg-gradient-to-r from-[#FDFCF8] via-[#FDFCF8]/70 to-transparent pointer-events-none z-10 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300" />
          <div className="absolute right-6 top-0 bottom-4 w-16 bg-gradient-to-l from-[#FDFCF8] via-[#FDFCF8]/70 to-transparent pointer-events-none z-10 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300" />

          {/* Scrolling Track */}
          <div
            ref={categoryRef}
            className="overflow-x-auto pb-4 px-2 scrollbar-none flex gap-4 scroll-smooth"
          >
            {/* All Portfolio Card */}
            <button
              id="btn-cat-all"
              onClick={() => setSelectedCategory('all')}
              className={`group relative w-44 h-24 rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-300 focus:outline-none shrink-0 ${selectedCategory === 'all'
                  ? 'border-[#4A5D4E] shadow-[0_8px_20px_rgba(74,93,78,0.15)] scale-[1.02]'
                  : 'border-[#E5E2D9] hover:border-[#4A5D4E]/40 hover:scale-[1.01]'
                }`}
            >
              <img
                src="/images/natural_tones_hero_banner_1783066384596.jpg"
                alt="All Portfolio"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-[0.7]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
              <div className="absolute bottom-3 left-3 right-3 text-left flex items-center justify-between">
                <div>
                  <span className="block text-[8px] font-mono tracking-widest text-[#D4BDA0] uppercase font-bold">Show All</span>
                  <span className="block text-xs font-serif font-bold text-white tracking-wide">All Portfolio</span>
                </div>
                <Compass className="w-4 h-4 text-white/80 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </button>

            {/* Individual Category Cards */}
            {CATEGORIES.map((cat) => {
              const IconComponent = ICON_MAP[cat.iconName] || Compass;
              return (
                <button
                  key={cat.id}
                  id={`btn-cat-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`group relative w-44 h-24 rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-300 focus:outline-none shrink-0 ${selectedCategory === cat.id
                      ? 'border-[#4A5D4E] shadow-[0_8px_20px_rgba(74,93,78,0.15)] scale-[1.02]'
                      : 'border-[#E5E2D9] hover:border-[#4A5D4E]/40 hover:scale-[1.01]'
                    }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-[0.7]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
                  <div className="absolute bottom-3 left-3 right-3 text-left flex items-center justify-between">
                    <div className="pr-2">
                      <span className="block text-[8px] font-mono tracking-widest text-[#D4BDA0] uppercase font-bold">Category</span>
                      <span className="block text-xs font-serif font-bold text-white tracking-wide leading-tight truncate max-w-[110px]">{cat.name}</span>
                    </div>
                    <IconComponent className="w-4 h-4 text-white/80 shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Category Description */}
        {selectedCategory !== 'all' && CATEGORY_DESCRIPTIONS[selectedCategory] && (
          <div className="p-5 sm:p-6 rounded-xl border border-[#E5E2D9] bg-[#F5F1E9]/70 space-y-3">
            {CATEGORY_DESCRIPTIONS[selectedCategory].map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.heading && (
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#4A5D4E] font-bold">
                    {item.heading}
                  </h3>
                )}
                <p className="text-xs sm:text-sm text-[#5C5751] font-sans font-light leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Grid Display Container */}
        <AnimatePresence mode="wait">
          {filteredProducts.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-24 text-center space-y-4 border border-[#E5E2D9] rounded-xl bg-[#F5F1E9]"
            >
              <p className="text-base text-[#5C5751] italic font-light">No premium items found matching your search.</p>
              <button
                id="btn-clear-search"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs font-mono uppercase tracking-widest text-[#4A5D4E] hover:text-[#3D4D41] underline underline-offset-4 cursor-pointer font-bold"
              >
                Reset Search Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  layout
                  onClick={() => onOpenProduct(product)}
                  className="group bg-white border border-[#F0ECE4] hover:border-[#4A5D4E]/40 rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 cursor-pointer relative"
                >
                  {/* Image showcase wrapper */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F1E9] border-b border-[#F0ECE4]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.98]"
                      referrerPolicy="no-referrer"
                    />

                    {/* Gradient shading */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/40 via-transparent to-transparent opacity-60" />

                    {/* Origin Tag */}
                    {product.origin && (
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2D2926]/90 border border-[#D4BDA0]/30 text-[9px] font-mono tracking-wider text-white shadow-md">
                        <MapPin className="w-3 h-3 text-[#D4BDA0]" />
                        {product.origin}
                      </div>
                    )}

                    {/* Hover spec viewer */}
                    <div className="absolute inset-0 bg-[#2D2926]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#2D2926] text-xs font-mono font-bold shadow-xl border border-[#E5E2D9] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <Eye className="w-3.5 h-3.5 text-[#4A5D4E]" />
                        View Specifications
                      </span>
                    </div>
                  </div>

                  {/* Text details */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-5 bg-white">
                    <div className="space-y-2.5">
                      {/* Category and Rating */}
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#A67B5B] font-bold">
                        <span>{CATEGORIES.find(c => c.id === product.category)?.name || product.category}</span>
                        {/* <div className="flex items-center gap-1 bg-[#F5F1E9] px-2 py-0.5 rounded border border-[#E5E2D9]">
                          <Star className="w-3 h-3 fill-[#A67B5B] text-[#A67B5B]" />
                          <span className="text-[#2D2926] font-bold">{product.rating}</span>
                        </div> */}
                      </div>

                      {/* Product Name */}
                      <h3 className="text-base sm:text-lg font-serif text-[#2D2926] font-bold tracking-tight group-hover:text-[#4A5D4E] transition-colors leading-snug">
                        {product.name}
                      </h3>

                      {/* Snippet Description */}
                      <p className="text-xs text-[#5C5751] leading-relaxed font-sans font-light line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Sourcing Details Action Block */}
                    <div className="pt-3 border-t border-[#F0ECE4] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[9px] font-mono text-[#8B8378] uppercase block font-semibold">Pack Options</span>
                        <span className="text-xs text-[#4A5D4E] font-bold block truncate max-w-[150px]">
                          {product.unit}
                        </span>
                      </div>

                      <button
                        id={`btn-open-inquire-${product.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProduct(product);
                        }}
                        className="flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#4A5D4E]/20 hover:border-[#4A5D4E] bg-[#F5F1E9] text-[#4A5D4E] hover:text-white hover:bg-[#4A5D4E] cursor-pointer transition-all duration-300 font-mono text-[10px] uppercase font-bold"
                      >
                        <ClipboardList className="w-3.5 h-3.5" />
                        Inquire
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
