"use client";

import { useState } from "react";
import { formations } from "@/lib/data";
import { useAppStore } from "@/lib/store/AppProvider";
import type { EmployeeEnrollmentStatus } from "@/lib/store/types";
import Button from "@/components/ui/Button";
import { Plus } from "lucide-react";

const enterpriseFormations = formations.filter((f) => f.category === "entreprise" || f.category === "cadre");

export default function EnterpriseAddEmployeeForm() {
  const { addEnterpriseEmployee } = useAppStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    prenom: "",
    nom: "",
    poste: "",
    direction: "",
    formationId: enterpriseFormations[0]?.id ?? "f1",
    session: "",
    status: "programme" as EmployeeEnrollmentStatus,
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const formation = enterpriseFormations.find((f) => f.id === form.formationId);
    if (!formation || !form.prenom.trim() || !form.nom.trim()) return;
    addEnterpriseEmployee({
      prenom: form.prenom.trim(),
      nom: form.nom.trim(),
      poste: form.poste.trim() || "Salarié",
      direction: form.direction.trim() || "—",
      formationId: formation.id,
      formationTitle: formation.title,
      session: form.session.trim() || "À planifier",
      status: form.status,
      progress: form.status === "termine" ? 100 : form.status === "en_cours" ? 10 : 0,
    });
    setForm({
      prenom: "",
      nom: "",
      poste: "",
      direction: "",
      formationId: enterpriseFormations[0]?.id ?? "f1",
      session: "",
      status: "programme",
    });
    setOpen(false);
  };

  if (!open) {
    return (
      <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Plus size={15} /> Ajouter un salarié
      </Button>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <p className="text-sm font-medium text-gray-900">Nouveau salarié</p>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-500 block mb-1">Prénom *</label>
          <input required value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })}
            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300" />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Nom *</label>
          <input required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })}
            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300" />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Poste</label>
          <input value={form.poste} onChange={(e) => setForm({ ...form, poste: e.target.value })}
            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300" />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Direction</label>
          <input value={form.direction} onChange={(e) => setForm({ ...form, direction: e.target.value })}
            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs text-gray-500 block mb-1">Formation</label>
          <select value={form.formationId} onChange={(e) => setForm({ ...form, formationId: e.target.value })}
            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300">
            {enterpriseFormations.map((f) => (
              <option key={f.id} value={f.id}>{f.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Session</label>
          <input value={form.session} onChange={(e) => setForm({ ...form, session: e.target.value })}
            placeholder="Ex : Septembre 2025"
            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300" />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Statut</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as EmployeeEnrollmentStatus })}
            className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300">
            <option value="programme">Programmé</option>
            <option value="inscrit">Inscrit</option>
            <option value="en_cours">En cours</option>
            <option value="termine">Terminé</option>
          </select>
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="submit" size="sm">Enregistrer</Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>Annuler</Button>
      </div>
    </form>
  );
}
