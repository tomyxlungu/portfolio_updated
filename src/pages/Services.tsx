import React, { useLayoutEffect, useRef, useState } from 'react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from 'gsap';
gsap.registerPlugin(ScrollTrigger);
import {
  Cpu,
  Users,
  Network,
  Shield,
  Check,
} from 'lucide-react';

/**
 * Design language: "Blueprint" (Signal variant)
 * near-black base (#0b090a), faint schematic grid, white accent
 * (matches Home.tsx / About.tsx / Navbar.tsx).
 * JetBrains Mono for system-readout labels, Space Grotesk for display type.
 *
 * Filter bar styled after SpaceX's mission-select tabs: flat, uppercase,
 * sharp corners, active state is a solid white fill rather than an
 * underline or color swap.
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

const FILTERS = ['ALL', 'BUILD', 'MAINTAIN', 'CONNECT', 'SECURE'] as const;
type Filter = typeof FILTERS[number];

const Services: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const ctaBtnRef = useRef<HTMLButtonElement>(null);
  const ctaGlowRef = useRef<HTMLDivElement>(null);
  const ctaShineRef = useRef<HTMLDivElement>(null);
  const ctaIconRef = useRef<SVGSVGElement>(null);

  const [activeFilter, setActiveFilter] = useState<Filter>('ALL');

  const visibleServices =
    activeFilter === 'ALL'
      ? services
      : services.filter((s) => s.tag === activeFilter);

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
          '.filter-tab',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' },
          '-=0.4'
        );

      // --- Final CTA button interaction (matches Home / About) ---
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
      const handleDown = () => gsap.to(btn, { scale: 0.97, duration: 0.15, ease: 'power2.out' });
      const handleUp = () => gsap.to(btn, { scale: 1.045, duration: 0.2, ease: 'power2.out' });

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

  // Re-run the reveal animation on the list whenever the filter changes
  useLayoutEffect(() => {
    if (!listRef.current) return;
    const cards = listRef.current.querySelectorAll('.reveal-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.5, ease: 'power3.out' }
    );
  }, [activeFilter]);

  return (
    <div
      className="bg-[#0b090a] text-[#E8EDF2] min-h-screen"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        }
        .trace-line { transform-origin: left center; }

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

        /* SpaceX-style filter tab */
        .filter-tab {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          letter-spacing: 2px;
          padding: 10px 20px;
          border: 1px solid rgba(255,255,255,0.15);
          background: transparent;
          color: #9BA6B0;
          transition: border-color 0.25s ease, color 0.25s ease, background 0.25s ease;
          white-space: nowrap;
        }
        .filter-tab:hover {
          border-color: rgba(255,255,255,0.4);
          color: #FFFFFF;
        }
        .filter-tab.active {
          background: #2b2d42;
          color: #ffba08;
        }
      `}</style>

      {/* Hero */}
      <div className="grid-bg pt-36 pb-24 border-b border-white/10 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8 font-mono text-xs tracking-[2px] text-[#778da9]">
            <span className="w-2 h-2 rounded-full node" />
            // SERVICES
          </div>

          <h1
            ref={headerRef}
            className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 max-w-4xl"
          >
            Four capabilities.{' '}
            <span className="text-white/80">One accountable team.</span>
          </h1>

          <p className="max-w-xl text-lg text-[#9BA6B0] leading-relaxed mb-12">
            Most providers hand you off between specialists. We cover software,
            support, networking, and security ourselves — so nothing falls
            through the gap between vendors.
          </p>

          {/* SpaceX-style mission-select filter bar */}
          <div className="flex flex-wrap gap-3">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`filter-tab ${activeFilter === f ? 'active' : ''}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="trace-line absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </div>

      {/* Services list — filtered */}
      <div ref={listRef} className="max-w-5xl mx-auto px-6 py-24 space-y-24">
        {visibleServices.length === 0 && (
          <p className="text-[#9BA6B0] font-mono text-sm">
            No services match that filter.
          </p>
        )}

        {visibleServices.map(({ icon: Icon, tag, title, copy, features, timeline }, i) => (
          <div
            key={title}
            className={`reveal-card grid md:grid-cols-12 gap-10 items-start ${
              i !== visibleServices.length - 1 ? 'pb-24 border-b border-white/10' : ''
            }`}
          >
            <div className="md:col-span-4">
              <div className="w-14 h-14 rounded-2xl bg-[#2b2d42] border border-white/25 flex items-center justify-center mb-6">
                <Icon className="w-7 h-7 text-white" />
              </div>
              <span className="font-mono text-xs tracking-[2px] text-white/70">
                {tag}
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mt-3 mb-4 leading-tight">
                {title}
              </h2>
              <p className="text-[#9BA6B0] leading-relaxed">{copy}</p>
              <div className="flex items-center gap-2 mt-6 font-mono text-xs text-[#778da9] tracking-[1.5px]">
                <span>TYPICAL TIMELINE</span>
                <span className="text-[#ffba08]">{timeline}</span>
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
                        : 'bg-[#141414] border-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          planned ? 'text-[#9BA6B0]' : 'text-white'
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
      <div className="bg-[#111011] py-24 border-t border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <span className="font-mono text-xs tracking-[2px] text-[#778da9]">// HOW ENGAGEMENTS WORK</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-4 mb-16">
            Work with us however fits your business.
          </h2>

          <div className="reveal-card bg-[#0b090a] border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="font-mono text-xs tracking-[2px] text-[#778da9]">ENGAGEMENT MODELS</span>
              <span className="flex items-center gap-2 font-mono text-xs text-[#778da9] tracking-[1.5px]">
                <span className="w-1.5 h-1.5 rounded-full node" />
                AVAILABLE
              </span>
            </div>
            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <div className="p-8">
                <div className="font-mono text-xs text-[#778da9] mb-3">ONE-OFF</div>
                <h3 className="font-display text-lg font-semibold mb-2">Project-based</h3>
                <p className="text-sm text-[#9BA6B0] leading-relaxed">
                  A defined build or fix, scoped and priced up front. Best for
                  websites, setups, and repairs.
                </p>
              </div>
              <div className="p-8">
                <div className="font-mono text-xs text-[#778da9] mb-3">ONGOING</div>
                <h3 className="font-display text-lg font-semibold mb-2">Monthly retainer</h3>
                <p className="text-sm text-[#9BA6B0] leading-relaxed">
                  Continuous support and maintenance for a fixed monthly rate.
                  Best if you don't have in-house IT.
                </p>
              </div>
              <div className="p-8">
                <div className="font-mono text-xs text-[#778da9] mb-3">AS-NEEDED</div>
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

      {/* Final CTA — same white-gradient GSAP button as Home / About */}
      <div className="max-w-2xl mx-auto text-center px-6 py-24">
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Not sure which one you need?
        </h2>
        <p className="text-[#9BA6B0] text-lg mb-10">
          Tell us what's going on. We'll tell you which service actually fixes it.
        </p>
      </div>
    </div>
  );
};

export default Services;