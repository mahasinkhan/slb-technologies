import { WORLD } from "./world-map-data";

// Dotted world map drawn as one SVG: a dot per land cell, with a pulsing marker on London.
export function WorldMap({ className }: { className?: string }) {
  const step = 10;
  const hq = { c: 32, r: 5 };
  return (
    <svg viewBox={`0 0 ${WORLD[0].length * step} ${WORLD.length * step}`} className={className} role="img" aria-label="World map with our London head office marked">
      {WORLD.flatMap((row, r) =>
        [...row].map((ch, c) => (ch === "#" ? <circle key={`${r}-${c}`} cx={c * step + 5} cy={r * step + 5} r={2.1} fill="#c9cfcb" /> : null)),
      )}
      <circle cx={hq.c * step + 5} cy={hq.r * step + 5} r={9} fill="#10b46d" opacity={0.25} className="origin-center [animation:pulse-dot_2s_ease-in-out_infinite] [transform-box:fill-box]" />
      <circle cx={hq.c * step + 5} cy={hq.r * step + 5} r={3.6} fill="#06744a" />
    </svg>
  );
}
