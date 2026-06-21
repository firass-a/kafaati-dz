"use client";

import { useState } from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store/AppProvider";
import DashboardPanel from "@/components/layout/DashboardPanel";
import { Building2, Users, ChevronDown, ChevronUp } from "lucide-react";

export default function ConsultantGroupsView() {
  const { groups } = useAppStore().state.consultant;
  const [openId, setOpenId] = useState<string | null>(groups[0]?.id ?? null);

  return (
    <div className="space-y-4">
      {groups.map((g) => {
        const open = openId === g.id;
        return (
          <DashboardPanel key={g.id} accent={g.type === "enterprise" ? "emerald" : "blue"} className="overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenId(open ? null : g.id)}
              className="w-full p-5 text-left hover:bg-gray-50/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4 min-w-0">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${g.type === "enterprise" ? "bg-emerald-100" : "bg-blue-100"}`}>
                    {g.type === "enterprise" ? (
                      <Building2 size={18} className="text-[#047857]" />
                    ) : (
                      <Users size={18} className="text-blue-700" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                      {g.type === "enterprise" ? g.enterpriseName : "Groupe ouvert"}
                    </p>
                    <h3 className="font-black text-gray-900 mt-0.5">{g.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{g.formationTitle} · {g.session}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right hidden sm:block">
                    <div className="text-sm font-bold text-gray-900">{g.learnersCount} apprenants</div>
                    <div className="text-xs text-gray-500">Progression {g.progress}%</div>
                  </div>
                  {open ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
                </div>
              </div>
              <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#047857] rounded-full" style={{ width: `${g.progress}%` }} />
              </div>
            </button>

            {open && (
              <div className="border-t border-gray-100">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50/80 text-left text-xs font-medium text-gray-500">
                        <th className="px-5 py-2.5">Apprenant</th>
                        <th className="px-5 py-2.5 hidden md:table-cell">Email</th>
                        <th className="px-5 py-2.5 hidden sm:table-cell">Poste</th>
                        <th className="px-5 py-2.5">Progression</th>
                        <th className="px-5 py-2.5">Dernière note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {g.learners.map((l) => (
                        <tr key={l.id} className="hover:bg-gray-50/50">
                          <td className="px-5 py-3 font-medium text-gray-900">{l.prenom} {l.nom}</td>
                          <td className="px-5 py-3 hidden md:table-cell text-gray-500">{l.email}</td>
                          <td className="px-5 py-3 hidden sm:table-cell text-gray-500">{l.poste ?? "—"}</td>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2 max-w-[120px]">
                              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-[#047857] rounded-full" style={{ width: `${l.progress}%` }} />
                              </div>
                              <span className="text-xs text-gray-400 tabular-nums">{l.progress}%</span>
                            </div>
                          </td>
                          <td className="px-5 py-3 text-gray-600">{l.lastScore != null ? `${l.lastScore}/20` : "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-5 py-3 bg-gray-50/50 border-t border-gray-100 flex gap-3 text-xs">
                  <Link href="/dashboard/consultant/sessions" className="text-[#047857] font-semibold hover:underline">
                    Voir les sessions →
                  </Link>
                  <Link href="/dashboard/consultant/evaluations" className="text-[#047857] font-semibold hover:underline">
                    Fiches d&apos;évaluation →
                  </Link>
                </div>
              </div>
            )}
          </DashboardPanel>
        );
      })}
    </div>
  );
}
