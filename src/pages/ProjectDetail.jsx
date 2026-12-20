import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Download, CheckCircle2 } from 'lucide-react';
import { getProject, PROJECTS } from '../data/projects';
import { handleSpotlightMove } from '../components/spotlight';
import GlideHeight from '../components/GlideHeight';

const lineColor = {
  fog: 'text-fog',
  circuit: 'text-circuit',
  signal: 'text-signal',
};

function Terminal({ lines }) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(() => (reduceMotion ? lines.length : 0));
  const containerRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setInterval(() => {
      setShown((s) => {
        if (s >= lines.length) {
          clearInterval(id);
          return s;
        }
        return s + 1;
      });
    }, 350);
    return () => clearInterval(id);
  }, [lines, reduceMotion]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [shown]);

  return (
    <div aria-hidden="true" className="rounded-xl border border-steel bg-panel overflow-hidden h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-steel">
        <span className="font-mono text-xs text-fog flex items-center gap-2">
          <span className="text-circuit">&gt;_</span> console
        </span>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-signal/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-circuit/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-fog/40" />
        </div>
      </div>
      <div ref={containerRef} className="p-5 font-mono text-[13px] leading-7 flex-1 overflow-y-auto min-h-[240px] md:min-h-[320px]">
        {lines.slice(0, shown).map((l, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className={lineColor[l.color] || 'text-fog'}
          >
            {l.text || '\u00A0'}
          </motion.div>
        ))}
        {shown < lines.length && (
          <span className="inline-block w-2 h-4 bg-circuit animate-pulse align-middle" />
        )}
      </div>
    </div>
  );
}

function FeatureRow({ label, index = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, x: reduceMotion ? 0 : -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.45,
        delay: reduceMotion ? 0 : 0.25 + index * 0.06,
        ease: [0.2, 0.9, 0.3, 1],
      }}
      className="flex items-center gap-2 text-sm text-fog-bright"
    >
      <CheckCircle2 size={15} className="text-circuit shrink-0" />
      <span>{label}</span>
    </motion.div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = getProject(slug);
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const [tab, setTab] = useState('architecture');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Per-project title/meta so shared links and search results describe
  // this project, not just the homepage.
  useEffect(() => {
    if (!project) return undefined;
    const prevTitle = document.title;
    document.title = `${project.title} — Anshul`;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute('content');
    meta?.setAttribute('content', project.desc);
    return () => {
      document.title = prevTitle;
      if (prevDesc) meta?.setAttribute('content', prevDesc);
    };
  }, [project]);

  if (!project) {
    return (
      <main className="min-h-svh flex items-center justify-center flex-col gap-4 px-6 text-center">
        <h1 className="font-display text-3xl text-fog-bright font-medium">Project not found.</h1>
        <Link to="/" className="text-circuit font-mono text-sm">
          &larr; back to main page
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-svh bg-void px-6 md:px-12 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-10">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 font-mono text-xs text-fog hover:text-fog-bright transition-colors py-2"
          >
            <ArrowLeft size={14} /> BACK TO MAIN PAGE
          </button>
          <span className="flex items-center gap-2 font-mono text-[10px] text-circuit tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-circuit animate-pulse" />
            INTERACTIVE PREVIEW
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Terminal key={project.slug} lines={project.terminalLines} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <motion.span
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reduceMotion ? 0.01 : 0.55,
                delay: reduceMotion ? 0 : 0.2,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="inline-block w-fit origin-left font-mono text-[10px] tracking-widest px-3 py-1 rounded-full bg-signal/15 text-signal border border-signal/30 mb-4"
            >
              {project.tag}
            </motion.span>
            <h1 className="font-display text-3xl md:text-5xl text-fog-bright font-medium mb-4">
              {project.title}
            </h1>
            <p className="text-fog text-sm md:text-base leading-relaxed mb-6">
              {project.desc}
            </p>

            <motion.a
              href={project.downloadUrl}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 w-fit font-mono text-xs tracking-wider px-5 py-3 rounded-lg bg-signal text-void font-medium mb-8"
            >
              <Download size={14} />
              {project.downloadLabel}
            </motion.a>

            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {project.features.map((f, i) => (
                <FeatureRow key={f.label} label={f.label} index={i} />
              ))}
            </div>
          </motion.div>
        </div>

        <div role="tablist" aria-label="Project details" className="flex gap-1 bg-panel border border-steel rounded-full p-1 w-fit max-w-full overflow-x-auto no-scrollbar mb-6">
          {[
            { id: 'architecture', label: 'ARCHITECTURE SPEC' },
            { id: 'techcore', label: 'TECH CORE STACK' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className="relative font-mono text-[11px] tracking-widest px-5 py-2.5 rounded-full text-fog transition-colors"
            >
              {tab === t.id && (
                <>
                  <motion.div
                    layoutId="detail-tab-pill-trail"
                    aria-hidden="true"
                    className="absolute inset-0 bg-signal/30 rounded-full"
                    transition={{ duration: reduceMotion ? 0.01 : 0.55, delay: reduceMotion ? 0 : 0.08, ease: [0.2, 0.9, 0.3, 1] }}
                  />
                  <motion.div
                    layoutId="detail-tab-pill"
                    aria-hidden="true"
                    className="absolute inset-0 bg-signal rounded-full"
                    transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: [0.2, 0.9, 0.3, 1] }}
                  />
                </>
              )}
              <span className={`relative z-10 ${tab === t.id ? 'text-void' : ''}`}>{t.label}</span>
            </button>
          ))}
        </div>

        <GlideHeight>
        <AnimatePresence mode="popLayout">
          {tab === 'architecture' ? (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: [0.2, 0.9, 0.3, 1] }}
              className="rounded-xl border border-steel bg-panel/50 p-7"
            >
              <p className="font-mono text-xs tracking-widest text-circuit mb-6">
                EXECUTION FLOW ARCHITECTURE
              </p>
              <div className="space-y-4">
                {project.architecture.map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reduceMotion ? 0.01 : 0.45,
                      delay: reduceMotion ? 0 : i * 0.07,
                      ease: [0.2, 0.9, 0.3, 1],
                    }}
                    className="flex items-start gap-3"
                  >
                    <span className="font-mono text-xs text-signal shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-fog-bright">{step}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="techcore"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: [0.2, 0.9, 0.3, 1] }}
              className="rounded-xl border border-steel bg-panel/50 p-7"
            >
              <p className="font-mono text-xs tracking-widest text-circuit mb-6">
                TECH CORE STACK
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {project.techCore.map((t, i) => (
                  <motion.div
                    key={t.name}
                    onPointerMove={handleSpotlightMove}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 10, scale: reduceMotion ? 1 : 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: reduceMotion ? 0.01 : 0.45,
                      delay: reduceMotion ? 0 : i * 0.06,
                      ease: [0.2, 0.9, 0.3, 1],
                    }}
                    className="spotlight rounded-lg border border-steel/60 p-4"
                  >
                    <p className="font-mono text-sm text-fog-bright mb-1">{t.name}</p>
                    <p className="text-xs text-fog">{t.note}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </GlideHeight>

        <Link to={`/project/${nextProject.slug}`} aria-label={`Next project: ${nextProject.title}`} className="block mt-10 rounded-xl">
          <motion.div
            onPointerMove={handleSpotlightMove}
            whileHover={{ y: -4, borderColor: 'var(--color-signal)' }}
            transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: [0.2, 0.9, 0.3, 1] }}
            className="spotlight group rounded-xl border border-steel bg-panel/50 p-6 flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-mono text-[10px] tracking-widest text-fog mb-1.5">
                NEXT PROJECT
              </p>
              <p className="font-display text-xl md:text-2xl text-fog-bright font-medium">
                <span className="sweep-underline">{nextProject.title}</span>
              </p>
            </div>
            <ArrowRight size={20} className="text-signal shrink-0" />
          </motion.div>
        </Link>
      </div>
    </main>
  );
}
