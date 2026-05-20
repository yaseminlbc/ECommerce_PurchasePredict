import { useState, useEffect } from "react";
import { Circle } from "lucide-react";
import Header from "./components/Header";
import LiveMonitor from "./components/LiveMonitor";
import ModelPerformance from "./components/ModelPerformance";
import BulkAnalysis from "./components/BulkAnalysis";
import DiscountPopup from "./components/DiscountPopup";
import { usePrediction } from "./hooks/usePrediction";
import { PRESETS } from "./constants";

export default function PurchasePredictDashboard() {
  const [tab, setTab]           = useState("live");
  const [inputs, setInputs]     = useState(PRESETS.casual);
  const [popupOpen, setPopupOpen] = useState(false);

  const predictions = usePrediction(inputs);

  useEffect(() => {
    const p = predictions.logistic.probability;
    if (p < 0.25 && !popupOpen) {
      const t = setTimeout(() => setPopupOpen(true), 1500);
      return () => clearTimeout(t);
    }
    if (p >= 0.5) setPopupOpen(false);
  }, [predictions.logistic.probability, popupOpen]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Header tab={tab} setTab={setTab} />

      <main className="max-w-7xl mx-auto px-6 py-6">
        {tab === "live" && (
          <LiveMonitor
            inputs={inputs}
            setInputs={setInputs}
            predictions={predictions}
            popupOpen={popupOpen}
            setPopupOpen={setPopupOpen}
          />
        )}
        {tab === "perf" && <ModelPerformance />}
        {tab === "bulk" && <BulkAnalysis />}

        <footer className="mt-10 pt-6 border-t border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            <p>
              Built on the <b className="text-slate-600">Online Shoppers Purchasing Intention</b> dataset
              (UCI · 12,330 sessions).
            </p>
            <p className="mt-0.5">Yasemin Leblebici · 210303014 · LEEN362 Machine &amp; Deep Learning Applications.</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Circle className="w-2 h-2 fill-emerald-500 text-emerald-500" />
            <span>Model server v1.0 · UCI:online_shoppers_intention.csv</span>
          </div>
        </footer>
      </main>

      <DiscountPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </div>
  );
}
