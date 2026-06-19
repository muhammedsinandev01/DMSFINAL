"use client";

import Image from "next/image";

export default function IndiaToDubaiSection() {
  return (
    <section
      id="india-dubai"
      className="relative py-24 md:py-32 px-6 md:px-12 bg-[#0F182E] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Context Content */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-widest text-accent-orange uppercase mb-4 block">
              Global Pathway
            </span>
            
            <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-tight mb-6">
              One Learning Journey.<br />
              Multiple Countries.<br />
              <span className="text-gradient-gold-orange">Endless Possibilities.</span>
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 font-display font-black text-sm text-accent-gold mt-1">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-white uppercase mb-1">Begin In India</h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    Build your foundational core inside our Kerala/Kochi ecosystems. Master photography, cinematography, SEO strategy, branding, copywriting, and tool workflows.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 font-display font-black text-sm text-accent-orange mt-1">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-white uppercase mb-1">Expand Across Countries</h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    Spend semesters exploring premium agencies and content landscapes across multiple countries. Engage directly with international clients, shoot on location, and pitch ideas.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 font-display font-black text-sm text-accent-gold mt-1">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-white uppercase mb-1">Global Launch</h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    Complete your pathway with international internship exposure, professional branding, client portfolios, and entrance to global agencies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Globe Image */}
          <div className="lg:col-span-7 relative min-h-[350px] md:min-h-[520px] overflow-hidden">
            <Image
              src="/img/globe.jpg"
              alt="Global learning pathway"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          
        </div>
      </div>
    </section>
  );
}
