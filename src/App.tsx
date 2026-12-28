import { MotionConfig } from 'framer-motion';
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
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <ScrollToTopButton />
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
