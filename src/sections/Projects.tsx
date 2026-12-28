import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Section from '../components/Section';
import { projects, type Project } from '../data/content';

function Details({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={project.name}
      data-lenis-prevent
      className="m-auto max-h-[90svh] w-[min(92vw,40rem)] overflow-auto border-2 border-black bg-panel p-0 text-black backdrop:bg-black/50"
    >
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6">
        <button onClick={onClose} aria-label="Close details" className="float-right p-1">
          <X />
        </button>
        <h3 className="pr-8 font-display text-3xl font-bold">{project.name}</h3>
        <p className="mt-3 text-muted">{project.summary}</p>
        <ul className="mt-5 list-disc pl-5">
          {project.details.map((d) => (
            <li key={d} className="py-1">
              {d}
            </li>
          ))}
        </ul>
        <p className="mt-5 font-semibold text-violet">{project.stack.join(' / ')}</p>
      </motion.div>
    </dialog>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <Section
      id="projects"
      title="Things I've Built"
      intro="A selection of public repositories and experiments. Draft summaries will be refined as project screenshots and READMEs are added."
    >
      <div className="flex items-center gap-3 border-y-2 border-black py-3 font-mono text-xs uppercase tracking-[.16em]">
        <span className="size-2 rounded-full bg-[#D9FF57] ring-1 ring-black" />4 public repositories
        <span className="ml-auto">Selected work / 2025–26</span>
      </div>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <article
            key={p.id}
            data-reveal
            className="group relative flex min-h-[34rem] flex-col overflow-hidden border-2 border-black bg-panel transition-transform duration-300 hover:-translate-y-2 hover:shadow-[10px_10px_0_#18181b]"
          >
            <div className="relative grid aspect-[4/3] place-items-center overflow-hidden border-b-2 border-black bg-white p-5">
              <span className="absolute top-3 left-3 z-20 border border-black bg-panel px-2 py-1 font-mono text-xs text-black">
                PROJECT / 0{i + 1}
              </span>
              <div className="on-yellow absolute -top-5 -right-2 z-20 rotate-3 border border-black bg-[#D9FF57] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#18181b]">
                Repository preview
              </div>
              {p.image ? (
                <div className="h-full w-full border-2 border-black bg-[#f8f8f6] p-2 shadow-[6px_6px_0_#18181b]">
                  <img
                    src={p.image}
                    alt={`${p.name} repository preview`}
                    className="h-full w-full object-contain object-center grayscale-[10%] transition duration-700 group-hover:scale-[1.025] group-hover:grayscale-0"
                  />
                </div>
              ) : (
                <span className="font-display text-7xl font-black tracking-[-.08em] opacity-90">
                  {p.name
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 3)}
                </span>
              )}
              <div className="absolute right-3 bottom-3 z-20 border border-black bg-panel px-2 py-1 font-mono text-[10px] uppercase text-black">
                {p.stack[0]}
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-4xl font-black leading-[.9] tracking-[-.04em]">
                  {p.name}
                </h3>
                <span className="font-mono text-xs text-muted">0{i + 1}↗</span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted">{p.summary}</p>
              <p className="mt-5 border-t border-black/20 pt-4 text-xs font-bold uppercase tracking-[.12em] text-violet">
                {p.stack.join(' / ')}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <button className="btn" onClick={() => setOpen(p)}>
                  View Details
                </button>
                {p.github && (
                  <a className="btn" href={p.github} target="_blank" rel="noreferrer">
                    <ExternalLink size={16} />
                    Repository
                  </a>
                )}
              </div>
            </div>
            <span className="absolute bottom-0 left-0 h-1 w-0 bg-violet transition-all duration-500 group-hover:w-full" />
          </article>
        ))}
      </div>
      <AnimatePresence>
        {open && <Details project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </Section>
  );
}
