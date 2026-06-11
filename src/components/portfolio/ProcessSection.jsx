import FadeIn from './FadeIn';
import ParallaxImage from './ParallaxImage';

const TABLET_IMG = '/images/tablet.png';
const LAPTOP_IMG = '/images/laptop.png';
const SKETCH_IMG = '/images/sketch.jpg';
const EXECUTION_IMG = '/images/execution.png';

const steps = [
  {
    number: '01',
    title: 'Ideation',
    description: 'I start by visualizing the core concept and defining the problem to solve.',
    imageLeft: TABLET_IMG,
    imageRight: LAPTOP_IMG,
    layoutClass: 'md:grid-cols-[1fr_auto_1fr_auto_1fr]',
  },
  {
    number: '02',
    title: 'Planning',
    description: 'I outline the essential features and structure the project roadmap.',
    image: SKETCH_IMG,
  },
  {
    number: '03',
    title: 'Execution',
    description: 'I develop the code, craft the design, and launch the final product.',
    image: EXECUTION_IMG,
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="relative bg-black py-[15vh] md:py-[20vh]">
      {/* section number removed — handled by SideNav */}

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Step 01 - Asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-20 md:mb-32">
          <FadeIn className="md:col-span-4">
            <ParallaxImage
              src={TABLET_IMG}
              alt="Ideation with graphics tablet"
              className="w-full h-[200px] md:h-[280px]"
              speed={0.06}
            />
          </FadeIn>

          <div className="md:col-span-3 flex flex-col justify-center">
            <FadeIn delay={0.1}>
              <span className="font-heading italic text-white/30" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>01</span>
              <p className="font-body text-sm text-white/60 leading-relaxed mt-3">
                Ideation – I start by visualizing the core concept and defining the problem to solve.
              </p>
            </FadeIn>
          </div>

          <FadeIn className="md:col-span-5" delay={0.2}>
            <ParallaxImage
              src={LAPTOP_IMG}
              alt="Laptop workspace"
              className="w-full h-[200px] md:h-[280px]"
              speed={0.04}
            />
          </FadeIn>
        </div>

        {/* Step 02 - Offset layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-20 md:mb-32">
          <div className="md:col-start-2 md:col-span-3 flex flex-col justify-center order-2 md:order-1">
            <FadeIn>
              <span className="font-heading italic text-white/30" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>02</span>
              <p className="font-body text-sm text-white/60 leading-relaxed mt-3">
                Planning – I outline the essential features and structure the project roadmap.
              </p>
            </FadeIn>
          </div>

          <FadeIn className="md:col-span-4 order-1 md:order-2" delay={0.1}>
            <ParallaxImage
              src={SKETCH_IMG}
              alt="Sketching wireframes"
              className="w-full h-[250px] md:h-[350px]"
              speed={0.07}
            />
          </FadeIn>

          <div className="md:col-span-4 flex flex-col justify-end order-3">
            <FadeIn delay={0.2}>
              <span className="font-heading italic text-white/30" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>03</span>
              <p className="font-body text-sm text-white/60 leading-relaxed mt-3">
                Execution – I develop the code, craft the design, and launch the final product.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>
  );
}