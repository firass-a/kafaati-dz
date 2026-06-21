export type PrototypeItemStatus = "done" | "partial" | "planned";

export interface PrototypePlanModule {
  id: string;
  name: string;
  specRef: string;
  status: PrototypeItemStatus;
  route?: string;
  note?: string;
}

export interface PrototypePlanPhase {
  id: string;
  title: string;
  description: string;
  modules: PrototypePlanModule[];
}

export const prototypePlanMeta = {
  projectName: "KAFAATI.DZ PROTOTYPE",
  version: "1.0",
  date: "2025",
  objective:
    "Plateforme e-commerce de formation, évaluation des compétences, badges numériques et passeport digital — prototype fonctionnel sans paiement réel.",
};

/** Plan initial (cahier des charges) vs état réalisé au prototype — mis à jour manuellement */
export const prototypePlanPhases: PrototypePlanPhase[] = [
  {
    id: "vitrine",
    title: "Vitrine publique",
    description: "Site web public · CMSN / KAFAATI.DZ",
    modules: [
      { id: "home", name: "Page d'accueil", specRef: "§3 — Présentation, services, partenaires, tarifs", status: "done", route: "/" },
      { id: "formations-pub", name: "Catalogue formations public", specRef: "§3 — Filtres catégorie, niveau, type", status: "done", route: "/formations" },
      { id: "formation-detail", name: "Fiche formation détaillée", specRef: "§3 — Objectifs, programme, prix HT, CTA", status: "done", route: "/formations/f1" },
      { id: "chercheur-vitrine", name: "Page Chercheur d'emploi", specRef: "§4 — Parcours Bronze / Passeport / Argent-Or", status: "done", route: "/chercheur-emploi" },
      { id: "entreprise-vitrine", name: "Application vitrine Entreprise", specRef: "§5 P1 — Accueil, Catalogue, Abonnement, Premium", status: "done", route: "/entreprise" },
      { id: "pricing", name: "Grilles tarifaires", specRef: "§3 — Bronze, Passeport 1 000 DA, Club RH 35 000 DA", status: "done", route: "/#pricing" },
      { id: "partners-clients", name: "Partenaires & clients", specRef: "§3 — ANEM, Sonatrach, logos institutionnels", status: "done", route: "/#partners" },
    ],
  },
  {
    id: "auth",
    title: "Authentification & profils",
    description: "Inscription / connexion multi-rôles",
    modules: [
      { id: "login", name: "Connexion", specRef: "§2 — Entreprise, Chercheur, Porteur, Consultant", status: "done", route: "/auth/login" },
      { id: "register", name: "Inscription multi-profils", specRef: "§2 — 5 profils utilisateurs", status: "partial", route: "/auth/register", note: "UI complète · validation backend simulée" },
      { id: "session", name: "Session prototype (mémoire)", specRef: "§6 — Données en session navigateur", status: "done", note: "Reset à la déconnexion / refresh" },
    ],
  },
  {
    id: "chercheur",
    title: "Chercheur d'emploi — Parcours",
    description: "Workflow interactif 3 étapes",
    modules: [
      { id: "parcours-1", name: "Étape 1 — Badge Bronze", specRef: "§4.1 — CV, compétence, RDV Academy, validation", status: "done", route: "/dashboard/chercheur-emploi" },
      { id: "parcours-2", name: "Étape 2 — Passeport digital", specRef: "§4.2 — Abonnement 1 000 DA/an, partage public", status: "done", route: "/dashboard/passeport" },
      { id: "parcours-3", name: "Étape 3 — Badges Argent & Or", specRef: "§4.3 — Partenaire certifiant, catalogue métiers", status: "done", route: "/dashboard/chercheur-emploi" },
      { id: "passeport-public", name: "Passeport public partageable", specRef: "§4.2 — URL publique /passeport/[id]", status: "done", route: "/passeport/u2" },
      { id: "anem-flow", name: "Flux ANEM (CV entrant)", specRef: "§4.1 — Réception CV ANEM + email CMSN", status: "partial", note: "Simulation bouton · pas d'email réel" },
      { id: "notifications", name: "Emails & alertes emploi", specRef: "§4.2 — Notifications ANEM / privé", status: "planned", note: "Hors scope prototype v1" },
    ],
  },
  {
    id: "entreprise",
    title: "Entreprise — Espace connecté",
    description: "Club RH + module Premium",
    modules: [
      { id: "ent-profil", name: "Profil entreprise", specRef: "§5 P1 — Raison sociale, NIF, effectif, contact", status: "done", route: "/dashboard/entreprise/profil" },
      { id: "ent-salaries", name: "Gestion salariés & inscriptions", specRef: "§5 P2 — Tableau salariés, ajout collaborateur", status: "done", route: "/dashboard/entreprise/salaries" },
      { id: "ent-sessions", name: "Formations programmées", specRef: "§5 P2 — Sessions planifiées entreprise", status: "done", route: "/dashboard/entreprise/sessions" },
      { id: "ent-abo", name: "Abonnement Club RH", specRef: "§5 P1 — 35 000 DA HT/an, simulation", status: "done", route: "/dashboard/entreprise/abonnement" },
      { id: "ent-premium", name: "Tunnel Premium & RDV expert", specRef: "§5 P1 — 5 étapes commerciales", status: "done", route: "/dashboard/entreprise/premium" },
      { id: "ent-metier", name: "Application Métier Premium", specRef: "§5 P2 — Diagnostic, formation, reporting, passeport", status: "partial", route: "/dashboard/entreprise/metier", note: "UI complète · données simulées" },
      { id: "ent-eval", name: "Fiches évaluation à froid (RH)", specRef: "§5 P2 — PDF/Word, notes manager", status: "partial", note: "Boutons téléchargement · pas de fichier réel" },
    ],
  },
  {
    id: "consultant",
    title: "Consultant / Formateur",
    description: "Groupes, sessions, évaluations",
    modules: [
      { id: "cons-groupes", name: "Mes groupes d'apprenants", specRef: "§2 — Groupes entreprise & ouverts", status: "done", route: "/dashboard/consultant/groupes" },
      { id: "cons-formations", name: "Mes formations", specRef: "§2 — Formations animées par le consultant", status: "done", route: "/dashboard/consultant/formations" },
      { id: "cons-sessions", name: "Sessions programmées", specRef: "§2 — Calendrier présentiel / distanciel", status: "done", route: "/dashboard/consultant/sessions" },
      { id: "cons-fiches", name: "Fiches d'évaluation → entreprises", specRef: "§5 — Évaluation à chaud / à froid", status: "done", route: "/dashboard/consultant/evaluations" },
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce & simulation",
    description: "Panier et pré-inscription sans paiement",
    modules: [
      { id: "cart", name: "Panier formations / catalogue", specRef: "§6 — Panier simplifié", status: "done", route: "/dashboard/cart" },
      { id: "simulation", name: "Simulation pré-inscription", specRef: "§6 — Statut simulation sans paiement", status: "done", route: "/dashboard/cart" },
      { id: "payment", name: "Paiement en ligne (CIB/Edahabia)", specRef: "§6 — Paiement réel", status: "planned", note: "Non implémenté — prototype démo" },
    ],
  },
  {
    id: "admin",
    title: "Administration & partenaires",
    description: "Back-office CMSN",
    modules: [
      { id: "admin-dash", name: "Tableau de bord admin", specRef: "§6 — Statistiques & suivi prototype", status: "done", route: "/admin" },
      { id: "admin-users", name: "Gestion utilisateurs", specRef: "§6 — CRUD utilisateurs", status: "partial", route: "/admin/users", note: "Consultation mock · pas de CRUD" },
      { id: "admin-formations", name: "Gestion formations", specRef: "§6 — CRUD formations", status: "partial", route: "/admin/formations", note: "Consultation mock · pas de CRUD" },
      { id: "admin-consultants", name: "Gestion consultants", specRef: "§6 — CRUD formateurs", status: "partial", route: "/admin/consultants", note: "Consultation mock · pas de CRUD" },
      { id: "admin-partners", name: "Vue partenaires live (ANEM)", specRef: "§6 — Simulations & badges Bronze", status: "done", route: "/admin/partners" },
    ],
  },
  {
    id: "tech",
    title: "Technique & conformité",
    description: "Hors périmètre prototype v1.0",
    modules: [
      { id: "backend", name: "API & base de données", specRef: "§6 — Persistance serveur", status: "planned" },
      { id: "iso", name: "Traçabilité ISO 10015", specRef: "§1 — Référentiel qualité complet", status: "planned" },
      { id: "gap-analysis", name: "GAP Analysis automatisée", specRef: "§1 — Écart compétences actuelles / requises", status: "partial", note: "Présenté sur vitrine · pas moteur calcul" },
    ],
  },
];

export function computePrototypeProgress(phases = prototypePlanPhases) {
  const modules = phases.flatMap((p) => p.modules);
  const total = modules.length;
  const done = modules.filter((m) => m.status === "done").length;
  const partial = modules.filter((m) => m.status === "partial").length;
  const planned = modules.filter((m) => m.status === "planned").length;
  const score = Math.round(((done + partial * 0.5) / total) * 100);
  return { total, done, partial, planned, score };
}
