import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const HERO_PORTRAIT = '/images/hero_portrait.jpeg';

export default function HeroSection() {
  const { toast } = useToast();
  const [cvAvailable, setCvAvailable] = useState(true);

  useEffect(() => {
    fetch('/Bhargav_Tanniru_CV.pdf', { method: 'HEAD' })
      .then((res) => {
        if (res.status === 404 || !res.ok) {
          setCvAvailable(false);
        }
      })
      .catch(() => {
        setCvAvailable(false);
      });
  }, []);

  const handleScrollToProjects = () => {
    const el = document.querySelector('#projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadCV = (e) => {
    if (!cvAvailable) {
      e.preventDefault();
      toast({
        title: "CV Currently Updating",
        description: "The CV document is currently being updated. Please check back soon or contact me directly!",
        variant: "default",
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen bg-black flex items-center overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-10 py-32 md:py-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Left: Identity Typography */}
          <div className="space-y-10 md:space-y-14">
            {/* Pre-label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex items-center gap-3"
            >
              <span className="w-8 h-px bg-white/30" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
                Portfolio — 2026
              </span>
            </motion.div>

            {/* Name as primary heading */}
            <div>
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-heading font-light text-white leading-[0.88] tracking-[-0.01em]"
                style={{ fontSize: 'clamp(3.2rem, 8.5vw, 9.5rem)' }}
              >
                Bhargav
              </motion.h1>
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="font-heading italic font-light text-white/60 leading-[0.88] tracking-[-0.01em]"
                style={{ fontSize: 'clamp(3.2rem, 8.5vw, 9.5rem)' }}
              >
                Tanniru
              </motion.h1>
            </div>

            {/* Glassmorphism identity card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="inline-block group cursor-default"
            >
              <div
                className="relative px-6 py-4 rounded-2xl border border-white/10 transition-all duration-500 group-hover:border-white/25 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.06)]"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                <p className="font-body text-sm font-medium text-white/85 tracking-wide">
                  AI Product Developer · Full-Stack Developer
                </p>
                <p className="font-mono text-[11px] text-white/40 mt-1 tracking-[0.12em] uppercase">
                  From applied AI to deployed products
                </p>
                {/* Inner glow line */}
                <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              </div>
            </motion.div>

            {/* Currently Building Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="flex items-center gap-2.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                Currently Building <span className="text-white/30 mx-1">→</span> <span className="text-white/80">Code-RAG · Document AI</span>
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
            >
              {/* Primary: Download CV */}
              <a
                href="/Bhargav_Tanniru_CV.pdf"
                download
                onClick={handleDownloadCV}
                className="flex items-center gap-3 px-6 py-3 group cursor-pointer"
                style={{
                  border: cvAvailable ? '1px solid rgba(255,255,255,0.25)' : '1px dashed rgba(255,255,255,0.15)',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  transition: 'border-color 0.3s, background 0.3s',
                  opacity: cvAvailable ? 1 : 0.6,
                }}
                onMouseEnter={e => {
                  if (cvAvailable) {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.09)';
                  }
                }}
                onMouseLeave={e => {
                  if (cvAvailable) {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }
                }}
              >
                <Download className="w-3.5 h-3.5 text-white/70" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
                  {cvAvailable ? "Download CV" : "CV Updating"}
                </span>
              </a>

              {/* Secondary: Explore My Work */}
              <motion.button
                onClick={handleScrollToProjects}
                className="flex items-center gap-3 group cursor-pointer"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <span className="font-heading italic text-lg text-white/50 group-hover:text-white transition-colors duration-300">
                  Explore My Work
                </span>
                <ArrowRight className="w-4 h-4 text-white/35 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
              </motion.button>
            </motion.div>
          </div>

          {/* Right: Portrait */}
          <div className="relative flex flex-col items-center md:items-end gap-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-[280px] h-[340px] md:w-[340px] md:h-[420px] rounded-[50%] overflow-hidden"
            >
              <img
                src={HERO_PORTRAIT}
                alt="Bhargav Tanniru portrait"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>
  );
}