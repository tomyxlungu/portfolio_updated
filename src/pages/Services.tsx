import React, { useLayoutEffect, useRef } from 'react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { gsap } from 'gsap';
import {
  Cpu,
  Users,
  Network,
  Shield,
  ArrowUpRight,
  Check,
} from 'lucide-react';

/**
 * Matches the "Blueprint" design language from About.tsx / Home.tsx / Navbar.tsx:
 * near-black base, faint schematic grid, signal-teal accent (#5EEAD4),
 * JetBrains Mono for system-readout labels, Space Grotesk for display type.
 *
 * Fonts assumed loaded globally (add once in index.html <head>):
 * <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500&display=swap" rel="stylesheet">
 */

const services = [
  {
    icon: Cpu,
    tag: 'BUILD',
    title: 'Software & Digital Solutions',
    copy:
      'Custom systems built around how your business already works, not the other way around.',
    features: [
      { label: 'Website development' },
      { label: 'Custom business systems — dashboards, CRMs, inventory' },
      { label: 'Workflow automation' },
      { label: 'App / system integration' },
    ],
    timeline: '2–6 weeks',
  },
  {
    icon: Users,
    tag: 'MAINTAIN',
    title: 'IT Support & Managed Services',
    copy:
      'Ongoing coverage so problems get caught before they become downtime.',
    features: [
      { label: 'Tech support for businesses' },
      { label: 'Network setup & maintenance' },
      { label: 'System troubleshooting' },
      { label: 'Data backups & security' },
      { label: 'Monthly IT support contracts' },
    ],
    timeline: 'Ongoing / retainer',
  },
  {
    icon: Network,
    tag: 'CONNECT',
    title: 'Networking & Infrastructure',
    copy:
      'Wired and wireless networks sized correctly the first time, so you stop troubleshooting them.',
    features: [
      { label: 'Office WiFi setup & optimization' },
      { label: 'Router configuration' },
      { label: 'Structured cabling — clean wiring setups' },
      { label: 'Internet performance optimization' },
    ],
    timeline: '1–2 weeks',
  },
  {
    icon: Shield,
    tag: 'SECURE',
    title: 'Smart Security Systems',
    copy:
      'Physical and digital security that you can actually monitor, not just install and forget.',
    features: [
      { label: 'CCTV installation & maintenance' },
      { label: 'IP camera setup' },
      { label: 'Monitoring system setup' },
      { label: 'Smart locks / access control', planned: true },
    ],
    timeline: '1–3 weeks',
  },
];

const Services: React.FC = () => {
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
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' },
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
            // SERVICES
          </div>

          <h1
            ref={headerRef}
            className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 max-w-4xl"
          >
            Four capabilities.{' '}
            <span className="text-[#5EEAD4]">One accountable team.</span>
          </h1>

          <p className="max-w-xl text-lg text-[#9BA6B0] leading-relaxed mb-10">
            Most providers hand you off between specialists. We cover software,
            support, networking, and security ourselves — so nothing falls
            through the gap between vendors.
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs tracking-[2px] text-[#9BA6B0]">
            {['BUILD', 'MAINTAIN', 'CONNECT', 'SECURE'].map((word, i) => (
              <div key={word} className="flex items-center gap-3">
                {i > 0 && <span className="text-[#5EEAD4]/40">→</span>}
                <span className="text-[#5EEAD4]">{word}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="trace-line absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#5EEAD4]/50 to-transparent" />
      </div>

      {/* Services list */}
      <div className="max-w-5xl mx-auto px-6 py-24 space-y-24">
        {services.map(({ icon: Icon, tag, title, copy, features, timeline }, i) => (
          <div
            key={title}
            className={`reveal-card grid md:grid-cols-12 gap-10 items-start ${
              i !== services.length - 1 ? 'pb-24 border-b border-white/10' : ''
            }`}
          >
            <div className="md:col-span-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0F1418] border border-[#5EEAD4]/30 flex items-center justify-center mb-6">
                <Icon className="w-7 h-7 text-[#5EEAD4]" />
              </div>
              <span className="font-mono text-xs tracking-[2px] text-[#5EEAD4]/80">
                {tag}
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mt-3 mb-4 leading-tight">
                {title}
              </h2>
              <p className="text-[#9BA6B0] leading-relaxed">{copy}</p>
              <div className="flex items-center gap-2 mt-6 font-mono text-xs text-[#9BA6B0]">
                <span>TYPICAL TIMELINE</span>
                <span className="text-white">{timeline}</span>
              </div>
            </div>

            <div className="md:col-span-8">
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map(({ label, planned }) => (
                  <div
                    key={label}
                    className={`flex items-start justify-between gap-3 rounded-xl px-5 py-4 border ${
                      planned
                        ? 'bg-transparent border-dashed border-white/15'
                        : 'bg-[#0F1418] border-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          planned ? 'text-[#9BA6B0]' : 'text-[#5EEAD4]'
                        }`}
                      />
                      <span
                        className={`text-[15px] ${
                          planned ? 'text-[#9BA6B0]' : 'text-[#E8EDF2]'
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                    {planned && (
                      <span className="font-mono text-[10px] tracking-[1.5px] text-[#9BA6B0] border border-white/15 rounded-full px-2 py-0.5 whitespace-nowrap self-start">
                        ROADMAP
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Engagement model — status panel, echoes About's system status card */}
      <div className="bg-[#0D1114] py-24 border-t border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <span className="font-mono text-xs tracking-[2px] text-[#5EEAD4]/80">// HOW ENGAGEMENTS WORK</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-4 mb-16">
            Work with us however fits your business.
          </h2>

          <div className="reveal-card bg-[#0A0D10] border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="font-mono text-xs tracking-[2px] text-[#9BA6B0]">ENGAGEMENT MODELS</span>
              <span className="flex items-center gap-2 font-mono text-xs text-[#5EEAD4]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4] node" />
                AVAILABLE
              </span>
            </div>
            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <div className="p-8">
                <div className="font-mono text-xs text-[#5EEAD4] mb-3">ONE-OFF</div>
                <h3 className="font-display text-lg font-semibold mb-2">Project-based</h3>
                <p className="text-sm text-[#9BA6B0] leading-relaxed">
                  A defined build or fix, scoped and priced up front. Best for
                  websites, setups, and repairs.
                </p>
              </div>
              <div className="p-8">
                <div className="font-mono text-xs text-[#5EEAD4] mb-3">ONGOING</div>
                <h3 className="font-display text-lg font-semibold mb-2">Monthly retainer</h3>
                <p className="text-sm text-[#9BA6B0] leading-relaxed">
                  Continuous support and maintenance for a fixed monthly rate.
                  Best if you don't have in-house IT.
                </p>
              </div>
              <div className="p-8">
                <div className="font-mono text-xs text-[#5EEAD4] mb-3">AS-NEEDED</div>
                <h3 className="font-display text-lg font-semibold mb-2">Call-out support</h3>
                <p className="text-sm text-[#9BA6B0] leading-relaxed">
                  Pay per visit for occasional issues, with no ongoing
                  commitment required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-2xl mx-auto text-center px-6 py-24">
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Not sure which one you need?
        </h2>
        <p className="text-[#9BA6B0] text-lg mb-10">
          Tell us what's going on. We'll tell you which service actually fixes it.
        </p>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="group inline-flex items-center gap-2 px-10 py-4 bg-[#5EEAD4] text-[#0A0D10] font-display font-semibold text-base rounded-full hover:bg-[#7FF3E0] transition-all"
        >
          Talk to Us
          <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
};

export default Services;
