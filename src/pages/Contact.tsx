import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Mail, Phone, MessageCircle, Code2, Users, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const formElementRef = useRef<HTMLFormElement>(null);

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

    // Initialize EmailJS (Add this)
  useEffect(() => {
    emailjs.init("U7x-M3OgcdRzWluI1");
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, ease: "power4.out" }
      )
        .fromTo(
          ".contact-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: "power2.out" },
          "-=0.6"
        )
        .fromTo(
          ".reveal",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, stagger: 0.08, duration: 0.6 },
          "-=0.5"
        );

      gsap.fromTo(
        statusRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statusRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        ".social-card",
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: socialsRef.current,
            start: "top 85%",
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formElementRef.current) return;

    setLoading(true);
    setError(null);

    emailjs
      .sendForm(
        "service_8b3b58s",      // ← Replace with your EmailJS Service ID
        "template_aa8o9b9",     // ← Replace with your EmailJS Template ID
        formElementRef.current,
        "U7x-M3OgcdRzWluI1"       // ← Replace with your EmailJS Public Key
      )
      .then(
        () => {
          setSent(true);
          setLoading(false);
          gsap.fromTo(
            ".transmit",
            { opacity: 0 },
            { opacity: 1, duration: 0.5 }
          );
        },
        (err) => {
          console.error(err);
          setError("Failed to send message. Please try again.");
          setLoading(false);
        }
      );
  };

  return (
    <div className="bg-[#0b090a] text-[#E8EDF2] min-h-screen overflow-hidden relative">
      {/* GRID BACKGROUND */}
      <style>{`
        .contact-line {
          transform-origin: left center;
        }
        .node {
          background: #fff;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          box-shadow: 0 0 20px rgba(255,255,255,0.6);
        }
        .input {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.15);
          padding: 14px 16px;
          outline: none;
          color: white;
          width: 100%;
          transition: 0.2s;
        }
        .input:focus {
          border-color: white;
        }
        .btn {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #fff, #d9d9d9);
          color: black;
          padding: 14px 24px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 60%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(0,0,0,0.25), transparent);
          transform: skewX(-20deg);
          transition: 0.6s;
        }
        .btn:hover::after {
          left: 140%;
        }
        .social-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .social-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.3);
        }
      `}</style>

      {/* HERO */}
      <div className="grid-bg pt-36 pb-20 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[2px] mb-8">
            <span className="node" />
            <span className="text-[#778da9]">// CONTACT</span>
          </div>
          <h1
            ref={headerRef}
            className="text-5xl md:text-7xl font-bold leading-tight font-display max-w-3xl"
          >
            Initiate a project
            <span className="text-white/70"> that actually works.</span>
          </h1>
          <p className="mt-6 text-[#9BA6B0] max-w-xl text-lg">
            Tell us what you're building or fixing. We’ll respond with exactly
            what you need — no noise, no handoffs.
          </p>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-12 gap-12">
        {/* STATUS PANEL */}
        <div
          ref={statusRef}
          className="md:col-span-4 bg-[#111] border border-white/10 p-6 rounded-xl h-fit"
        >
          <h3 className="font-mono text-xs tracking-[2px] text-[#778da9] mb-4">
            MISSION STATUS
          </h3>
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-[#778da9]">Availability</p>
              <p className="text-[#ffba08]">Accepting Projects</p>
            </div>
            <div>
              <p className="text-[#778da9]">Response Time</p>
              <p className="text-[#ffba08]">&lt; 24 Hours</p>
            </div>
            <div>
              <p className="text-[#778da9]">Location</p>
              <p className="text-[#ffba08]">Lusaka</p>
            </div>
            <div>
              <p className="text-[#778da9]">Support</p>
              <p className="text-[#ffba08]">Remote + On-site</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div ref={formRef} className="md:col-span-8 space-y-6">
          {!sent ? (
            <form ref={formElementRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="reveal">
                <label htmlFor="fullName" className="text-xs font-mono text-[#778da9]">FULL NAME</label>
                <input id="fullName" name="fullName" className="input mt-2" placeholder="John Doe" required />
              </div>
              <div className="reveal">
                <label htmlFor="email" className="text-xs font-mono text-[#778da9]">EMAIL</label>
                <input id="email" name="email" type="email" className="input mt-2" placeholder="john@email.com" required />
              </div>
              <div className="reveal">
                <label htmlFor="message" className="text-xs font-mono text-white/60">MESSAGE</label>
                <textarea id="message" name="message" rows={5} className="input mt-2" placeholder="Tell me about your project" required />
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button 
                className="text-[#778da9] btn reveal mt-4 flex items-center gap-2 disabled:opacity-70" 
                type="submit"
                disabled={loading}
              >
                {loading ? "SENDING..." : "SEND REQUEST"}
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </form>
          ) : (
            <div className="transmit border border-white/10 p-10 rounded-xl bg-[#111]">
              <p className="font-mono text-xs text-[#778da9] mb-4">
                TRANSMISSION STATUS
              </p>
              <p className="text-xl font-bold">
                Message Received
              </p>
              <p className="text-[#9BA6B0] mt-4">
                We’ll respond within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* CONTACT METHODS */}
      <div className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-6">
        <div className="border border-white/10 p-6">
          <Mail className="mb-3" />
          <p className="font-mono text-xs text-[#778da9]">EMAIL</p>
          <p className="mt-2">tomyxlungu@gmail.com</p>
        </div>
        <div className="border border-white/10 p-6">
          <Phone className="mb-3" />
          <p className="font-mono text-xs text-[#778da9]">PHONE</p>
          <p className="mt-2">+260 571 239 343</p>
        </div>
        <div className="border border-white/10 p-6">
          <MessageCircle className="mb-3" />
          <p className="font-mono text-xs text-[#778da9]">WHATSAPP</p>
          <p className="mt-2">Chat instantly: +260 571 239 343</p>
        </div>
      </div>

      {/* SOCIAL LINKS */}
      <div ref={socialsRef} className="max-w-5xl mx-auto px-6 pb-24">
        <h3 className="font-mono text-xs tracking-[2px] text-[#778da9] mb-8">FIND ME ON SOCIALS</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <a 
            href="https://github.com/tomyxlungu" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-card group border border-white/10 p-6 rounded-xl flex flex-col items-center justify-center hover:bg-white/5 text-center"
          >
            <Code2 className="w-10 h-10 mb-4 text-white group-hover:scale-110 transition-transform" />
            <p className="font-mono text-xs text-[#778da9]">GITHUB</p>
            <p className="text-sm mt-1">tomyxlungu</p>
          </a>

          <a 
            href="https://facebook.com/tomyxlungu" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-card group border border-white/10 p-6 rounded-xl flex flex-col items-center justify-center hover:bg-white/5 text-center"
          >
            <Users className="w-10 h-10 mb-4 text-white group-hover:scale-110 transition-transform" />
            <p className="font-mono text-xs text-[#778da9]">FACEBOOK</p>
            <p className="text-sm mt-1">tomyxlungu</p>
          </a>

          <a 
            href="https://wa.me/260571239343" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-card group border border-white/10 p-6 rounded-xl flex flex-col items-center justify-center hover:bg-white/5 text-center"
          >
            <Send className="w-10 h-10 mb-4 text-white group-hover:scale-110 transition-transform" />
            <p className="font-mono text-xs text-[#778da9]">WHATSAPP</p>
            <p className="text-sm mt-1">+260 571 239 343</p>
          </a>

          <a 
            href="mailto:tomyxlungu@gmail.com" 
            className="social-card group border border-white/10 p-6 rounded-xl flex flex-col items-center justify-center hover:bg-white/5 text-center"
          >
            <Mail className="w-10 h-10 mb-4 text-white group-hover:scale-110 transition-transform" />
            <p className="font-mono text-xs text-[#778da9]">EMAIL</p>
            <p className="text-sm mt-1">tomyxlungu@gmail.com</p>
          </a>
        </div>
      </div>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-[#778da9]">
          <div className="font-mono text-xs tracking-widest mb-4 md:mb-0">
            © {new Date().getFullYear()} TOMYX_LUNGU. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <span>Built with precision</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;