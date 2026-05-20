import { useState, useEffect } from "react";
import { fetchPrediction } from "../services/predictionApi";
import { predict } from "../utils/prediction";

// Safe initial state that matches the shape every component expects.
// Components read predictions.logistic.probability, predictions.knn.probability,
// and predictions.contributions — so these must exist before the first API response.
const INITIAL_STATE = {
  logistic:      { probability: 0 },
  knn:           { probability: 0 },
  contributions: [],
};

export function usePrediction(inputs) {
  const [data, setData] = useState(INITIAL_STATE);

  useEffect(() => {
    const getPrediction = async () => {
      try {
        const result = await fetchPrediction(inputs);

        // The backend returns { purchase_probability, prediction, trigger_popup }.
        // KNN probability and XAI contributions are not exposed by the backend,
        // so we derive them locally from the same inputs to keep the full UI working.
        const local = predict(inputs);

        setData({
          logistic:      { probability: result.purchase_probability ?? local.logistic.probability },
          knn:           local.knn,
          contributions: local.contributions,
        });
      } catch (err) {
        // API unreachable — fall back to local simulation so the UI stays functional.
        console.error("Backend connection failed, using local model:", err);
        setData(predict(inputs));
      }
    };

    // Debounce: avoid flooding the API on every slider tick.
    const delayTimer = setTimeout(getPrediction, 300);
    return () => clearTimeout(delayTimer);
  }, [inputs]);

  return data;
}
