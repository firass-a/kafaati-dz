"use client";

import { CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { useAppStore } from "@/lib/store/AppProvider";
import EnterprisePanel from "@/components/entreprise/EnterprisePanel";

const abonnementFeatures = [
  "Accès illimité au Club RH",
  "Vidéothèque de formation complète",
  "Packs RH téléchargeables",
  "Invitations aux événements CMSN",
  "Accès CVthèque certifiée",
  "Veille réglementaire mensuelle",
];

export default function EnterpriseAbonnementView() {
  const { state, subscribeEnterprise } = useAppStore();
  const ent = state.enterprise;

  return (
    <div className="max-w-lg space-y-4">
      <EnterprisePanel accent="emerald" className="p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-[#047857] mb-2">Club RH CMSN</p>
        <p className="text-2xl font-black text-gray-900">35 000 DA <span className="text-sm font-normal text-gray-500">HT / an</span></p>
        <ul className="mt-4 space-y-2">
          {abonnementFeatures.map((f) => (
            <li key={f} className="flex gap-2 text-sm text-gray-600">
              <CheckCircle size={15} className="text-[#047857] shrink-0 mt-0.5" />
              {f}
            </li>
          ))}
        </ul>
      </EnterprisePanel>

      {ent.subscriptionActive ? (
        <EnterprisePanel accent="emerald" className="p-4 text-sm text-gray-600">
          Abonnement actif jusqu&apos;au{" "}
          {ent.subscriptionExpiresAt ? new Date(ent.subscriptionExpiresAt).toLocaleDateString("fr-DZ") : "—"}
        </EnterprisePanel>
      ) : (
        <>
          <p className="text-sm text-gray-500">Le module Premium nécessite un échange avec un expert CMSN après abonnement.</p>
          <Button onClick={subscribeEnterprise}>S&apos;abonner (simulation)</Button>
        </>
      )}
    </div>
  );
}
