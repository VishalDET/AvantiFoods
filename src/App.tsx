import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle, X, Award, ShoppingBag, ShieldCheck, FileText, Globe } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import ProductDetailModal from './components/ProductDetailModal';
import OurStory from './components/OurStory';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Product } from './types';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreClick = () => {
    handleNavigate('catalog');
  };

  const handleInquirySubmitted = (productName: string) => {
    triggerToast(`Specifications and Quote inquiry successfully logged for ${productName}.`);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#2D2926] flex flex-col relative overflow-hidden font-sans select-none">

      {/* Decorative Subtle Blur Background Spotlights */}
      <div className="absolute top-0 right-1/4 w-[60vw] h-[60vw] rounded-full bg-[#D4BDA0]/10 blur-[160px] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-0 w-[50vw] h-[50vw] rounded-full bg-[#EAE3D5]/20 blur-[180px] pointer-events-none z-0" />

      {/* Exquisite Sticky Navigation Header */}
      <Header onNavigate={handleNavigate} />

      <main className="flex-grow z-10 relative pt-18">
        {/* Cinematic Slideshow Hero Section */}
        <Hero onExploreClick={handleExploreClick} />

        {/* Epicurean Trust Banner / Quick Stats Ribbon */}
        <section className="bg-[#2D2926] text-[#FDFCF8] border-y border-[#E5E2D9]/15 py-10 px-6 md:px-12 relative overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#D4BDA0]/30 bg-[#4A5D4E]/15 flex items-center justify-center text-[#D4BDA0]">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-white tracking-wide text-sm sm:text-base">ISO 3632 CATEGORY I</h4>
                <p className="text-[10px] font-mono text-[#D4BDA0] uppercase tracking-widest mt-0.5 font-bold">Laboratory Certified Saffron Crocin Strength</p>
              </div>
            </div>

            <div className="h-px w-16 bg-white/10 md:hidden" />

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#D4BDA0]/30 bg-[#4A5D4E]/15 flex items-center justify-center text-[#D4BDA0]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-white tracking-wide text-sm sm:text-base">24-MONTH AGED GRAINS</h4>
                <p className="text-[10px] font-mono text-[#D4BDA0] uppercase tracking-widest mt-0.5 font-bold">Aged Super Kernel Himalayan Basmati Rice</p>
              </div>
            </div>

            <div className="h-px w-16 bg-white/10 md:hidden" />

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#D4BDA0]/30 bg-[#4A5D4E]/15 flex items-center justify-center text-[#D4BDA0]">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-white tracking-wide text-sm sm:text-base">100% DIRECT ORIGINS</h4>
                <p className="text-[10px] font-mono text-[#D4BDA0] uppercase tracking-widest mt-0.5 font-bold">Traceable Sourcing No Intermediate Middlemen</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quality and Trust Highlights Strip */}
        <section className="bg-[#F5F1E9]/60 border-b border-[#E5E2D9] py-5 px-6 md:px-12 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-4 h-4 text-[#4A5D4E] shrink-0" />
              <span className="text-xs sm:text-sm font-sans font-medium text-[#2D2926]">
                Carefully selected suppliers
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-[#4A5D4E] shrink-0" />
              <span className="text-xs sm:text-sm font-sans font-medium text-[#2D2926]">
                Quality and food safety focused
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-[#4A5D4E] shrink-0" />
              <span className="text-xs sm:text-sm font-sans font-medium text-[#2D2926]">
                Product specifications available on request
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-[#4A5D4E] shrink-0" />
              <span className="text-xs sm:text-sm font-sans font-medium text-[#2D2926]">
                UK and international supply enquiries welcome
              </span>
            </div>
          </div>
        </section>

        {/* Dynamic Animated Catalog Showcase */}
        <Catalog onOpenProduct={(prod) => setSelectedProduct(prod)} />

        {/* Heritage Story, Standards, and Services Timeline */}
        <OurStory />

        {/* Corporate Inquiry & Sourcing Desk Form */}
        <Contact onSubmitted={(orgOrName, interest) => triggerToast(`Procurement request for ${interest} registered for ${orgOrName}.`)} />
      </main>

      {/* Symmetrical Footers & Contacts */}
      <Footer />

      {/* ================== FLOATING PANELS & MODALS ================== */}

      {/* Full Product Detail Modal with Sourcing Inquiry */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onInquirySubmitted={handleInquirySubmitted}
        />
      )}

      {/* Exquisite Sliding Floating Toast Alerts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-[#2D2926] border border-[#4A5D4E] px-5 py-4 rounded-xl shadow-2xl flex items-center gap-4 max-w-md w-[92vw]"
          >
            <div className="w-9 h-9 rounded-full bg-[#4A5D4E] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div className="flex-grow min-w-0 text-left">
              <span className="text-[9px] font-mono text-[#D4BDA0] uppercase tracking-widest font-bold block">
                Corporate Sourcing Notification
              </span>
              <p className="text-xs text-[#FDFCF8] mt-0.5 font-light leading-snug">
                {toastMessage}
              </p>
            </div>
            <button
              id="btn-close-toast"
              onClick={() => setToastMessage(null)}
              className="p-1 text-[#8B8378] hover:text-white cursor-pointer focus:outline-none shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
