import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Matches the "Blueprint" design language from About.tsx:
 * near-black base, faint schematic grid, signal-teal accent (#5EEAD4),
 * JetBrains Mono for system-readout labels, Space Grotesk for display type.
 *
 * Fonts assumed loaded globally (add once in index.html <head>):
 * <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500&display=swap" rel="stylesheet">
 */

const Home: React.FC = () => {
  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
        .fromTo(headlineRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.1, ease: 'power4.out' },
          '-=0.5'
        )
        .fromTo(subheadlineRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.7'
        )
        .fromTo(ctaRef.current,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(visualRef.current,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
          '-=0.9'
        )
        .fromTo('.trace-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'power2.inOut' },
          '-=0.8'
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      className="grid-bg min-h-screen bg-[#0A0D10] text-[#E8EDF2] flex items-center pt-20 relative overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .grid-bg {
          background-image:
            linear-gradient(rgba(94,234,212,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(94,234,212,0.05) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        .trace-line { transform-origin: left center; }
        @keyframes pulse-node {
          0%, 100% { box-shadow: 0 0 0 0 rgba(94,234,212,0.55); }
          50% { box-shadow: 0 0 0 6px rgba(94,234,212,0); }
        }
        .node { animation: pulse-node 2.2s ease-out infinite; }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          <div className="space-y-10">
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-3 px-5 py-2.5 border border-white/15 rounded-full font-mono text-xs tracking-[2px] text-[#5EEAD4]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4] node" />
              TOMYX TECH — OPERATING SINCE 2024
            </div>

            <h1
              ref={headlineRef}
              className="font-display text-6xl md:text-[5.5rem] leading-[1.03] font-bold tracking-[-2.5px]"
            >
              DIGITAL<br />
              SYSTEMS THAT<br />
              <span className="text-[#5EEAD4]">DELIVER</span>
            </h1>

            <p ref={subheadlineRef} className="text-xl md:text-2xl text-[#9BA6B0] max-w-md leading-relaxed">
              We design, build, and maintain reliable technology solutions for businesses.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-7 py-4 bg-[#5EEAD4] text-[#0A0D10] font-display font-semibold text-lg rounded-2xl
                        hover:bg-[#7FF3E0] active:scale-[0.97] transition-all duration-300
                        flex items-center gap-2"
              >
                Start a Project
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-7 py-4 border border-white/15 hover:border-[#5EEAD4]/50
                        text-white font-display font-semibold text-lg rounded-2xl
                        hover:bg-white/5 active:scale-[0.97] transition-all duration-300
                        flex items-center gap-2"
              >
                View Our Work
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="trace-line h-px w-full max-w-md bg-gradient-to-r from-[#5EEAD4]/50 via-white/10 to-transparent" />
          </div>

          <div ref={visualRef} className="relative  md:block">
            <div className="aspect-[4/4.6] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-[#0F1418]">
              <img
                src="./assets/thomas.png"
                alt="Tomyx Tech"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />


              {/* Status readout overlay — echoes the panel on the About page */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-xs text-[#E8EDF2]/90">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4] node" />
                  SYSTEM ONLINE
                </span>
                <span className="text-[#9BA6B0]">LUSAKA, ZM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
