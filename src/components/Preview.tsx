import type { PointerEvent } from 'react';
import type { Project } from '../data/content';

/** Illustrative vector previews. Swap for real screenshots when you have them. */
function Art({ id }: { id: Project['id'] }) {
  const v = '#8B7CFF',
    c = '#6EE7F9',
    p = '#101722',
    l = '#2a3550';
  const bar = (x: number, y: number, w: number, f = l, h = 8) => (
    <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="3" fill={f} />
  );
  if (id === 'shop')
    return (
      <>
        <rect x="30" y="24" width="540" height="312" rx="10" fill={p} />
        {bar(30, 24, 540, v, 26)}
        {[0, 1, 2, 3].map((i) => bar(48, 70 + i * 34, 92, i ? l : c, 22))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            {bar(164, 86 + i * 28, 120)}
            {bar(304, 86 + i * 28, 46)}
            {bar(366, 86 + i * 28, 46)}
          </g>
        ))}
        {[50, 90, 66, 120, 100].map((h, i) => bar(440 + i * 22, 250 - h, 14, i % 2 ? c : v, h))}
        {bar(164, 66, 248, '#39465e')}
        {bar(440, 284, 108, c, 30)}
      </>
    );
  if (id === 'swaply')
    return (
      <>
        {[
          [130, 40, v],
          [330, 20, c],
        ].map(([x, y, col], k) => (
          <g key={k} transform={`translate(${x} ${y})`}>
            <rect width="150" height="300" rx="22" fill={p} stroke={l} strokeWidth="3" />
            {bar(18, 24, 80, col as string, 12)}
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect
                  x={18 + (i % 2) * 60}
                  y={52 + Math.floor(i / 2) * 100}
                  width="54"
                  height="64"
                  rx="8"
                  fill={l}
                />
                {bar(18 + (i % 2) * 60, 122 + Math.floor(i / 2) * 100, 40, col as string)}
              </g>
            ))}
            <text x="75" y="278" textAnchor="middle" fill="#fff" fontSize="14">
              USD | KHR
            </text>
          </g>
        ))}
      </>
    );
  if (id === 'lab')
    return (
      <>
        {[
          [300, 60, 120, 190],
          [300, 60, 300, 190],
          [300, 60, 480, 190],
          [120, 190, 80, 290],
          [120, 190, 180, 290],
          [300, 190, 300, 290],
          [480, 190, 430, 290],
          [480, 190, 530, 290],
        ].map((q, i) => (
          <line
            key={i}
            x1={q[0]}
            y1={q[1]}
            x2={q[2]}
            y2={q[3]}
            stroke={c}
            strokeOpacity=".5"
            strokeWidth="2"
          />
        ))}
        <circle cx="300" cy="60" r="34" fill={v} />
        {[120, 300, 480].map((x) => (
          <g key={x}>
            <rect
              x={x - 45}
              y="174"
              width="90"
              height="32"
              rx="6"
              fill={p}
              stroke={v}
              strokeWidth="2"
            />
            {bar(x - 30, 186, 40, c)}
          </g>
        ))}
        {[80, 180, 300, 430, 530].map((x) => (
          <g key={x}>
            <rect
              x={x - 28}
              y="278"
              width="56"
              height="38"
              rx="5"
              fill={p}
              stroke={l}
              strokeWidth="3"
            />
            {bar(x - 16, 320, 32)}
          </g>
        ))}
      </>
    );
  return (
    <>
      <rect x="60" y="36" width="480" height="288" rx="12" fill={p} />
      {bar(60, 36, 480, l, 30)}
      {bar(90, 100, 200, '#fff', 22)}
      {bar(90, 132, 150, '#fff', 22)}
      {bar(90, 172, 190)}
      {bar(90, 190, 160)}
      {bar(90, 220, 90, v, 28)}
      <circle cx="420" cy="180" r="72" fill="none" stroke={c} strokeWidth="3" />
      <ellipse
        cx="420"
        cy="180"
        rx="105"
        ry="34"
        fill="none"
        stroke={v}
        strokeWidth="3"
        transform="rotate(-20 420 180)"
      />
    </>
  );
}

export default function Preview({ project }: { project: Project }) {
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 12}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 10}deg)`;
  };
  return (
    <div style={{ perspective: 1000 }}>
      <div
        onPointerMove={tilt}
        onPointerLeave={(e) => {
          e.currentTarget.style.transform = '';
        }}
        className="rounded-2xl bg-gradient-to-br from-violet/20 to-cyan/5 p-3 transition-transform duration-200"
      >
        <svg
          viewBox="0 0 600 360"
          role="img"
          aria-label={`Illustration for ${project.name}`}
          className="w-full"
        >
          <Art id={project.id} />
        </svg>
      </div>
    </div>
  );
}
