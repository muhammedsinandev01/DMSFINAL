"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

interface HeroSectionProps {
  onOpenConsultation: () => void;
}

export default function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full bg-black flex items-center justify-start px-6 py-24 md:px-12"
    >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/img/DMS COVER.png"
            alt="Dock Media School Facebook cover"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-100"
            priority
          />
        </div>

        {/* Background gradient from the previous section to text section */}
        <div className="absolute inset-0 z-[0] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,rgba(0,0,0,0.55)_100%)] pointer-events-none" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/80 via-black/35 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-b from-transparent to-[#0F182E] pointer-events-none" />

        <div className="relative z-20 flex max-w-2xl flex-col items-start text-left md:ml-8 lg:ml-16">
          <div className="mb-6">
            <span className="mb-4 block text-[10px] font-semibold tracking-widest text-accent-gold uppercase md:text-xs">
            
            </span>
          </div>
          <div className="flex flex-col items-start">
            <h2
              className="hero-typing-title mb-5 max-w-full text-[1.45rem] font-display font-extrabold leading-tight text-white uppercase sm:text-4xl md:max-w-3xl md:text-5xl"
              aria-label="From Your First Project To Your First Paycheque."
            >
              <span className="hero-typing-line" style={{ "--typing-steps": 23 } as CSSProperties}>
                From Your First Project
              </span>
              <span
                className="hero-typing-line hero-typing-line-delay text-gradient-gold-orange"
                style={{ "--typing-steps": 24 } as CSSProperties}
              >
                To Your First Paycheque.
              </span>
            </h2>

            <p className="mb-5 max-w-xl text-base font-semibold text-white/90 sm:text-lg md:text-xl">
              A Professional Media Institution Built Inside The Industry.
            </p>

            <p className="mb-8 max-w-2xl text-xs leading-relaxed text-white/65 sm:text-sm md:text-base">
              Not inside classrooms. Not inside textbooks. Inside real production houses, real campaigns, real brands, and real client work. Dock Media School is where aspiring creators, marketers, filmmakers, designers, and media professionals learn by creating, producing, and delivering actual work that matters.
            </p>

            <div className="flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center sm:gap-6">
              <button
                onClick={onOpenConsultation}
                className="w-full rounded-full bg-gradient-dock px-7 py-3.5 font-display text-sm font-bold text-white shadow-[0_0_30px_rgba(235,60,77,0.25)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(235,60,77,0.4)] active:scale-98 sm:w-auto"
              >
                Apply Now
              </button>
              <button
                onClick={onOpenConsultation}
                className="w-full rounded-full border border-white/10 bg-white/5 px-7 py-3.5 font-display text-sm font-bold text-white transition-all duration-300 hover:border-white/20 hover:bg-white/10 active:scale-98 sm:w-auto"
              >
                Book Free Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
  );
}
