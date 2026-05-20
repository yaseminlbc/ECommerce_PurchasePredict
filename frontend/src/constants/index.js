export const MONTHS = ["Feb", "Mar", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const VISITOR_TYPES = [
  { value: "Returning_Visitor", label: "Returning" },
  { value: "New_Visitor", label: "New" },
  { value: "Other", label: "Other" },
];

// Numbers grounded in the Project Report (Yasemin Leblebici, LEEN362)
export const MODEL_METRICS = {
  logistic: {
    name: "Logistic Regression",
    short: "LR",
    accuracy: 88.5,
    precision: 73.4,
    recall: 35.8,
    f1: 48.2,
    accent: "indigo",
    confusion: { tn: 2018, fp: 37, fn: 264, tp: 147 },
    notes: "L2 regularization · C=1.0 · lbfgs · max_iter=1000",
  },
  knn: {
    name: "K-Nearest Neighbors",
    short: "KNN",
    accuracy: 86.7,
    precision: 60.2,
    recall: 38.9,
    f1: 47.2,
    accent: "violet",
    confusion: { tn: 1949, fp: 106, fn: 251, tp: 160 },
    notes: "k=5 · Euclidean (minkowski p=2) · uniform weights",
  },
};

export const CLASS_DISTRIBUTION = [
  { name: "No Purchase", value: 10422, pct: 84.5 },
  { name: "Purchase",    value:  1908, pct: 15.5 },
];

export const FEATURE_HINTS = {
  PageValues: "Avg. value of pages visited (Google Analytics). Strongest predictor.",
  ProductRelated_Duration: "Seconds spent on product pages this session.",
  BounceRates: "Fraction of sessions starting & ending on the same page.",
  ExitRates: "Fraction of pageviews that ended the session.",
  VisitorType: "Whether the user has visited before.",
  Month: "Calendar month of the session (proxy for seasonality).",
  Weekend: "Whether the session happened on a weekend.",
  SpecialDay: "Closeness to a major shopping event (0–1).",
};

export const PRESETS = {
  casual: {
    administrative: 2, administrativeDuration: 80,
    informational: 0, informationalDuration: 0,
    productRelated: 18, productRelatedDuration: 620,
    bounceRates: 0.025, exitRates: 0.045,
    pageValues: 6, visitorType: "Returning_Visitor",
    weekend: false, month: "Nov", specialDay: 0,
  },
  highIntent: {
    administrative: 4, administrativeDuration: 220,
    informational: 1, informationalDuration: 40,
    productRelated: 65, productRelatedDuration: 2400,
    bounceRates: 0.005, exitRates: 0.015,
    pageValues: 38, visitorType: "Returning_Visitor",
    weekend: true, month: "Nov", specialDay: 0,
  },
};

export const BULK_SAMPLE = [
  { id: "s_4821", pv: 38.0, br: 0.008, pr: 64, dur: 2400, mo: "Nov", visitor: "Returning_Visitor", weekend: true,  prob: 0.94 },
  { id: "s_4822", pv:  0.0, br: 0.180, pr:  1, dur:   12, mo: "Feb", visitor: "Returning_Visitor", weekend: false, prob: 0.02 },
  { id: "s_4823", pv: 14.2, br: 0.025, pr: 22, dur:  840, mo: "May", visitor: "New_Visitor",       weekend: true,  prob: 0.71 },
  { id: "s_4824", pv:  2.1, br: 0.080, pr:  6, dur:  160, mo: "Aug", visitor: "Returning_Visitor", weekend: false, prob: 0.18 },
  { id: "s_4825", pv: 22.5, br: 0.012, pr: 41, dur: 1520, mo: "Nov", visitor: "Returning_Visitor", weekend: false, prob: 0.83 },
  { id: "s_4826", pv:  0.0, br: 0.050, pr:  9, dur:  240, mo: "Jul", visitor: "New_Visitor",       weekend: true,  prob: 0.12 },
  { id: "s_4827", pv: 31.7, br: 0.005, pr: 78, dur: 3100, mo: "Dec", visitor: "Returning_Visitor", weekend: true,  prob: 0.97 },
  { id: "s_4828", pv:  5.4, br: 0.045, pr: 14, dur:  480, mo: "Oct", visitor: "Other",             weekend: false, prob: 0.34 },
];
