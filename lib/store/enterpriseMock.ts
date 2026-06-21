import type { EnterpriseState } from "./types";
import { defaultEnterprise } from "./defaults";

const expires = new Date();
expires.setFullYear(expires.getFullYear() + 1);

export type EnterpriseLoginOptions = {
  /** Demo Sonatrach dataset (login rapide only) */
  demo?: boolean;
  organization?: string;
  contactName?: string;
  email?: string;
};

export function createEnterpriseSession(options?: EnterpriseLoginOptions): EnterpriseState {
  if (options?.demo) {
    return { ...sonatrachEnterpriseMock };
  }
  const org = options?.organization?.trim() || "";
  return {
    ...defaultEnterprise,
    profile: {
      ...defaultEnterprise.profile,
      raisonSociale: org,
      contactName: options?.contactName?.trim() || "",
      email: options?.email?.trim() || "",
      submitted: org.length > 0,
    },
  };
}

export const sonatrachEnterpriseMock: EnterpriseState = {
  profile: {
    raisonSociale: "Sonatrach",
    nif: "0000123456789",
    effectif: "120 000",
    secteur: "Énergie & Hydrocarbures",
    contactName: "Ahmed Bensalem",
    telephone: "+213 21 54 32 10",
    email: "ahmed.bensalem@sonatrach.dz",
    submitted: true,
  },
  subscriptionActive: true,
  subscriptionExpiresAt: expires.toISOString(),
  premiumStatus: "locked",
  premiumRdv: null,
  premiumTunnelStep: 0,
  diagnosticMethod: null,
  diagnosticComplete: false,
  trainingPlanValidated: false,
  employees: [
    {
      id: "e1",
      matricule: "STA-1042",
      nom: "Boualem",
      prenom: "Karim",
      poste: "Ingénieur procédés",
      direction: "Direction Production — Hassi Messaoud",
      formationId: "f1",
      formationTitle: "Management de Projet Agile",
      session: "15–20 Juin 2025",
      status: "en_cours",
      progress: 65,
    },
    {
      id: "e2",
      matricule: "STA-2087",
      nom: "Kadri",
      prenom: "Nadia",
      poste: "Chef de projet",
      direction: "Direction Projets & Développement",
      formationId: "f4",
      formationTitle: "Leadership & Intelligence Émotionnelle",
      session: "1–5 Juillet 2025",
      status: "programme",
      progress: 0,
    },
    {
      id: "e3",
      matricule: "STA-3156",
      nom: "Amrani",
      prenom: "Youcef",
      poste: "Technicien HSE",
      direction: "Direction QHSE",
      formationId: "f8",
      formationTitle: "Communication Professionnelle & Prise de Parole",
      session: "Mars 2025 (terminée)",
      status: "termine",
      progress: 100,
    },
    {
      id: "e4",
      matricule: "STA-4221",
      nom: "Saïdi",
      prenom: "Leila",
      poste: "Analyste données",
      direction: "Direction SI & Digital",
      formationId: "f9",
      formationTitle: "Power BI & Analyse de Données",
      session: "10–25 Août 2025",
      status: "inscrit",
      progress: 12,
    },
    {
      id: "e5",
      matricule: "STA-5098",
      nom: "Boudiaf",
      prenom: "Rachid",
      poste: "Responsable RH",
      direction: "Direction Capital Humain",
      formationId: "f1",
      formationTitle: "Management de Projet Agile",
      session: "15–20 Juin 2025",
      status: "en_cours",
      progress: 40,
    },
    {
      id: "e6",
      matricule: "STA-6112",
      nom: "Meziane",
      prenom: "Samira",
      poste: "Directrice adjointe",
      direction: "Direction Générale",
      formationId: "f4",
      formationTitle: "Leadership & Intelligence Émotionnelle",
      session: "1–5 Juillet 2025",
      status: "programme",
      progress: 0,
    },
    {
      id: "e7",
      matricule: "STA-7034",
      nom: "Cherif",
      prenom: "Mehdi",
      poste: "Ingénieur instrumentation",
      direction: "Direction Maintenance — Skikda",
      formationId: "f7",
      formationTitle: "Intelligence Artificielle & Machine Learning",
      session: "Septembre 2025",
      status: "inscrit",
      progress: 8,
    },
  ],
  scheduledFormations: [
    {
      id: "sf1",
      formationId: "f1",
      title: "Management de Projet Agile",
      session: "15–20 Juin 2025",
      lieu: "Centre CMSN — Alger",
      inscrits: 2,
      status: "en_cours",
    },
    {
      id: "sf2",
      formationId: "f4",
      title: "Leadership & Intelligence Émotionnelle",
      session: "1–5 Juillet 2025",
      lieu: "Centre CMSN — Oran",
      inscrits: 2,
      status: "programme",
    },
    {
      id: "sf3",
      formationId: "f9",
      title: "Power BI & Analyse de Données",
      session: "10–25 Août 2025",
      lieu: "Sonatrach — Siège, Alger (intra)",
      inscrits: 1,
      status: "programme",
    },
    {
      id: "sf4",
      formationId: "f7",
      title: "Intelligence Artificielle & Machine Learning",
      session: "Septembre 2025",
      lieu: "Centre CMSN — Alger",
      inscrits: 1,
      status: "programme",
    },
  ],
  candidates: [
    {
      id: "c1",
      nom: "Boualem",
      prenom: "Karim",
      telephone: "+213 661 12 34 56",
      email: "k.boualem@sonatrach.dz",
      poste: "Ingénieur procédés",
      diplome: "Ingénieur chimiste",
      competencesAcquises: "Gestion de projet classique; Excel avancé",
      competencesManquantes: "Gestion de projet agile; Communication inter-équipes",
      competencesADevelopper: "Leadership; Planification stratégique",
    },
    {
      id: "c2",
      nom: "Kadri",
      prenom: "Nadia",
      telephone: "+213 662 98 76 54",
      email: "n.kadri@sonatrach.dz",
      poste: "Chef de projet",
      diplome: "Master Management",
      competencesAcquises: "Pilotage de projets industriels; Reporting",
      competencesManquantes: "Intelligence émotionnelle; Gestion des conflits",
      competencesADevelopper: "Leadership; Coaching d'équipe",
    },
  ],
};
