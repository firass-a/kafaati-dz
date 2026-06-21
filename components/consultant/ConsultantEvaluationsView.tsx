"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store/AppProvider";
import DashboardPanel from "@/components/layout/DashboardPanel";
import Button from "@/components/ui/Button";
import type { ConsultantEvaluationSheet, EvaluationSheetStatus } from "@/lib/store/types";
import { FileText, Send, CheckCircle, Clock, Building2 } from "lucide-react";

const statusConfig: Record<EvaluationSheetStatus, { label: string; className: string; icon: typeof FileText }> = {
  brouillon: { label: "Brouillon", className: "bg-gray-100 text-gray-600 border-gray-200", icon: FileText },
  envoyee: { label: "Envoyée", className: "bg-blue-50 text-blue-800 border-blue-100", icon: Send },
  recue: { label: "Reçue par l'entreprise", className: "bg-amber-50 text-amber-800 border-amber-100", icon: Clock },
  completee: { label: "Complétée", className: "bg-emerald-50 text-emerald-800 border-emerald-100", icon: CheckCircle },
};

const typeLabels = { chaud: "À chaud", froid: "À froid" };

export default function ConsultantEvaluationsView() {
  const { evaluationSheets } = useAppStore().state.consultant;
  const { sendEvaluationSheet } = useAppStore();
  const [filter, setFilter] = useState<"all" | EvaluationSheetStatus>("all");

  const filtered = filter === "all" ? evaluationSheets : evaluationSheets.filter((e) => e.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["all", "brouillon", "envoyee", "recue", "completee"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filter === f ? "bg-[#047857] text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-emerald-50"
            }`}
          >
            {f === "all" ? "Toutes" : statusConfig[f].label}
          </button>
        ))}
      </div>

      {filtered.map((sheet) => (
        <EvaluationCard key={sheet.id} sheet={sheet} onSend={() => sendEvaluationSheet(sheet.id)} />
      ))}
    </div>
  );
}

function EvaluationCard({ sheet, onSend }: { sheet: ConsultantEvaluationSheet; onSend: () => void }) {
  const cfg = statusConfig[sheet.status];
  const Icon = cfg.icon;
  const completionPct = sheet.candidatesCount > 0
    ? Math.round((sheet.completedCount / sheet.candidatesCount) * 100)
    : 0;

  return (
    <DashboardPanel accent={sheet.type === "chaud" ? "amber" : "blue"} className="overflow-hidden">
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex gap-4 min-w-0">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${sheet.type === "chaud" ? "bg-amber-100" : "bg-blue-100"}`}>
              <Icon size={18} className={sheet.type === "chaud" ? "text-amber-800" : "text-blue-800"} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs font-mono text-gray-400">{sheet.ref}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${cfg.className}`}>{cfg.label}</span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">
                  Évaluation {typeLabels[sheet.type]}
                </span>
              </div>
              <h3 className="font-bold text-gray-900">{sheet.title}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{sheet.formationTitle} · {sheet.groupName}</p>
              <p className="text-xs text-[#047857] font-medium mt-1 flex items-center gap-1">
                <Building2 size={12} /> {sheet.enterpriseName} — {sheet.enterpriseContact}
              </p>
            </div>
          </div>
          <div className="text-right text-sm shrink-0">
            <p className="text-xs text-gray-400">Échéance</p>
            <p className="font-semibold text-gray-900">{new Date(sheet.dueDate).toLocaleDateString("fr-DZ")}</p>
            {sheet.sentAt && (
              <p className="text-xs text-gray-400 mt-1">
                Envoyée le {new Date(sheet.sentAt).toLocaleDateString("fr-DZ")}
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[160px]">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Réponses entreprise</span>
              <span>{sheet.completedCount}/{sheet.candidatesCount} ({completionPct}%)</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#047857] rounded-full" style={{ width: `${completionPct}%` }} />
            </div>
          </div>
          {sheet.status === "brouillon" && (
            <Button size="sm" onClick={onSend}>
              <Send size={14} /> Envoyer à l&apos;entreprise
            </Button>
          )}
          {sheet.status === "envoyee" && (
            <Button size="sm" variant="outline" disabled>
              En attente de retour
            </Button>
          )}
          {sheet.status === "completee" && (
            <Button size="sm" variant="outline">Télécharger PDF</Button>
          )}
        </div>
      </div>
    </DashboardPanel>
  );
}
