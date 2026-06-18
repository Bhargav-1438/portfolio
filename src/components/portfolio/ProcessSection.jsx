import FadeIn from './FadeIn';
import ParallaxImage from './ParallaxImage';

const TABLET_IMG = '/images/tablet.png';
const LAPTOP_IMG = '/images/laptop.png';
const SKETCH_IMG = '/images/sketch.jpg';
const EXECUTION_IMG = '/images/execution.png';

const steps = [
  {
    number: '01',
    title: 'Identify Real Problems',
    description: 'Target actual user pain points to ensure the solutions built have real-world utility.',
  },
  {
    number: '02',
    title: 'Prototype with AI',
    description: 'Build initial core features rapidly using AI tools to quickly prove the concept.',
  },
  {
    number: '03',
    title: 'Test with Real Users',
    description: 'Gather direct feedback from target users to validate design and functionality.',
  },
  {
    number: '04',
    title: 'Iterate & Ship',
    description: 'Refine the system based on user feedback and deploy the final working application.',
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="relative bg-black py-[15vh] md:py-[20vh]">
      {/* section number removed — handled by SideNav */}

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Row 1: Steps 01 & 02 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-20 md:mb-32">
          <FadeIn className="md:col-span-3">
            <ParallaxImage
              src={TABLET_IMG}
              alt="Identify Real Problems"
              className="w-full h-[200px] md:h-[280px]"
              speed={0.06}
            />
          </FadeIn>

          <div className="md:col-span-3 flex flex-col justify-center">
            <FadeIn delay={0.1}>
              <span className="font-heading italic text-white/30" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>01</span>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 mt-2 mb-1">Identify Real Problems</h3>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                Target actual user pain points to ensure the solutions built have real-world utility.
              </p>
            </FadeIn>
          </div>

          <div className="md:col-span-3 flex flex-col justify-center">
            <FadeIn delay={0.2}>
              <span className="font-heading italic text-white/30" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>02</span>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 mt-2 mb-1">Prototype with AI</h3>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                Build initial core features rapidly using AI tools to quickly prove the concept.
              </p>
            </FadeIn>
          </div>

          <FadeIn className="md:col-span-3" delay={0.3}>
            <ParallaxImage
              src={LAPTOP_IMG}
              alt="Prototype with AI"
              className="w-full h-[200px] md:h-[280px]"
              speed={0.04}
            />
          </FadeIn>
        </div>

        {/* Row 2: Steps 03 & 04 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-20 md:mb-32">
          <div className="md:col-start-2 md:col-span-3 flex flex-col justify-center order-2 md:order-1">
            <FadeIn>
              <span className="font-heading italic text-white/30" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>03</span>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 mt-2 mb-1">Test with Real Users</h3>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                Gather direct feedback from target users to validate design and functionality.
              </p>
            </FadeIn>
          </div>

          <FadeIn className="md:col-span-4 order-1 md:order-2" delay={0.1}>
            <ParallaxImage
              src={SKETCH_IMG}
              alt="Test with Real Users"
              className="w-full h-[250px] md:h-[350px]"
              speed={0.07}
            />
          </FadeIn>

          <div className="md:col-span-4 flex flex-col justify-end order-3">
            <FadeIn delay={0.2}>
              <span className="font-heading italic text-white/30" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>04</span>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 mt-2 mb-1">Iterate & Ship</h3>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                Refine the system based on user feedback and deploy the final working application.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>
  );
}