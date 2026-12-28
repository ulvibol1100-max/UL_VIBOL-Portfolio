import { ArrowUp, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sections } from '../data/content';

let scrollFrame: number | undefined;

const animateScrollTo = (targetTop: number) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, targetTop);
    return;
  }

  if (scrollFrame !== undefined) {
    window.cancelAnimationFrame(scrollFrame);
  }

  const startTop = window.scrollY;
  const distance = targetTop - startTop;
  const startTime = performance.now();
  const duration = Math.min(1700, Math.max(850, 850 + Math.abs(distance) * 0.08));

  const animate = (time: number) => {
    const elapsed = Math.min((time - startTime) / duration, 1);
    const progress = elapsed < 0.5 ? 2 * elapsed * elapsed : 1 - (-2 * elapsed + 2) ** 2 / 2;

    window.scrollTo(0, startTop + distance * progress);

    if (elapsed < 1) {
      scrollFrame = window.requestAnimationFrame(animate);
    } else {
      scrollFrame = undefined;
    }
  };

  scrollFrame = window.requestAnimationFrame(animate);
};

const scrollToSection = (id: string) => {
  const section = document.getElementById(id);
  if (!section) return;

  const targetTop = id === 'home' ? 0 : section.getBoundingClientRect().top + window.scrollY - 88;
  animateScrollTo(targetTop);
  window.history.replaceState(null, '', `#${id}`);
};

export default function Nav() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const links = sections.map(({ id, label }) => (
    <li key={id}>
      <a
        href={`#${id}`}
        onClick={(event) => {
          event.preventDefault();
          scrollToSection(id);
          setOpen(false);
        }}
        aria-current={active === id ? 'true' : undefined}
        className={`block px-3 py-2 text-sm transition-all duration-200 active:scale-95 ${
          active === id ? 'bg-violet font-medium text-white' : 'text-muted hover:text-violet'
        }`}
      >
        {label}
      </a>
    </li>
  ));

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <nav
        aria-label="Main"
        className="theme-header w-full max-w-5xl rounded-full border-2 border-black/90 px-3 py-2 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-2">
          <a
            href="#home"
            className="px-2 font-display text-lg font-black"
            aria-label="Vibol Ul, back to top"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('home');
            }}
          >
            UL VIBOL
          </a>
          <ul className="hidden items-center lg:flex">{links}</ul>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="theme-toggle grid size-9 place-items-center rounded-full border transition-transform duration-200 hover:rotate-12 active:scale-90"
              onClick={() => setDark(!dark)}
              aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('contact');
              }}
              className="hidden border-b-2 border-violet pb-1 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 xl:block"
            >
              Let’s talk ↗
            </a>
            <button
              type="button"
              className="p-2 transition-transform duration-200 active:scale-90 lg:hidden"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <ul className="mt-2 grid grid-cols-2 border-t border-black/15 pt-3 lg:hidden">{links}</ul>
        )}
      </nav>
    </header>
  );
}

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 500);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        animateScrollTo(0);
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}`,
        );
      }}
      className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border-2 border-black bg-violet text-white shadow-[4px_4px_0_rgba(24,24,27,.35)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_6px_0_rgba(24,24,27,.35)] active:translate-y-0 active:scale-95"
      aria-label="Scroll to top"
      title="Scroll to top"
    >
      <ArrowUp size={20} />
    </button>
  );
}
