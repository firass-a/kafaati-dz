"use client";

import { usePathname } from "next/navigation";
import { useAppStore } from "@/lib/store/AppProvider";
import DashboardPageHeader, { DashboardStatusBadge } from "@/components/layout/DashboardPageHeader";

const PAGE_META: Record<string, { title: string; description: string }> = {
  "/dashboard/entreprise/salaries": {
    title: "Salariés",
    description: "Collaborateurs inscrits et progression des formations.",
  },
  "/dashboard/entreprise/sessions": {
    title: "Formations programmées",
    description: "Sessions planifiées pour votre organisation.",
  },
  "/dashboard/entreprise/profil": {
    title: "Profil entreprise",
    description: "Informations légales et contact.",
  },
  "/dashboard/entreprise/abonnement": {
    title: "Abonnement Club RH",
    description: "35 000 DA HT / an — vidéothèque, packs RH, CVthèque certifiée.",
  },
  "/dashboard/entreprise/premium": {
    title: "Module Premium",
    description: "Évaluation des compétences et accompagnement expert CMSN.",
  },
  "/dashboard/entreprise/metier": {
    title: "Application Métier",
    description: "Diagnostic, formations, reporting et passeports digitaux.",
  },
  "/dashboard/entreprise/catalogue": {
    title: "Catalogue formations",
    description: "Formations disponibles pour vos équipes.",
  },
};

export default function EnterpriseShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pathKey = pathname.split("#")[0];
  const meta = PAGE_META[pathKey] ?? { title: "Espace entreprise", description: "" };
  const ent = useAppStore().state.enterprise;
  const isMetier = pathKey === "/dashboard/entreprise/metier";

  return (
    <div className="min-h-full">
      <DashboardPageHeader
        eyebrow={`Entreprise · ${ent.profile.raisonSociale || "Mon organisation"}`}
        title={meta.title}
        description={meta.description}
        badges={
          <>
            {ent.subscriptionActive && (
              <DashboardStatusBadge variant="green">Abonné Club RH</DashboardStatusBadge>
            )}
            {ent.premiumStatus === "active" && (
              <DashboardStatusBadge variant="premium">Premium actif</DashboardStatusBadge>
            )}
          </>
        }
      />
      {isMetier ? children : (
        <div className="max-w-6xl mx-auto px-6 py-6">{children}</div>
      )}
    </div>
  );
}
