import FadeIn from './FadeIn';
import ParallaxImage from './ParallaxImage';

const WORKING_IMG = '/images/working.png';

export default function VisionSection() {
  return (
    <section id="vision" className="relative bg-black py-[15vh] md:py-[20vh] overflow-hidden">
      {/* section number removed — handled by SideNav */}

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* "A MAN" + small text */}
          <div className="md:col-span-5">
            <FadeIn>
              <h2
                className="font-heading italic font-light text-white tracking-[0.05em]"
                style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
                
                A Man
              </h2>
            </FadeIn>
          </div>

          <div className="md:col-span-7">
            <FadeIn delay={0.1}>
              <p className="font-body text-sm text-white/60 leading-relaxed max-w-md">
                I'm an AI enthusiast who can collaborate with AI at every stage of a project — from concept to deployment. This adaptability makes me a future-ready professional, capable of blending human creativity with AI precision to deliver impactful results.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Image + "WHO BRINGS" */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-10 md:mt-16">
          <FadeIn className="md:col-span-5" direction="left">
            <ParallaxImage
              src={WORKING_IMG}
              alt="Working on projects"
              className="w-full h-[200px] md:h-[260px]"
              speed={0.06} />
            
          </FadeIn>

          <div className="md:col-span-7">
            <FadeIn delay={0.2} direction="right">
              <h2
                className="font-heading italic font-semibold text-white"
                style={{ fontSize: 'clamp(2.5rem, 7vw, 7rem)' }}>
                Who Brings
              </h2>
            </FadeIn>
          </div>
        </div>

        {/* "IDEAS INTO EXISTENCE" */}
        <div className="mt-8 md:mt-12">
          <FadeIn delay={0.3}>
            <h2
              className="font-heading font-light text-white uppercase tracking-[0.02em] md:whitespace-nowrap"
              style={{ fontSize: 'clamp(2rem, 5.2vw, 5.8rem)' }}>
              Ideas Into Existence
            </h2>
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>);

}