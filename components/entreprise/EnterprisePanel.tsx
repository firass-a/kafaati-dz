import DashboardPanel from "@/components/layout/DashboardPanel";

export default function EnterprisePanel({
  children,
  className = "",
  accent = "default",
}: {
  children: React.ReactNode;
  className?: string;
  accent?: "default" | "emerald" | "amber" | "blue" | "slate";
}) {
  return (
    <DashboardPanel accent={accent} className={className}>
      {children}
    </DashboardPanel>
  );
}
