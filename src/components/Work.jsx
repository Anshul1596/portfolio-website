import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { PROJECTS } from '../data/projects';

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <Link to={`/project/${project.slug}`} className="block h-full">
        <motion.div
          whileHover={{ y: -6, borderColor: 'var(--color-signal)' }}
          transition={{ duration: 0.3 }}
          className="group relative rounded-xl border border-steel bg-panel/60 p-8 h-full flex flex-col cursor-pointer"
        >
          <span className="font-mono text-[10px] tracking-widest text-circuit mb-4">
            {project.tag}
          </span>
          <h3 className="font-display text-2xl text-fog-bright font-medium mb-3">
            {project.title}
          </h3>
          <p className="text-fog text-sm leading-relaxed mb-6 flex-1">{project.desc}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] px-2.5 py-1 rounded-full border border-steel text-fog-bright"
              >
                {s}
              </span>
            ))}
          </div>
          <span className="font-mono text-[11px] text-circuit opacity-0 group-hover:opacity-100 transition-opacity">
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
    <section id="work" className="relative py-32 px-6 md:px-12 max-w-6xl mx-auto">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] text-signal mb-4">02 / WORK</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display text-3xl md:text-5xl text-fog-bright font-medium mb-16">
          Things I've actually built.
        </h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-6">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
