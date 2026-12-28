import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sections } from '../data/content';

export default function Nav() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
    }, { rootMargin: '-45% 0px -54% 0px' });
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const links = sections.map(({ id, label }) => (
    <li key={id}>
      <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}
        className={`block px-3 py-2 text-sm ${active === id ? 'bg-violet font-medium text-white' : 'text-muted'}`}>
        {label}
      </a>
    </li>
  ));

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <nav aria-label="Main" className="theme-header w-full max-w-5xl rounded-full border-2 border-black/90 px-3 py-2 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2">
          <a href="#home" className="px-2 font-display text-lg font-black" aria-label="Vibol Ul, back to top">UL VIBOL</a>
          <ul className="hidden items-center lg:flex">{links}</ul>
          <div className="flex items-center gap-2">
            <button type="button" className="theme-toggle grid size-9 place-items-center rounded-full border" onClick={() => setDark(!dark)}
              aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a href="#contact" className="hidden border-b-2 border-violet pb-1 text-sm font-semibold xl:block">Let’s talk ↗</a>
            <button type="button" className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && <ul className="mt-2 grid grid-cols-2 border-t border-black/15 pt-3 lg:hidden">{links}</ul>}
      </nav>
    </header>
  );
}
