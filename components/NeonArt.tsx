// Набор иллюстраций в одной системе: неоновые трубки, как вывески Сеула.
// Одинаковая толщина линий, свечение и подпись хангылем. Каждой теме свой цвет.
import type { ReactNode } from "react";

function Neon({ color, label, children, labelX = 186, labelY = 40 }: { color: string; label: string; children: ReactNode; labelX?: number; labelY?: number }) {
  const id = "g" + color.slice(1);
  return (
    <svg viewBox="0 0 240 180" role="img" aria-hidden className="neon-art">
      <defs>
        <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${id})`}>
        {children}
        <text x={labelX} y={labelY} fill={color} stroke="none" fontSize="22" fontWeight="700" textAnchor="middle" fontFamily="Apple SD Gothic Neo, Noto Sans KR, sans-serif">{label}</text>
      </g>
    </svg>
  );
}

export const ART = {
  places: (
    <Neon color="#ff3d7f" label="단골">
      <path d="M40 150 L40 70 L90 56 L140 70 L190 56 L190 140 L140 154 L90 140 Z" />
      <path d="M90 56 V140 M140 70 V154" opacity=".55" />
      <path d="M115 118 C96 96 92 84 92 74 a23 23 0 0 1 46 0 c0 10 -4 22 -23 44 z" />
      <circle cx="115" cy="74" r="8" />
    </Neon>
  ),
  districts: (
    <Neon color="#b8a7ff" label="동네" labelX={62} labelY={40}>
      <path d="M24 150 H216" />
      <path d="M40 112 Q70 96 100 112 M48 108 V150 M92 108 V150 M60 124 H80 V150" />
      <path d="M36 114 Q70 86 104 114" />
      <path d="M170 150 V70 M162 70 H178 M166 70 L170 44 L174 70 M164 92 H176" />
      <path d="M126 150 V104 H148 V150 M134 116 V122 M140 116 V122 M134 132 V138 M140 132 V138" opacity=".7" />
      <path d="M192 150 V118 H210 V150" opacity=".7" />
    </Neon>
  ),
  apps: (
    <Neon color="#4ad8ff" label="앱" labelX={196} labelY={150}>
      <rect x="82" y="22" width="76" height="140" rx="14" />
      <path d="M108 32 H132" />
      <rect x="94" y="48" width="18" height="18" rx="5" /><rect x="128" y="48" width="18" height="18" rx="5" />
      <rect x="94" y="80" width="18" height="18" rx="5" /><rect x="128" y="80" width="18" height="18" rx="5" />
      <rect x="94" y="112" width="18" height="18" rx="5" /><circle cx="137" cy="121" r="9" />
      <path d="M44 70 a26 26 0 0 1 26 -26 M34 74 a40 40 0 0 1 40 -40" opacity=".6" />
    </Neon>
  ),
  phrases: (
    <Neon color="#ffe24a" label="안녕" labelX={96} labelY={84}>
      <path d="M40 40 H152 a12 12 0 0 1 12 12 V100 a12 12 0 0 1 -12 12 H88 L64 134 V112 H40 a12 12 0 0 1 -12 -12 V52 a12 12 0 0 1 12 -12 Z" />
      <path d="M150 124 H200 a10 10 0 0 1 10 10 V152 a10 10 0 0 1 -10 10 H196 V174 L182 162 H150 a10 10 0 0 1 -10 -10 V134 a10 10 0 0 1 10 -10 Z" opacity=".75" />
      <path d="M160 143 H200" opacity=".75" />
    </Neon>
  ),
  trip: (
    <Neon color="#3dffa2" label="출발" labelX={196} labelY={44}>
      <rect x="44" y="72" width="104" height="78" rx="10" />
      <path d="M78 72 V58 a6 6 0 0 1 6 -6 H108 a6 6 0 0 1 6 6 V72 M44 100 H148 M70 150 V160 M122 150 V160" />
      <path d="M164 96 L214 84 L220 112 L170 124 Z" />
      <path d="M178 104 L206 97" opacity=".7" />
    </Neon>
  ),
  quiz: (
    <Neon color="#ff8a3d" label="OX" labelX={198} labelY={44}>
      <circle cx="82" cy="100" r="38" />
      <path d="M140 66 L196 134 M196 66 L140 134" />
      <path d="M30 160 H210" opacity=".5" />
    </Neon>
  ),
  food: (
    <Neon color="#ff5a4d" label="맛집" labelX={190} labelY={46}>
      <path d="M40 104 H160 a60 46 0 0 1 -120 0 Z" />
      <path d="M58 150 H142" />
      <path d="M74 90 c-8 -12 8 -18 0 -30 M100 90 c-8 -12 8 -18 0 -30 M126 90 c-8 -12 8 -18 0 -30" opacity=".75" />
      <path d="M176 170 L208 70" />
      <rect x="184" y="112" width="16" height="22" rx="7" transform="rotate(17 192 123)" />
      <rect x="192" y="86" width="16" height="22" rx="7" transform="rotate(17 200 97)" />
    </Neon>
  ),
};
