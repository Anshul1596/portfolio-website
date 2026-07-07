import { useRef, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Innovation from './components/Innovation';
import Arsenal from './components/Arsenal';
import Contact from './components/Contact';
import ProjectDetail from './pages/ProjectDetail';
import PageTransition from './components/PageTransition';
import IntroScreen from './components/IntroScreen';

const VISITED_KEY = 'anshul-portfolio-visited';

function Home({ progressRef }) {
  return (
    <>
      <Hero progressRef={progressRef} />
      <About />
      <Work />
      <Innovation />
      <Arsenal />
      <Contact />
    </>
  );
}

export default function App() {
  const progressRef = useRef(0);
  const location = useLocation();

  // Intro screen only on a fresh visit — sessionStorage survives refreshes
  // within the same tab session, so hitting refresh won't replay it, but
  // opening the site again in a new tab/session will.
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem(VISITED_KEY);
  });

  const handleIntroDone = () => {
    sessionStorage.setItem(VISITED_KEY, 'true');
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

  return (
    <div className="bg-void min-h-screen">
      {showIntro && <IntroScreen onDone={handleIntroDone} />}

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
                <ProjectDetail />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
