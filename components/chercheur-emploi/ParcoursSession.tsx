"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { bronzeCompetences, catalogueMetiers, clients } from "@/lib/data";
import { useAppStore } from "@/lib/store/AppProvider";
import { BadgeChip } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import DashboardPanel, { DashboardPanelHeader } from "@/components/layout/DashboardPanel";
import {
  CheckCircle, FileText, Award, IdCard, Trophy, Lock,
  Share2, Bell, Briefcase, ArrowRight, ChevronDown, ChevronUp,
} from "lucide-react";

const certifiers = clients.filter((c) =>
  ["sonatrach", "sonelgaz", "cevital", "algerie-telecom", "enafor"].includes(c.id)
);

const journeySteps = [
  { n: 1, title: "Badge Bronze", sub: "Gratuit", key: "bronze" as const, icon: Award },
  { n: 2, title: "Passeport digital", sub: "1 000 DA/an", key: "passeport" as const, icon: IdCard },
  { n: 3, title: "Argent & Or", sub: "Partenaires", key: "or" as const, icon: Trophy },
];

const inputClass = "border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]/20 focus:border-[#047857]";

export default function ParcoursSession({ showHeader = true }: { showHeader?: boolean }) {
  const router = useRouter();
  const { state, updateJourney, updateStep3, activateSubscription, validateBronze, addToCart } = useAppStore();
  const j = state.journey;
  const [slotDate, setSlotDate] = useState("2025-07-15");
  const [slotTime, setSlotTime] = useState("10:00");
  const [openPast, setOpenPast] = useState<number | null>(null);

  const step1Done = j.bronzeValidated;
  const step2Done = j.subscriptionActive;
  const step3Done = !!j.step3.catalogueId;
  const currentStep = !step1Done ? 1 : !step2Done ? 2 : 3;

  const competence = bronzeCompetences.find((c) => c.id === j.competenceId);

  const stepStatus = (n: number) => {
    if (n === 1) return step1Done ? "done" : currentStep === 1 ? "active" : "locked";
    if (n === 2) return step2Done ? "done" : currentStep === 2 ? "active" : "locked";
    return step3Done ? "done" : currentStep === 3 ? "active" : "locked";
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-6">
      {showHeader && (
        <div className="mb-6">
          <h1 className="text-xl font-black text-gray-900">Mon parcours</h1>
          <p className="text-sm text-gray-500 mt-1">Badge Bronze · Passeport digital · Badges partenaires</p>
        </div>
      )}

      <div className="mb-8">
        <div className="flex items-center">
          {journeySteps.map((s, i) => {
            const status = stepStatus(s.n);
            const Icon = s.icon;
            return (
              <div key={s.key} className="flex items-center flex-1 min-w-0">
                <div className="flex flex-col items-center flex-1 min-w-0">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    status === "done" ? "bg-[#047857] text-white shadow-sm" :
                    status === "active" ? "bg-[#047857] text-white ring-4 ring-emerald-100 shadow-sm" :
                    "bg-gray-100 text-gray-400"
                  }`}>
                    {status === "done" ? <CheckCircle size={18} /> : status === "active" ? <Icon size={18} /> : s.n}
                  </div>
                  <div className={`mt-2 text-center px-1 ${status === "active" ? "text-[#047857]" : status === "done" ? "text-gray-700" : "text-gray-400"}`}>
                    <div className="text-xs font-bold leading-tight">{s.title}</div>
                    <div className="text-[10px] mt-0.5 hidden sm:block font-medium">{s.sub}</div>
                  </div>
                </div>
                {i < journeySteps.length - 1 && (
                  <div className={`h-0.5 flex-1 -mt-6 mx-1 rounded ${stepStatus(s.n) === "done" ? "bg-[#047857]" : "bg-gray-200"}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {step1Done && (
        <DashboardPanel accent="emerald" className="mb-4 overflow-hidden">
          <button type="button" onClick={() => setOpenPast(openPast === 1 ? null : 1)}
            className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-emerald-50/50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                <Award size={18} className="text-[#047857]" />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">Étape 1 — Badge Bronze obtenu</div>
                <div className="text-xs text-gray-500">{competence?.label}</div>
              </div>
            </div>
            {openPast === 1 ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
          </button>
          {openPast === 1 && (
            <div className="px-4 pb-4 text-xs text-gray-600 border-t border-emerald-100 pt-3">
              CV déposé · Compétence validée · RDV Academy · Badge transmis à l&apos;ANEM
            </div>
          )}
        </DashboardPanel>
      )}

      {!step1Done && currentStep === 1 && (
        <DashboardPanel accent="amber" className="mb-6 overflow-hidden">
          <DashboardPanelHeader
            step="Étape 1 · Gratuit"
            title="Obtenir le Badge Bronze"
            description="Déposez votre CV, choisissez une compétence, réservez un créneau Academy."
            accent="amber"
          />
          <div className="divide-y divide-gray-50">
            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${j.cvDeposited ? "bg-[#047857] text-white" : "bg-amber-100 text-amber-800"}`}>1</span>
                <h3 className="font-bold text-gray-900">Déposer mon CV</h3>
              </div>
              {j.cvDeposited ? (
                <p className="text-sm text-[#047857] flex items-center gap-2 font-medium"><CheckCircle size={16} /> CV reçu {j.cvSource === "anem" ? "(via ANEM)" : ""}</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => updateJourney({ cvDeposited: true, cvSource: "voluntary" })}>Déposer mon CV</Button>
                  <Button size="sm" variant="outline" onClick={() => updateJourney({ cvDeposited: true, cvSource: "anem" })}>Simuler envoi ANEM</Button>
                </div>
              )}
            </div>

            {j.cvDeposited && (
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${j.competenceId ? "bg-[#047857] text-white" : "bg-amber-100 text-amber-800"}`}>2</span>
                  <h3 className="font-bold text-gray-900">Choisir ma compétence Bronze</h3>
                </div>
                {!j.competenceId ? (
                  <div className="space-y-2 max-h-52 overflow-y-auto">
                    {bronzeCompetences.map((c) => (
                      <button key={c.id} type="button" onClick={() => updateJourney({ competenceId: c.id })}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-100 hover:border-[#047857] hover:bg-emerald-50 text-left transition-colors">
                        <div className="flex-1 min-w-0"><div className="text-sm font-semibold">{c.label}</div><div className="text-xs text-gray-400">{c.test} · {c.duree}</div></div>
                        <ArrowRight size={16} className="text-gray-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-3 bg-amber-50 border border-amber-100 rounded-lg p-3">
                    <CheckCircle size={16} className="text-amber-700 shrink-0" />
                    <div className="flex-1 text-sm font-medium">{competence?.label}</div>
                    <button type="button" className="text-xs text-[#047857] font-semibold hover:underline" onClick={() => updateJourney({ competenceId: null })}>Changer</button>
                  </div>
                )}
              </div>
            )}

            {j.competenceId && (
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${j.bronzeValidated ? "bg-[#047857] text-white" : "bg-amber-100 text-amber-800"}`}>3</span>
                  <h3 className="font-bold text-gray-900">Réserver un créneau Academy</h3>
                </div>
                {!j.academyBooked ? (
                  <div className="flex flex-wrap gap-3 items-end">
                    <div><label className="text-xs text-gray-500 block mb-1">Date</label><input type="date" value={slotDate} onChange={(e) => setSlotDate(e.target.value)} className={inputClass} /></div>
                    <div><label className="text-xs text-gray-500 block mb-1">Heure</label>
                      <select value={slotTime} onChange={(e) => setSlotTime(e.target.value)} className={inputClass}>
                        {["09:00", "10:00", "11:00", "14:00", "15:00"].map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <Button size="sm" onClick={() => updateJourney({ academyBooked: true, academySlot: { date: slotDate, time: slotTime } })}>Confirmer le RDV</Button>
                  </div>
                ) : !j.bronzeValidated ? (
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                    <p className="text-sm text-gray-700"><strong>RDV :</strong> {j.academySlot?.date} à {j.academySlot?.time} — Academy CMSN</p>
                    <Button size="sm" className="mt-3" onClick={validateBronze}>Valider → Badge Bronze</Button>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </DashboardPanel>
      )}

      {step2Done && (
        <DashboardPanel accent="emerald" className="mb-4 p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
            <IdCard size={18} className="text-[#047857]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-gray-900 text-sm">Étape 2 — Passeport digital actif</div>
            <div className="text-xs text-gray-500">Abonnement 1 000 DA/an · Partage public disponible</div>
          </div>
          <Link href="/dashboard/passeport" className="text-xs text-[#047857] font-semibold hover:underline shrink-0">Voir →</Link>
        </DashboardPanel>
      )}

      {step1Done && !step2Done && currentStep === 2 && (
        <DashboardPanel accent="blue" className="mb-6 overflow-hidden">
          <DashboardPanelHeader
            step="Étape 2 · 1 000 DA/an"
            title="Débloquer le Passeport digital"
            description="Partagez votre profil certifié, recevez des alertes emploi et accédez à votre portfolio."
            accent="blue"
          />
          <div className="p-5">
            <Button onClick={activateSubscription}>Activer mon Passeport — 1 000 DA/an (simulation)</Button>
            <div className="grid grid-cols-2 gap-2 mt-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5"><Share2 size={14} className="text-[#047857]" /> Lien public</span>
              <span className="flex items-center gap-1.5"><Bell size={14} className="text-[#047857]" /> Alertes emploi</span>
              <span className="flex items-center gap-1.5"><Briefcase size={14} className="text-[#047857]" /> Portfolio</span>
              <span className="flex items-center gap-1.5"><FileText size={14} className="text-[#047857]" /> CV certifié</span>
            </div>
          </div>
        </DashboardPanel>
      )}

      {!step1Done && (
        <DashboardPanel className="mb-4 p-4 flex items-center gap-3 text-sm text-gray-400">
          <Lock size={18} className="shrink-0 text-gray-300" />
          <span><strong className="text-gray-500">Étape 2 — Passeport digital</strong> · Disponible après le Badge Bronze</span>
        </DashboardPanel>
      )}

      {step3Done && (
        <DashboardPanel accent="emerald" className="mb-4 p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
            <Trophy size={18} className="text-[#047857]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-gray-900 text-sm">Étape 3 — Métier sélectionné</div>
            <div className="text-xs text-gray-500">{catalogueMetiers.find((c) => c.id === j.step3.catalogueId)?.title}</div>
          </div>
          <Link href="/dashboard/cart" className="text-xs text-[#047857] font-semibold hover:underline shrink-0">Panier →</Link>
        </DashboardPanel>
      )}

      {step2Done && !step3Done && currentStep === 3 && (
        <DashboardPanel accent="emerald" className="mb-6 overflow-hidden">
          <DashboardPanelHeader
            step="Étape 3"
            title="Badges Argent & Or"
            description="Choisissez un partenaire certifiant et un métier cible."
            accent="emerald"
          />
          <div className="p-5 space-y-5">
            {j.step3.wantsPartnerBadges === null && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Souhaitez-vous obtenir des badges partenaires (Sonatrach, Sonelgaz…) ?</p>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => updateStep3({ wantsPartnerBadges: true })}>Oui, continuer</Button>
                  <Button size="sm" variant="outline" onClick={() => updateStep3({ wantsPartnerBadges: false })}>Non, rester Bronze</Button>
                </div>
              </div>
            )}
            {j.step3.wantsPartnerBadges === true && j.step3.wantsGuidance === null && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Préférez-vous être guidé ou choisir seul ?</p>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => updateStep3({ wantsGuidance: true })}>Guidez-moi</Button>
                  <Button size="sm" variant="outline" onClick={() => updateStep3({ wantsGuidance: false })}>Je choisis seul</Button>
                </div>
              </div>
            )}
            {j.step3.wantsPartnerBadges === true && j.step3.wantsGuidance !== null && !j.step3.partnerId && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Choisissez un partenaire certifiant</p>
                <div className="flex flex-wrap gap-2">
                  {certifiers.map((p) => (
                    <button key={p.id} type="button" onClick={() => updateStep3({ partnerId: p.id })}
                      className="flex items-center gap-2 border border-gray-100 rounded-xl px-3 py-2 hover:border-[#047857] hover:bg-emerald-50 transition-colors">
                      <Image src={p.logo} alt={p.name} width={28} height={28} className="h-7 w-auto object-contain" unoptimized={p.logo.endsWith(".svg")} />
                      <span className="font-semibold text-sm">{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {j.step3.partnerId && !j.step3.catalogueId && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Choisissez votre métier cible</p>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {catalogueMetiers.map((c) => (
                    <button key={c.id} type="button" onClick={() => updateStep3({ catalogueId: c.id })}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-100 hover:border-[#047857] hover:bg-emerald-50 text-left transition-colors">
                      <div className="flex-1 min-w-0"><div className="font-semibold text-sm">{c.title}</div><div className="text-xs text-gray-500">{c.objectifEmploi}</div></div>
                      <BadgeChip level={c.badge} />
                      <span className="text-sm font-bold shrink-0 text-[#047857]">{c.prix.toLocaleString("fr-DZ")} DA</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {j.step3.catalogueId && (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                <p className="text-sm mb-3 font-medium">{catalogueMetiers.find((c) => c.id === j.step3.catalogueId)?.title} — prêt à s&apos;inscrire.</p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => { addToCart({ type: "catalogue", id: j.step3.catalogueId!, partnerId: j.step3.partnerId ?? undefined }); router.push("/dashboard/cart"); }}>
                    Ajouter au panier <ArrowRight size={16} />
                  </Button>
                  <Link href="/dashboard/formations"><Button size="sm" variant="outline">Voir les formations</Button></Link>
                </div>
              </div>
            )}
          </div>
        </DashboardPanel>
      )}

      {step1Done && !step2Done && currentStep === 2 && (
        <DashboardPanel className="p-4 flex items-center gap-3 text-sm text-gray-400">
          <Lock size={18} className="shrink-0 text-gray-300" />
          <span><strong className="text-gray-500">Étape 3 — Argent & Or</strong> · Disponible après le Passeport digital</span>
        </DashboardPanel>
      )}
    </div>
  );
}
