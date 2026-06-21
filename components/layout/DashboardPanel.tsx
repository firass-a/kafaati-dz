const accentStyles = {
  default: "border-gray-200 bg-white",
  emerald: "border-emerald-200 bg-white",
  amber: "border-amber-200 bg-white",
  blue: "border-blue-200 bg-white",
  slate: "border-slate-200 bg-white",
} as const;

export default function DashboardPanel({
  children,
  className = "",
  accent = "default",
}: {
  children: React.ReactNode;
  className?: string;
  accent?: keyof typeof accentStyles;
}) {
  return (
    <div className={`rounded-xl border shadow-sm ${accentStyles[accent]} ${className}`}>
      {children}
    </div>
  );
}

export function DashboardPanelHeader({
  step,
  title,
  description,
  accent = "emerald",
}: {
  step?: string;
  title: string;
  description?: string;
  accent?: "emerald" | "amber" | "blue" | "slate";
}) {
  const bg = {
    emerald: "bg-emerald-50 border-emerald-100",
    amber: "bg-amber-50 border-amber-100",
    blue: "bg-blue-50 border-blue-100",
    slate: "bg-slate-50 border-slate-100",
  };
  const label = {
    emerald: "text-[#047857]",
    amber: "text-amber-800",
    blue: "text-blue-800",
    slate: "text-slate-700",
  };
  return (
    <div className={`px-5 py-4 border-b ${bg[accent]}`}>
      {step && (
        <p className={`text-xs font-bold uppercase tracking-widest ${label[accent]}`}>{step}</p>
      )}
      <h2 className="text-lg font-black text-gray-900 mt-0.5">{title}</h2>
      {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
    </div>
  );
}
