import Card from "../ui/Card";
import BarRow from "./BarRow";

export default function MetricCompareCard({ metric, lr, knn }) {
  const winner = lr >= knn ? "lr" : "knn";
  return (
    <Card className="p-4">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{metric}</p>
      <div className="mt-3 space-y-3">
        <BarRow label="LR"  value={lr}  accent="indigo" winner={winner === "lr"}  />
        <BarRow label="KNN" value={knn} accent="violet" winner={winner === "knn"} />
      </div>
    </Card>
  );
}
