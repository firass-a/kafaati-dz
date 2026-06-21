"use client";

import { useAppStore } from "@/lib/store/AppProvider";
import DashboardPanel from "@/components/layout/DashboardPanel";
import { Calendar, MapPin, Monitor, Building2 } from "lucide-react";
import type { ConsultantScheduledSession } from "@/lib/store/types";

const statusLabels: Record<ConsultantScheduledSession["status"], string> = {
  programme: "Programmée",
  en_cours: "En cours",
  termine: "Terminée",
};

const statusStyles: Record<ConsultantScheduledSession["status"], string> = {
  programme: "bg-blue-50 text-blue-800 border-blue-100",
  en_cours: "bg-emerald-50 text-emerald-800 border-emerald-100",
  termine: "bg-gray-100 text-gray-600 border-gray-200",
};

const modeLabels = {
  presentiel: "Présentiel",
  distanciel: "Distanciel",
  hybride: "Hybride",
};

export default function ConsultantSessionsView() {
  const { scheduledSessions } = useAppStore().state.consultant;
  const upcoming = scheduledSessions.filter((s) => s.status !== "termine");
  const past = scheduledSessions.filter((s) => s.status === "termine");

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">À venir & en cours</h2>
        <div className="space-y-3">
          {upcoming.length === 0 ? (
            <DashboardPanel className="p-8 text-center text-sm text-gray-400">Aucune session programmée.</DashboardPanel>
          ) : (
            upcoming.map((s) => <SessionCard key={s.id} session={s} />)
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">Sessions terminées</h2>
          <div className="space-y-3">
            {past.map((s) => <SessionCard key={s.id} session={s} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function SessionCard({ session: s }: { session: ConsultantScheduledSession }) {
  return (
    <DashboardPanel accent={s.status === "en_cours" ? "emerald" : "default"} className="p-4">
      <div className="flex flex-wrap gap-4 items-start justify-between">
        <div className="flex gap-4 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
            <Calendar size={18} className="text-[#047857]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${statusStyles[s.status]}`}>
                {statusLabels[s.status]}
              </span>
              <span className="text-xs text-gray-400">{modeLabels[s.mode]}</span>
            </div>
            <h3 className="font-bold text-gray-900">{s.title}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{s.groupName}</p>
            {s.enterpriseName && (
              <p className="text-xs text-[#047857] font-medium mt-1 flex items-center gap-1">
                <Building2 size={12} /> {s.enterpriseName}
              </p>
            )}
          </div>
        </div>
        <div className="text-sm text-gray-600 space-y-1 shrink-0">
          <p className="font-semibold text-gray-900">
            {new Date(s.date).toLocaleDateString("fr-DZ", { weekday: "short", day: "numeric", month: "long" })} · {s.time}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            <MapPin size={13} /> {s.lieu}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            <Monitor size={13} /> {s.participants} participant{s.participants !== 1 ? "s" : ""}
          </p>
        </div>
      </div>
    </DashboardPanel>
  );
}
