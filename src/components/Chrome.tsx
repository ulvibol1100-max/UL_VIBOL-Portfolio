import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sections } from '../data/content';
import { useMedia } from '../hooks';

export function Loader() {
  const [show, set] = useState(true);
  useEffect(() => { const t = setTimeout(() => set(false), 1100); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-[100] grid place-items-center bg-bg" role="status" aria-label="Loading">
          <div className="text-center">
            <p className="font-display text-6xl font-bold">VU</p>
            <div className="mt-4 h-0.5 w-40 overflow-hidden bg-panel">
              <motion.div className="h-full bg-violet" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1 }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Cursor() {
  const fine = useMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  useEffect(() => {
    if (!fine) return;
    const el = document.getElementById('cursor')!;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;
    let previousTime = performance.now();
    const move = (e: PointerEvent) => {
      el.style.opacity = '1';
      targetX = e.clientX;
      targetY = e.clientY;
      el.classList.toggle('big', !!(e.target as HTMLElement).closest('a,button,input,textarea'));
    };
    const animate = (time: number) => {
      const dt = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      const amount = 1 - Math.exp(-18 * dt);
      currentX += (targetX - currentX) * amount;
      currentY += (targetY - currentY) * amount;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      frame = requestAnimationFrame(animate);
    };
    addEventListener('pointermove', move);
    frame = requestAnimationFrame(animate);
    return () => {
      removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
    };
  }, [fine]);
  return fine ? <div id="cursor" aria-hidden /> : null;
}

export function Nav() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -54% 0px' });
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  const links = sections.map((s) => (
    <li key={s.id}>
      <a href={`#${s.id}`} onClick={() => setOpen(false)} aria-current={active === s.id ? 'true' : undefined}
        className={`block px-3 py-2 text-sm transition-colors ${active === s.id ? 'bg-violet text-white font-medium' : 'text-muted hover:text-black'}`}>{s.label}</a>
    </li>
  ));
  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <nav aria-label="Main" className="theme-header w-full max-w-5xl rounded-full border-2 border-black/90 px-3 py-2 shadow-[5px_5px_0_rgba(24,24,27,.18)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2">
          <a href="#home" className="shrink-0 px-2 font-display text-lg font-black tracking-tight" aria-label="Vibol Ul, back to top">UL VIBOL</a>
          <ul className="hidden items-center gap-0.5 lg:flex">{links}</ul>
          <div className="flex items-center gap-2">
            <button className="theme-toggle grid size-9 shrink-0 place-items-center rounded-full border border-current" onClick={() => setDark((v) => !v)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} title={`Switch to ${dark ? 'light' : 'dark'} mode`}>
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a href="#contact" className="hidden shrink-0 border-b-2 border-violet pb-1 text-sm font-semibold xl:block">Let’s talk ↗</a>
            <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && <ul className="grid grid-cols-2 gap-1 border-t border-black/15 pt-3 mt-2 lg:hidden">{links}</ul>}
      </nav>
    </header>
  );
}
