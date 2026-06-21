import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import FormationCard from "@/components/FormationCard";
import ClientsCarousel from "@/components/ClientsCarousel";
import JourneySteps from "@/components/JourneySteps";
import ScrollReveal from "@/components/ScrollReveal";
import { BadgeChip } from "@/components/ui/Badge";
import { formations, partners, clients, subscriptionPlans } from "@/lib/data";
import {
  CheckCircle, Award, FileText, BarChart3, Users, Shield, ChevronRight, Star, ArrowRight,
  BookOpen, GraduationCap, UserSearch, Briefcase, Building2, Lightbulb, Medal, Mail, MessageCircle, Share2,
} from "lucide-react";
import type { BadgeLevel } from "@/lib/data";

const VITRINE = "#3e8a88";
const VITRINE_DARK = "#2e6766";
const VITRINE_DEEP = "#224c4b";
const VITRINE_SOFT = "#ecf4f4";

const stats = [
  { value: "1 800+", label: "Utilisateurs actifs", icon: Users },
  { value: "24", label: "Formations disponibles", icon: BookOpen },
  { value: "18", label: "Consultants experts", icon: GraduationCap },
  { value: "723", label: "Badges attribués", icon: Award },
];

const features = [
  { icon: BarChart3, title: "GAP Analysis", description: "Identifiez l'écart entre vos compétences actuelles et celles requises pour votre objectif professionnel." },
  { icon: Award, title: "Badges Numériques", description: "Obtenez des badges Bronze, Argent et Or validés par Sonatrach, Sonelgaz, Cevital et nos partenaires institutionnels." },
  { icon: FileText, title: "Passeport Digital", description: "Un profil universel partageable avec recruteurs, incubateurs et partenaires — consultable en ligne." },
  { icon: Users, title: "Consultants Experts", description: "Des formateurs certifiés, praticiens et experts dans leurs domaines respectifs." },
  { icon: CheckCircle, title: "Évaluations Pratiques", description: "Tests opérationnels, exercices pratiques et projets supervisés pour mesurer votre progression réelle." },
  { icon: Shield, title: "Référentiel Qualité", description: "Traçabilité, qualité et conformité dans toutes les étapes de votre parcours de formation." },
];

const testimonials: { name: string; role: string; quote: string; badge: BadgeLevel; initials: string }[] = [
  { name: "Ahmed Bensalem", role: "Responsable RH · Sonatrach", quote: "KAFAATI.DZ nous a permis de structurer la montée en compétences de nos équipes avec une traçabilité exemplaire.", badge: "silver", initials: "AB" },
  { name: "Lina Meziane", role: "Développeuse Web · Alger", quote: "Grâce à la formation Full-Stack et mon passeport digital, j'ai décroché mon premier poste en 3 mois.", badge: "or", initials: "LM" },
  { name: "Tariq Ouzegane", role: "Fondateur Startup", quote: "Le badge entrepreneurial validé par le Ministère des Startups a ouvert des portes incroyables pour mon projet.", badge: "bronze", initials: "TO" },
];

export default function HomePage() {
  const featured = formations.filter((f) => f.featured).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: VITRINE_SOFT }}>
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center overflow-hidden">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          className="object-fill object-center"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to right, rgba(17,24,39,0.88) 0%, rgba(17,24,39,0.7) 55%, ${VITRINE_DARK}80 100%)` }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/90 mb-4">
              Plateforme professionnelle · Certification · Insertion
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6 text-white">
              Apprenez aujourd&apos;hui,
              <br />
              <span className="text-white">évoluez demain.</span>
            </h1>
            <p className="text-lg text-white/90 mb-4 leading-relaxed">
              KAFAATI.DZ accompagne les chercheurs d&apos;emploi, les apprenants et les entreprises dans la valorisation de leurs compétences.
            </p>
            <p className="text-base text-white/75 mb-8">
              Formations certifiantes · Badges numériques · Passeport digital partageable avec les recruteurs.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/auth/register">
                <Button size="lg" style={{ backgroundColor: "white", color: VITRINE_DARK }}>Commencer gratuitement <ChevronRight size={18} /></Button>
              </Link>
              <Link href="/formations">
                <Button variant="whiteOutline" size="lg">
                  Explorer les formations
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ─────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: VITRINE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="flex items-center gap-3 text-white">
                <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-2xl font-black">{s.value}</div>
                  <div className="text-sm text-white/80">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Who is concerned ──────────────────────────────────────────────── */}
      <section className="py-16" style={{ backgroundColor: VITRINE_SOFT }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-gray-900 mb-2">Qui est concerné ?</h2>
            <p className="text-gray-500 text-sm">KAFAATI.DZ s'adapte à chaque profil professionnel</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: UserSearch, label: "Chercheur d'emploi", desc: "Certifiez vos compétences gratuitement, obtenez votre Badge Bronze et votre passeport partageable avec les recruteurs.", href: "/chercheur-emploi" },
              { icon: Briefcase, label: "Cadre professionnel", desc: "Déjà en poste ? Certifiez vos compétences, obtenez un passeport digital et progressez vers les badges Argent et Or.", href: "/chercheur-emploi" },
              { icon: Building2, label: "Entreprise", desc: "Planifiez et suivez la montée en compétences de vos équipes. Club RH, CVthèque certifiée et module Premium.", href: "/entreprise" },
              { icon: Lightbulb, label: "Porteur de projet", desc: "De l'idée à la startup : validez votre projet et obtenez les accréditations des ministères partenaires.", href: "/formations?category=porteur_projet" },
            ].map((item) => {
              const Icon = item.icon;
              return (
              <div key={item.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${VITRINE}15` }}>
                  <Icon size={22} style={{ color: VITRINE }} strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.label}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{item.desc}</p>
                <Link href={item.href} className="flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all" style={{ color: VITRINE }}>
                  En savoir plus <ArrowRight size={14} />
                </Link>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Journey Steps ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900 mb-3">Votre parcours en 4 étapes</h2>
            <p className="text-gray-500">Du premier contact à la certification reconnue par les grands employeurs</p>
          </ScrollReveal>
          <JourneySteps />
          <div className="text-center mt-10">
            <Link href="/chercheur-emploi">
              <Button size="lg" style={{ backgroundColor: VITRINE, color: "white" }}>Voir le parcours complet <ArrowRight size={18} /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured formations ───────────────────────────────────────────── */}
      <section className="py-16" style={{ backgroundColor: VITRINE_SOFT }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-gray-900">Formations phares</h2>
              <p className="text-gray-500 text-sm mt-1">Les programmes les plus populaires de la plateforme</p>
            </div>
            <Link href="/formations" className="text-sm font-semibold hover:underline flex items-center gap-1" style={{ color: VITRINE }}>
              Voir toutes <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((f) => <FormationCard key={f.id} formation={f} />)}
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────────────────── */}
      <section className="py-20 text-white" style={{ backgroundColor: VITRINE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white mb-3">Tout ce dont vous avez besoin</h2>
            <p className="text-white/80 max-w-xl mx-auto">Une plateforme complète de bout en bout, du diagnostic jusqu'au passeport digital partageable.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="p-6 rounded-2xl bg-white border border-white/20 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${VITRINE}15` }}>
                  <Icon size={21} style={{ color: VITRINE }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Badges & Passport ─────────────────────────────────────────────── */}
      <section className="py-20 text-white" style={{ background: `linear-gradient(to bottom right, ${VITRINE_DARK}, ${VITRINE_DEEP})` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-black mb-4 text-white">
                Votre progression,<br />
                <span className="text-white/90">certifiée et partageable</span>
              </h2>
              <p className="text-white/80 mb-8 leading-relaxed">
                Chaque formation validée vous rapporte un badge numérique, alimentant votre passeport digital universel — consultable par les recruteurs, incubateurs et partenaires institutionnels.
              </p>
              <div className="space-y-3">
                {([
                  { level: "bronze" as BadgeLevel, medalClass: "text-amber-500", bg: "bg-amber-500/10", desc: "Gratuit · Certification initiale · CV transmis à l'ANEM" },
                  { level: "silver" as BadgeLevel, medalClass: "text-gray-400", bg: "bg-gray-400/10", desc: "Maîtrise intermédiaire · Validé par nos partenaires entreprises" },
                  { level: "or" as BadgeLevel, medalClass: "text-yellow-500", bg: "bg-yellow-500/10", desc: "Excellence certifiée · Reconnu par Sonatrach, Sonelgaz, Cevital..." },
                ]).map((b) => (
                  <div key={b.level} className="flex items-center gap-4 bg-white/10 rounded-xl px-4 py-3 border border-white/10">
                    <div className={`w-10 h-10 rounded-lg ${b.bg} flex items-center justify-center shrink-0`}>
                      <Medal size={20} className={b.medalClass} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white">Badge {b.level === "or" ? "Or" : b.level === "silver" ? "Argent" : "Bronze"}</div>
                      <div className="text-xs text-white/70">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Passport preview */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white" style={{ backgroundColor: VITRINE }}>LM</div>
                <div>
                  <div className="font-bold text-white">Lina Meziane</div>
                  <div className="text-xs text-white/70">Développeuse Web · Alger</div>
                </div>
                <div className="ml-auto text-xs bg-white/15 text-white px-2 py-1 rounded-full">Passeport actif</div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-5 text-center">
                {[{ v: "3", l: "Formations" }, { v: "1", l: "Badge" }, { v: "67%", l: "Progression" }].map((s) => (
                  <div key={s.l} className="bg-white/5 rounded-lg py-3">
                    <div className="text-xl font-bold text-white">{s.v}</div>
                    <div className="text-xs text-white/70">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm">
                {["Marketing Digital ✓", "Développement Web Full-Stack (67%)", "Communication Professionnelle ✓"].map((sk) => (
                  <div key={sk} className="flex items-center gap-2 text-white/85 text-xs">
                    <div className="w-1.5 h-1.5 bg-white rounded-full shrink-0" />
                    {sk}
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-4 text-xs text-white/70">
                  <span className="flex items-center gap-1.5"><Share2 size={14} /> LinkedIn</span>
                  <span className="flex items-center gap-1.5"><MessageCircle size={14} /> WhatsApp</span>
                  <span className="flex items-center gap-1.5"><Mail size={14} /> Email</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partners ──────────────────────────────────────────────────────── */}
      <section id="partners" className="py-16" style={{ backgroundColor: VITRINE_SOFT }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-gray-900 mb-2">Partenaires institutionnels</h2>
            <p className="text-gray-500 text-sm">Des ministères et organismes qui donnent de la valeur à vos certifications</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {partners.map((p) => (
              <div key={p.id} className="bg-white border border-gray-100 rounded-2xl p-5 text-center hover:shadow-md hover:border-[#3e8a88]/25 transition-all">
                <div className="text-3xl mb-2">{p.logo}</div>
                <div className="font-bold text-sm text-gray-900">{p.shortName}</div>
                <div className="text-xs text-gray-400 mt-1 line-clamp-2">{p.role.split("&")[0]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Clients ───────────────────────────────────────────────────────── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-gray-900 mb-2">Nos clients</h2>
            <p className="text-gray-500 text-sm">Ils font confiance à KAFAATI.DZ pour la montée en compétences de leurs équipes</p>
          </div>
          <div className="px-6 lg:px-10">
            <ClientsCarousel clients={clients} />
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────────────────────── */}
      <section id="pricing" className="py-20" style={{ backgroundColor: VITRINE_SOFT }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900 mb-2">Choisissez votre plan</h2>
            <p className="text-gray-500">Commencez gratuitement, évoluez selon vos besoins</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {subscriptionPlans.map((plan) => (
              <div key={plan.id}
                className={`rounded-2xl p-7 flex flex-col ${
                  plan.highlighted
                    ? "text-white shadow-xl scale-105 ring-2 ring-[#3e8a88]"
                    : "bg-white border border-gray-100 shadow-sm"
                }`}
                style={plan.highlighted ? { backgroundColor: VITRINE } : undefined}>
                {plan.highlighted && (
                  <div className="text-xs font-bold bg-white/20 rounded-full px-3 py-1 w-fit mb-4 text-white">⭐ Recommandé</div>
                )}
                <h3 className={`text-xl font-black mb-1 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>{plan.name}</h3>
                <p className={`text-sm mb-5 ${plan.highlighted ? "text-white/85" : "text-gray-500"}`}>{plan.description}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`text-3xl font-black ${plan.highlighted ? "text-white" : "text-gray-900"}`}>{plan.priceLabel}</span>
                </div>
                {plan.period && <div className={`text-xs mb-5 ${plan.highlighted ? "text-white/75" : "text-gray-400"}`}>/ {plan.period}</div>}
                <ul className="space-y-2.5 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle size={15} className={`shrink-0 mt-0.5 ${plan.highlighted ? "text-white/90" : ""}`} style={plan.highlighted ? undefined : { color: VITRINE }} />
                      <span className={plan.highlighted ? "text-white/90" : "text-gray-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/register" className="mt-6">
                  <Button className="w-full"
                    style={plan.highlighted ? { backgroundColor: "white", color: VITRINE_DARK } : { backgroundColor: VITRINE, color: "white" }}>
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────────── */}
      <section className="py-16 text-white" style={{ backgroundColor: VITRINE_DARK }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-center text-white mb-8">Ce que disent nos utilisateurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl p-6 border border-white/15 bg-white/10 hover:bg-white/15 transition-colors">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-white/90 text-sm leading-relaxed mb-4">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: VITRINE }}>{t.initials}</div>
                  <div>
                    <div className="font-semibold text-sm text-white">{t.name}</div>
                    <div className="text-xs text-white/70">{t.role}</div>
                  </div>
                  <div className="ml-auto shrink-0">
                    <BadgeChip level={t.badge} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-16 text-white" style={{ backgroundColor: VITRINE }}>
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-black mb-4 text-white">Prêt à développer vos compétences ?</h2>
          <p className="text-white/85 mb-8">Rejoignez 1 800+ professionnels qui font confiance à KAFAATI.DZ · Badge Bronze gratuit</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/auth/register">
              <Button size="lg" style={{ backgroundColor: "white", color: VITRINE_DARK }}>Créer mon compte gratuitement</Button>
            </Link>
            <Link href="/formations">
              <Button size="lg" variant="whiteOutline">Explorer les formations</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
