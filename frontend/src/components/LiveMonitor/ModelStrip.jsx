import { Layers, Award } from "lucide-react";
import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";
import { MODEL_METRICS } from "../../constants";

export default function ModelStrip({ predictions }) {
  const rows = [
    { key: "logistic", ...MODEL_METRICS.logistic, prob: predictions.logistic.probability },
    { key: "knn",      ...MODEL_METRICS.knn,      prob: predictions.knn.probability      },
  ];
  return (
    <Card className="p-5">
      <SectionTitle
        icon={Layers}
        title="Dual-Model Inference"
        subtitle="Both models score the live session in parallel"
      />
      <div className="grid grid-cols-2 gap-4">
        {rows.map((m) => (
          <div
            key={m.key}
            className={`p-4 rounded-xl border bg-gradient-to-br ${
              m.accent === "indigo"
                ? "border-indigo-100 from-indigo-50/50 to-white"
                : "border-violet-100 from-violet-50/50 to-white"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {m.short}
                </p>
                <p className="text-sm font-semibold text-slate-900">{m.name}</p>
              </div>
              <Award className={`w-4 h-4 text-${m.accent}-500`} />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-slate-900 tabular-nums">
                {(m.prob * 100).toFixed(1)}
              </span>
              <span className="text-sm text-slate-500 mb-1">% probability</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full bg-${m.accent}-500 transition-all duration-500`}
                style={{ width: `${m.prob * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">{m.notes}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
