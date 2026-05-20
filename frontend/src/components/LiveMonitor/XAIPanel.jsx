import { Sparkles, Info } from "lucide-react";
import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

export default function XAIPanel({ contributions }) {
  const max = Math.max(...contributions.map((c) => Math.abs(c.value)), 0.5);

  return (
    <Card className="p-5">
      <SectionTitle
        icon={Sparkles}
        title="Why this prediction? (XAI)"
        subtitle="Each feature's contribution to the log-odds of purchase"
        accent="violet"
      />

      <div className="space-y-2.5">
        {contributions.map((c) => {
          const w = (Math.abs(c.value) / max) * 50;
          const positive = c.value >= 0;
          return (
            <div key={c.feature} className="group">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-slate-700">{c.feature}</span>
                  <span className="text-[11px] text-slate-400">
                    {typeof c.raw === "number" ? c.raw.toFixed(2) : c.raw}
                  </span>
                </div>
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    positive ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {positive ? "+" : ""}{c.value.toFixed(2)}
                </span>
              </div>
              <div className="relative h-2 bg-slate-100 rounded-full">
                <div className="absolute top-0 bottom-0 left-1/2 w-px bg-slate-300" />
                <div
                  className={`absolute top-0 bottom-0 ${
                    positive ? "bg-emerald-500 left-1/2" : "bg-rose-500 right-1/2"
                  } rounded-full transition-all`}
                  style={{ width: `${w}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-start gap-2">
        <Info className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Green pushes the prediction toward <span className="font-semibold text-emerald-700">purchase</span>,
          red pushes it toward <span className="font-semibold text-rose-700">no-purchase</span>.
          The project report identifies <code className="text-[10px] bg-slate-100 px-1 rounded">PageValues</code>
          {" "}as the dominant signal — you can see that here.
        </p>
      </div>
    </Card>
  );
}
