"use client";

import { useAppStore } from "@/lib/store/AppProvider";
import { Calendar } from "lucide-react";
import EnterprisePanel from "@/components/entreprise/EnterprisePanel";

const sessionStatusLabels = {
  programme: "Programmée",
  en_cours: "En cours",
  termine: "Terminée",
} as const;

export default function EnterpriseScheduledFormations() {
  const { scheduledFormations } = useAppStore().state.enterprise;

  if (scheduledFormations.length === 0) {
    return (
      <EnterprisePanel className="p-10 text-center text-sm text-gray-500">
        Aucune formation programmée.
      </EnterprisePanel>
    );
  }

  return (
    <div className="space-y-3">
      {scheduledFormations.map((sf) => (
        <EnterprisePanel key={sf.id} className="p-4 flex gap-4 items-start">
          <div className="w-9 h-9 rounded-md bg-gray-100 flex items-center justify-center shrink-0">
            <Calendar size={16} className="text-gray-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-gray-900">{sf.title}</div>
            <div className="text-sm text-gray-500 mt-0.5">{sf.session} · {sf.lieu}</div>
            <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
              <span>{sf.inscrits} inscrit(s)</span>
              <span className="font-medium text-gray-600">{sessionStatusLabels[sf.status]}</span>
            </div>
          </div>
        </EnterprisePanel>
      ))}
    </div>
  );
}
