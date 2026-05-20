export default function Pill({ children, color = "slate" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-${color}-50 text-${color}-700 border border-${color}-200`}
    >
      {children}
    </span>
  );
}
