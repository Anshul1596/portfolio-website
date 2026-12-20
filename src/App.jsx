import { useRef, useEffect, useState, lazy, Suspense } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Contact from './components/Contact';
import PageTransition from './components/PageTransition';
import IntroScreen from './components/IntroScreen';

// Below-the-fold sections and the detail route load on demand so the
// initial bundle stays lean (Three.js experiments live in Innovation).
const Innovation = lazy(() => import('./components/Innovation'));
const Arsenal = lazy(() => import('./components/Arsenal'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

const VISITED_KEY = 'anshul-portfolio-visited';

function SectionFallback() {
  return <div className="min-h-[40vh]" aria-hidden="true" />;
}

// Mount a lazy section only when it approaches the viewport, so its chunk
// is not fetched during initial load.
function LazySection({ children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref}>
      {visible ? (
        <Suspense fallback={<SectionFallback />}>{children}</Suspense>
      ) : (
        <SectionFallback />
      )}
    </div>
  );
}

function Home({ progressRef }) {
  return (
    <main id="main">
      <Hero progressRef={progressRef} />
      <About />
      <Work />
      <LazySection>
        <Innovation />
      </LazySection>
      <LazySection>
        <Arsenal />
      </LazySection>
      <Contact />
    </main>
  );
}

function NotFound() {
  return (
    <main id="main" className="min-h-svh flex items-center justify-center flex-col gap-4 px-6 text-center">
      <p className="font-mono text-xs tracking-[0.3em] text-signal">404</p>
      <h1 className="font-display text-3xl md:text-5xl text-fog-bright font-medium">
        This page didn&apos;t compile.
      </h1>
      <p className="text-fog text-sm md:text-base">The route you asked for doesn&apos;t exist.</p>
      <Link to="/" className="text-circuit font-mono text-sm hover:text-fog-bright transition-colors">
        &larr; back to main page
      </Link>
    </main>
  );
}

export default function App() {
  const progressRef = useRef(0);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  // Intro screen only on a fresh visit — sessionStorage survives refreshes
  // within the same tab session, so hitting refresh won't replay it, but
  // opening the site again in a new tab/session will. Skipped entirely for
  // reduced-motion users, and storage failures (private mode) never block.
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(VISITED_KEY);
    } catch {
      return false;
    }
  });

  const handleIntroDone = () => {
    try {
      sessionStorage.setItem(VISITED_KEY, 'true');
    } catch {
      /* storage unavailable — intro just replays next session */
    }
    setShowIntro(false);
  };

  useEffect(() => {
    const onScroll = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
      progressRef.current = p;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Honour /#work-style links (e.g. "back" from a project page).
  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return;
    const id = location.hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }, 60);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash, reduceMotion]);

  return (
    <div className="bg-void min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-full focus:bg-signal focus:text-void focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>
      {showIntro && !reduceMotion && location.pathname === '/' && (
        <IntroScreen onDone={handleIntroDone} />
      )}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <>
                <Nav />
                <PageTransition>
                  <Home progressRef={progressRef} />
                </PageTransition>
              </>
            }
          />
          <Route
            path="/project/:slug"
            element={
              <PageTransition>
                <Suspense fallback={<SectionFallback />}>
                  <ProjectDetail />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
