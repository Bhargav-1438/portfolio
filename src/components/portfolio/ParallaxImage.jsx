import { useParallax } from './useScrollAnimation';

export default function ParallaxImage({ src, alt, className = '', speed = 0.1 }) {
  const [ref, offset] = useParallax(speed);

  return (
    <div ref={ref} className={`parallax-container ${className}`} aria-hidden="true">
      <img
        src={src}
        alt={alt}
        className="parallax-image w-full h-full object-cover"
        style={{ transform: `scale(1.2) translateY(${offset}px)` }}
        loading="lazy"
      />
    </div>
  );
}