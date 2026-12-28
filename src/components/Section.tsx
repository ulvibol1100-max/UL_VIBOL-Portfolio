import type { ReactNode } from 'react';

export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-5 py-20 md:py-28">
      <header className="grid gap-5 border-t-2 border-black pt-5 md:grid-cols-[8rem_1fr]">
        <span className="font-mono text-xs uppercase tracking-[.22em] text-muted">{id}</span>
        <div>
          <h2
            data-reveal
            className="font-display text-5xl leading-[.9] font-black tracking-[-.045em] md:text-8xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-xl text-lg text-muted">{intro}</p>}
        </div>
      </header>
      <div className="mt-14">{children}</div>
    </section>
  );
}
