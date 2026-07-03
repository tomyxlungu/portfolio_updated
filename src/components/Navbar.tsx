'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

/**
 * Matches the "Blueprint" design language from About.tsx / Home.tsx:
 * near-black base, signal-teal accent (#5EEAD4), JetBrains Mono for
 * system-readout labels, Space Grotesk for display type.
 */

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  // GSAP Animations
  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    gsap.fromTo(
      logoRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1, delay: 0.3, ease: 'power3.out' }
    );

    if (linksRef.current) {
      const linkItems = linksRef.current.children;
      gsap.fromTo(
        linkItems,
        { opacity: 0, y: -20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.5,
          ease: 'power2.out',
        }
      );
    }

    gsap.fromTo(
      buttonRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.7, delay: 0.8, ease: 'back.out(1.2)' }
    );
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current) return;

    if (isMenuOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, height: 0 },
        { opacity: 1, height: 'auto', duration: 0.5, ease: 'power3.out' }
      );

      const mobileLinks = mobileMenuRef.current.querySelectorAll('a');
      gsap.fromTo(
        mobileLinks,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, stagger: 0.08, duration: 0.4, delay: 0.2 }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        height: 0,
        duration: 0.4,
        ease: 'power3.in',
      });
    }
  }, [isMenuOpen]);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;

      if (window.scrollY > 50) {
        navRef.current.classList.add('bg-[#0A0D10]/95');
      } else {
        navRef.current.classList.remove('bg-[#0A0D10]/95', 'border-b', 'border-white/10', 'shadow-xl');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMenuOpen(false);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 bg-[#000000] text-[#E8EDF2] transition-all duration-300"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
<style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        /* Telemetry ping — sharp inner dot, expanding outer ring, staggered decay */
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

        /* Optional: faint scanning sweep for a "live telemetry" feel */
        @keyframes scan-sweep {
          0% { transform: translateX(-100%); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        .scan-line {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
          animation: scan-sweep 3.5s ease-in-out infinite;
          pointer-events: none;
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-5 lg:px-6 w-full">
        <div className="flex items-center justify-between h-17">

          {/* Logo */}
          <NavLink to="/" onClick={closeMobileMenu}>
            <div ref={logoRef} className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-lg bg-[#0a0908] border border-white/25 group-hover:border-white/60 flex items-center justify-center relative transition-colors duration-300">
                <span className="font-display text-white font-bold text-sm">T</span>
                <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-white node" />
              </div>
              <div className="font-display font-semibold tracking-tight text-xl">
                Tomyx_Tech
              </div>
            </div>
          </NavLink>
          
          {/* Desktop Navigation */}
          <div
            ref={linksRef}
            className="hidden md:flex items-center gap-10 font-mono text-xs uppercase tracking-[2px] font-medium"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `flex items-center gap-2 transition-colors relative group ${
                    isActive ? 'text-[#f8f9fa]' : 'text-[#495057] hover:text-[#f8f9fa]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && <span className="w-1 h-1 rounded-full bg-[#495057]" />}
                    {link.name}
                    <span className="absolute -bottom-2 left-0 w-0 h-px bg-[#ced4da] group-hover:w-full transition-all duration-300" />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
              <button type="button"
              onClick={() => {
              closeMobileMenu();
              window.open(
                "https://wa.me/260571239343?text=Hi%20I%20found%20your%20portfolio%20and%20would%20like%20to%20talk",
                "_blank",
                "noopener,noreferrer"
              );
            }}

                ref={buttonRef}
                className=" group relative px-6 py-3 bg-white text-black font-display text-sm font-semibold uppercase tracking-[0.12em] rounded-md overflow-hidden active:scale-95 transition-transform duration-150 flex items-center gap-2"
              >
                <span className="relative z-50 flex items-center gap-2 transition-colors duration-300 group-hover:text-white">
                  Let&apos;s Talk
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-black scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] " />
              </button>
          </div>          
          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#E8EDF2]"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className="md:hidden overflow-hidden bg-[#0A0D10] border-t border-white/10"
        style={{ height: 0 }}
      >
        <div className="px-6 py-10 flex flex-col gap-2 font-mono text-sm uppercase tracking-[2px]">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 transition-colors ${
                  isActive ? 'text-[#f8f9fa]' : 'text-[#495057] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`w-1 h-1 rounded-full ${isActive ? 'bg-[#f8f9fa]' : 'bg-transparent'}`} />
                  {link.name}
                </>
              )}
            </NavLink>
          ))}

          <div className="pt-6 mt-4 border-t border-white/10">
              <button type="button"
              onClick={() => {
              closeMobileMenu();
              window.open(
                "https://wa.me/260571239343?text=Hi%20I%20found%20your%20portfolio%20and%20would%20like%20to%20talk",
                "_blank",
                "noopener,noreferrer"
              );
            }}
              className="w-full py-4 bg-white text-[#0A0D10] text-center rounded-full font-display font-semibold text-sm hover:bg-black hover:text-white transition-all"
              aria-label="Let's Talk"
            >
              Let's Talk
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
