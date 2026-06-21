"use client";

import Link from "next/link";
import { useAppStore } from "@/lib/store/AppProvider";
import type { EmployeeEnrollmentStatus } from "@/lib/store/types";
import EnterpriseAddEmployeeForm from "@/components/entreprise/EnterpriseAddEmployeeForm";
import EnterprisePanel from "@/components/entreprise/EnterprisePanel";

const statusLabels: Record<EmployeeEnrollmentStatus, string> = {
  programme: "Programmé",
  inscrit: "Inscrit",
  en_cours: "En cours",
  termine: "Terminé",
};

const statusStyles: Record<EmployeeEnrollmentStatus, string> = {
  programme: "bg-gray-100 text-gray-600",
  inscrit: "bg-amber-50 text-amber-800",
  en_cours: "bg-emerald-50 text-emerald-800",
  termine: "bg-gray-100 text-gray-600",
};

export default function EnterpriseSalariesTable() {
  const { employees } = useAppStore().state.enterprise;

  return (
    <div className="space-y-4">
      <EnterprisePanel className="p-4">
        <EnterpriseAddEmployeeForm />
      </EnterprisePanel>

      {employees.length === 0 ? (
        <EnterprisePanel className="p-10 text-center text-sm text-gray-500">
          Aucun salarié inscrit. Ajoutez un collaborateur ci-dessus.
        </EnterprisePanel>
      ) : (
        <EnterprisePanel className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/80 text-left text-xs font-medium text-gray-500">
                  <th className="px-4 py-3 font-medium">Matricule</th>
                  <th className="px-4 py-3 font-medium">Salarié</th>
                  <th className="px-4 py-3 font-medium hidden md:table-cell">Poste</th>
                  <th className="px-4 py-3 font-medium">Formation</th>
                  <th className="px-4 py-3 font-medium hidden sm:table-cell">Session</th>
                  <th className="px-4 py-3 font-medium">Statut</th>
                  <th className="px-4 py-3 font-medium w-24">Progression</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {employees.map((e) => (
                  <tr key={e.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-mono text-xs text-gray-500">{e.matricule}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{e.prenom} {e.nom}</td>
                    <td className="px-4 py-3 hidden md:table-cell text-gray-600">{e.poste}</td>
                    <td className="px-4 py-3">
                      <Link href={`/dashboard/formations/${e.formationId}`} className="text-[#047857] hover:underline">
                        {e.formationTitle}
                      </Link>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell text-gray-500 text-xs">{e.session}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded ${statusStyles[e.status]}`}>
                        {statusLabels[e.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden min-w-[40px]">
                          <div className="h-full bg-[#047857] rounded-full" style={{ width: `${e.progress}%` }} />
                        </div>
                        <span className="text-xs text-gray-400 tabular-nums">{e.progress}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </EnterprisePanel>
      )}
    </div>
  );
}
