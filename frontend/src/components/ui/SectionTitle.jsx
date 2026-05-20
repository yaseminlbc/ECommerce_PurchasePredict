export default function SectionTitle({ icon: Icon, title, subtitle, accent = "indigo" }) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <div className={`p-2 rounded-xl bg-${accent}-50 text-${accent}-600 border border-${accent}-100`}>
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}
