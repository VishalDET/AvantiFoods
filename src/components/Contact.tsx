import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import AnimatedHeading from './AnimatedHeading';

interface ContactProps {
  onSubmitted: (name: string, product: string) => void;
}

export default function Contact({ onSubmitted }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    org: '',
    interest: 'Saffron',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      onSubmitted(formData.org || formData.name, formData.interest);
      
      // Reset success state after a few seconds
      setTimeout(() => {
        setSuccess(false);
        setFormData({
          name: '',
          email: '',
          org: '',
          interest: 'Saffron',
          message: ''
        });
      }, 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-[#FDFCF8] text-[#2D2926] relative overflow-hidden border-t border-[#E5E2D9]">
      <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none" />
      <div className="absolute top-1/4 -right-1/4 w-[40vw] h-[40vw] rounded-full bg-[#D4BDA0]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-1/4 w-[40vw] h-[40vw] rounded-full bg-[#4A5D4E]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Heading */}
        <AnimatedHeading
          badgeText="Bespoke Trade & Sourcing"
          badgeIcon={<Mail className="w-3.5 h-3.5" />}
          title="Establish Direct Sourcing Connections"
          highlightWord="Connections"
          description="Inquire about custom bulk pricing, lab certificate validation, packaging specifications, or schedule a physical estate inspection. Our corporate desk responds within 12 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Panel: Contact Info & Touchpoints */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Direct Channels Card */}
            <div className="p-8 rounded-2xl border border-[#E5E2D9] bg-[#F5F1E9]/30 space-y-6 shadow-sm">
              <h3 className="font-serif font-bold text-xl text-[#2D2926]">Direct Procurement</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-[#8B8378] uppercase tracking-wider font-semibold">Corporate Email</span>
                    <a href="mailto:purveyors@avantifoods.com" className="text-sm font-sans text-[#2D2926] hover:text-[#4A5D4E] transition-colors font-semibold mt-0.5 block">
                      purveyors@avantifoods.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-[#8B8378] uppercase tracking-wider font-semibold">Direct Desk Line</span>
                    <a href="tel:+1800282684" className="text-sm font-sans text-[#2D2926] hover:text-[#4A5D4E] transition-colors font-semibold mt-0.5 block">
                      +1 (800) AVANTI-FOODS
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-[#8B8378] uppercase tracking-wider font-semibold">Operating Hours</span>
                    <p className="text-sm text-[#2D2926] font-semibold mt-0.5">
                      Mon - Fri • 08:00 - 18:00 GMT
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sourcing Locations */}
            <div className="space-y-4">
              <h4 className="font-mono text-[10px] tracking-widest text-[#A67B5B] uppercase font-bold">Global Sourcing Hubs</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#2D2926] font-bold font-serif">
                    <MapPin className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    Herat Valleys
                  </div>
                  <span className="text-[10px] font-mono text-[#8B8378]">Saffron Sieve Labs</span>
                </div>
                <div className="p-4 rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#2D2926] font-bold font-serif">
                    <MapPin className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    Himalayan Slopes
                  </div>
                  <span className="text-[10px] font-mono text-[#8B8378]">Basmati Wooden Silos</span>
                </div>
                <div className="p-4 rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#2D2926] font-bold font-serif">
                    <MapPin className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    Kerala Estates
                  </div>
                  <span className="text-[10px] font-mono text-[#8B8378]">Bold Cardamom Drying</span>
                </div>
                <div className="p-4 rounded-xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#2D2926] font-bold font-serif">
                    <MapPin className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    London Office
                  </div>
                  <span className="text-[10px] font-mono text-[#8B8378]">International Logistics</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-8 md:p-10 rounded-2xl border border-[#E5E2D9] bg-[#FDFCF8] shadow-lg relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!success ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Contact Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="e.g. Johnathan Vance"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Business Email</label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="e.g. j.vance@gastronomique.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Organization / Hotel</label>
                        <input
                          type="text"
                          name="org"
                          required
                          placeholder="e.g. Michelin Star Group"
                          value={formData.org}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Core Sourcing Interest</label>
                        <select
                          name="interest"
                          value={formData.interest}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all cursor-pointer font-semibold"
                        >
                          <option value="Saffron">Super Negin Saffron</option>
                          <option value="Basmati Rice">Aged Basmati Rice</option>
                          <option value="Cardamom">Bold Green Cardamom</option>
                          <option value="Sidr Honey">Monofloral Sidr Honey</option>
                          <option value="Custom Blends">Custom Spice Formulations</option>
                          <option value="Other">Other Wholesale Portfolio</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Inquiry Specifications</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Provide details on expected monthly volume, target delivery ports, or specific molecular grades required..."
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-[#4A5D4E] hover:bg-[#3D4D41] text-white py-4 rounded-xl text-xs font-sans font-bold uppercase tracking-widest shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer disabled:bg-[#8B8378] group"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Transmit Sourcing Request</span>
                          <Send className="w-4 h-4 text-[#D4BDA0] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-[-1px]" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 flex flex-col items-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#4A5D4E]/10 flex items-center justify-center text-[#4A5D4E] border border-[#4A5D4E]/20">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif font-bold text-2xl text-[#2D2926]">Transmission Successful</h3>
                    <p className="text-xs text-[#5C5751] max-w-sm leading-relaxed font-sans font-light">
                      Thank you. Your corporate inquiry has been logged in our secure sourcing registry. A regional procurement director will contact your desk shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
