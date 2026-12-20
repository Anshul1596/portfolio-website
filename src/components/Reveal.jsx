import { motion, useReducedMotion } from 'framer-motion';

// Scroll reveal: rises, un-blurs and settles with the reflow curve.
// Callers stagger rows/cards via `delay` (index * step).
export default function Reveal({ children, delay = 0, y = 24, className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : y,
        scale: reduceMotion ? 1 : 0.985,
        filter: reduceMotion ? 'none' : 'blur(6px)',
      }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.65,
        delay: reduceMotion ? 0 : delay,
        ease: [0.2, 0.9, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
