import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Award, Globe, ClipboardList, Send, ShieldCheck, Warehouse } from 'lucide-react';
import { useState, FormEvent } from 'react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onInquirySubmitted?: (productName: string) => void;
}

export default function ProductDetailModal({ product, onClose, onInquirySubmitted }: ProductDetailModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    volume: '500kg - 1 Ton',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [refId, setRefId] = useState('');

  if (!product) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API submission
    setTimeout(() => {
      // Generate a realistic B2B quote reference ID
      const randomId = 'AV-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
      setRefId(randomId);
      setIsSubmitting(false);
      setIsSuccess(true);
      
      if (onInquirySubmitted) {
        onInquirySubmitted(product.name);
      }
    }, 1200);
  };

  const volumeOptions = [
    'Trial Samples (Under 25kg)',
    'Pallet Supply (100kg - 500kg)',
    'Wholesale Standard (500kg - 2 Tons)',
    'FCL Container Export (10+ Tons)'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="relative bg-[#FDFCF8] border border-[#E5E2D9] rounded-xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl z-10 flex flex-col md:flex-row text-[#2D2926]"
        >
          {/* Close Button */}
          <button
            id="btn-close-modal"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white hover:bg-[#4A5D4E] hover:text-white text-[#2D2926] border border-[#E5E2D9] hover:border-[#4A5D4E] transition-all cursor-pointer focus:outline-none flex items-center justify-center shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left Column: Media, Certifications & Technical Specs */}
          <div className="md:w-1/2 p-6 md:p-8 flex flex-col gap-6 border-b md:border-b-0 md:border-r border-[#E5E2D9]">
            {/* Image Showcase */}
            <div className="relative rounded-lg overflow-hidden border border-[#E5E2D9] bg-[#F5F1E9] aspect-video md:aspect-[4/3] shadow-inner">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover filter brightness-[0.98]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-[#2D2926] border border-[#D4BDA0]/40 rounded-full px-3 py-1 font-mono text-[9px] text-white tracking-wider flex items-center gap-1.5 shadow-md">
                <Globe className="w-3 h-3 text-[#D4BDA0]" />
                {product.origin}
              </div>
            </div>

            {/* Quality Certifications & Sourcing Heritage */}
            <div className="bg-[#F5F1E9] border border-[#E5E2D9] rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#4A5D4E] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#4A5D4E]" />
                Laboratory Sourcing Verified
              </div>
              <p className="text-xs text-[#5C5751] font-sans font-light leading-relaxed">
                This batch has been tested at source for purity, moisture profile, active essential oil density, and chemical integrity. Zero synthetic additives, fillers, or artificial polishings are permitted.
              </p>
            </div>

            {/* Detailed Technical Specs Table */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-[0.15em] text-[#4A5D4E] font-bold flex items-center gap-2">
                <Warehouse className="w-3.5 h-3.5" />
                Laboratory Calibration profile
              </h4>
              <div className="border border-[#E5E2D9] rounded-lg overflow-hidden bg-white shadow-sm">
                <table className="w-full text-xs font-mono">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value], idx) => (
                      <tr key={idx} className="border-b border-[#E5E2D9] last:border-0 hover:bg-[#F5F1E9] transition-colors">
                        <td className="px-3 py-2.5 text-[#5C5751] font-light border-r border-[#E5E2D9]">{key}</td>
                        <td className="px-3 py-2.5 text-right text-[#2D2926] font-bold">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Culinary Info & Corporate Inquiry Form */}
          <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between gap-6 bg-[#FDFCF8]">
            <div className="space-y-5">
              {/* Category & Rating */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-[0.2em] text-[#4A5D4E] uppercase bg-[#4A5D4E]/10 px-3 py-1 rounded border border-[#4A5D4E]/20 font-bold">
                  {product.category.replace('-', ' ')}
                </span>
                <div className="flex items-center gap-1.5 bg-[#F5F1E9] px-2.5 py-1 rounded border border-[#E5E2D9] text-xs font-mono font-bold text-[#2D2926]">
                  <Award className="w-3.5 h-3.5 text-[#A67B5B]" />
                  <span>Quality Grade 1</span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-serif text-[#2D2926] tracking-tight leading-snug font-bold">
                  {product.name}
                </h3>
                <p className="text-sm text-[#5C5751] leading-relaxed font-sans font-light">
                  {product.description}
                </p>
              </div>

              {/* Gastronomic Pairing Card */}
              <div className="border-l-2 border-[#4A5D4E] bg-[#F5F1E9] p-4 rounded-r-lg space-y-1">
                <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#4A5D4E] font-bold flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#4A5D4E]" /> 
                  Pairing & Culinary Properties
                </h4>
                <p className="text-xs text-[#2D2926] italic leading-relaxed">
                  "{product.pairingSuggestions}"
                </p>
              </div>

              {/* Inquiry Form Block */}
              <div className="border-t border-[#E5E2D9] pt-5 space-y-4">
                <AnimatePresence mode="wait">
                  {!isSuccess ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <ClipboardList className="w-4 h-4 text-[#4A5D4E]" />
                        <h4 className="text-xs font-mono uppercase tracking-wider text-[#4A5D4E] font-bold">
                          Direct Sourcing Inquiry
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Name Input */}
                        <div>
                          <label className="text-[9px] font-mono uppercase tracking-wider text-[#8B8378] font-bold block mb-1">
                            Contact Person *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-white border border-[#E5E2D9] rounded p-2 text-xs font-sans text-[#2D2926] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/20"
                          />
                        </div>

                        {/* Email Input */}
                        <div>
                          <label className="text-[9px] font-mono uppercase tracking-wider text-[#8B8378] font-bold block mb-1">
                            Business Email *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="buyer@hospitality.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-white border border-[#E5E2D9] rounded p-2 text-xs font-sans text-[#2D2926] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/20"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Company Input */}
                        <div>
                          <label className="text-[9px] font-mono uppercase tracking-wider text-[#8B8378] font-bold block mb-1">
                            Company / Distributor *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Elite Grocers Ltd"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full bg-white border border-[#E5E2D9] rounded p-2 text-xs font-sans text-[#2D2926] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/20"
                          />
                        </div>

                        {/* Volume Selection */}
                        <div>
                          <label className="text-[9px] font-mono uppercase tracking-wider text-[#8B8378] font-bold block mb-1">
                            Estimated Intake Volume *
                          </label>
                          <select
                            value={formData.volume}
                            onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                            className="w-full bg-white border border-[#E5E2D9] rounded p-2 text-xs font-sans text-[#2D2926] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/20 cursor-pointer font-medium"
                          >
                            {volumeOptions.map((opt, i) => (
                              <option key={i} value={opt}>{opt}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message Input */}
                      <div>
                        <label className="text-[9px] font-mono uppercase tracking-wider text-[#8B8378] font-bold block mb-1">
                          Custom Packaging, Spec, or Destination Requirements
                        </label>
                        <textarea
                          rows={2}
                          placeholder="e.g. Requires customized multi-wall paper bags, sea cargo shipping CIF Hamburg, or certificate of analysis for chemical purity."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-white border border-[#E5E2D9] rounded p-2 text-xs font-sans text-[#2D2926] placeholder-[#8B8378]/60 focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/20 resize-none"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 bg-[#4A5D4E] hover:bg-[#3D4D41] text-white font-sans font-bold uppercase tracking-wider text-xs py-3 rounded-lg shadow-md transition-all duration-300 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                            />
                            Transmitting secure RFQ...
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            Submit Specifications & Quote Request
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="border border-[#4A5D4E] bg-[#4A5D4E]/10 rounded-xl p-5 text-center space-y-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center mx-auto shadow-md">
                        <Check className="w-6 h-6 stroke-[3]" />
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="text-sm font-sans font-bold text-[#2D2926] uppercase tracking-wider">
                          Inquiry Successfully Logged
                        </h4>
                        <p className="text-xs text-[#4A5D4E] font-mono font-bold select-all">
                          Reference ID: {refId}
                        </p>
                      </div>

                      <p className="text-xs text-[#5C5751] font-sans font-light leading-relaxed max-w-sm mx-auto">
                        Thank you for your interest. A representative from the Avanti Foods Global Sourcing desk will contact you at <span className="font-semibold">{formData.email}</span> within 24 business hours with certified lab analysis documents and a CIF/FOB wholesale quotation.
                      </p>

                      <button
                        id="btn-close-success"
                        onClick={onClose}
                        className="text-xs font-mono uppercase tracking-widest text-[#4A5D4E] hover:underline underline-offset-4 cursor-pointer font-bold"
                      >
                        Return to Catalogue
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
