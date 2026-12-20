import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AUTO_DISMISS_MS = 2400;

export default function IntroScreen({ onDone }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setExiting(true), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!exiting) return;
    const timer = setTimeout(onDone, 500); // let the exit animation finish
    return () => clearTimeout(timer);
  }, [exiting, onDone]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-void flex items-center justify-center px-6"
        >
          <div className="text-center">
            <motion.p aria-hidden="true"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-display text-3xl md:text-4xl font-medium text-signal"
            >
              Anshul
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-mono text-xs md:text-sm tracking-widest text-fog mt-3"
            >
              compiling ideas into systems
            </motion.p>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 160 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="h-px bg-steel mx-auto mt-8 mb-8 overflow-hidden"
            >
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: AUTO_DISMISS_MS / 1000 - 0.6, delay: 0.6, ease: 'linear' }}
                className="h-full w-full bg-signal"
              />
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              onClick={() => setExiting(true)}
              className="font-mono text-[11px] tracking-widest text-fog hover:text-fog-bright transition-colors px-4 py-2"
            >
              SKIP
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
