import Card from "../ui/Card";
import Pill from "../ui/Pill";

export default function ConfusionMatrix({ model }) {
  const { tn, fp, fn, tp } = model.confusion;
  const total = tn + fp + fn + tp;
  const cells = [
    { v: tn, label: "TN", color: "emerald", desc: "Correct: no purchase" },
    { v: fp, label: "FP", color: "amber",   desc: "False alarm" },
    { v: fn, label: "FN", color: "rose",    desc: "Missed buyer" },
    { v: tp, label: "TP", color: "indigo",  desc: "Correct: buyer" },
  ];
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">{model.name}</p>
          <p className="text-xs text-slate-500">Confusion matrix · n={total.toLocaleString()}</p>
        </div>
        <Pill color={model.accent}>{model.short}</Pill>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {cells.map((c) => (
          <div key={c.label} className={`p-3 rounded-xl bg-${c.color}-50 border border-${c.color}-100`}>
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-bold uppercase tracking-wider text-${c.color}-700`}>{c.label}</span>
              <span className="text-[10px] text-slate-400">{((c.v / total) * 100).toFixed(1)}%</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">{c.v}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">{c.desc}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
