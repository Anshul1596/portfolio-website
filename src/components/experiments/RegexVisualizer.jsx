import { useState, useMemo } from 'react';

const PRESETS = [
  { label: 'Email', pattern: '[\\w.-]+@[\\w-]+\\.[a-zA-Z]{2,}', flags: 'g', sample: 'Reach me at anmol.dev@example.com or backup@mail.co' },
  { label: 'Hex color', pattern: '#(?:[0-9a-fA-F]{3}){1,2}', flags: 'g', sample: 'Brand colors: #ff3d1f, #8fe3ff and #333' },
  { label: 'URL', pattern: 'https?:\\/\\/[^\\s]+', flags: 'g', sample: 'Visit https://anmol.dev or http://example.com/path?x=1' },
  { label: 'Digits', pattern: '\\d+', flags: 'g', sample: 'Order #48213 shipped on 07 07 2026' },
];

export default function RegexVisualizer() {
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
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => {
              setPattern(p.pattern);
              setFlags(p.flags);
              setText(p.sample);
            }}
            className="font-mono text-[11px] tracking-widest px-3 py-1.5 rounded-full border border-steel text-fog hover:text-fog-bright hover:border-circuit/50 transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-[1fr_auto] gap-3">
        <div>
          <label htmlFor="regex-pattern" className="font-mono text-[10px] tracking-widest text-fog block mb-1.5">PATTERN</label>
          <div className="flex items-center gap-1 rounded-lg border border-steel bg-panel px-3 py-2.5">
            <span className="text-circuit font-mono">/</span>
            <input
              id="regex-pattern"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              spellCheck={false}
              className="flex-1 bg-transparent font-mono text-sm text-fog-bright outline-none min-w-0"
            />
            <span className="text-circuit font-mono">/</span>
          </div>
        </div>
        <div>
          <label htmlFor="regex-flags" className="font-mono text-[10px] tracking-widest text-fog block mb-1.5">FLAGS</label>
          <input
            id="regex-flags"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            spellCheck={false}
            className="w-24 rounded-lg border border-steel bg-panel px-3 py-2.5 font-mono text-sm text-fog-bright outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="regex-text" className="font-mono text-[10px] tracking-widest text-fog block mb-1.5">TEST STRING</label>
        <textarea
          id="regex-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          spellCheck={false}
          className="w-full rounded-lg border border-steel bg-panel px-3 py-2.5 font-mono text-sm text-fog-bright outline-none resize-none"
        />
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
                className="font-mono text-xs text-fog flex flex-wrap gap-x-3 gap-y-1 border-b border-steel/50 pb-1.5"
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