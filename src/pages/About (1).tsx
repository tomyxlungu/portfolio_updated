import React, { useLayoutEffect, useRef } from 'react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { gsap } from 'gsap';
import { Search, Wrench, LifeBuoy, Target, ShieldCheck, MessageCircle, ArrowUpRight } from 'lucide-react';

/**
 * Design language: "Blueprint"
 * — near-black charcoal base with a faint schematic grid
 * — a signal-teal accent standing in for an active connection / uptime
 * — JetBrains Mono for system-readout labels, Space Grotesk for display type
 * — signature element: a live-looking "system status" panel, since this is
 *   a company whose entire job is keeping other people's systems online
 *
 * Fonts assumed available globally (add once in index.html <head>):
 * <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500&display=swap" rel="stylesheet">
 */

const About: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);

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
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="bg-[#0A0D10] text-[#E8EDF2] min-h-screen"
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
        @keyframes blink {
          0%, 45% { opacity: 1; }
          50%, 95% { opacity: 0; }
          100% { opacity: 1; }
        }
        .cursor-blink { animation: blink 1.4s step-end infinite; }
        @keyframes pulse-node {
          0%, 100% { box-shadow: 0 0 0 0 rgba(94,234,212,0.55); }
          50% { box-shadow: 0 0 0 6px rgba(94,234,212,0); }
        }
        .node { animation: pulse-node 2.2s ease-out infinite; }
      `}</style>

      {/* Hero */}
      <div className="grid-bg pt-36 pb-24 border-b border-white/10 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8 font-mono text-xs tracking-[2px] text-[#5EEAD4]">
            <span className="w-2 h-2 rounded-full bg-[#5EEAD4] node" />
            LUSAKA, ZAMBIA — OPERATING SINCE 2024
          </div>

          <h1
            ref={headerRef}
            className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 max-w-4xl"
          >
            We keep the systems{' '}
            <span className="text-[#5EEAD4]">behind your business</span> running.
          </h1>

          <p className="max-w-xl text-lg text-[#9BA6B0] leading-relaxed">
            Tomyx Tech exists for one reason: most small businesses don't need more
            technology, they need technology that quietly works. We design, build,
            and maintain the systems that make that possible.
          </p>
        </div>

        <div className="trace-line absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#5EEAD4]/50 to-transparent" />
      </div>

      {/* Origin story + live status panel */}
      <div className="max-w-5xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-12 gap-16 items-start">
          <div className="md:col-span-7">
            <span className="font-mono text-xs tracking-[2px] text-[#5EEAD4]/80">// HOW WE STARTED</span>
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
            <div className="bg-[#0F1418] border border-white/10 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <span className="font-mono text-xs tracking-[2px] text-[#9BA6B0]">SYSTEM STATUS</span>
                <span className="flex items-center gap-2 font-mono text-xs text-[#5EEAD4]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4] node" />
                  ONLINE
                </span>
              </div>
              <div className="p-6 space-y-5 font-mono text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#9BA6B0]">avg. response time</span>
                  <span className="text-white">&lt; 2 hrs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9BA6B0]">support model</span>
                  <span className="text-white">remote + on-site</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9BA6B0]">coverage</span>
                  <span className="text-white">Lusaka &amp; remote</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9BA6B0]">next available slot</span>
                  <span className="text-white">
                    this week<span className="cursor-blink">_</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How we work — a real sequence, so numbering earns its place */}
      <div className="bg-[#0D1114] py-24 border-t border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <span className="font-mono text-xs tracking-[2px] text-[#5EEAD4]/80">// HOW WE WORK</span>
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
              <div key={step} className="reveal-card bg-[#0D1114] p-10">
                <div className="flex items-center justify-between mb-8">
                  <Icon className="w-6 h-6 text-[#5EEAD4]" />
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
        <span className="font-mono text-xs tracking-[2px] text-[#5EEAD4]/80">// WHAT WE HOLD TO</span>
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
            <div key={title} className="reveal-card border border-white/10 rounded-2xl p-8 hover:border-[#5EEAD4]/40 transition-colors">
              <Icon className="w-7 h-7 text-[#5EEAD4] mb-6" />
              <h3 className="font-display text-xl font-semibold mb-3">{title}</h3>
              <p className="text-[#9BA6B0] leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="border-t border-white/10 py-24 bg-[#0D1114]">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to fix this properly?
          </h2>
          <p className="text-[#9BA6B0] text-lg mb-10">
            Tell us what's not working. We'll tell you what it actually takes to fix it.
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 px-10 py-4 bg-[#5EEAD4] text-[#0A0D10] font-display font-semibold text-base rounded-full hover:bg-[#7FF3E0] transition-all"
          >
            Start a Conversation
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
