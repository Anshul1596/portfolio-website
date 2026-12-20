import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Accordion glide: animates container height smoothly to the content's
// natural (auto) height whenever the content changes size — e.g. tab
// panels whose heights differ. ResizeObserver tracks the inner content;
// the outer motion.div eases to it with the reflow curve.
export default function GlideHeight({ children, className = '' }) {
  const reduceMotion = useReducedMotion();
  const innerRef = useRef(null);
  const [height, setHeight] = useState('auto');

  useEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.height;
      if (next) setHeight(next);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className={className}
      style={{ overflow: 'hidden' }}
      initial={false}
      animate={{ height }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.5,
        ease: [0.2, 0.9, 0.3, 1],
      }}
    >
      <div ref={innerRef}>{children}</div>
    </motion.div>
  );
}
