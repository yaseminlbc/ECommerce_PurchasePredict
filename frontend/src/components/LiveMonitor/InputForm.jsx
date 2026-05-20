import {
  Eye, Clock, Tag, ArrowUpRight, ArrowDownRight,
  Calendar, Users, MousePointer, Timer,
} from "lucide-react";
import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";
import { MONTHS, VISITOR_TYPES, FEATURE_HINTS, PRESETS } from "../../constants";
import Slider from "./Slider";

export default function InputForm({ inputs, setInputs }) {
  const upd = (key) => (val) => setInputs((p) => ({ ...p, [key]: val }));

  return (
    <Card className="p-5">
      <SectionTitle
        icon={MousePointer}
        title="Session Metrics"
        subtitle="Live signals from the active browsing session"
      />

      <div className="space-y-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Engagement Quality
          </p>
          <div className="space-y-4">
            <Slider
              label="PageValues" icon={Tag}
              value={inputs.pageValues} onChange={upd("pageValues")}
              min={0} max={80} step={0.5}
              hint={FEATURE_HINTS.PageValues}
            />
            <Slider
              label="BounceRates" icon={ArrowDownRight}
              value={inputs.bounceRates} onChange={upd("bounceRates")}
              min={0} max={0.2} step={0.005}
              hint={FEATURE_HINTS.BounceRates}
            />
            <Slider
              label="ExitRates" icon={ArrowUpRight}
              value={inputs.exitRates} onChange={upd("exitRates")}
              min={0} max={0.2} step={0.005}
              hint={FEATURE_HINTS.ExitRates}
            />
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Browsing Depth
          </p>
          <div className="space-y-4">
            <Slider
              label="ProductRelated (pages)" icon={Eye}
              value={inputs.productRelated} onChange={upd("productRelated")}
              min={0} max={200} step={1}
            />
            <Slider
              label="ProductRelated_Duration" icon={Timer}
              value={inputs.productRelatedDuration} onChange={upd("productRelatedDuration")}
              min={0} max={4000} step={10} unit="s"
              hint={FEATURE_HINTS.ProductRelated_Duration}
            />
            <Slider
              label="Administrative_Duration" icon={Clock}
              value={inputs.administrativeDuration} onChange={upd("administrativeDuration")}
              min={0} max={1000} step={5} unit="s"
            />
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Context
          </p>

          <div className="space-y-3">
            <div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 mb-1.5">
                <Users className="w-3.5 h-3.5 text-slate-400" /> Visitor Type
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {VISITOR_TYPES.map((v) => (
                  <button
                    key={v.value}
                    onClick={() => upd("visitorType")(v.value)}
                    className={`px-2 py-1.5 text-xs rounded-lg border transition-all ${
                      inputs.visitorType === v.value
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" /> Month
              </label>
              <select
                value={inputs.month}
                onChange={(e) => upd("month")(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => upd("weekend")(!inputs.weekend)}
                className={`px-3 py-2 text-xs rounded-lg border transition-all flex items-center justify-center gap-1.5 ${
                  inputs.weekend
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                Weekend
              </button>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white">
                <span className="text-xs text-slate-600 whitespace-nowrap">Special&nbsp;Day</span>
                <input
                  type="range" min={0} max={1} step={0.2}
                  value={inputs.specialDay}
                  onChange={(e) => upd("specialDay")(parseFloat(e.target.value))}
                  className="flex-1 h-1 bg-slate-200 rounded appearance-none accent-indigo-600"
                />
                <span className="text-xs font-semibold text-slate-900 tabular-nums w-7 text-right">
                  {inputs.specialDay.toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setInputs(PRESETS.casual)}
          className="w-full text-xs text-slate-500 hover:text-indigo-600 py-2 border-t border-slate-100 pt-3 transition-colors"
        >
          Reset to a typical session →
        </button>
      </div>
    </Card>
  );
}
