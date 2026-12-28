import { motion } from 'framer-motion';
import { useState } from 'react';
import Section from '../components/Section';
import { journey } from '../data/content';

export default function Journey() {
  const [at, set] = useState(0);
  return (
    <Section id="journey" title="My Learning Journey" intro="Select a stage to read about it.">
      <div className="relative">
        <div className="absolute top-3 bottom-3 left-[11px] w-0.5 bg-white/10 md:top-[11px] md:right-[8%] md:bottom-auto md:left-[8%] md:h-0.5 md:w-auto" />
        <ol className="relative grid gap-4 md:grid-cols-6">
          {journey.map(([title], i) => (
            <li key={title}>
              <button
                onClick={() => set(i)}
                aria-pressed={at === i}
                className="flex w-full items-center gap-4 text-left md:flex-col md:text-center"
              >
                <span
                  className={`size-6 shrink-0 rounded-full border-4 border-bg transition-transform ${i <= at ? 'bg-violet' : 'bg-[#39465e]'} ${i === at ? 'scale-125 !bg-cyan' : ''}`}
                />
                <span className={at === i ? 'font-medium' : 'text-muted'}>{title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <motion.div
        key={at}
        initial={{ opacity: 0, rotateX: -35 }}
        animate={{ opacity: 1, rotateX: 0 }}
        style={{ transformPerspective: 800 }}
        aria-live="polite"
        className="mx-auto mt-14 max-w-2xl md:text-center"
      >
        <h3 className="font-display text-3xl font-bold">{journey[at][0]}</h3>
        <p className="mt-3 text-lg text-muted">{journey[at][1]}</p>
      </motion.div>
      <div className="mt-16 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-panel/70 p-6">
          <p className="text-xs uppercase tracking-[.2em] text-cyan">Cisco Networking Academy</p>
          <h3 className="mt-3 font-display text-2xl font-bold">CCNA: Introduction to Networks</h3>
          <p className="mt-2 text-muted">Royal University of Phnom Penh · Completed 14 Aug 2025</p>
          <a
            href="./CCNA-Introduction-to-Networks.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn mt-5"
          >
            View certificate
          </a>
        </article>
        <article className="rounded-2xl border border-white/10 bg-panel/70 p-6">
          <p className="text-xs uppercase tracking-[.2em] text-cyan">AWS Academy Graduate</p>
          <h3 className="mt-3 font-display text-2xl font-bold">Cloud Foundations Training Badge</h3>
          <p className="mt-2 text-muted">20 course hours · Issued 28 Aug 2026</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="./AWS-Cloud-Foundations.pdf" target="_blank" rel="noreferrer" className="btn">
              View certificate
            </a>
            <a
              href="https://www.credly.com/go/RCoNnEMy"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              Verify badge
            </a>
          </div>
        </article>
      </div>
    </Section>
  );
}
