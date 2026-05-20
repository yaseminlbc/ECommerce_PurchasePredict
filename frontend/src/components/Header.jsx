import { ShoppingCart, Radio, BarChart3, FileSpreadsheet } from "lucide-react";

const TABS = [
  { id: "live",  label: "Live Monitor",      icon: Radio           },
  { id: "perf",  label: "Model Performance", icon: BarChart3       },
  { id: "bulk",  label: "Bulk Analysis",     icon: FileSpreadsheet },
];

export default function Header({ tab, setTab }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-6 pt-5 pb-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-200">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900 tracking-tight">
                PurchasePredict
              </h1>
              <p className="text-xs text-slate-500 -mt-0.5">
                Online Shoppers Intention Engine · LEEN362 Project
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-700">Models Active</span>
            </div>
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs text-slate-400">Dataset</span>
              <span className="text-xs font-medium text-slate-700">12,330 sessions · 18 features</span>
            </div>
          </div>
        </div>

        <nav className="mt-5 flex gap-1">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-colors flex items-center gap-2 ${
                  active
                    ? "border-indigo-600 text-indigo-700 bg-indigo-50/60"
                    : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
