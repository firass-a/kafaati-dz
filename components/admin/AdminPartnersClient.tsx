"use client";

import { partners, users, formations, statusLabels } from "@/lib/data";
import { useAppStore } from "@/lib/store/AppProvider";
import type { UserRole } from "@/lib/data";

const partnerUserMap: Record<string, UserRole[]> = {
  anem: ["job_seeker"],
  startups: ["project_holder"],
  cerist: ["project_holder"],
  incubateurs: ["project_holder"],
  mes: ["job_seeker"],
};

export default function AdminPartnersClient() {
  const { state } = useAppStore();
  const { simulations, journey } = state;

  return (
    <div className="space-y-6">
      {partners.map((p) => {
        const roles = partnerUserMap[p.id] ?? [];
        const relevantUsers = users.filter((u) => roles.includes(u.role));
        const staticSims = relevantUsers.flatMap((u) =>
          u.enrollments
            .filter((e) => e.status === "simulation" || e.status === "pre_inscription")
            .map((e) => ({
              user: u.name,
              status: e.status,
              title: formations.find((f) => f.id === e.formationId)?.title ?? e.formationId,
              live: false,
            }))
        );

        const liveSims = simulations
          .filter((s) => roles.includes(s.userRole))
          .map((s) => ({
            user: s.userName,
            status: s.status,
            title: s.itemTitle,
            live: true,
            date: s.createdAt,
          }));

        const anemBronze =
          p.id === "anem" && journey.bronzeValidated
            ? [
                {
                  user: "Lina Meziane (parcours)",
                  status: "termine" as const,
                  title: `Badge Bronze — ${journey.competenceId ?? "compétence"}`,
                  live: true,
                },
              ]
            : [];

        const allSims = [...liveSims, ...anemBronze, ...staticSims];

        return (
          <div key={p.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ backgroundColor: p.color + "20" }}
                >
                  {p.logo}
                </div>
                <div>
                  <h2 className="font-black text-gray-900">{p.shortName}</h2>
                  <p className="text-xs text-gray-500">{p.role}</p>
                </div>
              </div>
              <div className="text-xs text-gray-400 max-w-sm text-right hidden md:block">{p.description}</div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-100">
              {p.stats.map((s) => (
                <div key={s.label} className="bg-white p-4 text-center">
                  <div className="text-xl font-black text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            {allSims.length > 0 && (
              <div className="p-5">
                <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  Simulations / Pré-inscriptions
                  {liveSims.length > 0 && (
                    <span className="text-xs font-normal text-[#047857]">({liveSims.length} en direct)</span>
                  )}
                </h3>
                <div className="space-y-2">
                  {allSims.map((s, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm border border-gray-100 rounded-lg px-3 py-2">
                      <div className="w-7 h-7 rounded-full bg-[#047857] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {s.user[0]}
                      </div>
                      <span className="font-medium text-gray-700">{s.user}</span>
                      <span className="text-gray-400 text-xs">→</span>
                      <span className="text-gray-500 text-xs truncate">{s.title}</span>
                      {s.live && (
                        <span className="text-xs text-[#047857] bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">Live</span>
                      )}
                      <span className={`ml-auto shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${
                        s.status === "simulation" ? "bg-yellow-100 text-yellow-700" :
                        s.status === "termine" ? "bg-green-100 text-green-700" :
                        "bg-orange-100 text-orange-700"
                      }`}>
                        {statusLabels[s.status as keyof typeof statusLabels] ?? s.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
