const API_BASE = "http://127.0.0.1:8000";

export async function fetchPrediction(inputs) {
  const response = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      administrative: inputs.administrative,
      administrative_duration: inputs.administrativeDuration,
      informational: inputs.informational,
      informational_duration: inputs.informationalDuration,
      product_related: inputs.productRelated,
      product_related_duration: inputs.productRelatedDuration,
      bounce_rates: inputs.bounceRates,
      exit_rates: inputs.exitRates,
      page_values: inputs.pageValues,
      special_day: inputs.specialDay,
      month: inputs.month,
      weekend: inputs.weekend,
      visitor_type: inputs.visitorType,
    }),
  });
  if (!response.ok) throw new Error(`Prediction API error: ${response.status}`);
  return response.json();
}
