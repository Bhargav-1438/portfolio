import { useState, useEffect } from 'react';
import { useInView } from './useScrollAnimation';
import FadeIn from './FadeIn';

const HERO_PORTRAIT = '/images/hero_portrait.jpeg';

// Simple CountUp helper for large metrics
function CountUp({ target, suffix, isActive, duration = 1600 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }
    let startTime = null;
    let frameId = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration, isActive]);

  return (
    <span>
      {count}{suffix}
    </span>
  );
}

const Row1Tags = [
  'RAG', 'Embeddings', 'Vector Search', 'Reranking', 'LLM Applications', 'AI Agents', 'AI Workflow Design'
];
const Row2Tags = [
  'Python', 'Java', 'JavaScript', 'FastAPI', 'React', 'Docker', 'ChromaDB', 'Tree-sitter', 'OSMnx', 'Railway'
];

export default function AboutSection() {
  const [ref, isInView] = useInView(0.2);

  return (
    <section id="about" ref={ref} className="relative bg-black py-[15vh] md:py-[20vh] overflow-hidden">
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:pl-32">
        
        {/* Block 1: Identity, Headline & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-24 md:mb-36">
          
          {/* Left: Headline & Bio (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <FadeIn>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-white/30" />
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
                  Builder's Mindset
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 
                className="font-heading italic font-light text-white leading-[0.95] tracking-[-0.01em]"
                style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
              >
                More builder than programmer.
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-6 font-body text-base text-white/70 leading-relaxed max-w-[580px]">
                <p>
                  B.Tech Computer Science student at VVIT, building across applied AI, backend systems and full-stack product development.
                </p>
                <p>
                  I build end-to-end: understand the problem, design the system, work through the engineering details and ship something people can use.
                </p>
                <p>
                  My work spans geospatial data systems, retrieval-augmented generation and student-focused products.
                </p>
              </div>
            </FadeIn>

            {/* Identity tags */}
            <FadeIn delay={0.3}>
              <div className="flex flex-wrap gap-2 pt-4">
                {[
                  'Builder',
                  'AI Product Developer',
                  'Community Builder',
                  'Educator',
                  'Rapid Prototyper',
                  'Problem Solver'
                ].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] uppercase tracking-wider text-white/60 px-3.5 py-2"
                    style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right: Editorial Portrait & Stats (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <FadeIn delay={0.15}>
              <figure className="w-full max-w-[300px] border border-white/10 bg-surface-1 p-2.5">
                <div className="aspect-[4/5] w-full overflow-hidden bg-surface-2">
                  <img
                    src={HERO_PORTRAIT}
                    alt="Bhargav Tanniru portrait"
                    className="w-full h-full object-cover grayscale-[18%] contrast-105 hover:grayscale-0 hover:scale-[1.03] transition-[filter,transform] duration-500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="flex items-center justify-between pt-2.5 px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  <span>Bhargav Tanniru</span>
                  <span>VVIT · Guntur</span>
                </figcaption>
              </figure>
            </FadeIn>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10">
              
              {/* Stat 1 */}
              <FadeIn delay={0.1} className="space-y-2">
                <span className="font-heading italic font-light text-white leading-none block" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                  <CountUp target={8} suffix="+" isActive={isInView} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40 block">Projects Built</span>
              </FadeIn>

              {/* Stat 2 */}
              <FadeIn delay={0.2} className="space-y-2">
                <span className="font-heading italic font-light text-white leading-none block" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                  <CountUp target={100} suffix="+" isActive={isInView} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40 block">Students Trained</span>
              </FadeIn>

              {/* Stat 3 */}
              <FadeIn delay={0.3} className="space-y-2">
                <span className="font-heading italic font-light text-white leading-none block" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                  <CountUp target={50} suffix="" isActive={isInView} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40 block">Cities Analyzed</span>
              </FadeIn>

              {/* Stat 4 */}
              <FadeIn delay={0.4} className="space-y-2">
                <span className="font-heading italic font-light text-white leading-none block" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                  <CountUp target={3} suffix="" isActive={isInView} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40 block">Leadership Roles</span>
              </FadeIn>

            </div>
          </div>

        </div>

        {/* Block 2: Build Process (Workflow) */}
        <div className="mb-24 md:mb-36">
          <FadeIn>
            <div className="flex items-center gap-3 mb-12 md:mb-16">
              <span className="w-8 h-px bg-white/30" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
                Build Process
              </span>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { num: '01', title: 'Find the problem', desc: 'Gets annoyed by something real' },
              { num: '02', title: 'Get obsessed', desc: "Can't stop thinking about the solution" },
              { num: '03', title: 'Build fast', desc: 'Prototype before fully prepared' },
              { num: '04', title: 'Test with people', desc: 'Real users. Real feedback.' },
              { num: '05', title: 'Ship it', desc: 'Before perfect. Improve later.' }
            ].map((step, idx) => (
              <FadeIn key={step.num} delay={idx * 0.1}>
                <div 
                  className="space-y-4 px-6 py-8 rounded-none border border-white/5 bg-white/[0.01] hover:border-white/10 transition-colors duration-300"
                >
                  <span className="font-heading italic text-white/30 block" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                    {step.num}
                  </span>
                  <h4 className="font-body text-sm font-semibold text-white/90">
                    {step.title}
                  </h4>
                  <p className="font-body text-xs text-white/50 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Block 3: AI Philosophy */}
        <div className="mb-24 md:mb-36">
          <FadeIn>
            <div className="relative px-8 py-10 md:px-12 md:py-14 border border-white/10 rounded-none bg-white/[0.01] overflow-hidden group">
              {/* Radial subtle hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.015) 0%, transparent 80%)' }}
              />
              <div className="max-w-3xl">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 mb-6 block">AI Philosophy</span>
                <h3 className="font-heading italic font-light text-white mb-6 leading-none" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}>
                  AI is not a topic.<br />
                  <span className="text-white/60">AI is a lever.</span>
                </h3>
                <p className="font-body text-sm md:text-base text-white/70 leading-relaxed">
                  I use it to learn faster, build faster, validate ideas faster, and turn concepts into working systems.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Block 4: Skills Marquee Tickers */}
        <div className="space-y-6 overflow-hidden">
          <FadeIn>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 block mb-4">Core Leverages</span>
          </FadeIn>

          {/* Row 1 ticker: scrolls left */}
          <FadeIn delay={0.1}>
            <div className="relative w-full overflow-hidden select-none flex">
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
              
              <div className="animate-marquee gap-3">
                {[...Row1Tags, ...Row1Tags].map((tag, i) => (
                  <span
                    key={i}
                    className="font-mono text-[10px] uppercase tracking-wider text-white/70 px-4 py-2 border border-white/5 bg-white/[0.01] whitespace-nowrap mx-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Row 2 ticker: scrolls right */}
          <FadeIn delay={0.2}>
            <div className="relative w-full overflow-hidden select-none flex">
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
              
              <div className="animate-marquee-reverse gap-3">
                {[...Row2Tags, ...Row2Tags].map((tag, i) => (
                  <span
                    key={i}
                    className="font-mono text-[10px] uppercase tracking-wider text-white/70 px-4 py-2 border border-white/5 bg-white/[0.01] whitespace-nowrap mx-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>
  );
}