'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';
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
      className="fixed top-0 left-0 right-0 z-50 bg-transparent text-[#E8EDF2] transition-all duration-300"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        @keyframes pulse-node {
          0%, 100% { box-shadow: 0 0 0 0 rgba(94,234,212,0.55); }
          50% { box-shadow: 0 0 0 5px rgba(94,234,212,0); }
        }
        .node { animation: pulse-node 2.2s ease-out infinite; }
      `}</style>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <NavLink to="/" onClick={closeMobileMenu}>
            <div ref={logoRef} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#0F1418] border border-[#5EEAD4]/40 flex items-center justify-center relative">
                <span className="font-display text-[#5EEAD4] font-bold text-sm">T</span>
                <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-[#5EEAD4] node" />
              </div>
              <div className="font-display font-semibold tracking-tight text-xl">
                Tomyx Tech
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
                    isActive ? 'text-[#5EEAD4]' : 'text-[#9BA6B0] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && <span className="w-1 h-1 rounded-full bg-[#5EEAD4]" />}
                    {link.name}
                    <span className="absolute -bottom-2 left-0 w-0 h-px bg-[#5EEAD4] group-hover:w-full transition-all duration-300" />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <NavLink to="/contact">
              <button
                ref={buttonRef}
                className="px-7 py-3 bg-[#5EEAD4] text-[#0A0D10] font-display text-sm font-semibold rounded-full hover:bg-[#7FF3E0] active:scale-95 transition-all"
              >
                Let&apos;s Talk
              </button>
            </NavLink>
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
                  isActive ? 'text-[#5EEAD4]' : 'text-[#9BA6B0] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`w-1 h-1 rounded-full ${isActive ? 'bg-[#5EEAD4]' : 'bg-transparent'}`} />
                  {link.name}
                </>
              )}
            </NavLink>
          ))}

          <div className="pt-6 mt-4 border-t border-white/10">
            <NavLink to="/contact" onClick={closeMobileMenu}>
              <button className="w-full py-4 bg-[#5EEAD4] text-[#0A0D10] text-center rounded-full font-display font-semibold text-sm hover:bg-[#7FF3E0] transition-all">
                Let&apos;s Talk
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
