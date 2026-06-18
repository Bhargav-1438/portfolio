import FadeIn from './FadeIn';
import ParallaxImage from './ParallaxImage';

const CODE_IMAGE = '/images/code.png';

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-black py-[15vh] md:py-[20vh] overflow-hidden">
      {/* section number removed — handled by SideNav */}

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Left: Image + Title */}
          <div className="relative">
            <FadeIn direction="left">
              <div className="relative">
                <ParallaxImage
                  src={CODE_IMAGE}
                  alt="Code editor"
                  className="w-full h-[300px] md:h-[450px] rounded-none"
                  speed={0.08}
                />
                <h2
                  className="font-heading italic font-light text-white mt-6"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
                >
                  About Me
                </h2>
              </div>
            </FadeIn>
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <div className="inline-block border border-white/20 rounded-full px-6 py-2 mb-4">
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-white/60">What I Do</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="font-body text-base text-white/80 leading-relaxed mb-4">
                I don't just use AI tools—I build with them from day one. From student communities and educational initiatives to AI-powered products and urban analytics platforms, I focus on turning ideas into working systems that solve real problems.
              </p>
              <p className="font-body text-base text-white/80 leading-relaxed">
                My approach is simple: move fast, validate quickly, and ship solutions that create measurable impact.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="relative w-full overflow-hidden">
                <div className="flex gap-2.5 overflow-x-auto no-scrollbar py-1">
                  {['Python', 'React', 'JavaScript', 'Prompt Engineering', 'AI Prototyping', 'LLMs', 'RAG', 'Supabase', 'Firebase', 'Streamlit', 'GitHub', 'Vercel'].map((tag, i) => (
                    <span
                      key={i}
                      className="font-mono text-[10px] uppercase tracking-wider text-white/70 px-4 py-2 rounded-none whitespace-nowrap"
                      style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>
  );
}