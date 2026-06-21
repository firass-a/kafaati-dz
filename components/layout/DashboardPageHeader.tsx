export default function DashboardPageHeader({
  eyebrow,
  title,
  description,
  badges,
  maxWidth = "max-w-6xl",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  badges?: React.ReactNode;
  maxWidth?: string;
}) {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-[#022c22] text-white shrink-0">
      <div className="h-1 bg-[#047857]" />
      <div className={`${maxWidth} mx-auto px-6 py-6`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
              {eyebrow}
            </p>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">{title}</h1>
            {description && (
              <p className="text-gray-300 text-sm mt-2 max-w-xl leading-relaxed">{description}</p>
            )}
          </div>
          {badges && <div className="flex flex-wrap items-center gap-2">{badges}</div>}
        </div>
      </div>
    </div>
  );
}

export function DashboardStatusBadge({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "green" | "premium";
}) {
  const styles = {
    default: "bg-white/10 text-gray-200 border-white/20",
    green: "bg-[#047857]/30 text-emerald-100 border-[#047857]/40",
    premium: "bg-emerald-400/20 text-emerald-200 border-emerald-400/30",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${styles[variant]}`}>
      {children}
    </span>
  );
}
