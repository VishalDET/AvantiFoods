import { motion } from 'motion/react';
import { Award, ShieldCheck, Truck, Users, Scale, Package, FileText, Globe } from 'lucide-react';
import AnimatedHeading from './AnimatedHeading';

export default function OurStory() {
  return (
    <div className="bg-[#FDFCF8] text-[#2D2926] font-sans">
      
      {/* ================== ABOUT US SECTION ================== */}
      <section id="story" className="py-24 px-6 md:px-12 border-t border-[#E5E2D9] relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-[#4A5D4E]/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Heading & Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatedHeading
              align="left"
              badgeText="About Us"
              badgeIcon={<Award className="w-3.5 h-3.5" />}
              title="Good Food Starts with Good Ingredients."
              highlightWord="Ingredients."
              description="Avanti Foods Limited is a wholesale supplier of quality food ingredients, serving retailers, wholesalers, manufacturers, caterers and other food businesses across the UK and international markets."
            />

            <div className="space-y-4 text-sm text-[#5C5751] leading-relaxed font-light">
              <p>
                Our range includes spices, pulses, lentils, rice, grains, millets, nuts, flours and a variety of other food products. We work with suppliers and producers in different markets to source products that meet our customers&apos; requirements for quality, consistency and value.
              </p>
              <p>
                We believe that strong supplier relationships and a clear understanding of our customers&apos; needs are essential to providing a reliable service. Whether a customer is looking for regular wholesale supplies, a particular product grade or a new sourcing opportunity, our team aims to make the process straightforward.
              </p>
              <p>
                Our goal is to build long-term business relationships through good products, fair pricing, responsive service and dependable supply.
              </p>
            </div>
          </div>

          {/* Right Block: Immersive Photo Frame */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#E5E2D9] bg-[#F5F1E9] aspect-[4/3] shadow-lg group"
          >
            <img
              src="/images/natural_tones_hero_banner_1783066384596.jpg"
              alt="Avanti Foods ingredients"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/40 via-transparent to-transparent opacity-80" />
          </motion.div>

        </div>
      </section>

      {/* ================== SOURCING & QUALITY SECTION ================== */}
      <section id="standards" className="py-24 px-6 md:px-12 bg-[#F5F1E9]/50 border-t border-b border-[#E5E2D9] relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-[0.01] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] rounded-full bg-[#4A5D4E]/3 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto space-y-12">
          
          <AnimatedHeading
            badgeText="Our Sourcing & Quality"
            badgeIcon={<Scale className="w-3.5 h-3.5" />}
            title="Quality Matters at Every Stage."
            highlightWord="Stage."
            description="We understand that quality and consistency are important to every food business. We work with selected suppliers and manufacturers and request relevant product information to help ensure that products are suitable for our customers' requirements."
          />

          <p className="text-sm text-[#5C5751] font-sans font-light leading-relaxed max-w-3xl mx-auto text-center">
            Depending on the product and supplier, supporting information may include product specifications, ingredient and allergen details, origin information, food safety documentation and certificates or test reports.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-8 rounded-2xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-4 shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#2D2926]">Supplier standards and certification</h3>
              <p className="text-xs sm:text-sm text-[#5C5751] leading-relaxed font-light">
                Where applicable, we work with suppliers whose operations are supported by recognised food safety and quality management standards. Relevant supplier certificates and supporting documents can be made available on request, subject to the product and supplier.
              </p>
              <p className="text-xs sm:text-sm text-[#5C5751] leading-relaxed font-light">
                Only list certifications that are current and relevant to the supplier and product concerned. The original document mentions BRC/BRCGS, FDA and ISO. Confirm the exact certificate or registration, certificate holder, scope, site and validity before displaying any logo or claim.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="p-8 rounded-2xl border border-[#E5E2D9] bg-[#FDFCF8] space-y-4 shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-[#4A5D4E]/5 border border-[#4A5D4E]/15 flex items-center justify-center text-[#4A5D4E]">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#2D2926]">Product testing and specifications</h3>
              <p className="text-xs sm:text-sm text-[#5C5751] leading-relaxed font-light">
                Product specifications and test reports may be available for selected products. Please contact our team if you require information such as grade, size, moisture, microbiological criteria, contaminants or other product parameters.
              </p>
            </motion.div>
          </div>

          <div className="flex justify-center pt-2">
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#4A5D4E] hover:bg-[#3D4D41] text-white font-sans font-bold uppercase tracking-wider text-xs px-7 py-3.5 rounded-full shadow-md transition-all duration-300 cursor-pointer"
            >
              Discuss Your Requirements
            </button>
          </div>
        </div>
      </section>

      {/* ================== WHOLESALE SERVICES SECTION ================== */}
      <section id="services" className="py-24 px-6 md:px-12 relative overflow-hidden bg-[#FDFCF8]">
        <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto space-y-12">
          <AnimatedHeading
            align="center"
            badgeText="Wholesale Services"
            badgeIcon={<Users className="w-3.5 h-3.5" />}
            title="Supply Solutions for Your Business"
            highlightWord="Business"
            description="We work with businesses of different sizes, from independent retailers to wholesalers, manufacturers and food service operators. Our team can discuss product requirements, volumes, packaging and delivery arrangements to help identify a suitable supply option."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-[#E5E2D9] bg-[#F5F1E9]/30 rounded-xl p-6 space-y-2.5 shadow-sm">
              <h4 className="text-xs font-mono text-[#4A5D4E] uppercase font-bold flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#4A5D4E]" /> Wholesale and bulk supply
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                A broad range of food ingredients for trade customers, with order quantities and availability confirmed at the quotation stage.
              </p>
            </div>

            <div className="border border-[#E5E2D9] bg-[#F5F1E9]/30 rounded-xl p-6 space-y-2.5 shadow-sm">
              <h4 className="text-xs font-mono text-[#4A5D4E] uppercase font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#4A5D4E]" /> Product sourcing
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                If you are looking for a particular ingredient, grade or origin, speak to our team about your requirements. We will advise whether we can source a suitable option.
              </p>
            </div>

            <div className="border border-[#E5E2D9] bg-[#F5F1E9]/30 rounded-xl p-6 space-y-2.5 shadow-sm">
              <h4 className="text-xs font-mono text-[#4A5D4E] uppercase font-bold flex items-center gap-2">
                <Package className="w-4 h-4 text-[#4A5D4E]" /> Packaging options
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                Packaging formats and weights vary by product. Ask us about available bulk bags, trade packs and other packaging options.
              </p>
            </div>

            <div className="border border-[#E5E2D9] bg-[#F5F1E9]/30 rounded-xl p-6 space-y-2.5 shadow-sm">
              <h4 className="text-xs font-mono text-[#4A5D4E] uppercase font-bold flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#4A5D4E]" /> Samples and specifications
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                Where available, we can discuss product samples and provide specification information to help you assess suitability before placing an order.
              </p>
            </div>

            <div className="border border-[#E5E2D9] bg-[#F5F1E9]/30 rounded-xl p-6 space-y-2.5 shadow-sm">
              <h4 className="text-xs font-mono text-[#4A5D4E] uppercase font-bold flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#4A5D4E]" /> International enquiries
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                We welcome enquiries from international buyers and distributors. Export availability, documentation, freight and delivery terms are agreed on a case-by-case basis.
              </p>
            </div>

            <div className="border border-[#E5E2D9] bg-[#F5F1E9]/30 rounded-xl p-6 space-y-2.5 shadow-sm">
              <h4 className="text-xs font-mono text-[#4A5D4E] uppercase font-bold flex items-center gap-2">
                <Package className="w-4 h-4 text-[#4A5D4E]" /> Order quantities
              </h4>
              <p className="text-xs text-[#5C5751] leading-relaxed font-light">
                Whether you need a sample, a regular wholesale order or a larger shipment, contact our team to discuss quantities, availability and delivery options.
              </p>
            </div>
          </div>

          <p className="text-sm text-[#5C5751] text-center font-light max-w-3xl mx-auto">
            Whether you need a sample, a regular wholesale order or a larger shipment, contact our team to discuss quantities, availability and delivery options.
          </p>
        </div>
      </section>

    </div>
  );
}
