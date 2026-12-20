import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiDownload, FiMenu, FiX } from 'react-icons/fi';

const LINKS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'work', label: 'WORK' },
  { id: 'innovation', label: 'INNOVATION' },
  { id: 'arsenal', label: 'ARSENAL' },
  { id: 'contact', label: 'CONTACT' },
];

// Swap these for your real profile links and resume file
const GITHUB_URL = 'https://github.com/Anshul1596';
const LINKEDIN_URL = 'https://www.linkedin.com/in/anshul-singh-sajwan-4740612a6/';
const RESUME_URL = '/resume.pdf';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    // Some sections are lazy-loaded, so keep checking until they mount.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id); });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    const observed = new Set();
    const collect = () => {
      LINKS.forEach((l) => {
        const el = document.getElementById(l.id);
        if (el && !observed.has(el)) { observed.add(el); observer.observe(el); }
      });
      return observed.size >= LINKS.length;
    };
    if (collect()) return () => observer.disconnect();
    const timer = setInterval(() => { if (collect()) clearInterval(timer); }, 500);
    return () => { clearInterval(timer); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const scrollTo = (id) => {
    setOpen(false);
    // wait a tick for the mobile menu to close before scrolling
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <>
      <motion.nav aria-label="Primary"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-12 py-4 md:py-5 backdrop-blur-md bg-void/60 border-b border-steel/60"
      >
        <button
          type="button"
          aria-label="Anshul — back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono text-sm text-fog-bright tracking-wider"
        >
          <span className="text-signal">&gt;</span> anshul<span className="text-fog">.exe</span>
        </button>

        <div className="hidden md:flex gap-8">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              aria-current={activeId === l.id ? 'true' : undefined}
              className={`font-mono text-xs tracking-widest transition-colors ${
                activeId === l.id ? 'text-circuit' : 'text-fog hover:text-circuit'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden sm:inline-flex text-fog hover:text-fog-bright transition-colors"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden sm:inline-flex text-fog hover:text-fog-bright transition-colors"
          >
            <FiLinkedin size={18} />
          </a>
          <motion.a
            href={RESUME_URL}
            download
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="hidden lg:flex items-center gap-1.5 font-mono text-[11px] tracking-wider px-3.5 py-2 rounded-full border border-steel text-fog-bright hover:border-signal hover:text-signal transition-colors"
          >
            <FiDownload size={13} />
            RESUME
          </motion.a>

          {/* Mobile menu toggle — only shown below md */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden text-fog-bright p-1"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            id="mobile-menu" className="fixed top-[60px] left-0 right-0 z-40 md:hidden bg-panel border-b border-steel overflow-hidden"
          >
            <div className="flex flex-col px-5 py-4 gap-1">
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  className="text-left font-mono text-sm tracking-widest text-fog-bright py-3 border-b border-steel/50 last:border-b-0"
                >
                  {l.label}
                </button>
              ))}
              <div className="flex items-center gap-5 pt-4">
                <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-fog">
                  <FiGithub size={20} />
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-fog">
                  <FiLinkedin size={20} />
                </a>
                <a
                  href={RESUME_URL}
                  download
                  className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider px-3.5 py-2 rounded-full border border-steel text-fog-bright"
                >
                  <FiDownload size={13} />
                  RESUME
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
