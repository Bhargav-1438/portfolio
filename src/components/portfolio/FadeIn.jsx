import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from './useScrollAnimation';

export default function FadeIn({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.65,
  className = '',
}) {
  const [ref, isInView] = useInView(0.1);
  const prefersReduced = useReducedMotion();

  const dirMap = {
    up: { y: 20, x: 0 },
    down: { y: -20, x: 0 },
    left: { y: 0, x: 20 },
    right: { y: 0, x: -20 },
    none: { y: 0, x: 0 },
  };

  const { x, y } = prefersReduced ? dirMap.none : (dirMap[direction] || dirMap.up);

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
      animate={isInView || prefersReduced ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
      transition={prefersReduced ? { duration: 0 } : { duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
