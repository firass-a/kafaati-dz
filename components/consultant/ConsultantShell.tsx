"use client";

import { usePathname } from "next/navigation";
import { useAppStore } from "@/lib/store/AppProvider";
import { consultants } from "@/lib/data";
import DashboardPageHeader, { DashboardStatusBadge } from "@/components/layout/DashboardPageHeader";

const PAGE_META: Record<string, { title: string; description: string }> = {
  "/dashboard/consultant/groupes": {
    title: "Mes groupes",
    description: "Apprenants par groupe, entreprise ou session ouverte.",
  },
  "/dashboard/consultant/formations": {
    title: "Mes formations",
    description: "Formations que vous animez sur la plateforme KAFAATI.DZ.",
  },
  "/dashboard/consultant/sessions": {
    title: "Formations programmées",
    description: "Calendrier des sessions à venir et en cours.",
  },
  "/dashboard/consultant/evaluations": {
    title: "Fiches d'évaluation",
    description: "Fiches à chaud et à froid envoyées aux entreprises partenaires.",
  },
};

export default function ConsultantShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pathKey = pathname.split("#")[0];
  const meta = PAGE_META[pathKey] ?? { title: "Espace consultant", description: "" };
  const { consultantId, groups, scheduledSessions, evaluationSheets } = useAppStore().state.consultant;
  const consultant = consultants.find((c) => c.id === consultantId) ?? consultants[0];
  const upcomingSessions = scheduledSessions.filter((s) => s.status === "programme" || s.status === "en_cours").length;
  const pendingEvals = evaluationSheets.filter((e) => e.status === "brouillon" || e.status === "envoyee").length;

  return (
    <div className="min-h-full">
      <DashboardPageHeader
        eyebrow={`Consultant · ${consultant.name}`}
        title={meta.title}
        description={meta.description}
        badges={
          <>
            <DashboardStatusBadge variant="green">{groups.length} groupe{groups.length !== 1 ? "s" : ""}</DashboardStatusBadge>
            <DashboardStatusBadge variant="default">{upcomingSessions} session{upcomingSessions !== 1 ? "s" : ""}</DashboardStatusBadge>
            {pendingEvals > 0 && (
              <DashboardStatusBadge variant="premium">{pendingEvals} fiche{pendingEvals !== 1 ? "s" : ""} en cours</DashboardStatusBadge>
            )}
          </>
        }
      />
      <div className="max-w-6xl mx-auto px-6 py-6">{children}</div>
    </div>
  );
}
