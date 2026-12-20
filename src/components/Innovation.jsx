import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Reveal from './Reveal';
// Experiments pull in heavy code (Three.js) — only fetch when opened.
const ScrollShader3D = lazy(() => import('./experiments/ScrollShader3D'));
const RegexVisualizer = lazy(() => import('./experiments/RegexVisualizer'));

const TABS = ['EXPERIMENTS', 'UTILITIES', 'STORIES', 'BLOGS'];

// Maps an EXPERIMENTS item's `key` to the real interactive component it opens.
const EXPERIMENT_COMPONENTS = {
  'scroll-shader': ScrollShader3D,
  'regex-visualizer': RegexVisualizer,
};

// Placeholder content — swap in your real experiments/posts/photos.
// `accent` picks which theme color washes the non-photo card thumbnails.
// STORIES items use real images — replace `image` with your own file in /public/photos/.
// EXPERIMENTS items with a `key` matching EXPERIMENT_COMPONENTS open as a live playground.
const CONTENT = {
  EXPERIMENTS: [
    { tag: 'PLAYGROUND', title: 'Scroll-linked 3D shader', note: 'WebGL • three.js', accent: 'signal', key: 'scroll-shader' },
    { tag: 'PLAYGROUND', title: 'Regex visualizer', note: 'Weekend build', accent: 'circuit', key: 'regex-visualizer' },
  ],
  UTILITIES: [
    { tag: 'TOOL', title: 'JSON → TypeScript type gen', note: 'CLI script', accent: 'circuit' },
    { tag: 'TOOL', title: 'Judge0 test-case runner', note: 'Node script', accent: 'signal' },
  ],
  STORIES: [
    {
      tag: 'NIGHTSCAPE',
      title: 'Moon',
      note: 'Sky shot • Long exposure',
      image: 'https://i.imgur.com/Ki7qKfa.jpeg',
    },
    {
      tag: 'SKY & NATURE',
      title: 'Golden Hour Clouds',
      note: 'Above the clouds • Winterline',
      image: 'https://i.imgur.com/fxd81d1.jpeg',
    },
    {
      tag: 'SKY & NATURE',
      title: 'Sunset Through the Trees',
      note: 'Evening stroll • Natural light',
      image: 'https://picsum.photos/seed/sunset-trees/900/700',
    },
    {
      tag: 'SKY & NATURE',
      title: 'Wispy Cloud Formation',
      note: 'Clear afternoon • Phone camera',
      image: 'https://picsum.photos/seed/wispy-cloud/900/700',
    },
    {
      tag: 'NIGHTSCAPE',
      title: 'Moon in the City',
      note: 'Night shot • Handheld',
      image: 'https://picsum.photos/seed/moon-handheld/900/700',
    },
    {
      tag: 'WILDLIFE',
      title: 'Bird in Flight',
      note: 'Overcast sky • Lucky catch',
      image: 'https://picsum.photos/seed/bird-flight/900/700',
    },
  ],
  BLOGS: [
    { tag: 'WRITING', title: 'Why bro-mode debugging works', note: '4 min read', accent: 'circuit' },
    { tag: 'WRITING', title: 'Evapotranspiration, explained', note: '6 min read', accent: 'signal' },
  ],
};

function Card({ item, index, onOpen }) {
  const accentClass = item.accent === 'signal' ? 'from-signal-dim/30 to-void' : 'from-circuit/20 to-void';
  const isPlayground = Boolean(item.key && EXPERIMENT_COMPONENTS[item.key]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      onClick={isPlayground ? () => onOpen(item) : undefined}
      role={isPlayground ? 'button' : undefined}
      tabIndex={isPlayground ? 0 : undefined}
      aria-haspopup={isPlayground ? 'dialog' : undefined}
      aria-label={isPlayground ? `Open ${item.title}` : undefined}
      onKeyDown={isPlayground ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(item); } } : undefined}
      className={`rounded-xl border border-steel bg-panel/60 overflow-hidden group ${
        isPlayground ? 'cursor-pointer' : 'cursor-default'
      }`}
    >
      <div className={`h-32 bg-gradient-to-br ${accentClass} relative flex items-center justify-center`} aria-hidden="true">
        <span className="font-mono text-[10px] tracking-widest text-fog-bright/70 absolute top-3 left-4">
          {item.tag}
        </span>
        <motion.div
          className="w-10 h-10 rounded-full border border-fog-bright/20"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="p-5">
        <h4 className="font-display text-lg text-fog-bright font-medium mb-1">{item.title}</h4>
        <p className="font-mono text-[11px] text-fog">{item.note}</p>
      </div>
    </motion.div>
  );
}

function PhotoCard({ item, index, onOpen }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      onClick={() => onOpen(item)}
      className="text-left rounded-xl border border-steel bg-panel/60 overflow-hidden group cursor-pointer"
    >
      <div className="h-44 overflow-hidden relative">
        <motion.img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <span className="absolute top-3 left-4 font-mono text-[10px] tracking-widest text-white/90 bg-black/30 backdrop-blur-sm px-2 py-1 rounded">
          {item.tag}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-5">
        <h4 className="font-display text-lg text-fog-bright font-medium mb-1">{item.title}</h4>
        <p className="font-mono text-[11px] text-fog">{item.note}</p>
      </div>
    </motion.button>
  );
}

function Lightbox({ photo, onClose }) {
  useEffect(() => {
    if (!photo) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [photo, onClose]);
  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-void/95 backdrop-blur-sm flex items-center justify-center px-6 py-10"
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-6 right-6 text-fog hover:text-fog-bright transition-colors"
          >
            <X size={24} />
          </button>

          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={photo.title}
            className="max-w-3xl w-full"
          >
            <img
              src={photo.image}
              alt={photo.title}
              className="w-full max-h-[70vh] object-contain rounded-lg border border-steel"
            />
            <div className="flex items-center justify-between mt-4 flex-wrap gap-2">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-circuit mb-1">
                  {photo.tag}
                </p>
                <p className="font-display text-lg text-fog-bright font-medium">{photo.title}</p>
              </div>
              <span className="font-mono text-[11px] text-fog px-3 py-1.5 rounded-full border border-steel">
                {photo.note}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ExperimentModal({ experiment, onClose }) {
  const Component = experiment ? EXPERIMENT_COMPONENTS[experiment.key] : null;
  useEffect(() => {
    if (!experiment) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [experiment, onClose]);

  return (
    <AnimatePresence>
      {experiment && Component && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-void/95 backdrop-blur-sm flex items-center justify-center px-4 py-8 md:px-6 md:py-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={experiment.title}
            className="w-full max-w-4xl h-[85vh] rounded-xl border border-steel bg-panel overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-steel shrink-0">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-circuit mb-0.5">PLAYGROUND</p>
                <p className="font-display text-sm text-fog-bright font-medium">{experiment.title}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="text-fog hover:text-fog-bright transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <Suspense fallback={null}>
                <Component />
              </Suspense>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Innovation() {
  const [tab, setTab] = useState('EXPERIMENTS');
  const [openPhoto, setOpenPhoto] = useState(null);
  const [openExperiment, setOpenExperiment] = useState(null);

  return (
    <section id="innovation" aria-labelledby="innovation-heading" className="relative py-24 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] text-signal mb-4">
          02.5 / INNOVATION SPACE
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <h2 id="innovation-heading" className="font-display text-3xl md:text-5xl text-fog-bright font-medium">
            Side quests &amp; loose ends.
          </h2>
          <div className="flex gap-1 bg-panel border border-steel rounded-full p-1 self-start max-w-full overflow-x-auto no-scrollbar">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
                className="relative font-mono text-[11px] tracking-widest px-4 py-2 rounded-full text-fog transition-colors whitespace-nowrap shrink-0"
              >
                {tab === t && (
                  <motion.div
                    layoutId="innovation-tab-pill"
                    className="absolute inset-0 bg-signal rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className={`relative z-10 ${tab === t ? 'text-void' : ''}`}>{t}</span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className={`grid sm:grid-cols-2 ${tab === 'STORIES' ? 'md:grid-cols-3' : ''} gap-6`}
        >
          {CONTENT[tab].map((item, i) =>
            tab === 'STORIES' ? (
              <PhotoCard key={item.title} item={item} index={i} onOpen={setOpenPhoto} />
            ) : (
              <Card key={item.title} item={item} index={i} onOpen={setOpenExperiment} />
            )
          )}
        </motion.div>
      </AnimatePresence>

      <Lightbox photo={openPhoto} onClose={() => setOpenPhoto(null)} />
      <ExperimentModal experiment={openExperiment} onClose={() => setOpenExperiment(null)} />
    </section>
  );
}