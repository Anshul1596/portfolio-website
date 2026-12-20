import { motion, useReducedMotion } from 'framer-motion';
import { handleSpotlightMove } from './spotlight';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { PROJECTS } from '../data/projects';

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Link to={`/project/${project.slug}`} aria-label={`${project.title} — view project details`} className="block h-full rounded-xl">
        <motion.div
          layout
          onPointerMove={handleSpotlightMove}
          whileHover={{ y: -6, borderColor: 'var(--color-signal)' }}
          transition={{
            duration: 0.3,
            layout: { duration: reduceMotion ? 0.01 : 0.5, ease: [0.2, 0.9, 0.3, 1] },
          }}
          className="spotlight group relative rounded-xl border border-steel bg-panel/60 p-6 h-full flex flex-col cursor-pointer"
        >
          {/* status badge pop: overshoot scale-in on scroll entry */}
          <motion.span
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: reduceMotion ? 0.01 : 0.5,
              delay: reduceMotion ? 0 : index * 0.08 + 0.15,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            className="inline-block w-fit origin-left font-mono text-[11px] tracking-widest text-circuit mb-3"
          >
            {project.tag}
          </motion.span>
          <h3 className="font-display text-2xl text-fog-bright font-medium mb-3 transition-transform duration-[450ms] ease-[cubic-bezier(0.2,0.9,0.3,1)] group-hover:translate-x-1">
            {project.title}
          </h3>
          <p className="text-fog text-sm leading-relaxed mb-5 flex-1">{project.desc}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.stack.map((s, si) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: reduceMotion ? 0.01 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.08 + 0.2 + si * 0.04,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-steel text-fog-bright"
              >
                {s}
              </motion.span>
            ))}
          </div>
          <span className="font-mono text-[11px] text-circuit md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-[450ms]">
            <span className="sweep-underline">view project &rarr;</span>
          </span>
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-signal scale-x-0 group-hover:scale-x-100 transition-transform duration-[450ms] ease-[cubic-bezier(0.2,0.9,0.3,1)] origin-left rounded-full" />
        </motion.div>
      </Link>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="relative py-24 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] text-signal mb-4">02 / WORK</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 id="work-heading" className="font-display text-3xl md:text-5xl text-fog-bright font-medium mb-16">
          Things I've actually built.
        </h2>
      </Reveal>
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
