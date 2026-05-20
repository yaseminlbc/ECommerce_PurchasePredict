import { Award } from "lucide-react";

export default function BarRow({ label, value, accent, winner }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-slate-700">{label}</span>
          {winner && <Award className="w-3 h-3 text-amber-500" />}
        </div>
        <span className="text-sm font-bold text-slate-900 tabular-nums">{value.toFixed(1)}%</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full bg-${accent}-500`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
