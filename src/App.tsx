import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { isForceMotionEnabled, useAppReducedMotion } from './utils/motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Youtube from './sections/Youtube';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function PortfolioShell() {
  const [showPreloader, setShowPreloader] = useState(false);
  const prefersReducedMotion = useAppReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col font-sans">
      <CustomCursor />
      <Preloader
        isVisible={showPreloader}
        onComplete={() => setShowPreloader(false)}
      />

      <Navbar />

      <main className="flex-1">
        <Hero ready={!showPreloader} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Youtube />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  const forceMotion = isForceMotionEnabled();
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion={forceMotion ? 'never' : 'user'}>
        <PortfolioShell />
      </MotionConfig>
    </ThemeProvider>
  );
}
