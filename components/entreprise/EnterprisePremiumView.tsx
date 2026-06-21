"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle, Calendar, PhoneCall, FileText, BookOpen,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { useAppStore } from "@/lib/store/AppProvider";
import EnterprisePanel from "@/components/entreprise/EnterprisePanel";

const tunnelSteps = [
  { n: "1", title: "Prise de rendez-vous", desc: "Choisissez votre date et heure sur le calendrier en ligne.", icon: Calendar },
  { n: "2", title: "Diagnostic gratuit", desc: "Séance de 30 minutes avec un expert CMSN.", icon: PhoneCall },
  { n: "3", title: "Proposition commerciale", desc: "Envoi d'une proposition Premium personnalisée par email.", icon: FileText },
  { n: "4", title: "Signature & Paiement", desc: "Convention Premium signée électroniquement et paiement.", icon: CheckCircle },
  { n: "5", title: "Activation Premium", desc: "Accès à l'Application Métier débloqué.", icon: BookOpen },
];

export default function EnterprisePremiumView() {
  const router = useRouter();
  const { state, schedulePremiumRdv, advancePremiumTunnel, activatePremium } = useAppStore();
  const ent = state.enterprise;
  const [rdvDate, setRdvDate] = useState("2025-08-10");
  const [rdvTime, setRdvTime] = useState("14:00");
  const [showRdvModal, setShowRdvModal] = useState(false);

  const handleRdvConfirm = () => {
    schedulePremiumRdv(rdvDate, rdvTime);
    setShowRdvModal(false);
  };

  const simulateTunnelNext = () => {
    if (ent.premiumTunnelStep >= 5) {
      activatePremium();
      router.push("/dashboard/entreprise/metier");
    } else {
      advancePremiumTunnel();
      if (ent.premiumTunnelStep + 1 >= 5) {
        setTimeout(() => router.push("/dashboard/entreprise/metier"), 500);
      }
    }
  };

  return (
    <div className="max-w-xl space-y-4">
      <EnterprisePanel className="p-5 space-y-3 text-sm text-gray-600 leading-relaxed">
        <p>Le module Premium donne accès à une application complète pour l&apos;évaluation des compétences, selon le référentiel qualité.</p>
        <p>Cette démarche s&apos;adresse à toutes les entreprises, même sans certificat ISO 9001.</p>
      </EnterprisePanel>

      <div>
        <Button onClick={() => setShowRdvModal(true)} disabled={ent.premiumStatus === "active"}>
          <Calendar size={16} /> Échanger avec un expert
        </Button>
        <p className="text-xs text-gray-400 mt-2">Prise de rendez-vous uniquement · Pas de vente en ligne</p>
      </div>

      {ent.premiumRdv && (
        <EnterprisePanel className="p-4 text-sm text-gray-600">
          RDV planifié : {ent.premiumRdv.date} à {ent.premiumRdv.time} · Étape {ent.premiumTunnelStep}/5
        </EnterprisePanel>
      )}

      <div className="space-y-2">
        {tunnelSteps.map(({ n, title, desc, icon: Icon }) => {
          const stepNum = parseInt(n, 10);
          const done = ent.premiumTunnelStep >= stepNum;
          return (
            <EnterprisePanel
              key={n}
              className={`p-4 flex gap-3 ${done ? "border-[#047857]/30 bg-[#047857]/5" : ""}`}
            >
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium shrink-0 ${
                done ? "bg-[#047857] text-white" : "bg-gray-100 text-gray-500"
              }`}>
                {done ? "✓" : n}
              </span>
              <div>
                <div className="font-medium text-sm text-gray-900 flex items-center gap-2">
                  <Icon size={14} className="text-gray-400" />
                  {title}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
              </div>
            </EnterprisePanel>
          );
        })}
      </div>

      {ent.premiumRdv && ent.premiumTunnelStep < 5 && (
        <Button variant="outline" className="w-full" onClick={simulateTunnelNext}>
          Simuler étape suivante ({ent.premiumTunnelStep + 1}/5)
        </Button>
      )}

      {showRdvModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <EnterprisePanel className="p-6 max-w-md w-full shadow-xl">
            <h3 className="font-semibold text-gray-900 mb-4">Prise de rendez-vous</h3>
            <div className="flex gap-3 mb-4">
              <input
                type="date"
                value={rdvDate}
                onChange={(e) => setRdvDate(e.target.value)}
                className="border border-gray-200 rounded-md px-3 py-2 text-sm flex-1 focus:outline-none focus:ring-1 focus:ring-gray-300"
              />
              <select
                value={rdvTime}
                onChange={(e) => setRdvTime(e.target.value)}
                className="border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
              >
                {["09:00", "10:00", "14:00", "15:00"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowRdvModal(false)}>Annuler</Button>
              <Button className="flex-1" onClick={handleRdvConfirm}>Confirmer</Button>
            </div>
          </EnterprisePanel>
        </div>
      )}
    </div>
  );
}
