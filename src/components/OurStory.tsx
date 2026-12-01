import { STORIES, TESTIMONIALS } from '../data';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Truck, Users, Quote, ArrowUpRight, Scale, Star } from 'lucide-react';
import AnimatedHeading from './AnimatedHeading';

export default function OurStory() {
  return (
    <div className="bg-[#FDFCF8] text-[#2D2926] font-sans">
      
      {/* ================== STORY SECTION ================== */}
      <section id="story" className="py-24 px-6 md:px-12 border-t border-[#E5E2D9] relative overflow-hidden">
        {/* Natural organic noise overlay */}
        <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-[#4A5D4E]/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Image & Slogan */}
          <div className="lg:col-span-5 space-y-8">
            <AnimatedHeading
              align="left"
              badgeText="Est. 1988 • Our Heritage"
              badgeIcon={<Award className="w-3.5 h-3.5 animate-pulse" />}
              title="Sourcing Pure Gastronomic Authenticity"
              highlightWord="Authenticity"
              description="At Avanti Foods, we do not simply supply ingredients; we protect ancient culinary cultures. Our founders began with a singular focus: to establish traceable relationships with generational farmers. By cutting out global middlemen, we ensure that premium commodities arrive at your kitchen with their natural volatiles, color density, and pristine qualities fully intact."
            />

            {/* Immersive Photo Frame */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden border border-[#E5E2D9] bg-[#F5F1E9] aspect-[4/3] shadow-lg group cursor-pointer"
            >
              <img
                src="/images/natural_tones_hero_banner_1783066384596.jpg"
                alt="Harvesting high-grade saffron"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/40 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 font-mono text-[9px] text-[#FDFCF8] uppercase tracking-widest bg-[#2D2926]/90 px-3.5 py-1.5 border border-[#D4BDA0]/20 rounded-full shadow-md">
                Hand-harvested fields at sunrise
              </div>
            </motion.div>
          </div>

          {/* Right Block: Interactive Timeline */}
          <div className="lg:col-span-7 space-y-12 pl-4 lg:pl-16 relative ml-4 lg:ml-0">
            {/* Animated vertical timeline connector */}
            <div className="absolute left-[3px] lg:left-[11px] top-4 bottom-4 w-[1px] bg-gradient-to-b from-[#4A5D4E]/80 via-[#D4BDA0]/50 to-transparent" />

            {STORIES.map((story, i) => (
              <motion.div
                key={story.year}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
                className="relative pl-8 group"
              >
                {/* Timeline node circle glow */}
                <div className="absolute left-[-2px] lg:left-[6px] top-2 w-[11px] h-[11px] rounded-full border-2 border-[#A67B5B] bg-[#FDFCF8] group-hover:bg-[#4A5D4E] group-hover:border-[#4A5D4E] group-hover:shadow-[0_0_12px_rgba(74,93,78,0.3)] transition-all duration-300 z-10" />
                
                <span className="font-serif text-3xl text-[#A67B5B] font-bold tracking-tight block group-hover:translate-x-1 transition-transform duration-300">
                  {story.year}
                </span>
                
                <h4 className="text-lg text-[#2D2926] font-bold font-serif tracking-tight mt-1 group-hover:text-[#4A5D4E] transition-colors duration-300">
                  {story.title}
                </h4>
                
                <p className="text-xs sm:text-sm text-[#5C5751] leading-relaxed mt-2 font-light max-w-xl">
                  {story.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ================== STANDARDS SECTION ================== */}
      <section id="standards" className="py-24 px-6 md:px-12 bg-[#F5F1E9]/50 border-t border-b border-[#E5E2D9] relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-[0.01] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] rounded-full bg-[#4A5D4E]/3 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Section title */}
          <AnimatedHeading
            badgeText="Laboratory Tested & Certified"
            badgeIcon={<Scale className="w-3.5 h-3.5" />}
            title="Our Uncompromising Standards"
            highlightWord="Standards"
            description="Every single shipment passing through our warehouse undergoes rigorous molecular and physical testing to ensure compliance with premium global standards."
          />

          {/* Standards Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Standard 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, borderColor: '#4A5D4E', shadow: '0 20px 40px rgba(74,93,78,0.06)' }}
              transition={{ duration: 0.4 }}
              className="p-8 rounded-2xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-6 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] font-mono font-bold text-sm group-hover:bg-[#4A5D4E] group-hover:text-white transition-colors duration-300">
                  01
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2D2926] group-hover:text-[#4A5D4E] transition-colors">ISO 3632 Saffron Certification</h3>
                <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                  Our saffron is chemical-fingerprinted via High-Performance Liquid Chromatography (HPLC) to verify crocin coloring levels above 240, classifying it strictly as Category I, the absolute highest global standard.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E2D9] flex items-center justify-between text-[10px] font-mono text-[#8B8378]">
                <span>TESTED INDEX: CROCIN</span>
                <span className="text-[#4A5D4E] font-bold">&gt; 240 USP UNIT</span>
              </div>
            </motion.div>

            {/* Standard 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -6, borderColor: '#4A5D4E', shadow: '0 20px 40px rgba(74,93,78,0.06)' }}
              className="p-8 rounded-2xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-6 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] font-mono font-bold text-sm group-hover:bg-[#4A5D4E] group-hover:text-white transition-colors duration-300">
                  02
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2D2926] group-hover:text-[#4A5D4E] transition-colors">Himalayan Basmati Maturation</h3>
                <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                  Our Super Kernel rice is stored in state-of-the-art temperature-controlled wooden silos for 12 to 24 months. Ageing dehydrates moisture, locking in concentrated nutty flavor compounds and guaranteeing maximum lengthwise kernel expansion.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E2D9] flex items-center justify-between text-[10px] font-mono text-[#8B8378]">
                <span>MATURATION LOCK</span>
                <span className="text-[#4A5D4E] font-bold">12 - 24 MONTHS</span>
              </div>
            </motion.div>

            {/* Standard 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -6, borderColor: '#4A5D4E', shadow: '0 20px 40px rgba(74,93,78,0.06)' }}
              className="p-8 rounded-2xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-6 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E] font-mono font-bold text-sm group-hover:bg-[#4A5D4E] group-hover:text-white transition-colors duration-300">
                  03
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2D2926] group-hover:text-[#4A5D4E] transition-colors">Cold-Chain Moisture Lock</h3>
                <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                  To prevent moisture spoilage, lipid decomposition, or the evaporation of volatile essential oils in cardamom and honeys, all storage chambers are sealed with argon-gas purging and monitored under stable temperatures.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E2D9] flex items-center justify-between text-[10px] font-mono text-[#8B8378]">
                <span>CLIMATE INDEX</span>
                <span className="text-[#4A5D4E] font-bold">STABLE 14°C CHILL</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ================== SERVICES SECTION ================== */}
      <section id="services" className="py-24 px-6 md:px-12 relative overflow-hidden bg-[#FDFCF8]">
        <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatedHeading
              align="left"
              badgeText="Bespoke Purveying"
              badgeIcon={<Users className="w-3.5 h-3.5" />}
              title="Tailored Institutional Solutions"
              highlightWord="Solutions"
              description="We provide highly structured commercial and logistics solutions to elite restaurants, luxury hotels, national spice packagers, and corporate gifting offices. Our dedicated export desk ensures frictionless customs routing, lab documentation, and bulk packing customized to your exact specifications."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 animate-fadeIn">
              <div className="border border-[#E5E2D9] bg-[#F5F1E9]/30 rounded-xl p-5 space-y-2 hover:border-[#4A5D4E]/30 transition-colors duration-300 shadow-sm">
                <h4 className="text-xs font-mono text-[#4A5D4E] uppercase font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#4A5D4E]" /> Custom Blending
                </h4>
                <p className="text-[11px] text-[#5C5751] leading-relaxed font-light">
                  Private custom formulations of organic spices, tea leaves, and honeys tailored to signature brand notes.
                </p>
              </div>
              <div className="border border-[#E5E2D9] bg-[#F5F1E9]/30 rounded-xl p-5 space-y-2 hover:border-[#4A5D4E]/30 transition-colors duration-300 shadow-sm">
                <h4 className="text-xs font-mono text-[#4A5D4E] uppercase font-bold flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#4A5D4E]" /> Global Dispatch
                </h4>
                <p className="text-[11px] text-[#5C5751] leading-relaxed font-light">
                  Vapor-sealed bulk and retail-ready freight shipping under air and sea bills of lading.
                </p>
              </div>
            </div>
          </div>

          {/* Right Block: Image & Certifications */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#E5E2D9] bg-[#F5F1E9] aspect-square md:aspect-[4/3] shadow-lg group cursor-pointer">
              <img
                src="/images/saffron_threads_1783066400769.jpg"
                alt="Teacup with saffron steeping"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/30 to-transparent opacity-75" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                  <span className="text-[9px] font-mono bg-[#4A5D4E] text-white font-bold px-3 py-1.5 rounded-full border border-[#4A5D4E]/40 uppercase tracking-widest flex items-center gap-1 shadow-md hover:bg-[#3D4D41] transition-colors duration-300">
                    Certified Organic <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="space-y-2 bg-[#FDFCF8]/95 border border-[#E5E2D9] p-5 rounded-xl backdrop-blur-md max-w-sm shadow-lg text-[#2D2926]">
                  <h4 className="text-xs font-serif font-bold text-[#4A5D4E] uppercase tracking-wider">Avanti Lab Gifting Series</h4>
                  <p className="text-[10px] text-[#5C5751] font-light leading-relaxed">
                    Custom-designed mahogany boxes containing labeled vials of Super Negin Saffron, green cardamom pods, and raw Sidr Honey. Perfect for high-tier corporate gifting.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ================== TESTIMONIALS SECTION ================== */}
      <section className="py-24 px-6 md:px-12 bg-[#F5F1E9]/30 border-t border-[#E5E2D9] relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-[0.01] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto space-y-16">
          
          <AnimatedHeading
            badgeText="Stories from award-winning kitchens"
            badgeIcon={<Star className="w-3.5 h-3.5 fill-[#4A5D4E] text-[#4A5D4E]" />}
            title="Trusted by Master Epicureans"
            highlightWord="Epicureans"
            description="Our wholesale shipments and lab-certified ingredients are trusted by Michelin-starred culinary professionals, luxury hotel chefs, and food scientists worldwide."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((test, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="p-8 rounded-2xl border border-[#E5E2D9] bg-[#FDFCF8] hover:border-[#4A5D4E]/30 transition-all duration-300 flex flex-col justify-between gap-8 relative group cursor-pointer shadow-sm hover:shadow-md"
              >
                <Quote className="w-10 h-10 text-[#4A5D4E]/5 absolute top-6 right-6 group-hover:scale-110 group-hover:text-[#4A5D4E]/10 transition-all duration-300" />
                
                <p className="text-sm sm:text-base text-[#5C5751] leading-relaxed italic font-light">
                  "{test.quote}"
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-[#E5E2D9]/60">
                  <img
                    src={test.image}
                    alt={test.author}
                    className="w-12 h-12 rounded-full border border-[#E5E2D9] object-cover shadow-inner group-hover:border-[#4A5D4E] transition-colors"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="text-sm text-[#2D2926] font-bold tracking-tight">{test.author}</h5>
                    <span className="text-[10px] text-[#A67B5B] block font-mono uppercase mt-0.5 tracking-wider">{test.title}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
