import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from './useScrollAnimation';

const metrics = [
  { value: 5, suffix: '+', label: 'Projects Built', sublabel: 'From concept to deployment' },
  { value: 3, suffix: '+', label: 'Communities Led', sublabel: 'Driving collaborative growth' },
  { value: 500, suffix: '+', label: 'Students Reached', sublabel: 'Through AI education' },
  { value: 2, suffix: '+', label: 'Years Building', sublabel: 'At the edge of AI & product' },
];

function CountUp({ target, suffix, isActive }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const duration = 1600;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isActive, target]);

  return (
    <span>
      {count}{suffix}
    </span>
  );
}

export default function MetricsSection() {
  const [ref, isInView] = useInView(0.2);

  return (
    <section
      id="metrics"
      ref={ref}
      className="relative bg-black py-[12vh] md:py-[16vh] overflow-hidden"
    >
      {/* Hairline top */}
      <div className="hairline mb-16 md:mb-24" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-16 md:mb-24"
        >
          <span className="w-6 h-px bg-white/30" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
            Impact & Reach
          </span>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative px-0 py-8 md:py-12 border-r border-white/[0.07] last:border-r-0 odd:border-b md:odd:border-b-0 border-b border-white/[0.07]"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.025) 0%, transparent 70%)' }}
              />

              <div className="px-8 md:px-10">
                {/* Big number */}
                <div
                  className="font-heading font-light text-white leading-none mb-3 tabular-nums"
                  style={{ fontSize: 'clamp(3.5rem, 7vw, 7rem)' }}
                >
                  <CountUp target={metric.value} suffix={metric.suffix} isActive={isInView} />
                </div>

                {/* Hairline accent */}
                <div className="w-8 h-px bg-white/20 mb-4" />

                {/* Label */}
                <p className="font-body text-sm font-medium text-white/80 mb-1">
                  {metric.label}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/35">
                  {metric.sublabel}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="hairline mt-16 md:mt-24" />
    </section>
  );
}