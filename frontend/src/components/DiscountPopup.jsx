import { X, Gift, ArrowRight } from "lucide-react";

export default function DiscountPopup({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all duration-300">
        <div className="p-5 bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <Gift className="w-7 h-7 mb-2" />
          <h4 className="text-lg font-bold leading-tight">Don't go just yet!</h4>
          <p className="text-sm text-pink-50/90 mt-1">
            Here's <span className="font-bold">15% off</span> your cart, just for you.
          </p>
        </div>
        <div className="p-4">
          <p className="text-[11px] text-slate-500 mb-3">
            Triggered because the model predicts a drop-off (P&lt;35%).
            This is the engineering application from §8 of the project report.
          </p>
          <button className="w-full bg-slate-900 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5">
            Claim 15% off <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
