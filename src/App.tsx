import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';
import { Cursor, Loader, Nav } from './components/Chrome';
import About from './sections/About';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Journey from './sections/Journey';
import Lab from './sections/Lab';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
        gsap.from(el, { opacity: 0, y: 32, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
      gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
    });
    return () => ctx.revert();
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <Loader /><Cursor /><Nav />
      <div id="progress" className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-0 bg-cyan" />
      <main className="overflow-x-clip"><Hero /><About /><Skills /><Experience /><Projects /><Lab /><Journey /><Contact /></main>
      <footer className="border-t-2 border-black px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <span className="font-display text-xl font-bold">VIBOL UL.</span>
          <span>© {new Date().getFullYear()} · IT Support · Phnom Penh</span>
        </div>
      </footer>
    </MotionConfig>
  );
}
