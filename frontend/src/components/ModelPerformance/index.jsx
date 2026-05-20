import { Target } from "lucide-react";
import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";
import { MODEL_METRICS } from "../../constants";
import MetricCompareCard from "./MetricCompareCard";
import ConfusionMatrix from "./ConfusionMatrix";
import ClassImbalanceCard from "./ClassImbalanceCard";

export default function ModelPerformance() {
  const lr  = MODEL_METRICS.logistic;
  const knn = MODEL_METRICS.knn;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCompareCard metric="Accuracy"  lr={lr.accuracy}  knn={knn.accuracy}  />
        <MetricCompareCard metric="Precision" lr={lr.precision} knn={knn.precision} />
        <MetricCompareCard metric="Recall"    lr={lr.recall}    knn={knn.recall}    />
        <MetricCompareCard metric="F1-Score"  lr={lr.f1}        knn={knn.f1}        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ConfusionMatrix model={lr}  />
        <ConfusionMatrix model={knn} />
      </div>

      <ClassImbalanceCard />

      <Card className="p-5">
        <SectionTitle
          icon={Target}
          title="Verdict from the project"
          subtitle="Section 7 — Results & Discussion"
        />
        <p className="text-sm text-slate-600 leading-relaxed">
          Logistic Regression edges out K-NN on both <b>precision</b> (73.4% vs 60.2%)
          and <b>F1-score</b> (48.2% vs 47.2%). It captures the linear relationship between{" "}
          <code className="text-xs bg-slate-100 px-1 rounded">PageValues</code> and purchase intent,
          while KNN's distance-based logic gets distorted by less-relevant features in the overlapping
          region of the feature space. <b>LR is the recommended production model.</b>
        </p>
      </Card>
    </div>
  );
}
