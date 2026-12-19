// A drawn ridgeline that stands in wherever a photo hasn't been added yet.
const palettes = [
  ["#dfe0b4", "#fffbe6", "#b9b57a", "#8a8d55", "#5c6339", "#37412a", "#222b1a"],
  ["#e8d9a0", "#fdf6d8", "#c19a68", "#94663f", "#6b432a", "#4b2d1d", "#2f1c12"],
  ["#c9cfa6", "#f6e7a1", "#98a073", "#737c50", "#525b37", "#37412a", "#222b1a"],
  ["#f3dc8c", "#fffbe6", "#cdb070", "#8f8a4e", "#5f6238", "#4b2d1d", "#2f1c12"],
  ["#656b3c", "#f6e7a1", "#535a33", "#444c2b", "#6b432a", "#4b2d1d", "#2f1c12"],
];

function random(seed: number) {
  let s = (seed + 1) * 9301;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

export default function Scene({ seed = 0, wide = false }: { seed?: number; wide?: boolean }) {
  const r = random(seed);
  const [sky, sun, ...hills] = palettes[seed % palettes.length];
  const cx = 90 + r() * 220;
  const cy = 120 + r() * 70;
  const radius = 26 + r() * 22;
  const ridges = hills.map((fill, i) => {
    const base = 215 + i * 62;
    const swing = 46 - i * 5;
    const a = r() * 6.28;
    const b = r() * 6.28;
    let d = "M0 500";
    for (let x = 0; x <= 400; x += 10) {
      const y = base + Math.sin(x / (74 + i * 12) + a) * swing * 0.6 + Math.sin(x / 31 + b) * swing * 0.22;
      d += `L${x} ${y.toFixed(1)}`;
    }
    return <path key={i} d={`${d}L400 500Z`} fill={fill} />;
  });
  return (
    <svg className="scene" viewBox={wide ? "0 85 400 260" : "0 0 400 500"} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="500" fill={sky} />
      <circle cx={cx} cy={cy} r={radius} fill={sun} />
      {ridges}
    </svg>
  );
}
