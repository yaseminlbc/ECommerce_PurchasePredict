import { useState } from "react";
import { Upload } from "lucide-react";
import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";
import Pill from "../ui/Pill";
import { BULK_SAMPLE } from "../../constants";
import BulkStat from "./BulkStat";

export default function BulkAnalysis() {
  const [uploaded, setUploaded] = useState(false);
  const rows = uploaded ? BULK_SAMPLE : [];

  const buyers   = rows.filter((r) => r.prob >= 0.5).length;
  const dropoffs = rows.filter((r) => r.prob < 0.35).length;

  return (
    <div className="space-y-5">
      <Card className="p-5">
        <SectionTitle
          icon={Upload}
          title="Bulk session scoring"
          subtitle="Drop a CSV exported from your analytics pipeline (Kafka, GA, Mixpanel...)"
        />

        {!uploaded ? (
          <div
            onClick={() => setUploaded(true)}
            className="border-2 border-dashed border-slate-200 rounded-xl p-10 text-center cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors"
          >
            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-700">Drop CSV here, or click to upload sample</p>
            <p className="text-xs text-slate-400 mt-1">
              Expected columns: PageValues, BounceRates, ExitRates, ProductRelated_Duration, Month, VisitorType, Weekend …
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <BulkStat label="Sessions scored"      value={rows.length} accent="indigo" />
            <BulkStat label="Predicted buyers"     value={buyers}      accent="emerald" sub={`${((buyers / rows.length) * 100).toFixed(0)}%`} />
            <BulkStat label="Drop-off risks"       value={dropoffs}    accent="rose"    sub={`${((dropoffs / rows.length) * 100).toFixed(0)}%`} />
            <BulkStat label="Interventions to fire" value={dropoffs}   accent="amber" />
          </div>
        )}
      </Card>

      {uploaded && (
        <Card className="overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Scored sessions</h3>
              <p className="text-xs text-slate-500">Sorted by predicted P(Purchase)</p>
            </div>
            <button
              onClick={() => setUploaded(false)}
              className="text-xs text-slate-500 hover:text-slate-800"
            >
              Reset
            </button>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="text-left px-5 py-2.5">Session</th>
                <th className="text-right px-3 py-2.5">PageValues</th>
                <th className="text-right px-3 py-2.5">Bounce</th>
                <th className="text-right px-3 py-2.5">ProdRel</th>
                <th className="text-right px-3 py-2.5">Duration</th>
                <th className="text-left px-3 py-2.5">Visitor</th>
                <th className="text-left px-3 py-2.5">Month</th>
                <th className="text-right px-5 py-2.5">P(Buy)</th>
                <th className="text-left px-3 py-2.5">Action</th>
              </tr>
            </thead>
            <tbody>
              {[...rows].sort((a, b) => b.prob - a.prob).map((r, idx) => (
                <tr key={r.id} className={`border-t border-slate-100 ${idx % 2 ? "bg-slate-50/30" : ""}`}>
                  <td className="px-5 py-2.5 font-mono text-xs text-slate-600">{r.id}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{r.pv.toFixed(1)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{r.br.toFixed(3)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{r.pr}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{r.dur}s</td>
                  <td className="px-3 py-2.5 text-xs text-slate-600">{r.visitor.replace("_", " ")}</td>
                  <td className="px-3 py-2.5 text-xs text-slate-600">{r.mo}</td>
                  <td className="px-5 py-2.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            r.prob >= 0.5 ? "bg-emerald-500" : r.prob >= 0.35 ? "bg-amber-500" : "bg-rose-500"
                          }`}
                          style={{ width: `${r.prob * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold tabular-nums w-10 text-right">
                        {(r.prob * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    {r.prob >= 0.5 ? (
                      <Pill color="emerald">checkout flow</Pill>
                    ) : r.prob >= 0.35 ? (
                      <Pill color="amber">nudge</Pill>
                    ) : (
                      <Pill color="rose">discount popup</Pill>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
