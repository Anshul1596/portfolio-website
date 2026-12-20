import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { PROJECTS } from '../data/projects';

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <Link to={`/project/${project.slug}`} aria-label={`${project.title} — view project details`} className="block h-full rounded-xl">
        <motion.div
          whileHover={{ y: -6, borderColor: 'var(--color-signal)' }}
          transition={{ duration: 0.3 }}
          className="group relative rounded-xl border border-steel bg-panel/60 p-6 h-full flex flex-col cursor-pointer"
        >
          <span className="font-mono text-[11px] tracking-widest text-circuit mb-3">
            {project.tag}
          </span>
          <h3 className="font-display text-2xl text-fog-bright font-medium mb-3">
            {project.title}
          </h3>
          <p className="text-fog text-sm leading-relaxed mb-5 flex-1">{project.desc}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-steel text-fog-bright"
              >
                {s}
              </span>
            ))}
          </div>
          <span className="font-mono text-[11px] text-circuit md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity">
            view project &rarr;
          </span>
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-signal scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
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
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
