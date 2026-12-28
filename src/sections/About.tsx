import { Code2, GraduationCap, Headset, RefreshCw } from 'lucide-react';
import Section from '../components/Section';

const stats = [
  { icon: GraduationCap, big: 'IT', label: 'Student / Graduate Journey' },
  { icon: Headset, big: 'Support', label: 'Technical Support Experience' },
  { icon: Code2, big: 'Projects', label: 'Multiple Development Projects' },
  { icon: RefreshCw, big: 'Always', label: 'Continuous Learning' },
];
const facts = [
  ['Name', 'Vibol Ul'],
  ['Role', 'IT Professional'],
  ['Focus', 'Support, networking, systems, development'],
  ['Experience', 'Technical Support at Horpao'],
];
const path = [
  'Study information technology',
  'Build academic projects',
  'Work in technical support',
  'Keep growing in infrastructure, code and cloud',
];

export default function About() {
  return (
    <Section id="about" title="Behind the Technology">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <img
            src="./vibol-ul-profile.png"
            alt="Portrait of Vibol Ul"
            className="mx-auto aspect-[4/5] w-full border-2 border-black bg-white object-cover object-top"
          />
          <p className="mt-3 border-l-4 border-violet pl-3 text-sm font-semibold uppercase tracking-[.16em]">
            Vibol Ul / IT Professional
          </p>
        </div>
        <div>
          <div className="space-y-4 text-lg leading-relaxed">
            <p data-reveal>
              I'm an Information Technology professional with a strong interest in technical
              support, networking, system administration, and software development.
            </p>
            <p data-reveal>
              I enjoy understanding how technology works, troubleshooting technical issues, and
              helping people solve problems.
            </p>
            <p data-reveal className="text-muted">
              Through academic projects and professional experience, I've developed practical
              knowledge of computer systems, networking, databases, and application development.
            </p>
            <p data-reveal className="text-muted">
              I'm continuously learning new technologies and improving my technical skills to become
              a well-rounded IT professional.
            </p>
          </div>
          <dl className="mt-10 border-t border-white/10">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] border-b border-white/10 py-3">
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 font-display text-2xl font-bold">Timeline of my journey</h3>
          <ol className="mt-4 ml-2 border-l border-violet/40">
            {path.map((p) => (
              <li
                key={p}
                data-reveal
                className="relative py-2 pl-6 before:absolute before:top-4 before:-left-[5px] before:size-2.5 before:rounded-full before:bg-violet"
              >
                {p}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <ul className="mt-20 grid grid-cols-2 gap-y-10 border-y border-white/10 py-10 lg:grid-cols-4">
        {stats.map(({ icon: Icon, big, label }) => (
          <li key={label} data-reveal className="pr-4">
            <Icon className="text-cyan" />
            <p className="mt-3 font-display text-3xl font-bold md:text-4xl">{big}</p>
            <p className="text-muted">{label}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
