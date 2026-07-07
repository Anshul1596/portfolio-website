import { motion } from 'framer-motion';
import CompilingCore from './CompilingCore';

export default function Hero({ progressRef }) {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0">
        <CompilingCore progressRef={progressRef} />
      </div>

      <div className="relative z-10 text-center px-6 pointer-events-none">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-mono text-xs md:text-sm tracking-[0.3em] text-circuit mb-6"
        >
          $ status: compiling ideas into systems
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-8xl font-medium text-fog-bright leading-[0.95] tracking-tight"
        >
          Anshul
          <br />
          <span className="text-signal">builds</span> things.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-6 max-w-xl mx-auto text-fog text-base md:text-lg"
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
