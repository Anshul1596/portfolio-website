import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Three.js is the heaviest part of the page — load it after first paint
// instead of blocking the hero text on it.
const CompilingCore = lazy(() => import('./CompilingCore'));


export default function Hero({ progressRef }) {
  const reduceMotion = useReducedMotion();
  // Mount the WebGL core after first paint/idle so hero text is never
  // blocked on the Three.js chunk.
  const [coreReady, setCoreReady] = useState(false);
  useEffect(() => {
    if (reduceMotion) return undefined;
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => setCoreReady(true), { timeout: 1200 })
      : setTimeout(() => setCoreReady(true), 350);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      clearTimeout(idle);
    };
  }, [reduceMotion]);

  return (
    <section className="relative min-h-svh w-full overflow-hidden flex items-center justify-center py-28">
      <div className="absolute inset-0" aria-hidden="true">
        {reduceMotion ? (
          <div className="h-full w-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,61,31,0.16),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(143,227,255,0.10),transparent_50%)]" />
        ) : coreReady ? (
          <Suspense fallback={null}>
            <CompilingCore progressRef={progressRef} />
          </Suspense>
        ) : null}
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto text-center px-6">
        <motion.p
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: reduceMotion ? 0 : 0.3,
            duration: reduceMotion ? 0.01 : 0.6,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          className="font-mono text-[11px] sm:text-xs md:text-sm tracking-[0.12em] sm:tracking-[0.3em] leading-relaxed text-circuit mb-6 px-2 break-words"
        >
          $ status: compiling ideas into systems
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(2.5rem,11.5vw,3.75rem)] sm:text-6xl md:text-8xl font-medium text-fog-bright leading-[1.12] sm:leading-[1.02] tracking-normal sm:tracking-tight [word-spacing:0.08em] sm:[word-spacing:normal]"
        >
          Anshul
          <br />
          <span className="text-signal">builds</span> things.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-6 max-w-xl mx-auto px-2 sm:px-0 text-fog text-base md:text-lg leading-[1.7] sm:leading-normal [word-spacing:0.02em] sm:[word-spacing:normal]"
        >
          Full-stack developer crafting modern web 
          applications with a focus on performance, 
          scalability, and user experience.    
        </motion.p>


        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-10 font-mono text-[11px] tracking-widest text-fog/60 animate-pulse"
        >
          ↓ scroll to compile
        </motion.p>
      </div>
    </section>
  );
}
