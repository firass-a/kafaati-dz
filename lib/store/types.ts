import type { EnrollmentStatus, UserRole } from "@/lib/data";

export type CartItem =
  | { type: "formation"; id: string }
  | { type: "catalogue"; id: string; partnerId?: string };

export interface SimulationRecord {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  itemTitle: string;
  formationId?: string;
  catalogueId?: string;
  partnerId?: string;
  status: EnrollmentStatus;
  createdAt: string;
}

export interface JobSeekerJourney {
  cvDeposited: boolean;
  cvSource: "voluntary" | "anem" | null;
  competenceId: string | null;
  academyBooked: boolean;
  academySlot: { date: string; time: string } | null;
  bronzeValidated: boolean;
  subscriptionActive: boolean;
  subscriptionExpiresAt: string | null;
  step3: {
    wantsPartnerBadges: boolean | null;
    wantsGuidance: boolean | null;
    partnerId: string | null;
    catalogueId: string | null;
  };
}

export interface UserSession {
  isAuthenticated: boolean;
  userId: string;
  role: UserRole;
}

export interface EnterpriseProfile {
  raisonSociale: string;
  nif: string;
  effectif: string;
  secteur: string;
  contactName: string;
  telephone: string;
  email: string;
  submitted: boolean;
}

export interface EnterpriseCandidate {
  id: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  poste: string;
  diplome: string;
  competencesAcquises: string;
  competencesManquantes: string;
  competencesADevelopper: string;
}

export type EmployeeEnrollmentStatus = "programme" | "inscrit" | "en_cours" | "termine";

export interface EnterpriseEmployee {
  id: string;
  matricule: string;
  nom: string;
  prenom: string;
  poste: string;
  direction: string;
  formationId: string;
  formationTitle: string;
  session: string;
  status: EmployeeEnrollmentStatus;
  progress: number;
}

export interface EnterpriseScheduledFormation {
  id: string;
  formationId: string;
  title: string;
  session: string;
  lieu: string;
  inscrits: number;
  status: "programme" | "en_cours" | "termine";
}

export interface EnterpriseState {
  profile: EnterpriseProfile;
  subscriptionActive: boolean;
  subscriptionExpiresAt: string | null;
  premiumStatus: "locked" | "rdv_scheduled" | "active";
  premiumRdv: { date: string; time: string } | null;
  premiumTunnelStep: number;
  diagnosticMethod: "autodiagnostic" | "atelier" | "expert" | null;
  diagnosticComplete: boolean;
  trainingPlanValidated: boolean;
  candidates: EnterpriseCandidate[];
  employees: EnterpriseEmployee[];
  scheduledFormations: EnterpriseScheduledFormation[];
}

export interface ConsultantLearner {
  id: string;
  prenom: string;
  nom: string;
  email: string;
  poste?: string;
  progress: number;
  lastScore?: number;
}

export interface ConsultantGroup {
  id: string;
  name: string;
  formationId: string;
  formationTitle: string;
  type: "open" | "enterprise";
  enterpriseName?: string;
  session: string;
  learnersCount: number;
  progress: number;
  learners: ConsultantLearner[];
}

export interface ConsultantScheduledSession {
  id: string;
  formationId: string;
  title: string;
  groupId: string;
  groupName: string;
  date: string;
  time: string;
  lieu: string;
  mode: "presentiel" | "distanciel" | "hybride";
  participants: number;
  status: "programme" | "en_cours" | "termine";
  enterpriseName?: string;
}

export type EvaluationSheetStatus = "brouillon" | "envoyee" | "recue" | "completee";

export interface ConsultantEvaluationSheet {
  id: string;
  ref: string;
  title: string;
  type: "chaud" | "froid";
  formationId: string;
  formationTitle: string;
  enterpriseName: string;
  enterpriseContact: string;
  groupId: string;
  groupName: string;
  sentAt: string | null;
  dueDate: string;
  status: EvaluationSheetStatus;
  candidatesCount: number;
  completedCount: number;
}

export interface ConsultantState {
  consultantId: string;
  groups: ConsultantGroup[];
  scheduledSessions: ConsultantScheduledSession[];
  evaluationSheets: ConsultantEvaluationSheet[];
}

export interface AppState {
  session: UserSession;
  cart: CartItem[];
  simulations: SimulationRecord[];
  journey: JobSeekerJourney;
  enterprise: EnterpriseState;
  consultant: ConsultantState;
}
