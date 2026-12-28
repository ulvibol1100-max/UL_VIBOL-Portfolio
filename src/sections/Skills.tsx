import { Code2, Database, LifeBuoy, Network, Server, Wrench } from 'lucide-react';
import { useState } from 'react';
import Section from '../components/Section';
import { skillGroups } from '../data/content';

const icons = [LifeBuoy, Network, Server, Code2, Database, Wrench];

export default function Skills() {
  const [g, setG] = useState(0);
  const [s, setS] = useState(0);
  const group = skillGroups[g];
  const [name, about] = group.skills[s];
  return (
    <Section
      id="skills"
      title="Technical Skills"
      intro="Choose a category, then select a skill to see how I use it."
    >
      <div role="group" aria-label="Skill categories" className="flex flex-wrap gap-2">
        {skillGroups.map((c, i) => {
          const Icon = icons[i];
          return (
            <button
              key={c.id}
              aria-pressed={g === i}
              onClick={() => {
                setG(i);
                setS(0);
              }}
              className={`btn text-sm ${g === i ? 'btn-primary' : ''}`}
            >
              <Icon size={16} />
              {c.name}
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[.72fr_1.28fr]">
        <div
          aria-live="polite"
          className="on-yellow border-2 border-black bg-[#D9FF57] p-6 text-[#18181b] lg:min-h-80"
        >
          <p className="text-xs font-bold uppercase tracking-[.18em]">Selected skill</p>
          <h3 className="mt-8 font-display text-4xl font-black leading-none">{name}</h3>
          <p className="mt-5 leading-relaxed">{about}</p>
        </div>
        <ul className="grid content-start gap-2 sm:grid-cols-2">
          {group.skills.map(([n], i) => (
            <li key={n}>
              <button
                type="button"
                aria-pressed={s === i}
                onClick={() => setS(i)}
                className={`w-full border-2 border-black p-4 text-left transition-all duration-200 ${
                  s === i
                    ? 'bg-violet text-white -translate-x-1 -translate-y-1 shadow-[4px_4px_0_#18181b]'
                    : 'bg-panel hover:-translate-y-0.5 hover:bg-white'
                }`}
              >
                {n}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
