import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';

function MagneticButton({ children, href, className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setPos({ x, y });
  };

  const resetPos = () => setPos({ x: 0, y: 0 });

  return (
    <a
      ref={ref}
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      onMouseMove={handleMouse}
      onMouseLeave={resetPos}
      className={className}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'inline-block',
      }}
    >
      {children}
    </a>
  );
}

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'bt999891@gmail.com',
    href: 'mailto:bt999891@gmail.com',
    description: 'Drop me a line',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/bhargav-tanniru',
    href: 'https://www.linkedin.com/in/bhargav-tanniru/',
    description: 'Connect professionally',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Bhargav-1438',
    href: 'https://github.com/Bhargav-1438',
    description: 'See my code',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative bg-black py-[15vh] md:py-[20vh]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:pl-32">

        {/* Heading */}
        <FadeIn>
          <h2
            className="font-heading italic font-light text-white leading-[0.9] mb-6"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 8rem)' }}
          >
            Let's Build Something<br />
            <span className="text-white/40">Meaningful</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="font-body text-sm text-white/50 max-w-md mb-20 md:mb-28 leading-relaxed">
            Open to collaborations, product builds, and meaningful conversations about AI and technology.
          </p>
        </FadeIn>

        {/* Hairline */}
        <div className="hairline mb-14 md:mb-20" />

        {/* Contact links — large list style */}
        <div className="space-y-0">
          {contactLinks.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.label} delay={0.1 + i * 0.1}>
                <MagneticButton
                  href={item.href}
                  className="block w-full group border-b border-white/[0.06] py-8 md:py-10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6 md:gap-10">
                      <Icon className="w-5 h-5 text-white/25 group-hover:text-white/70 transition-colors duration-400 shrink-0" strokeWidth={1.5} />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1.5 group-hover:text-white/50 transition-colors duration-300">
                          {item.description}
                        </p>
                        <p
                          className="font-heading italic font-light text-white/70 group-hover:text-white transition-colors duration-300"
                          style={{ fontSize: 'clamp(1.4rem, 3.5vw, 3rem)' }}
                        >
                          {item.label}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[11px] text-white/25 group-hover:text-white/50 transition-colors duration-300 hidden md:block">
                        {item.value}
                      </span>
                      <motion.div
                        animate={{ rotate: 0 }}
                        whileHover={{ rotate: 45 }}
                        transition={{ duration: 0.3 }}
                        className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/5 transition-all duration-300"
                      >
                        <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white/70 transition-colors duration-300" />
                      </motion.div>
                    </div>
                  </div>
                </MagneticButton>
              </FadeIn>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-20">
          <FadeIn>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-muted">
              © 2026 Bhargav Tanniru. All rights reserved.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-muted">
              AI Product Developer · Full-Stack Developer — Guntur, India
            </p>
          </FadeIn>
        </footer>
      </div>
    </section>
  );
}