import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'experience', label: 'Experience' },
  { id: 'process', label: 'Process' },
  { id: 'vision', label: 'Vision' },
  { id: 'contact', label: 'Contact' },
];

export default function SideNav() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observers = new Map();

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.set(id, observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <nav aria-label="Section navigation" className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-start gap-0">
      {sections.map((section, i) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            onClick={() => scrollTo(section.id)}
            className="relative flex items-center gap-3 py-2 group"
            aria-label={`Navigate to ${section.label}`}
          >
            {/* Dot indicator */}
            <motion.div
              animate={{
                width: isActive ? 20 : 4,
                backgroundColor: isActive ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.18)',
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-px rounded-full"
            />

            {/* Label — shown on hover or active */}
            <AnimatePresence>
              {isActive && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.3 }}
                  className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-secondary whitespace-nowrap"
                >
                  {String(i + 1).padStart(2, '0')} {section.label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Always-visible tooltip on hover (non-active) */}
            {!isActive && (
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/0 group-hover:text-ink-muted transition-colors duration-300 whitespace-nowrap">
                {String(i + 1).padStart(2, '0')} {section.label}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}