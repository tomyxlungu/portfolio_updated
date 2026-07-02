import React, { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
} from 'lucide-react';

/**
 * Matches the "Blueprint" design language from About.tsx / Home.tsx /
 * Services.tsx / Navbar.tsx: near-black base, faint schematic grid,
 * signal-teal accent (#5EEAD4), JetBrains Mono for system-readout labels,
 * Space Grotesk for display type.
 *
 * Fonts assumed loaded globally (add once in index.html <head>):
 * <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500&display=swap" rel="stylesheet">
 */

type FormState = {
  name: string;
  email: string;
  service: string;
  message: string;
};

const services = [
  'Software & Digital Solutions',
  'IT Support & Managed Services',
  'Networking & Infrastructure',
  'Smart Security Systems',
  'Not sure yet',
];

const Contact: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setSubmitting(true);
    // Replace with your actual submit logic (API call, email service, etc.)
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <section
      id="contact"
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
        .field:focus {
          outline: none;
          border-color: rgba(94,234,212,0.6);
          box-shadow: 0 0 0 3px rgba(94,234,212,0.12);
        }
      `}</style>

      {/* Hero */}
      <div className="grid-bg pt-36 pb-20 border-b border-white/10 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8 font-mono text-xs tracking-[2px] text-[#5EEAD4]">
            <span className="w-2 h-2 rounded-full bg-[#5EEAD4] node" />
            // CONTACT
          </div>

          <h1
            ref={headerRef}
            className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 max-w-3xl"
          >
            Tell us what's <span className="text-[#5EEAD4]">not working.</span>
          </h1>

          <p className="max-w-xl text-lg text-[#9BA6B0] leading-relaxed">
            Send a message and we'll get back to you within a business day.
            No call centers, no ticket numbers — you'll hear from a person.
          </p>
        </div>

        <div className="trace-line absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#5EEAD4]/50 to-transparent" />
      </div>

      {/* Form + info */}
      <div className="max-w-5xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-12 gap-12">

          {/* Info / status panel */}
          <div className="md:col-span-5 space-y-6">
            <div className="reveal-card bg-[#0F1418] border border-white/10 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <span className="font-mono text-xs tracking-[2px] text-[#9BA6B0]">CONTACT CHANNELS</span>
                <span className="flex items-center gap-2 font-mono text-xs text-[#5EEAD4]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4] node" />
                  ONLINE
                </span>
              </div>

              <div className="p-6 space-y-6">
                <a href="www.tomyxlungu@gmail.com" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-[#0A0D10] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#5EEAD4]/50 transition-colors">
                    <Mail className="w-4 h-4 text-[#5EEAD4]" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] tracking-[1.5px] text-[#9BA6B0] mb-1">EMAIL</div>
                    <div className="text-[15px] group-hover:text-[#5EEAD4] transition-colors">tomyxlungu@gmail.com</div>
                  </div>
                </a>

                <a href="tel:+260900000000" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-[#0A0D10] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#5EEAD4]/50 transition-colors">
                    <Phone className="w-4 h-4 text-[#5EEAD4]" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] tracking-[1.5px] text-[#9BA6B0] mb-1">PHONE</div>
                    <div className="text-[15px] group-hover:text-[#5EEAD4] transition-colors">+260 571 239 343</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/260900000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0A0D10] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#5EEAD4]/50 transition-colors">
                    <MessageCircle className="w-4 h-4 text-[#5EEAD4]" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] tracking-[1.5px] text-[#9BA6B0] mb-1">WHATSAPP</div>
                    <div className="text-[15px] group-hover:text-[#5EEAD4] transition-colors">+260 571 239 343</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0A0D10] border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#5EEAD4]" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] tracking-[1.5px] text-[#9BA6B0] mb-1">LOCATION</div>
                    <div className="text-[15px]">Lusaka, Zambia — on-site &amp; remote</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal-card bg-[#0F1418] border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4 font-mono text-xs tracking-[2px] text-[#9BA6B0]">
                <Clock className="w-4 h-4 text-[#5EEAD4]" />
                RESPONSE TIME
              </div>
              <div className="space-y-3 font-mono text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#9BA6B0]">Mon – Fri</span>
                  <span className="text-white">18:00 – 00:00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9BA6B0]">Saturday</span>
                  <span className="text-white">09:00 – 00:00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9BA6B0]">Sunday</span>
                  <span className="text-[#9BA6B0]">09:00 – 00:00</span>
                </div>
                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[#9BA6B0]">avg. reply</span>
                  <span className="text-[#5EEAD4]">&lt; 1 business day</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7 reveal-card">
            <div className="bg-[#0F1418] border border-white/10 rounded-2xl p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <div className="w-14 h-14 rounded-full bg-[#5EEAD4]/10 border border-[#5EEAD4]/30 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-7 h-7 text-[#5EEAD4]" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold mb-3">Message sent</h3>
                  <p className="text-[#9BA6B0] max-w-sm">
                    Thanks, {form.name.split(' ')[0] || 'there'}. We'll get back to you
                    within a business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block font-mono text-xs tracking-[1.5px] text-[#9BA6B0] mb-2">
                        NAME
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="field w-full bg-[#0A0D10] border border-white/10 rounded-xl px-4 py-3 text-[15px] text-white placeholder:text-[#5B6570] transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block font-mono text-xs tracking-[1.5px] text-[#9BA6B0] mb-2">
                        EMAIL
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="field w-full bg-[#0A0D10] border border-white/10 rounded-xl px-4 py-3 text-[15px] text-white placeholder:text-[#5B6570] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block font-mono text-xs tracking-[1.5px] text-[#9BA6B0] mb-2">
                      SERVICE
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="field w-full bg-[#0A0D10] border border-white/10 rounded-xl px-4 py-3 text-[15px] text-white transition-all appearance-none"
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-mono text-xs tracking-[1.5px] text-[#9BA6B0] mb-2">
                      MESSAGE
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="What's going on with your systems?"
                      className="field w-full bg-[#0A0D10] border border-white/10 rounded-xl px-4 py-3 text-[15px] text-white placeholder:text-[#5B6570] transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#5EEAD4] text-[#0A0D10] font-display font-semibold text-base rounded-full hover:bg-[#7FF3E0] active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Sending…' : 'Send Message'}
                    {!submitting && (
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
