export default function BulkStat({ label, value, sub, accent }) {
  return (
    <div className={`p-4 rounded-xl bg-${accent}-50 border border-${accent}-100`}>
      <p className={`text-xs font-medium text-${accent}-700`}>{label}</p>
      <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">{value}</p>
      {sub && <p className="text-xs text-slate-500">{sub}</p>}
    </div>
  );
}
