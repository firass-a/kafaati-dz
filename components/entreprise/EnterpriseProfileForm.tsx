"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import { useAppStore } from "@/lib/store/AppProvider";
import EnterprisePanel from "@/components/entreprise/EnterprisePanel";

export default function EnterpriseProfileForm() {
  const { state, updateEnterpriseProfile, submitEnterpriseProfile } = useAppStore();
  const ent = state.enterprise;
  const p = ent.profile;

  const fields = [
    { key: "raisonSociale" as const, label: "Raison sociale", placeholder: "Nom de l'entreprise" },
    { key: "nif" as const, label: "NIF", placeholder: "Numéro d'identification fiscale" },
    { key: "effectif" as const, label: "Effectif", placeholder: "Nombre de salariés" },
    { key: "secteur" as const, label: "Secteur", placeholder: "Ex : Énergie, BTP…" },
    { key: "contactName" as const, label: "Contact", placeholder: "Prénom et nom" },
    { key: "telephone" as const, label: "Téléphone", placeholder: "+213…" },
    { key: "email" as const, label: "Email", placeholder: "contact@entreprise.dz" },
  ];

  return (
    <div className="space-y-4 max-w-lg">
      {!ent.subscriptionActive && (
        <EnterprisePanel accent="emerald" className="p-4 text-sm text-gray-600">
          <p className="text-xs font-bold uppercase tracking-widest text-[#047857] mb-2">Parcours entreprise</p>
          <p className="font-bold text-gray-900 mb-2">Étapes suivantes</p>
          <ol className="list-decimal list-inside space-y-1 text-gray-600">
            <li>Compléter le profil</li>
            <li><Link href="/dashboard/entreprise/abonnement" className="text-[#047857] hover:underline">Souscrire à l&apos;abonnement</Link></li>
            <li><Link href="/dashboard/entreprise/premium" className="text-[#047857] hover:underline">Activer Premium</Link></li>
          </ol>
        </EnterprisePanel>
      )}

      <EnterprisePanel className="p-5 space-y-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block text-xs font-medium text-gray-500 mb-1">{f.label}</label>
            <input
              type="text"
              value={p[f.key]}
              onChange={(e) => updateEnterpriseProfile({ [f.key]: e.target.value })}
              placeholder={f.placeholder}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]/20 focus:border-[#047857]"
            />
          </div>
        ))}
        <Button className="w-full" onClick={submitEnterpriseProfile}>Enregistrer</Button>
      </EnterprisePanel>
    </div>
  );
}
