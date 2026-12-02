import { useState, FormEvent } from 'react';
import { ArrowUp, ArrowRight, Instagram, Linkedin, Facebook, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D2926] text-[#FDFCF8] pt-12 pb-8 px-6 md:px-12 relative overflow-hidden">

      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] rounded-full bg-gradient-to-bl from-[#4A5D4E]/10 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-[#D4BDA0]/5 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-noise opacity-[0.015] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Structured Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-24">

          {/* Brand & Newsletter (Takes 5 columns) */}
          <div className="md:col-span-5 flex flex-col space-y-8">
            <div>
              <img src="/images/avanti-food.png" alt="Avanti Foods Logo" className="h-12 md:h-24 w-auto object-contain brightness-0 invert opacity-90" />
            </div>

            <p className="text-xs text-[#FDFCF8]/60 leading-relaxed font-light max-w-sm">
              Avanti Foods Limited supplies a wide range of quality food ingredients to wholesalers, retailers, manufacturers and food businesses in the UK and international markets. We focus on trusted sourcing, competitive pricing and reliable service.
            </p>

            <div className="pt-2 space-y-2">
              <p className="text-xs text-[#FDFCF8]/70 font-light max-w-sm">
                Keep up to date with our latest products, new arrivals and company news. Sign up to receive updates from Avanti Foods.
              </p>
              <form onSubmit={handleSubscribe} className="w-full relative group max-w-sm">
                <input
                  type="email"
                  required
                  placeholder="Join our newsletter"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FDFCF8]/5 border border-[#FDFCF8]/10 rounded-xl py-3 pl-4 pr-12 text-sm font-sans text-[#FDFCF8] placeholder-[#FDFCF8]/40 focus:border-[#D4BDA0] focus:bg-[#FDFCF8]/10 focus:outline-none transition-all shadow-inner"
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#4A5D4E] hover:bg-[#3D4D41] rounded-lg text-white transition-all cursor-pointer disabled:opacity-50"
                >
                  {subscribed ? (
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4BDA0] px-1">Done</span>
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5" />
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block md:col-span-1"></div>

          {/* Directory Column (Takes 3 columns) */}
          <div className="md:col-span-3 flex flex-col space-y-6">
            <h4 className="text-[10px] font-mono text-[#D4BDA0] uppercase tracking-[0.2em] font-bold border-b border-[#FDFCF8]/10 pb-4">
              Directory
            </h4>
            <ul className="space-y-4 text-xs font-light text-[#FDFCF8]/70">
              <li><a href="#catalog" className="hover:text-[#D4BDA0] hover:translate-x-1 transition-all inline-block">Products</a></li>
              <li><a href="#story" className="hover:text-[#D4BDA0] hover:translate-x-1 transition-all inline-block">About Us</a></li>
              <li><a href="#standards" className="hover:text-[#D4BDA0] hover:translate-x-1 transition-all inline-block">Our Sourcing &amp; Quality</a></li>
              <li><a href="#services" className="hover:text-[#D4BDA0] hover:translate-x-1 transition-all inline-block">Wholesale Services</a></li>
              <li><a href="#contact" className="hover:text-[#D4BDA0] hover:translate-x-1 transition-all inline-block">Contact Us</a></li>
              <li><a href="#contact" className="hover:text-[#D4BDA0] hover:translate-x-1 transition-all inline-block">Privacy Policy</a></li>
              <li><a href="#contact" className="hover:text-[#D4BDA0] hover:translate-x-1 transition-all inline-block">Cookie Policy</a></li>
              <li><a href="#contact" className="hover:text-[#D4BDA0] hover:translate-x-1 transition-all inline-block">Terms &amp; Conditions</a></li>
            </ul>
          </div>

          {/* Contact & Socials (Takes 3 columns) */}
          <div className="md:col-span-3 flex flex-col space-y-6">
            <h4 className="text-[10px] font-mono text-[#D4BDA0] uppercase tracking-[0.2em] font-bold border-b border-[#FDFCF8]/10 pb-4">
              Contact
            </h4>

            <div className="space-y-4 text-xs font-light text-[#FDFCF8]/70">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#FDFCF8]/40 shrink-0" />
                <span>[Insert monitored business email address]</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FDFCF8]/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  Avanti Foods Limited<br />[Insert confirmed address]
                </span>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FDFCF8]/5 border border-[#FDFCF8]/10 text-[#FDFCF8]/80 hover:text-[#D4BDA0] hover:border-[#D4BDA0] hover:bg-[#FDFCF8]/10 transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FDFCF8]/5 border border-[#FDFCF8]/10 text-[#FDFCF8]/80 hover:text-[#D4BDA0] hover:border-[#D4BDA0] hover:bg-[#FDFCF8]/10 transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FDFCF8]/5 border border-[#FDFCF8]/10 text-[#FDFCF8]/80 hover:text-[#D4BDA0] hover:border-[#D4BDA0] hover:bg-[#FDFCF8]/10 transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Massive Brand Watermark */}
        <div className="w-full border-t border-[#FDFCF8]/10 pt-16 pb-8 flex flex-col items-center overflow-hidden">
          <h1 className="font-serif font-black text-[#FDFCF8]/5 text-[13vw] sm:text-[10vw] leading-none tracking-tighter select-none whitespace-nowrap">
            AVANTI FOODS
          </h1>
        </div>

        {/* Absolute Bottom Bar */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 text-[10px] font-mono text-[#FDFCF8]/40 uppercase tracking-widest">
          <span>© {new Date().getFullYear()} Avanti Foods Limited. All rights reserved.</span>
          <span>Serving customers in the UK and international markets.</span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#D4BDA0] transition-colors cursor-pointer group"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
