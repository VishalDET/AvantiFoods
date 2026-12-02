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
    org: '',
    email: '',
    phone: '',
    country: '',
    enquiryType: 'wholesale supply',
    interest: '',
    quantity: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      onSubmitted(formData.org || formData.name, formData.interest || formData.enquiryType);

      setTimeout(() => {
        setSuccess(false);
        setFormData({
          name: '',
          org: '',
          email: '',
          phone: '',
          country: '',
          enquiryType: 'wholesale supply',
          interest: '',
          quantity: '',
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
        <AnimatedHeading
          badgeText="Contact Us"
          badgeIcon={<Mail className="w-3.5 h-3.5" />}
          title="Let's Talk About Your Requirements."
          highlightWord="Requirements."
          description="Looking for a reliable supplier of food ingredients? Contact Avanti Foods to discuss your product requirements, bulk quantities, specifications, pricing or international supply enquiries. Tell us what you need and our team will get back to you to discuss the next steps."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Panel: Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="p-8 rounded-2xl border border-[#E5E2D9] bg-[#F5F1E9]/30 space-y-6 shadow-sm">
              <h3 className="font-serif font-bold text-xl text-[#2D2926]">Avanti Foods Limited</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-[#8B8378] uppercase tracking-wider font-semibold">Registered / Trading Address</span>
                    <p className="text-sm font-sans text-[#2D2926] font-semibold mt-0.5">
                      [Insert confirmed address]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-[#8B8378] uppercase tracking-wider font-semibold">Email</span>
                    <p className="text-sm font-sans text-[#2D2926] font-semibold mt-0.5">
                      [Insert monitored business email address]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-[#8B8378] uppercase tracking-wider font-semibold">Telephone</span>
                    <p className="text-sm font-sans text-[#2D2926] font-semibold mt-0.5">
                      [Insert business telephone number]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-[#8B8378] uppercase tracking-wider font-semibold">Enquiry Hours</span>
                    <p className="text-sm text-[#2D2926] font-semibold mt-0.5">
                      [Insert confirmed UK business hours]
                    </p>
                  </div>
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
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Your name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Company name</label>
                        <input
                          type="text"
                          name="org"
                          required
                          placeholder="Company name"
                          value={formData.org}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Business email address</label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="name@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Telephone number</label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Telephone number"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Country</label>
                        <input
                          type="text"
                          name="country"
                          placeholder="Country"
                          value={formData.country}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Type of enquiry</label>
                        <select
                          name="enquiryType"
                          value={formData.enquiryType}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all cursor-pointer font-semibold"
                        >
                          <option value="product">Product</option>
                          <option value="wholesale supply">Wholesale supply</option>
                          <option value="sourcing">Sourcing</option>
                          <option value="export">Export</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Products of interest</label>
                        <input
                          type="text"
                          name="interest"
                          placeholder="e.g. Basmati rice, pulses, whole spices"
                          value={formData.interest}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Estimated quantity or order frequency</label>
                        <input
                          type="text"
                          name="quantity"
                          placeholder="e.g. Sample, pallet, regular monthly order"
                          value={formData.quantity}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#E5E2D9] rounded-lg py-3 px-4 text-xs font-sans text-[#2D2926] placeholder-[#8B8378] focus:border-[#4A5D4E] focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]/30 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-[#4A5D4E] uppercase tracking-wider font-bold">Message</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Tell us about your product requirements, pack sizes, specifications or delivery destination..."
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
                          <span>Speak to Our Team</span>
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
                    <h3 className="font-serif font-bold text-2xl text-[#2D2926]">Enquiry Received</h3>
                    <p className="text-xs text-[#5C5751] max-w-sm leading-relaxed font-sans font-light">
                      Thank you for your enquiry. Our team will review your requirements and get back to you to discuss the next steps.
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
