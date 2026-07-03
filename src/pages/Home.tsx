import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from 'lucide-react';
import thomasImage from '../assets/thomas.png';

gsap.registerPlugin(ScrollTrigger);

/**
 * Matches the "Blueprint" design language from About.tsx:
 * near-black base, faint schematic grid, signal-teal accent (#5EEAD4),
 * JetBrains Mono for system-readout labels, Space Grotesk for display type.
 *
 * CTA button now runs on a Cloudflare-inspired accent palette
 * (orange #F58220 → amber #FAAF40) instead of the outline/teal treatment,
 * animated entirely with GSAP (no CSS transitions on the button).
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

  const btnRef = useRef<HTMLButtonElement>(null);
  const btnGlowRef = useRef<HTMLDivElement>(null);
  const btnShineRef = useRef<HTMLDivElement>(null);
  const btnIconRef = useRef<SVGSVGElement>(null);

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

      // --- CTA button interaction (GSAP-driven, no CSS transitions) ---
      const btn = btnRef.current;
      const glow = btnGlowRef.current;
      const shine = btnShineRef.current;
      const icon = btnIconRef.current;
      if (!btn || !glow || !shine || !icon) return;

      gsap.set(shine, { xPercent: -130, skewX: -20 });
      gsap.set(glow, { opacity: 0 });

      const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });
      const scaleTo = gsap.quickTo(btn, 'scale', { duration: 0.4, ease: 'power3.out' });
      const glowOpacityTo = gsap.quickTo(glow, 'opacity', { duration: 0.35, ease: 'power2.out' });

      const shineTween = gsap.to(shine, {
        xPercent: 130,
        duration: 0.75,
        ease: 'power2.inOut',
        paused: true,
      });

      const handleEnter = () => {
        scaleTo(1.045);
        glowOpacityTo(1);
        shineTween.restart();
        gsap.to(icon, { x: 5, duration: 0.35, ease: 'power3.out' });
      };

      const handleLeave = () => {
        xTo(0);
        yTo(0);
        scaleTo(1);
        glowOpacityTo(0);
        gsap.to(icon, { x: 0, duration: 0.35, ease: 'power3.out' });
      };

      const handleMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        xTo(relX * 0.18);
        yTo(relY * 0.35);
      };

      const handleDown = () => {
        gsap.to(btn, { scale: 0.97, duration: 0.15, ease: 'power2.out' });
      };
      const handleUp = () => {
        gsap.to(btn, { scale: 1.045, duration: 0.2, ease: 'power2.out' });
      };

      btn.addEventListener('mouseenter', handleEnter);
      btn.addEventListener('mouseleave', handleLeave);
      btn.addEventListener('mousemove', handleMove);
      btn.addEventListener('mousedown', handleDown);
      btn.addEventListener('mouseup', handleUp);

      return () => {
        btn.removeEventListener('mouseenter', handleEnter);
        btn.removeEventListener('mouseleave', handleLeave);
        btn.removeEventListener('mousemove', handleMove);
        btn.removeEventListener('mousedown', handleDown);
        btn.removeEventListener('mouseup', handleUp);
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      className="grid-bg min-h-screen bg-[#0b090a] text-[#E8EDF2] flex items-center pt-20 relative overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        .trace-line { transform-origin: left center; }
        @keyframes pulse-node {
          0%, 100% { box-shadow: 0 0 0 0 rgba(94,234,212,0.55); }
          50% { box-shadow: 0 0 0 6px rgba(94,234,212,0); }
        }
        .node { animation: pulse-node 2.2s ease-out infinite; }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

      <div className="space-y-8 md:space-y-10">

        <h1
          ref={headlineRef}
          className="font-display text-5xl md:text-[5.5rem] leading-[0.95] font-bold tracking-[-3px]"
        >
          Thomas
        </h1>

        <p className="text-[#778da9] uppercase tracking-[0.25em] text-sm font-medium">
          Design • Development • IT Solutions
        </p>

        <h2 className="max-w-3xl text-3xl md:text-5xl font-medium leading-tight tracking-[-1.5px]">
          Technology made simple
          <span className="text-[#778da9]"> To build, create, and solve problems.</span>
        </h2>

        <p
          ref={subheadlineRef}
          className="max-w-2xl text-lg md:text-xl text-[#9BA6B0] leading-relaxed"
        >
          I create modern websites, develop custom software, and deliver reliable IT
          solutions for individuals, businesses, schools, and organizations—making
          technology simple, secure, and dependable.
        </p>
            <div ref={ctaRef} className="flex flex-wrap gap-4 pt-2">

              <button
                ref={btnRef}
                onClick={() => {
                  window.open("https://github.com/tomyxlungu", "_blank", "noopener,noreferrer");
                }}   
             className="relative isolate px-7 py-4 rounded-2xl font-display font-semibold text-lg
                        text-black flex items-center gap-2 overflow-hidden select-none"
                style={{
                  background: 'linear-gradient(135deg, #FFFFFF 0%, #D9D9D9 100%)',
                  willChange: 'transform',
                }}
              >
                {/* Soft ambient glow behind the button, faded in on hover */}
                <div
                  ref={btnGlowRef}
                  className="absolute -inset-3 -z-10 rounded-[1.5rem] blur-xl"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 70%, transparent 100%)',
                  }}
                />

                {/* Diagonal shine sweep */}
                <div
                  ref={btnShineRef}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3"
                  style={{
                    background: 'linear-gradient(115deg, transparent 0%, rgba(0,0,0,0.25) 50%, transparent 100%)',
                  }}
                />

                <span className="relative z-10">View Github Repository</span>
                <ArrowRight ref={btnIconRef} className="relative z-10 w-5 h-5" />
              </button>
            </div>

            <div className="trace-line h-px w-full max-w-md bg-gradient-to-r from-white/50 via-white/10 to-transparent" />
          </div>

          <div ref={visualRef} className="relative  md:block">
            <div className="aspect-[4/4.6] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-[#0F1418]">
              <img
                src={thomasImage}
                alt="Tomyx Tech"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />


              {/* Status readout overlay — echoes the panel on the About page */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-xs text-white/90">
                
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