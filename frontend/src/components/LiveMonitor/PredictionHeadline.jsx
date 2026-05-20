import { Brain, CheckCircle2, XCircle, Sparkles, Signal } from "lucide-react";
import Card from "../ui/Card";
import Pill from "../ui/Pill";
import Gauge180 from "./Gauge180";

export default function PredictionHeadline({ predictions }) {
  const lr = predictions.logistic.probability;
  const knn = predictions.knn.probability;
  const decision = lr >= 0.5;
  const confidence =
    Math.abs(lr - 0.5) > 0.35 ? "High" : Math.abs(lr - 0.5) > 0.15 ? "Medium" : "Low";

  return (
    <Card className="p-6 bg-gradient-to-br from-white via-white to-indigo-50/40 overflow-hidden relative">
      <div className="absolute -top-6 -right-6 w-32 h-32 bg-indigo-100/40 rounded-full blur-3xl" />
      <div className="relative flex items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Live Prediction
            </span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            {decision ? "Likely to purchase" : "Unlikely to purchase"}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Logistic Regression · {confidence.toLowerCase()} confidence
          </p>
          <div className="flex items-center gap-2 mt-4">
            {decision ? (
              <Pill color="emerald">
                <CheckCircle2 className="w-3 h-3" /> Hot lead
              </Pill>
            ) : (
              <Pill color="rose">
                <XCircle className="w-3 h-3" /> Drop-off risk
              </Pill>
            )}
            <Pill color="slate">
              <Signal className="w-3 h-3" /> {confidence} confidence
            </Pill>
            <Pill color="violet">
              <Sparkles className="w-3 h-3" /> KNN agrees: {(knn * 100).toFixed(0)}%
            </Pill>
          </div>
        </div>
        <Gauge180 value={lr} label="P(Purchase)" />
      </div>
    </Card>
  );
}
