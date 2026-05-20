import { Gift } from "lucide-react";
import { PRESETS } from "../../constants";
import InputForm from "./InputForm";
import PredictionHeadline from "./PredictionHeadline";
import ModelStrip from "./ModelStrip";
import XAIPanel from "./XAIPanel";
import InterventionPanel from "./InterventionPanel";

export default function LiveMonitor({ inputs, setInputs, predictions, popupOpen, setPopupOpen }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-4">
        <InputForm inputs={inputs} setInputs={setInputs} />
        <button
          onClick={() => setInputs(PRESETS.highIntent)}
          className="mt-3 w-full text-xs text-indigo-600 hover:text-indigo-700 font-medium py-2 rounded-lg border border-indigo-200 bg-indigo-50/40 hover:bg-indigo-50 transition-colors"
        >
          Try a "high-intent" preset →
        </button>
      </div>

      <div className="lg:col-span-8 space-y-5">
        <PredictionHeadline predictions={predictions} />
        <ModelStrip predictions={predictions} />
        <XAIPanel contributions={predictions.contributions} />
        <InterventionPanel probability={predictions.logistic.probability} />
        {predictions.logistic.probability < 0.35 && !popupOpen && (
          <button
            onClick={() => setPopupOpen(true)}
            className="w-full py-2.5 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors flex items-center justify-center gap-2"
          >
            <Gift className="w-3.5 h-3.5" />
            Preview the personalized discount popup
          </button>
        )}
      </div>
    </div>
  );
}
