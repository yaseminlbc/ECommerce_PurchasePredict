export default function Slider({ label, value, onChange, min, max, step, unit, icon: Icon, hint }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
          {Icon && <Icon className="w-3.5 h-3.5 text-slate-400" />}
          {label}
        </label>
        <span className="text-xs font-semibold text-slate-900 tabular-nums">
          {typeof value === "number" ? (Number.isInteger(step) ? value : value.toFixed(2)) : value}
          {unit && <span className="text-slate-400 font-normal ml-0.5">{unit}</span>}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
      />
      {hint && <p className="text-[11px] text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}
