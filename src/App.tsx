import { MotionConfig } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { initAnalytics, trackPageView } from './analytics';
import AnalyticsConsent from './components/AnalyticsConsent';
import Nav, { ScrollToTopButton } from './components/Chrome';
import About from './sections/About';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Journey from './sections/Journey';
import Lab from './sections/Lab';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

export default function App() {
  const lastSection = useRef('');

  useEffect(() => {
    let observer: IntersectionObserver | undefined;

    const startTracking = () => {
      if (localStorage.getItem('analytics-consent') !== 'accepted') return;
      initAnalytics();
      lastSection.current = 'home';
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          if (visible && visible.target.id !== lastSection.current) {
            lastSection.current = visible.target.id;
            trackPageView(visible.target.id);
          }
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
      );

      document
        .querySelectorAll<HTMLElement>('main section[id]')
        .forEach((section) => observer?.observe(section));
    };

    startTracking();
    window.addEventListener('analytics-consent-updated', startTracking);
    return () => {
      observer?.disconnect();
      window.removeEventListener('analytics-consent-updated', startTracking);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <ScrollToTopButton />
      <AnalyticsConsent />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Lab />
        <Journey />
        <Contact />
      </main>
      <footer className="border-t-2 border-black px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <span className="font-display text-xl font-bold">VIBOL UL.</span>
          <span>© {new Date().getFullYear()} · IT Support · Phnom Penh</span>
        </div>
      </footer>
    </MotionConfig>
  );
}
