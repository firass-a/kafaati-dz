import type { AppState, JobSeekerJourney, UserSession, EnterpriseProfile, EnterpriseState, EnterpriseCandidate, EnterpriseEmployee, ConsultantState } from "./types";
import type { UserRole } from "@/lib/data";

export const defaultJourney: JobSeekerJourney = {
  cvDeposited: false,
  cvSource: null,
  competenceId: null,
  academyBooked: false,
  academySlot: null,
  bronzeValidated: false,
  subscriptionActive: false,
  subscriptionExpiresAt: null,
  step3: {
    wantsPartnerBadges: null,
    wantsGuidance: null,
    partnerId: null,
    catalogueId: null,
  },
};

export const defaultSession: UserSession = {
  isAuthenticated: false,
  userId: "u2",
  role: "job_seeker",
};

export const defaultEnterprise: EnterpriseState = {
  profile: {
    raisonSociale: "",
    nif: "",
    effectif: "",
    secteur: "",
    contactName: "",
    telephone: "",
    email: "",
    submitted: false,
  },
  subscriptionActive: false,
  subscriptionExpiresAt: null,
  premiumStatus: "locked",
  premiumRdv: null,
  premiumTunnelStep: 0,
  diagnosticMethod: null,
  diagnosticComplete: false,
  trainingPlanValidated: false,
  employees: [],
  scheduledFormations: [],
  candidates: [],
};

export const defaultConsultant: ConsultantState = {
  consultantId: "c1",
  groups: [],
  scheduledSessions: [],
  evaluationSheets: [],
};

export const defaultAppState: AppState = {
  session: defaultSession,
  cart: [],
  simulations: [],
  journey: defaultJourney,
  enterprise: defaultEnterprise,
  consultant: defaultConsultant,
};

export const STORAGE_KEY = "kafaati-app-state";
