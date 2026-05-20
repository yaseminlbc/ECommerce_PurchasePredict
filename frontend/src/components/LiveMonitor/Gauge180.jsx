function polar(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

export default function Gauge180({ value, label, accent = "indigo" }) {
  const angle = value * 180;
  const r = 70, cx = 90, cy = 90;
  const start = polar(cx, cy, r, 180);
  const end = polar(cx, cy, r, 180 - angle);
  const sweep = angle > 180 ? 1 : 0;
  const arc = `M ${start.x} ${start.y} A ${r} ${r} 0 ${sweep} 1 ${end.x} ${end.y}`;
  const bgArc = `M ${polar(cx,cy,r,180).x} ${polar(cx,cy,r,180).y} A ${r} ${r} 0 0 1 ${polar(cx,cy,r,0).x} ${polar(cx,cy,r,0).y}`;

  return (
    <div className="flex flex-col items-center">
      <svg width="180" height="110" viewBox="0 0 180 110">
        <path d={bgArc} stroke="rgb(226 232 240)" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path
          d={arc}
          stroke={accent === "indigo" ? "rgb(79 70 229)" : "rgb(139 92 246)"}
          strokeWidth="14" fill="none" strokeLinecap="round"
        />
        <text x="90" y="80" textAnchor="middle" className="fill-slate-900"
              style={{ fontSize: "26px", fontWeight: 700 }}>
          {(value * 100).toFixed(0)}%
        </text>
        <text x="90" y="100" textAnchor="middle" className="fill-slate-400" style={{ fontSize: "10px" }}>
          {label}
        </text>
      </svg>
    </div>
  );
}
