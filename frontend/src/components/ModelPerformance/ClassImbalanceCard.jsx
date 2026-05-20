import { AlertTriangle } from "lucide-react";
import {
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";
import { CLASS_DISTRIBUTION } from "../../constants";

const COLORS = ["rgb(148 163 184)", "rgb(79 70 229)"];

export default function ClassImbalanceCard() {
  return (
    <Card className="p-5">
      <SectionTitle
        icon={AlertTriangle}
        title="Class Imbalance (§4.1 of report)"
        subtitle="Only ~15% of sessions end in a purchase — accuracy alone is misleading."
        accent="amber"
      />
      <div className="flex items-center gap-5">
        <ResponsiveContainer width={150} height={150}>
          <PieChart>
            <Pie
              data={CLASS_DISTRIBUTION}
              dataKey="value"
              innerRadius={45}
              outerRadius={70}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              {CLASS_DISTRIBUTION.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="space-y-3 flex-1">
          {CLASS_DISTRIBUTION.map((c, i) => (
            <div key={c.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded" style={{ background: COLORS[i] }} />
                <span className="text-sm text-slate-700">{c.name}</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900 tabular-nums">{c.value.toLocaleString()}</p>
                <p className="text-[11px] text-slate-400 tabular-nums">{c.pct}%</p>
              </div>
            </div>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Future work: SMOTE oversampling or class-weighting (per §9 of report).
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
