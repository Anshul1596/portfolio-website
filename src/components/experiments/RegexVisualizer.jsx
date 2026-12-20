import { useState, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PRESETS = [
  { label: 'Email', pattern: '[\\w.-]+@[\\w-]+\\.[a-zA-Z]{2,}', flags: 'g', sample: 'Reach me at anmol.dev@example.com or backup@mail.co' },
  { label: 'Hex color', pattern: '#(?:[0-9a-fA-F]{3}){1,2}', flags: 'g', sample: 'Brand colors: #ff3d1f, #8fe3ff and #333' },
  { label: 'URL', pattern: 'https?:\\/\\/[^\\s]+', flags: 'g', sample: 'Visit https://anmol.dev or http://example.com/path?x=1' },
  { label: 'Digits', pattern: '\\d+', flags: 'g', sample: 'Order #48213 shipped on 07 07 2026' },
];

export default function RegexVisualizer() {
  const reduceMotion = useReducedMotion();
  const [pattern, setPattern] = useState(PRESETS[0].pattern);
  const [flags, setFlags] = useState(PRESETS[0].flags);
  const [text, setText] = useState(PRESETS[0].sample);

  const { error, segments, matches } = useMemo(() => {
    if (!pattern) return { error: null, segments: [{ text, match: false }], matches: [] };
    try {
      const re = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
      const segs = [];
      const found = [];
      let lastIndex = 0;
      let m;
      let guard = 0;
      while ((m = re.exec(text)) !== null && guard < 1000) {
        guard++;
        if (m.index > lastIndex) segs.push({ text: text.slice(lastIndex, m.index), match: false });
        segs.push({ text: m[0], match: true });
        found.push(m);
        lastIndex = m.index + (m[0].length || 1);
        if (m[0].length === 0) re.lastIndex++;
      }
      if (lastIndex < text.length) segs.push({ text: text.slice(lastIndex), match: false });
      return { error: null, segments: segs, matches: found };
    } catch (e) {
      return { error: e.message, segments: [{ text, match: false }], matches: [] };
    }
  }, [pattern, flags, text]);

  return (
    <div className="w-full h-full overflow-y-auto p-6 md:p-8 space-y-6 bg-void">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p, i) => (
          <motion.button
            key={p.label}
            type="button"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reduceMotion ? 0.01 : 0.5,
              delay: reduceMotion ? 0 : i * 0.06,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setPattern(p.pattern);
              setFlags(p.flags);
              setText(p.sample);
            }}
            className="font-mono text-[11px] tracking-widest px-3 py-1.5 rounded-full border border-steel text-fog hover:text-fog-bright hover:border-circuit/50 transition-colors"
          >
            {p.label}
          </motion.button>
        ))}
      </div>

      <div className="grid md:grid-cols-[1fr_auto] gap-3">
        <div className="float-field flex items-end gap-1 rounded-lg border border-steel bg-panel px-3 pb-2 pt-6">
          <span className="text-circuit font-mono" aria-hidden="true">/</span>
          <input
            id="regex-pattern"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            spellCheck={false}
            placeholder=" "
            className="flex-1 bg-transparent font-mono text-sm text-fog-bright outline-none min-w-0"
          />
          <span className="text-circuit font-mono" aria-hidden="true">/</span>
          <label htmlFor="regex-pattern" className="float-label left-8">PATTERN</label>
        </div>
        <div className="float-field rounded-lg border border-steel bg-panel px-3 pb-2 pt-6">
          <input
            id="regex-flags"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            spellCheck={false}
            placeholder=" "
            className="w-24 bg-transparent font-mono text-sm text-fog-bright outline-none"
          />
          <label htmlFor="regex-flags" className="float-label left-3">FLAGS</label>
        </div>
      </div>

      <div className="float-field rounded-lg border border-steel bg-panel px-3 pb-2 pt-6">
        <textarea
          id="regex-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          spellCheck={false}
          placeholder=" "
          className="w-full bg-transparent font-mono text-sm text-fog-bright outline-none resize-none"
        />
        <label htmlFor="regex-text" className="float-label left-3">TEST STRING</label>
      </div>

      <div>
        <label className="font-mono text-[10px] tracking-widest text-fog block mb-1.5">
          {error ? 'ERROR' : `MATCHES (${matches.length})`}
        </label>
        {error ? (
          <p className="font-mono text-sm text-signal">{error}</p>
        ) : (
          <div className="rounded-lg border border-steel bg-panel px-4 py-3 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words">
            {segments.map((s, i) =>
              s.match ? (
                <mark key={i} className="bg-circuit/25 text-circuit rounded px-0.5">
                  {s.text}
                </mark>
              ) : (
                <span key={i} className="text-fog-bright/80">
                  {s.text}
                </span>
              )
            )}
          </div>
        )}
      </div>

      {matches.length > 0 && !error && (
        <div>
          <label className="font-mono text-[10px] tracking-widest text-fog block mb-1.5">GROUPS</label>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {matches.map((m, i) => (
              <div
                key={i}
                style={{ animationDelay: reduceMotion ? '0ms' : `${Math.min(i, 12) * 40}ms` }}
                className="row-in font-mono text-xs text-fog flex flex-wrap gap-x-3 gap-y-1 border-b border-steel/50 pb-1.5"
              >
                <span className="text-circuit">#{i}</span>
                <span className="text-fog-bright">&quot;{m[0]}&quot;</span>
                {m.slice(1).map((g, gi) => (
                  <span key={gi}>
                    g{gi + 1}: {g === undefined ? '—' : `"${g}"`}
                  </span>
                ))}
                <span className="ml-auto text-fog/70">@{m.index}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}