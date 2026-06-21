"use client";

import { useAppStore } from "@/lib/store/AppProvider";
import { currentUser } from "@/lib/data";
import DashboardPageHeader, { DashboardStatusBadge } from "@/components/layout/DashboardPageHeader";
import ParcoursSession from "@/components/chercheur-emploi/ParcoursSession";

export default function DashboardChercheurEmploiPage() {
  const { state } = useAppStore();
  const j = state.journey;
  const firstName = currentUser.name.split(" ")[0];

  const stepLabel = !j.bronzeValidated
    ? "Étape 1 · Badge Bronze"
    : !j.subscriptionActive
      ? "Étape 2 · Passeport digital"
      : "Étape 3 · Badges Argent & Or";

  return (
    <div className="min-h-full">
      <DashboardPageHeader
        eyebrow="Chercheur d'emploi"
        title="Mon parcours"
        description={`Bonjour ${firstName} — certifiez votre CV, débloquez votre passeport digital, puis visez les badges partenaires Sonatrach, Sonelgaz et Cevital.`}
        maxWidth="max-w-3xl"
        badges={<DashboardStatusBadge variant="green">{stepLabel}</DashboardStatusBadge>}
      />
      <ParcoursSession showHeader={false} />
    </div>
  );
}
