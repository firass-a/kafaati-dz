import Link from "next/link";
import { CheckCircle, Circle, Clock, Layers, Target } from "lucide-react";
import { prototypePlanMeta, prototypePlanPhases, computePrototypeProgress } from "@/lib/prototypePlan";
import type { PrototypeItemStatus } from "@/lib/prototypePlan";

const statusConfig: Record<PrototypeItemStatus, { label: string; icon: typeof CheckCircle; className: string; dot: string }> = {
  done: {
    label: "Réalisé",
    icon: CheckCircle,
    className: "bg-emerald-50 text-emerald-800 border-emerald-200",
    dot: "bg-[#047857]",
  },
  partial: {
    label: "Partiel",
    icon: Clock,
    className: "bg-amber-50 text-amber-800 border-amber-200",
    dot: "bg-amber-500",
  },
  planned: {
    label: "Prévu",
    icon: Circle,
    className: "bg-gray-100 text-gray-500 border-gray-200",
    dot: "bg-gray-300",
  },
};

export default function AdminPrototypePlan() {
  const progress = computePrototypeProgress();

  return (
    <div className="mb-8">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-[#022c22] rounded-xl overflow-hidden text-white shadow-sm">
        <div className="h-1 bg-[#047857]" />
        <div className="p-6 lg:p-8">
          <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
            <div>
              <p className="text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-1">
                Cahier des charges · Prototype v{prototypePlanMeta.version}
              </p>
              <h2 className="text-xl lg:text-2xl font-black">{prototypePlanMeta.projectName}</h2>
              <p className="text-gray-300 text-sm mt-2 max-w-2xl leading-relaxed">{prototypePlanMeta.objective}</p>
            </div>
            <div className="flex gap-4 flex-wrap">
              <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-center min-w-[100px]">
                <div className="text-3xl font-black text-emerald-400">{progress.score}%</div>
                <div className="text-xs text-gray-400 mt-1">Avancement</div>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-center min-w-[80px]">
                <div className="text-2xl font-black">{progress.done}</div>
                <div className="text-xs text-emerald-300 mt-1">Réalisés</div>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-center min-w-[80px]">
                <div className="text-2xl font-black text-amber-300">{progress.partial}</div>
                <div className="text-xs text-gray-400 mt-1">Partiels</div>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-center min-w-[80px]">
                <div className="text-2xl font-black text-gray-400">{progress.planned}</div>
                <div className="text-xs text-gray-400 mt-1">Prévus</div>
              </div>
            </div>
          </div>

          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-[#047857] rounded-full transition-all" style={{ width: `${progress.score}%` }} />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {progress.done} réalisés · {progress.partial} partiels · {progress.planned} restants sur {progress.total} modules — {prototypePlanMeta.date}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 gap-5">
        {prototypePlanPhases.map((phase) => {
          const phaseDone = phase.modules.filter((m) => m.status === "done").length;
          const phaseTotal = phase.modules.length;
          return (
            <div key={phase.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/80">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Layers size={18} className="text-[#047857]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900">{phase.title}</h3>
                    <p className="text-xs text-gray-500">{phase.description}</p>
                  </div>
                  <span className="text-xs font-bold text-[#047857] shrink-0">
                    {phaseDone}/{phaseTotal}
                  </span>
                </div>
              </div>
              <ul className="divide-y divide-gray-50">
                {phase.modules.map((mod) => {
                  const cfg = statusConfig[mod.status];
                  const Icon = cfg.icon;
                  const inner = (
                    <>
                      <Icon size={16} className={`shrink-0 mt-0.5 ${mod.status === "done" ? "text-[#047857]" : mod.status === "partial" ? "text-amber-600" : "text-gray-300"}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-gray-900 text-sm">{mod.name}</span>
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${cfg.className}`}>
                            {cfg.label}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 mt-0.5">{mod.specRef}</p>
                        {mod.note && <p className="text-xs text-gray-500 mt-1 italic">{mod.note}</p>}
                      </div>
                    </>
                  );
                  return (
                    <li key={mod.id}>
                      {mod.route ? (
                        <Link href={mod.route} className="flex gap-3 px-5 py-3 hover:bg-emerald-50/50 transition-colors">
                          {inner}
                          <Target size={14} className="text-gray-300 shrink-0 mt-1" />
                        </Link>
                      ) : (
                        <div className="flex gap-3 px-5 py-3">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500 px-1">
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#047857]" /> Réalisé — livré dans le prototype</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> Partiel — UI ou simulation, pas complet</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-300" /> Prévu — cahier des charges, hors v1.0</span>
      </div>
    </div>
  );
}
