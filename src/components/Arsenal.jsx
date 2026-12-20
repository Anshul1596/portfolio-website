import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Database, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

function tagFor(level) {
  if (level >= 85) return 'ADVANCED';
  if (level >= 55) return 'BEGINNER';
  return 'NEOPHYTE';
}

const GROUPS = [
  {
    label: 'FRONTEND',
    icon: Code2,
    items: [
      { name: 'React', level: 75, desc: 'Hooks, component composition, state management.' },
      { name: 'JavaScript', level: 80, desc: 'ES6+, async patterns, DOM manipulation.' },
      { name: 'HTML / CSS', level: 85, desc: 'Semantic markup, responsive layouts, animation.' },
      { name: 'Tailwind CSS', level: 65, desc: 'Utility-first styling, custom design tokens.' },
    ],
  },
  {
    label: 'BACKEND & DATA',
    icon: Database,
    items: [
      { name: 'Node.js / Express', level: 65, desc: 'REST servers, middleware, routing.' },
      { name: 'Python / Flask', level: 75, desc: 'Lightweight APIs, scripting, automation.' },
      { name: 'SQL', level: 70, desc: 'Queries, joins, basic schema design.' },
      { name: 'REST APIs', level: 75, desc: 'Designing and consuming HTTP endpoints.' },
    ],
  },
  {
    label: 'AI & TOOLING',
    icon: Sparkles,
    items: [
      { name: 'LLM APIs', level: 60, desc: 'Prompting, streaming, tool-use integrations.' },
      { name: 'Judge0 sandboxing', level: 45, desc: 'Running untrusted code safely for eval.' },
      { name: 'Git / GitHub', level: 70, desc: 'Branching, PRs, everyday version control.' },
      { name: 'Vercel / Render', level: 75, desc: 'Deploying and hosting full-stack apps.' },
    ],
  },
];

function SkillPill({ item, isActive, onActivate, onDeactivate }) {
  const tag = tagFor(item.level);

  return (
    <div
      className="relative"
      onMouseEnter={() => onActivate(item.name)}
      onMouseLeave={onDeactivate}
    >
      <motion.button
        type="button"
        aria-expanded={isActive}
        aria-label={`${item.name} — ${item.desc}`}
        onFocus={() => onActivate(item.name)}
        onBlur={onDeactivate}
        onClick={() => onActivate(isActive ? null : item.name)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={`flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
          isActive
            ? 'border-circuit text-circuit bg-circuit/10'
            : 'border-steel text-fog-bright bg-panel/60 hover:border-fog'
        }`}
      >
        <span className="font-medium">{item.name}</span>
        <span className={`text-[10px] tracking-wide ${isActive ? 'text-circuit' : 'text-fog'}`}>
          {tag}
        </span>
      </motion.button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 top-[calc(100%+10px)] z-20 w-64 max-w-[calc(100vw-3rem)] rounded-lg border border-steel bg-panel-soft/95 backdrop-blur p-4 shadow-xl"
          >
            <div className="absolute -top-1.5 left-6 h-3 w-3 rotate-45 border-l border-t border-steel bg-panel-soft" aria-hidden="true" />

            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs font-semibold text-fog-bright">{item.name}</span>
              <span className="font-mono text-[10px] text-circuit">{tag}</span>
            </div>

            <div className="flex justify-between mb-1">
              <span className="font-mono text-[10px] tracking-wide text-fog">PROFICIENCY</span>
              <span className="font-mono text-[10px] text-circuit">{item.level}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-steel/60 overflow-hidden mb-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.level}%` }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-signal-dim to-signal"
              />
            </div>

            <p className="text-xs text-fog-bright leading-relaxed">{item.desc}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GroupBlock({ group, gi }) {
  const Icon = group.icon;
  const [active, setActive] = useState(null);

  return (
    <Reveal delay={gi * 0.1}>
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.1 }}
            className="w-9 h-9 rounded-lg bg-steel/50 flex items-center justify-center text-signal"
          >
            <Icon size={16} />
          </motion.div>
          <h3 className="font-mono text-[11px] tracking-widest text-fog">{group.label}</h3>
          <div className="flex-1 h-px bg-steel/60" />
        </div>

        <div className="flex flex-wrap gap-3">
          {group.items.map((item) => (
            <SkillPill
              key={item.name}
              item={item}
              isActive={active === item.name}
              onActivate={setActive}
              onDeactivate={() => setActive(null)}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Arsenal() {
  return (
    <section id="arsenal" aria-labelledby="arsenal-heading" className="relative py-24 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] text-signal mb-4">03 / ARSENAL</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 id="arsenal-heading" className="font-display text-3xl md:text-5xl text-fog-bright font-medium mb-16">
          Tools I reach for.
        </h2>
      </Reveal>

      <div>
        {GROUPS.map((group, gi) => (
          <GroupBlock key={group.label} group={group} gi={gi} />
        ))}
      </div>
    </section>
  );
}