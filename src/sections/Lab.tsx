import { motion } from 'framer-motion';
import { useState } from 'react';
import Section from '../components/Section';
import { labItems, type LabKind } from '../data/content';

export default function Lab() {
  const [active, setActive] = useState<LabKind>('server');
  const item = labItems.find((l) => l.id === active)!;
  return (
    <Section
      id="lab"
      title="Inside My IT Lab"
      intro="My practice environment, described through systems and hands-on work rather than a 3D model."
    >
      <div className="grid grid-cols-2 border-2 border-black bg-panel md:grid-cols-6">
        {labItems.map((l, i) => (
          <button
            key={l.id}
            onClick={() => setActive(l.id)}
            aria-pressed={active === l.id}
            className={`min-h-28 border-b-2 border-r-2 border-black p-4 text-left ${active === l.id ? 'bg-violet text-white' : 'hover:bg-[#D9FF57] hover:text-[#18181b]'}`}
          >
            <span className="font-mono text-xs">0{i + 1}</span>
            <span className="mt-8 block font-display font-bold leading-tight">{l.name}</span>
          </button>
        ))}
      </div>
      <div role="group" aria-label="Lab devices" className="mt-4 flex flex-wrap gap-2">
        {labItems.map((l) => (
          <button
            key={l.id}
            aria-pressed={active === l.id}
            onClick={() => setActive(l.id)}
            className={`btn text-sm ${active === l.id ? 'btn-primary' : ''}`}
          >
            {l.name}
          </button>
        ))}
      </div>
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        aria-live="polite"
        className="mt-8 grid gap-4 md:grid-cols-2"
      >
        <div>
          <h3 className="font-display text-3xl font-bold">{item.name}</h3>
          <p className="mt-2 text-muted">{item.text}</p>
        </div>
        <ul>
          {item.points.map((p) => (
            <li key={p} className="border-b border-white/10 py-2">
              {p}
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}
