import { Suspense } from "react";
import FormationsCatalog from "@/components/formations/FormationsCatalog";

export default function DashboardFormationsPage() {
  return (
    <Suspense fallback={<div className="p-6 text-gray-400 text-sm">Chargement…</div>}>
      <FormationsCatalog basePath="/dashboard/formations" defaultCategory="chercheur_emploi" />
    </Suspense>
  );
}
