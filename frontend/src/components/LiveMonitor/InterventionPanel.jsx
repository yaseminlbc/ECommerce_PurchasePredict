import { Activity, CheckCircle2, AlertTriangle, ChevronRight } from "lucide-react";
import Card from "../ui/Card";

export default function InterventionPanel({ probability }) {
  let intent, color, action, icon;
  if (probability >= 0.6) {
    intent = "High intent · don't interrupt";
    color = "emerald";
    action = "Keep checkout friction minimal. Do NOT trigger discount.";
    icon = CheckCircle2;
  } else if (probability >= 0.35) {
    intent = "Wavering · gentle nudge";
    color = "amber";
    action = "Show social proof banner or free-shipping reminder.";
    icon = Activity;
  } else {
    intent = "Drop-off risk · trigger intervention";
    color = "rose";
    action = "Fire personalized 15% discount popup via /interventions API.";
    icon = AlertTriangle;
  }
  const Icon = icon;

  return (
    <Card className={`p-5 border-${color}-200`}>
      <div className="flex items-start gap-3">
        <div className={`p-2.5 rounded-xl bg-${color}-50 border border-${color}-100`}>
          <Icon className={`w-5 h-5 text-${color}-600`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className={`text-sm font-semibold text-${color}-700`}>{intent}</p>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </div>
          <p className="text-xs text-slate-600 mt-1">{action}</p>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
            <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">
              POST /interventions
            </code>
            <span>· latency ~12ms</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
