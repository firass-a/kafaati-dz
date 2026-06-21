"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store/AppProvider";
import Button from "@/components/ui/Button";
import { BadgeChip } from "@/components/ui/Badge";
import EnterprisePanel from "@/components/entreprise/EnterprisePanel";
import {
  Users, Calendar,
  ClipboardList, Download, Award, CheckCircle, UserPlus,
} from "lucide-react";

const defaultMissing = "Gestion de projet agile; Communication inter-équipes";
const defaultDevelop = "Leadership; Planification stratégique";

export default function MetierApp() {
  const {
    state,
    setDiagnosticMethod,
    completeDiagnostic,
    addEnterpriseCandidate,
  } = useAppStore();
  const ent = state.enterprise;
  const [tab, setTab] = useState<"conseil" | "formation" | "reporting" | "passeport">("conseil");
  const [candidatForm, setCandidatForm] = useState({
    nom: "", prenom: "", telephone: "", email: "", poste: "", diplome: "", competencesAcquises: "",
  });

  const tabs = [
    { id: "conseil" as const, label: "Conseil & Diagnostic" },
    { id: "formation" as const, label: "Formation" },
    { id: "reporting" as const, label: "Reporting" },
    { id: "passeport" as const, label: "Passeport digital" },
  ];

  const submitCandidat = (e: React.FormEvent) => {
    e.preventDefault();
    addEnterpriseCandidate({
      ...candidatForm,
      competencesManquantes: ent.trainingPlanValidated ? defaultMissing : "",
      competencesADevelopper: ent.trainingPlanValidated ? defaultDevelop : "",
    });
    setCandidatForm({ nom: "", prenom: "", telephone: "", email: "", poste: "", diplome: "", competencesAcquises: "" });
  };

  const inputClass = "w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300";

  return (
    <div>
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex gap-1 overflow-x-auto py-2">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                tab === id
                  ? "bg-emerald-50 text-[#047857] font-semibold"
                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6 space-y-6">
        {tab === "conseil" && (
          <>
            <p className="text-sm text-gray-500">
              Point d&apos;entrée — plan de formation aligné à la stratégie selon le référentiel qualité.
            </p>
            {!ent.diagnosticComplete ? (
              <div className="space-y-3">
                {[
                  { id: "autodiagnostic" as const, title: "Autodiagnostic", desc: "Formulaire en ligne. Le système analyse et propose un plan aligné à la stratégie." },
                  { id: "atelier" as const, title: "Atelier Référentiel Qualité", desc: "Séance managers / RH — compétences prérequises, écarts, programme validé." },
                  { id: "expert" as const, title: "Consultant CMSN", desc: "Audit sur site — diagnostic et plan de formation." },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDiagnosticMethod(m.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-colors ${
                      ent.diagnosticMethod === m.id
                        ? "border-[#047857] bg-[#047857]/5"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="font-medium text-gray-900">{m.title}</div>
                    <div className="text-sm text-gray-500 mt-1">{m.desc}</div>
                  </button>
                ))}
                {ent.diagnosticMethod && (
                  <Button onClick={completeDiagnostic}>Valider le diagnostic</Button>
                )}
              </div>
            ) : (
              <EnterprisePanel className="p-5">
                <CheckCircle className="text-[#047857] mb-2" size={20} />
                <div className="font-medium text-gray-900">Programme de formation validé</div>
                <p className="text-sm text-gray-500 mt-1">
                  Méthode : {ent.diagnosticMethod} · Compétences manquantes pré-remplies pour les candidats.
                </p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => setTab("formation")}>
                  Passer à Formation
                </Button>
              </EnterprisePanel>
            )}
          </>
        )}

        {tab === "formation" && (
          <div className="space-y-6">
            <section>
              <h2 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                <UserPlus size={16} /> Inscription candidat
              </h2>
              {!ent.trainingPlanValidated && (
                <EnterprisePanel className="p-3 mb-4 text-sm text-amber-800 bg-amber-50 border-amber-200">
                  Complétez d&apos;abord le Conseil & Diagnostic.
                </EnterprisePanel>
              )}
              <EnterprisePanel className="p-5">
                <form onSubmit={submitCandidat} className="grid sm:grid-cols-2 gap-3">
                  {[
                    { k: "nom", l: "Nom *" }, { k: "prenom", l: "Prénom *" },
                    { k: "telephone", l: "Téléphone *" }, { k: "email", l: "Email *" },
                    { k: "poste", l: "Poste *" }, { k: "diplome", l: "Diplôme" },
                    { k: "competencesAcquises", l: "Compétences acquises", full: true },
                  ].map(({ k, l, full }) => (
                    <div key={k} className={full ? "sm:col-span-2" : ""}>
                      <label className="text-xs text-gray-500 block mb-1">{l}</label>
                      <input
                        required={l.includes("*")}
                        value={candidatForm[k as keyof typeof candidatForm]}
                        onChange={(e) => setCandidatForm({ ...candidatForm, [k]: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  ))}
                  {ent.trainingPlanValidated && (
                    <div className="sm:col-span-2 text-xs text-gray-500 bg-gray-50 rounded-md p-3">
                      Compétences manquantes — {defaultMissing}<br />
                      Compétences à développer — {defaultDevelop}
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <Button type="submit" size="sm" disabled={!ent.trainingPlanValidated}>Inscrire</Button>
                  </div>
                </form>
              </EnterprisePanel>
            </section>

            <section>
              <h2 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Users size={16} /> Candidats ({ent.candidates.length})
              </h2>
              {ent.candidates.length === 0 ? (
                <EnterprisePanel className="p-8 text-center text-sm text-gray-400">Aucun candidat</EnterprisePanel>
              ) : (
                <div className="space-y-2">
                  {ent.candidates.map((c) => (
                    <EnterprisePanel key={c.id} className="p-4 text-sm">
                      <div className="font-medium text-gray-900">{c.prenom} {c.nom} — {c.poste}</div>
                      <div className="text-gray-500 text-xs mt-1">{c.email} · {c.telephone}</div>
                    </EnterprisePanel>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Calendar size={16} /> Sessions programmées
              </h2>
              <EnterprisePanel className="overflow-hidden text-sm">
                <div className="bg-gray-50 px-4 py-2 font-medium text-xs text-gray-500 grid grid-cols-3 gap-2">
                  <span>Formation</span><span>Session</span><span>Salariés</span>
                </div>
                {ent.scheduledFormations.length === 0 ? (
                  <div className="px-4 py-6 text-gray-400 text-center text-sm">Aucune session</div>
                ) : (
                  ent.scheduledFormations.map((sf) => (
                    <div key={sf.id} className="px-4 py-3 grid grid-cols-3 gap-2 border-t border-gray-100">
                      <span>{sf.title}</span>
                      <span className="text-gray-500">{sf.session}</span>
                      <span className="text-gray-500">{sf.inscrits} inscrit(s)</span>
                    </div>
                  ))
                )}
                <div className="px-4 py-2 bg-gray-50 text-xs text-gray-500 border-t border-gray-100">
                  Taux d&apos;avancement : {ent.employees.length > 0 ? "42%" : "0%"}
                </div>
              </EnterprisePanel>
            </section>

            <section>
              <h2 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                <ClipboardList size={16} /> Évaluation des compétences
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <EnterprisePanel className="p-4">
                  <div className="font-medium text-sm text-gray-900">Évaluation à chaud</div>
                  <p className="text-xs text-gray-500 mt-1">Fin de formation — satisfaction et acquis immédiats.</p>
                </EnterprisePanel>
                <EnterprisePanel className="p-4">
                  <div className="font-medium text-sm text-gray-900">Évaluation à froid</div>
                  <p className="text-xs text-gray-500 mt-1">Semestrielle / annuelle — transfert en situation de travail.</p>
                </EnterprisePanel>
              </div>
            </section>
          </div>
        )}

        {tab === "reporting" && (
          <div className="space-y-6">
            <section>
              <h2 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Download size={16} /> Documents
              </h2>
              <EnterprisePanel className="p-4">
                <p className="text-sm text-gray-500 mb-3">Fiches d&apos;évaluation à froid — PDF et Word</p>
                <div className="flex gap-2 flex-wrap">
                  <Button variant="outline" size="sm">PDF</Button>
                  <Button variant="outline" size="sm">Word</Button>
                </div>
              </EnterprisePanel>
            </section>
            <section>
              <h2 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Award size={16} /> Badges
              </h2>
              <EnterprisePanel className="p-4 text-sm text-gray-600 space-y-2">
                <p>Note moyenne = (À chaud × 40%) + (À froid × 60%)</p>
                <ul className="space-y-1">
                  <li className="flex items-center gap-2">Note &gt; 14/20 → <BadgeChip level="silver" /></li>
                  <li className="flex items-center gap-2">Note &gt; 16/20 → <BadgeChip level="or" /></li>
                </ul>
                <p className="text-xs text-gray-400">Le manager saisit la note à froid = validation.</p>
              </EnterprisePanel>
            </section>
            <section>
              <h2 className="text-sm font-medium text-gray-900 mb-3">Indicateurs</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { label: "Complétion plan", value: ent.employees.length > 0 ? "42%" : "0%" },
                  { label: "Satisfaction", value: "4.2/5" },
                  { label: "Transfert compétences", value: "72%" },
                ].map((k) => (
                  <EnterprisePanel key={k.label} className="p-4 text-center">
                    <div className="text-xl font-semibold text-[#047857]">{k.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{k.label}</div>
                  </EnterprisePanel>
                ))}
              </div>
            </section>
          </div>
        )}

        {tab === "passeport" && (
          <div className="grid md:grid-cols-2 gap-4">
            <EnterprisePanel className="p-5">
              <h2 className="font-medium text-gray-900 mb-2">Vue candidat</h2>
              <p className="text-sm text-gray-500 mb-4">Formations, badges et compétences validées.</p>
              {ent.candidates[0] ? (
                <div className="text-sm space-y-2">
                  <div className="font-medium">{ent.candidates[0].prenom} {ent.candidates[0].nom}</div>
                  <div className="text-gray-500">{ent.candidates[0].poste}</div>
                  <BadgeChip level="silver" />
                </div>
              ) : (
                <p className="text-sm text-gray-400">Inscrivez un candidat pour voir la vue.</p>
              )}
            </EnterprisePanel>
            <EnterprisePanel className="p-5">
              <h2 className="font-medium text-gray-900 mb-2">Vue entreprise</h2>
              <p className="text-sm text-gray-500 mb-4">Cartographie globale des compétences.</p>
              <div className="text-sm space-y-2">
                <div className="flex justify-between border-b border-gray-100 py-2">
                  <span>Agile / Scrum</span>
                  <span className="text-gray-500">{ent.candidates.length} candidat(s)</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 py-2">
                  <span>Communication</span>
                  <span className="text-gray-500">Niv. moy. 3.8/5</span>
                </div>
              </div>
            </EnterprisePanel>
          </div>
        )}
      </div>
    </div>
  );
}
