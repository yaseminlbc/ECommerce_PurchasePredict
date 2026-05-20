export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
export const pct = (n) => `${(n * 100).toFixed(1)}%`;

// Approximates the trained LR + KNN models so the UI feels live.
// Reflects the project's key finding: PageValues dominates the decision.
export function predict(i) {
  const pv          = Math.tanh(i.pageValues / 18) * 4.8;
  const productDur  = Math.tanh(i.productRelatedDuration / 1800) * 0.85;
  const bounce      = -Math.min(i.bounceRates, 0.2) * 9;
  const exit        = -Math.min(i.exitRates, 0.2) * 7;
  const visitor     = i.visitorType === "Returning_Visitor" ? 0.10
                    : i.visitorType === "New_Visitor"       ? 0.55
                    : 0.0;
  const weekend     = i.weekend ? 0.18 : 0;
  const month       = (i.month === "Nov" || i.month === "May") ? 0.45
                    : (i.month === "Dec" || i.month === "Mar") ? 0.30 : 0;
  const special     = -i.specialDay * 0.35;

  const logits = pv + productDur + bounce + exit + visitor + weekend + month + special - 1.10;
  const lrProb  = 1 / (1 + Math.exp(-logits));
  const knnProb = 1 / (1 + Math.exp(-(logits * 0.88 - 0.18)));

  return {
    logistic: { probability: clamp(lrProb,  0.01, 0.99) },
    knn:      { probability: clamp(knnProb, 0.01, 0.99) },
    contributions: [
      { feature: "PageValues",              value: pv,          raw: i.pageValues },
      { feature: "ProductRelated_Duration", value: productDur,  raw: i.productRelatedDuration },
      { feature: "BounceRates",             value: bounce,      raw: i.bounceRates },
      { feature: "ExitRates",               value: exit,        raw: i.exitRates },
      { feature: "VisitorType",             value: visitor,     raw: i.visitorType },
      { feature: "Month",                   value: month,       raw: i.month },
      { feature: "Weekend",                 value: weekend,     raw: i.weekend ? "Yes" : "No" },
      { feature: "SpecialDay",              value: special,     raw: i.specialDay },
    ].sort((a, b) => Math.abs(b.value) - Math.abs(a.value)),
  };
}
