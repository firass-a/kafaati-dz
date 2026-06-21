import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { BadgeChip } from "@/components/ui/Badge";
import { bronzeCompetences, catalogueMetiers } from "@/lib/data";
import { CheckCircle, ArrowRight, Star, Lock, Unlock, Share2, Bell, FileText, Briefcase } from "lucide-react";

const partenairesCertificateurs = [
  { name: "Sonatrach", logo: "⛽", sector: "Énergie" },
  { name: "Sonelgaz", logo: "⚡", sector: "Électricité" },
  { name: "Cevital", logo: "🏭", sector: "Industrie" },
  { name: "Algérie Télécom", logo: "📡", sector: "Telecom" },
  { name: "ENAFOR", logo: "🔧", sector: "Forage" },
];

export default function ChercheurEmploiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-[#022c22] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#047857]/20 border border-[#047857]/30 rounded-full px-4 py-1.5 text-sm text-emerald-300 mb-6">
              <span className="w-2 h-2 bg-[#047857] rounded-full"></span>
              Chercheur d'emploi & Cadre professionnel
            </div>
            <h1 className="text-4xl lg:text-5xl font-black mb-4">
              Du CV au Badge Or :<br />
              <span className="text-[#047857]">votre parcours certifié</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Déposez votre CV, obtenez votre Badge Bronze <strong className="text-white">gratuitement</strong>, débloquez votre passeport digital et progressez vers les badges Argent et Or reconnus par Sonatrach, Sonelgaz, Cevital et plus encore.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/auth/login?redirect=%2Fdashboard%2Fchercheur-emploi"><Button size="lg">Commencer mon parcours <ArrowRight size={18} /></Button></Link>
              <Link href="#etape1"><Button variant="whiteOutline" size="lg">Voir le parcours</Button></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Progress bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-2 overflow-x-auto">
          {["Étape 1 · Badge Bronze Gratuit", "Étape 2 · Passeport 1 000 DA/an", "Étape 3 · Badges Argent & Or"].map((s, i) => (
            <div key={s} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${i === 0 ? "bg-emerald-50 text-[#047857] border border-emerald-200" : "text-gray-400 border border-gray-100"}`}>
              <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold ${i === 0 ? "bg-[#047857] text-white" : "bg-gray-100 text-gray-400"}`}>{i+1}</span>
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* ── ÉTAPE 1 ───────────────────────────────────────────────────────── */}
      <section id="etape1" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-lg">🥉</div>
            <div>
              <div className="text-xs font-bold text-amber-600 uppercase tracking-wide">Étape 1 · Coût : 0 DA</div>
              <h2 className="text-2xl font-black text-gray-900">Badge Bronze Gratuit</h2>
            </div>
          </div>
          <p className="text-gray-500 mb-8 ml-13">Du dépôt de CV à la certification Bronze — sans aucun frais.</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Steps */}
            <div className="space-y-4">
              {[
                { n: "1", title: "Arrivée du CV", desc: "Inscrivez-vous et déposez votre CV gratuitement, ou l'ANEM vous inscrit directement avec votre CV préliminaire.", icon: "📄" },
                { n: "2", title: "Évaluation par le Cabinet", desc: "Notre cabinet analyse votre CV et vous propose une révision avec certification Badge Bronze.", icon: "🔍" },
                { n: "3", title: "Choisissez votre compétence", desc: "Vous recevez un email. Cliquez et choisissez la compétence à certifier dans le tableau ci-contre.", icon: "✅" },
                { n: "4", title: "Test présentiel à l'Academy", desc: "Vous réservez un créneau. Un formateur vous accompagne pour le test (15 à 30 min).", icon: "🎓" },
                { n: "5", title: "Badge Bronze + CV mis à jour", desc: "Votre Badge Bronze est attribué immédiatement. Votre CV certifié est retourné à l'ANEM avec le lien badge.", icon: "🏆" },
              ].map((s) => (
                <div key={s.n} className="flex gap-4 bg-white rounded-xl border border-gray-100 p-4">
                  <div className="w-9 h-9 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-lg shrink-0">{s.icon}</div>
                  <div>
                    <div className="font-bold text-sm text-gray-900">{s.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Competences table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="bg-amber-50 border-b border-amber-100 px-5 py-4">
                <h3 className="font-bold text-amber-800">Tableau des compétences Bronze</h3>
                <p className="text-xs text-amber-600 mt-1">1 seul choix · Niveau Débutant opérationnel · Test avec formateur</p>
              </div>
              <div className="divide-y divide-gray-50">
                {bronzeCompetences.map((c) => (
                  <div key={c.id} className="flex items-center gap-3 px-5 py-3 hover:bg-emerald-50 cursor-pointer transition-colors group">
                    <div className="w-4 h-4 rounded-full border-2 border-gray-200 group-hover:border-[#047857] transition-colors shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800 group-hover:text-[#047857]">{c.label}</div>
                      <div className="text-xs text-gray-400">{c.test}</div>
                    </div>
                    <div className="text-xs text-gray-400 shrink-0">{c.duree}</div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-emerald-50 border-t border-emerald-100">
                <Link href="/auth/login?redirect=%2Fdashboard%2Fchercheur-emploi">
                  <Button className="w-full">Choisir ma compétence <ArrowRight size={16} /></Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ÉTAPE 2 ───────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-blue-50 border-2 border-blue-200 flex items-center justify-center text-lg">🔓</div>
            <div>
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wide">Étape 2 · 1 000 DA/an</div>
              <h2 className="text-2xl font-black text-gray-900">Passeport Digital Partageable</h2>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-[#022c22] rounded-2xl p-8 text-white mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="text-sm text-emerald-400 font-semibold mb-2">Condition : Badge Bronze validé</div>
                <h3 className="text-2xl font-black mb-3">Votre CV est certifié Bronze</h3>
                <p className="text-gray-300 text-sm mb-6">Votre CV avec Badge Bronze certifié par KAFAATI.DZ a été envoyé à l'ANEM. Publiez votre compétence sur LinkedIn, Emploi TIC et autres réseaux pour toucher les recruteurs du secteur privé.</p>
                <div className="text-3xl font-black text-[#047857] mb-1">1 000 DA</div>
                <div className="text-sm text-gray-400 mb-6">Paiement unique · Durée 365 jours</div>
                <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                  {["BaridiMob", "CIB", "CCP", "Cash à l'Academy"].map((p) => (
                    <span key={p} className="bg-white/10 px-3 py-1 rounded-full border border-white/10">{p}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { icon: Share2, title: "Partage LinkedIn & WhatsApp", desc: "URL publique de votre passeport. Boutons de partage intégrés." },
                  { icon: Bell, title: "Alertes Emploi", desc: "Offres ANEM + secteur privé correspondant à votre compétence Bronze. 12 mois." },
                  { icon: FileText, title: "Édition CV illimitée", desc: "Mise à jour votre CV dans l'app pendant 12 mois. Badge Bronze reste attaché." },
                  { icon: Briefcase, title: "Projet Portfolio", desc: "Mission d'entreprise réelle. Upload livrable + validation formateur. Ajout au passeport." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-3 bg-white/5 rounded-xl p-4 border border-white/10">
                    <Icon size={18} className="text-[#047857] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm">{title}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-800">
            <strong>Sans abonnement :</strong> Le Badge Bronze et le CV restent visibles dans l'app et chez l'ANEM. Les fonctions de partage sont grisées avec tooltip "Débloquer avec abonnement 1 000 DA/an".
          </div>
        </div>
      </section>

      {/* ── ÉTAPE 3 ───────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-yellow-50 border-2 border-yellow-300 flex items-center justify-center text-lg">🏅</div>
            <div>
              <div className="text-xs font-bold text-yellow-600 uppercase tracking-wide">Étape 3 · 45 000 à 50 000 DA</div>
              <h2 className="text-2xl font-black text-gray-900">Badges Argent & Or — Partenaires Certifiants</h2>
            </div>
          </div>

          {/* Partner selector */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <h3 className="font-bold text-gray-900 mb-2">Qui voulez-vous qui valide vos compétences ?</h3>
            <p className="text-sm text-gray-500 mb-5">Choisissez le partenaire certificateur selon votre secteur cible</p>
            <div className="flex flex-wrap gap-3">
              {partenairesCertificateurs.map((p) => (
                <div key={p.name} className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 hover:border-[#047857] hover:bg-emerald-50 cursor-pointer transition-all group">
                  <span className="text-2xl">{p.logo}</span>
                  <div>
                    <div className="font-semibold text-sm text-gray-800 group-hover:text-[#047857]">{p.name}</div>
                    <div className="text-xs text-gray-400">{p.sector}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Catalogue */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-gray-900">Catalogue thématique</h3>
              <p className="text-xs text-gray-500 mt-1">Choisissez votre catalogue. Si vous réussissez l'évaluation, le partenaire valide votre Badge Argent ou Or.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {["Catalogue", "Objectif Emploi", "Partie Numérique", "Prix", "Badge", ""].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs text-gray-400 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {catalogueMetiers.map((c) => (
                    <tr key={c.id} className="hover:bg-emerald-50 transition-colors">
                      <td className="px-4 py-4 font-bold text-gray-800">{c.title}</td>
                      <td className="px-4 py-4 text-gray-600">{c.objectifEmploi}</td>
                      <td className="px-4 py-4 text-gray-500 text-xs">{c.partieNumerique}</td>
                      <td className="px-4 py-4 font-semibold text-gray-800 whitespace-nowrap">{c.prix.toLocaleString("fr-DZ")} DA</td>
                      <td className="px-4 py-4"><BadgeChip level={c.badge} /></td>
                      <td className="px-4 py-4">
                        <Link href="/auth/register">
                          <button className="text-xs text-[#047857] font-semibold hover:underline whitespace-nowrap">S'inscrire →</button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
            <strong>Note :</strong> Cette étape concerne aussi les <strong>cadres déjà en poste</strong>. Après inscription et envoi du CV, le Passeport Digital Bronze "Expérience Pro Validée" est attribué automatiquement. Même parcours Étape 3 ensuite.
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#047857] text-white">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-black mb-3">Prêt à commencer ?</h2>
          <p className="text-emerald-100 mb-6">Badge Bronze gratuit · Passeport digital · Certifié par les grands employeurs algériens</p>
          <Link href="/auth/login?redirect=%2Fdashboard%2Fchercheur-emploi">
            <Button size="lg" style={{ backgroundColor: "white", color: "#047857" }}>Se connecter et commencer</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
