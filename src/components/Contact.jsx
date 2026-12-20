import { motion, useReducedMotion } from 'framer-motion';
import { handleSpotlightMove } from './spotlight';
import Reveal from './Reveal';

export default function Contact() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 md:py-32 px-6 md:px-12 max-w-4xl mx-auto text-center">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] text-signal mb-4">04 / CONNECT</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 id="contact-heading" className="font-display text-3xl md:text-6xl text-fog-bright font-medium mb-8">
          Let's build something.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-fog text-base md:text-lg mb-10 max-w-xl mx-auto">
          Got a project, an idea, or just want to talk shop about compilers
          and side projects? My inbox is open.
        </p>
      </Reveal>
      <Reveal delay={0.3}>
        <motion.a
          href="mailto:anshulsinghsajwan1596@gmail.com"
          onPointerMove={handleSpotlightMove}
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{
            duration: reduceMotion ? 0.01 : 0.55,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="spotlight inline-block font-mono text-sm tracking-wider px-8 py-4 rounded-full bg-signal text-void font-medium"
        >
          say hey →
        </motion.a>
      </Reveal>
      <Reveal delay={0.4}>
        <footer className="mt-16 font-mono text-[11px] text-fog">
          built by anshul — compiled in react, three.js &amp; framer motion
        </footer>
      </Reveal>
    </section>
  );
}
