import ConsultantShell from "@/components/consultant/ConsultantShell";

export default function ConsultantLayout({ children }: { children: React.ReactNode }) {
  return <ConsultantShell>{children}</ConsultantShell>;
}
