import FadeIn from './FadeIn';
import ParallaxImage from './ParallaxImage';

const CODE_IMAGE = '/images/code.png';

const skills = [
  'AI-Powered Solutions – Designing workflows and systems that integrate cutting-edge AI tools to solve real-world problems efficiently.',
  'Project Development – From idea to execution, I\'ve built and launched projects like WizBo, an AI education platform, and Class-Notify, a smart notification system for students.',
  'UI/UX & Web Prototyping – Rapidly building visually engaging, user-focused interfaces using design tools and template optimization.',
  'Community Building & Engagement – Leading initiatives that connect people, share knowledge, and inspire collaborative growth.',
  'Strategic Planning – Combining technical insight with growth strategies to scale ideas from small concepts into recognized initiatives.',
];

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
              <p className="font-body text-base text-white/80 leading-relaxed">
                I specialize in leveraging AI and modern technology to create practical, impactful solutions. My approach blends creativity, strategic thinking, and the ability to maximize available tools for high-quality results.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <ul className="space-y-3">
                {skills.map((skill, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1 h-1 rounded-full bg-white/40 mt-2.5 shrink-0" />
                    <p className="font-body text-sm text-white/70 leading-relaxed">{skill}</p>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                My work thrives on innovation, adaptability, and impact — whether it's a solo build, a collaborative project, or leading a team toward a shared vision.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>
  );
}