"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { formations, categoryLabels, levelLabels, typeLabels } from "@/lib/data";
import { CheckCircle, Calendar, PhoneCall, FileText, BarChart3, Users, BookOpen, Download, Award, ArrowRight, Lock, Building } from "lucide-react";

const abonnementFeatures = [
  "Accès illimité au Club RH",
  "Vidéothèque de formation complète",
  "Packs RH téléchargeables : contrats, procédures, modèles",
  "Invitations prioritaires aux événements RH de KAFAATI.DZ",
  "Accès à la CVthèque certifiée KAFAATI.DZ",
  "Veille réglementaire mensuelle",
];

const tunnelSteps = [
  { n: "1", title: "Prise de rendez-vous", desc: "Choisissez votre date et heure sur le calendrier en ligne.", icon: Calendar },
  { n: "2", title: "Diagnostic gratuit", desc: "Séance de 30 minutes avec un expert KAFAATI.DZ.", icon: PhoneCall },
  { n: "3", title: "Proposition commerciale", desc: "Envoi d'une proposition Premium personnalisée par email.", icon: FileText },
  { n: "4", title: "Signature & Paiement", desc: "Convention Premium signée électroniquement et paiement.", icon: CheckCircle },
  { n: "5", title: "Activation Premium", desc: "Votre compte passe à Premium Actif. Accès à l'Application Métier débloqué.", icon: BookOpen },
];

const enterpriseFormations = formations.filter((f) => f.category === "entreprise" || f.category === "cadre");

export default function EntreprisePage() {
  const [activeTab, setActiveTab] = useState<"accueil" | "catalogue" | "abonnement" | "premium">("accueil");

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-[#022c22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <Building size={20} className="text-[#047857]" />
            <span className="text-sm text-emerald-400 font-semibold uppercase tracking-wide">Application Vitrine Entreprise</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black mb-4">
            Structurez la montée en<br />
            <span className="text-[#047857]">compétences de vos équipes</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed mb-8">
            KAFAATI.DZ vous accompagne de l'identification des besoins à la certification des compétences, selon le référentiel qualité. Club RH, formations certifiantes et module Premium sur mesure.
          </p>
        </div>
      </section>

      {/* Tab navigation */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-2 overflow-x-auto">
            {([
              { id: "accueil", label: "Accueil" },
              { id: "catalogue", label: "Catalogue formations" },
              { id: "abonnement", label: "Abonnement — 35 000 DA HT/an" },
              { id: "premium", label: "Premium" },
            ] as const).map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id ? "bg-emerald-50 text-[#047857] font-semibold" : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                }`}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1">
        {/* ── ACCUEIL ─────────────────────────────────────────────────────── */}
        {activeTab === "accueil" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-3xl font-black text-gray-900 mb-4">Bienvenue sur l'espace Entreprise</h2>
                <p className="text-gray-500 mb-6 leading-relaxed">KAFAATI.DZ vous propose une démarche complète de développement des compétences, adaptée à votre secteur et alignée à votre stratégie.</p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: BookOpen, label: "Formations certifiantes", color: "bg-blue-50 text-blue-600" },
                    { icon: Award, label: "Badges Argent & Or", color: "bg-yellow-50 text-yellow-600" },
                    { icon: Users, label: "CVthèque certifiée", color: "bg-emerald-50 text-emerald-600" },
                    { icon: BarChart3, label: "Module Premium RH", color: "bg-purple-50 text-purple-600" },
                  ].map(({ icon: Icon, label, color }) => (
                    <div key={label} className={`flex items-center gap-3 rounded-xl p-4 ${color.split(" ")[0]}`}>
                      <Icon size={18} className={color.split(" ")[1]} />
                      <span className="text-sm font-medium text-gray-700">{label}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Link href="/auth/login?redirect=%2Fdashboard%2Fentreprise"><Button>S&apos;abonner — 35 000 DA HT/an</Button></Link>
                  <Link href="/auth/login?redirect=%2Fdashboard%2Fentreprise"><Button variant="outline">Accéder à l&apos;espace entreprise</Button></Link>
                </div>
              </div>

              {/* Profil form */}
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <Building size={18} className="text-[#047857]" /> Profil de votre entreprise
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Raison sociale *", placeholder: "Nom de l'entreprise", type: "text" },
                    { label: "NIF *", placeholder: "Numéro d'identification fiscale", type: "text" },
                    { label: "Effectif", placeholder: "Nombre de salariés", type: "number" },
                    { label: "Secteur d'activité", placeholder: "Ex : Énergie, BTP, Telecom...", type: "text" },
                    { label: "Nom du contact *", placeholder: "Prénom et Nom", type: "text" },
                    { label: "Téléphone *", placeholder: "+213...", type: "tel" },
                    { label: "Email professionnel *", placeholder: "contact@entreprise.dz", type: "email" },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="block text-xs font-medium text-gray-600 mb-1">{f.label}</label>
                      <input type={f.type} placeholder={f.placeholder}
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#047857]/30 focus:border-[#047857] bg-white" />
                    </div>
                  ))}
                  <Button className="w-full mt-2">Envoyer le profil</Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── CATALOGUE ───────────────────────────────────────────────────── */}
        {activeTab === "catalogue" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
              <h2 className="text-2xl font-black text-gray-900">Catalogue des formations</h2>
              <p className="text-gray-500 mt-1">{enterpriseFormations.length} formations disponibles pour entreprises et cadres</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {enterpriseFormations.map((f) => (
                <div key={f.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="relative w-24 h-16 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                      <Image src={f.coverImage} alt={f.title} fill className="object-cover" sizes="96px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">{categoryLabels[f.category]}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{levelLabels[f.level]}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{typeLabels[f.type]}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
                      <p className="text-sm text-gray-500 mb-2">{f.shortDesc}</p>
                      <div className="text-xs text-gray-400">{f.instructor} · {f.duration}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-black text-gray-900">{f.price.toLocaleString("fr-DZ")} DA</div>
                      <div className="text-xs text-gray-400 mb-3">HT</div>
                      <Button size="sm" variant="outline">Demander un devis</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── ABONNEMENT ──────────────────────────────────────────────────── */}
        {activeTab === "abonnement" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-gray-900 mb-2">Abonnement Annuel</h2>
              <div className="text-4xl font-black text-[#047857] my-3">35 000 DA <span className="text-lg text-gray-400 font-normal">hors taxes / an</span></div>
              <p className="text-gray-500">Facturation annuelle · Renouvelable · Activation immédiate</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-8">
              <h3 className="font-bold text-gray-900 mb-5">Services inclus dans l'abonnement</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {abonnementFeatures.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-[#047857] shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-8 text-sm text-amber-800">
              <strong>Note :</strong> Même avec l'abonnement actif, le menu Premium reste visible mais verrouillé. L'activation Premium nécessite un échange avec un expert (voir l'onglet Premium).
            </div>

            <div className="text-center">
              <Button size="lg" className="px-12">S'abonner maintenant <ArrowRight size={18} /></Button>
              <p className="text-xs text-gray-400 mt-3">Paiement sécurisé · CIB, BaridiMob, Virement bancaire</p>
            </div>
          </div>
        )}

        {/* ── PREMIUM ─────────────────────────────────────────────────────── */}
        {activeTab === "premium" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <BarChart3 size={20} className="text-purple-600" />
              </div>
              <div>
                <div className="text-xs font-bold text-purple-600 uppercase tracking-wide">Module Premium</div>
                <h2 className="text-2xl font-black text-gray-900">Évaluation des compétences</h2>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Structurez et mesurez la montée en compétences de vos équipes</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Le module Premium vous donne accès à une application complète pour l'évaluation des compétences, selon le référentiel qualité.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Cette démarche s'adresse à toutes les entreprises, même n'ayant pas opté pour le certificat ISO 9001.
              </p>
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 mb-6">
                <p className="text-sm text-emerald-800 leading-relaxed">
                  <strong>Bénéfice :</strong> Passez d'une logique de formation obligatoire à une logique de performance mesurable, avec un accompagnement expert d'A à Z.
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 text-amber-800 text-sm">
                  <Lock size={16} />
                  <strong>Pour activer le module Premium, un échange avec un de nos experts est nécessaire afin de cadrer votre projet.</strong>
                </div>
              </div>

              <div className="text-center">
                <Button size="lg" className="px-12 py-4 text-base">
                  <Calendar size={20} /> Échanger avec un expert
                </Button>
                <p className="text-xs text-gray-400 mt-3">Ce bouton ouvre la prise de rendez-vous · Pas de vente en ligne</p>
              </div>
            </div>

            {/* Tunnel commercial */}
            <div>
              <h3 className="font-bold text-gray-900 mb-5">Tunnel d'activation Premium</h3>
              <div className="space-y-3">
                {tunnelSteps.map(({ n, title, desc, icon: Icon }) => (
                  <div key={n} className="flex gap-4 bg-white rounded-xl border border-gray-100 p-4 hover:border-emerald-100 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-sm font-black text-[#047857] shrink-0">{n}</div>
                    <div className="flex items-center gap-3 flex-1">
                      <Icon size={16} className="text-[#047857] shrink-0" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">{title}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
