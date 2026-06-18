import FadeIn from './FadeIn';

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-black py-[15vh] md:py-[20vh] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        
        {/* Section Label */}
        <FadeIn>
          <div className="flex items-center gap-3 mb-16 md:mb-24">
            <span className="w-8 h-px bg-white/30" />
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
              Builder's Mindset
            </span>
          </div>
        </FadeIn>

        {/* Large Typographic Statements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16 md:gap-y-28">
          
          {/* Statement 1 */}
          <FadeIn delay={0.1}>
            <div className="group space-y-4">
              <h3 
                className="font-heading italic font-light text-white group-hover:text-white/90 transition-colors duration-300 leading-[1.1]"
                style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
              >
                "I build before I'm ready."
              </h3>
              <p className="font-body text-xs md:text-sm text-white/50 leading-relaxed max-w-[420px]">
                Drafting architectures, testing endpoints, and writing code before seeking permission. Execution is the best validator.
              </p>
            </div>
          </FadeIn>

          {/* Statement 2 */}
          <FadeIn delay={0.2}>
            <div className="group space-y-4">
              <h3 
                className="font-heading italic font-light text-white group-hover:text-white/90 transition-colors duration-300 leading-[1.1]"
                style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
              >
                "I use AI as a lever."
              </h3>
              <p className="font-body text-xs md:text-sm text-white/50 leading-relaxed max-w-[420px]">
                Amplifying productivity, coding faster, and scaling concepts into functional software.
              </p>
            </div>
          </FadeIn>

          {/* Statement 3 */}
          <FadeIn delay={0.3}>
            <div className="group space-y-4">
              <h3 
                className="font-heading italic font-light text-white group-hover:text-white/90 transition-colors duration-300 leading-[1.1]"
                style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
              >
                "I solve problems that annoy me."
              </h3>
              <p className="font-body text-xs md:text-sm text-white/50 leading-relaxed max-w-[420px]">
                Turning daily friction and student challenges into automation pipelines.
              </p>
            </div>
          </FadeIn>

          {/* Statement 4 */}
          <FadeIn delay={0.4}>
            <div className="group space-y-4">
              <h3 
                className="font-heading italic font-light text-white group-hover:text-white/90 transition-colors duration-300 leading-[1.1]"
                style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
              >
                "I turn ideas into working systems."
              </h3>
              <p className="font-body text-xs md:text-sm text-white/50 leading-relaxed max-w-[420px]">
                No empty ideas. I build prototypes that run, validate, and scale.
              </p>
            </div>
          </FadeIn>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>
  );
}