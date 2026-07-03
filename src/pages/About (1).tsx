import React, { useLayoutEffect, useRef } from 'react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from 'gsap';
gsap.registerPlugin(ScrollTrigger);
import { Search, Wrench, LifeBuoy, Target, ShieldCheck, MessageCircle } from 'lucide-react';

/**
 * Design language: "Blueprint" (Signal variant)
 * — near-black charcoal base (#0b090a) with a faint schematic grid
 * — white accent standing in for an active connection / uptime
 *   (replaces the earlier signal-teal accent, matching Home.tsx)
 * — JetBrains Mono for system-readout labels, Space Grotesk for display type
 * — signature element: a live-looking "system status" panel, since this is
 *   a company whose entire job is keeping other people's systems online
 *
 * Fonts assumed available globally (add once in index.html <head>):
 * <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500&display=swap" rel="stylesheet">
 */

const About: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);

  const ctaBtnRef = useRef<HTMLButtonElement>(null);
  const ctaGlowRef = useRef<HTMLDivElement>(null);
  const ctaShineRef = useRef<HTMLDivElement>(null);
  const ctaIconRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power4.out' }
      )
        .fromTo(
          '.trace-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'power2.inOut' },
          '-=0.5'
        )
        .fromTo(
          '.reveal-card',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out' },
          '-=0.4'
        );

      // --- Final CTA button interaction (GSAP-driven, matches Home hero button) ---
      const btn = ctaBtnRef.current;
      const glow = ctaGlowRef.current;
      const shine = ctaShineRef.current;
      const icon = ctaIconRef.current;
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
        gsap.to(icon, { x: 4, y: -4, duration: 0.35, ease: 'power3.out' });
      };

      const handleLeave = () => {
        xTo(0);
        yTo(0);
        scaleTo(1);
        glowOpacityTo(0);
        gsap.to(icon, { x: 0, y: 0, duration: 0.35, ease: 'power3.out' });
      };

      const handleMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        xTo(relX * 0.15);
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
    <div
      className="bg-[#0b090a] text-[#E8EDF2] min-h-screen"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .trace-line { transform-origin: left center; }
        @keyframes blink {
          0%, 45% { opacity: 1; }
          50%, 95% { opacity: 0; }
          100% { opacity: 1; }
        }
        .cursor-blink { animation: blink 1.4s step-end infinite; }

        /* Telemetry ping — matches Home.tsx / Navbar.tsx */
        @keyframes pulse-node {
          0% {
            box-shadow:
              0 0 0 0 rgba(255,255,255,0.65),
              0 0 0 0 rgba(255,255,255,0.3);
          }
          60% {
            box-shadow:
              0 0 0 5px rgba(255,255,255,0),
              0 0 0 11px rgba(255,255,255,0);
          }
          100% {
            box-shadow:
              0 0 0 0 rgba(255,255,255,0),
              0 0 0 0 rgba(255,255,255,0);
          }
        }
        .node {
          background: #FFFFFF;
          animation: pulse-node 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* Hero */}
      <div className="grid-bg pt-36 pb-24 border-b border-white/10 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8 font-mono text-xs tracking-[2px] text-[#778da9]">
            <span className="w-2 h-2 rounded-full node" />
            // About
          </div>

          <h1
            ref={headerRef}
            className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 max-w-4xl"
          >
            We keep the systems{' '}
            <span className="text-white/80">behind your business</span> running.
          </h1>

          <p className="max-w-xl text-lg text-[#9BA6B0] leading-relaxed">
            Tomyx Tech exists for one reason: most small businesses don't need more
            technology, they need technology that quietly works. We design, build,
            and maintain the systems that make that possible.
          </p>
        </div>

        <div className="trace-line absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </div>

      {/* Origin story + live status panel */}
      <div className="max-w-5xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-12 gap-16 items-start">
          <div className="md:col-span-7">
            <span className="font-mono text-xs tracking-[2px] text-[#778da9]">// HOW WE STARTED</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-4 mb-8 leading-tight">
              Built by fixing what other providers gave up on.
            </h2>
            <div className="space-y-6 text-[17px] text-[#9BA6B0] leading-relaxed">
              <p>
                Tomyx Tech started with repair work — laptops, failed drives, dead
                networks. The pattern was always the same: businesses paying for
                technology they didn't fully trust, held together by whoever last
                touched it.
              </p>
              <p>
                We built the company around fixing that root problem, not just the
                symptom in front of us: <span className="text-white font-medium">systems
                that are documented, supported, and built to be understood</span>,
                not just patched.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 reveal-card">
            <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <span className="font-mono text-xs tracking-[2px] text-[#778da9]">SYSTEM STATUS</span>
                <span className="flex items-center gap-2 font-mono text-xs text-[#778da9]">
                  <span className="w-1.5 h-1.5 rounded-full node" />
                  ONLINE
                </span>
              </div>
              <div className="p-6 space-y-5 font-mono text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#778da9]">avg. response time</span>
                  <span className="text-[#ffba08]">&lt; 2 hrs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#778da9]">support model</span>
                  <span className="text-[#ffba08]">remote + on-site</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#778da9]">coverage</span>
                  <span className="text-[#ffba08]">Lusaka &amp; remote</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#778da9]">available slots</span>
                  <span className="text-[#ffba08]">
                    indefinate<span className="cursor-blink">_</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How we work — a real sequence, so numbering earns its place */}
      <div className="bg-[#111011] py-24 border-t border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <span className="font-mono text-xs tracking-[2px] text-[#778da9]">// HOW WE WORK</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-4 mb-16">
            Three steps, every project, no shortcuts.
          </h2>

          <div className="grid md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {[
              {
                icon: Search,
                step: '01',
                title: 'Diagnose',
                copy: 'We start by understanding what\u2019s actually broken or missing, not what\u2019s easiest to sell.',
              },
              {
                icon: Wrench,
                step: '02',
                title: 'Build',
                copy: 'We design and implement the fix or system, matched to what your business can realistically maintain.',
              },
              {
                icon: LifeBuoy,
                step: '03',
                title: 'Support',
                copy: 'We stay reachable after delivery. A system without support isn\u2019t finished, it\u2019s just deferred.',
              },
            ].map(({ icon: Icon, step, title, copy }) => (
              <div key={step} className="reveal-card bg-[#111011] p-10">
                <div className="flex items-center justify-between mb-8">
                  <Icon className="w-6 h-6 text-white" />
                  <span className="font-mono text-xs text-[#9BA6B0]">{step}</span>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{title}</h3>
                <p className="text-[#9BA6B0] leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-5xl mx-auto px-6 py-24">
        <span className="font-mono text-xs tracking-[2px] text-[#778da9]">// WHAT WE HOLD TO</span>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-4 mb-16">
          Our core values
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: 'Practical',
              copy: 'We deliver solutions that are reliable and easy to use, not over-engineered for the sake of it.',
            },
            {
              icon: ShieldCheck,
              title: 'Reliable',
              copy: 'Your business depends on its systems. We make sure they don\u2019t let you down when it matters.',
            },
            {
              icon: MessageCircle,
              title: 'Trustworthy',
              copy: 'Clear communication, fair pricing, and relationships built to last past the first invoice.',
            },
          ].map(({ icon: Icon, title, copy }) => (
            <div key={title} className="reveal-card border border-white/10 rounded-2xl p-8 hover:border-white/40 transition-colors">
              <Icon className="w-7 h-7 text-white mb-6" />
              <h3 className="font-display text-xl font-semibold mb-3">{title}</h3>
              <p className="text-[#9BA6B0] leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;