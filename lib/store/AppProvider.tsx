"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { catalogueMetiers, currentUser, formations } from "@/lib/data";
import { defaultAppState, STORAGE_KEY } from "./defaults";
import { createEnterpriseSession, type EnterpriseLoginOptions } from "./enterpriseMock";
import { createConsultantSession } from "./consultantMock";
import type { AppState, CartItem, JobSeekerJourney, SimulationRecord, EnterpriseProfile, EnterpriseCandidate, EnterpriseState, EnterpriseEmployee } from "./types";
import type { UserRole } from "@/lib/data";

export function cartItemTitle(item: CartItem): string {
  if (item.type === "formation") {
    return formations.find((f) => f.id === item.id)?.title ?? item.id;
  }
  return catalogueMetiers.find((c) => c.id === item.id)?.title ?? item.id;
}

export function cartItemPrice(item: CartItem): number {
  if (item.type === "formation") {
    return formations.find((f) => f.id === item.id)?.price ?? 0;
  }
  return catalogueMetiers.find((c) => c.id === item.id)?.prix ?? 0;
}

interface AppContextValue {
  state: AppState;
  cartCount: number;
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  isInCart: (type: CartItem["type"], id: string) => boolean;
  simulateCart: () => SimulationRecord[];
  simulateDirect: (item: CartItem) => SimulationRecord;
  updateJourney: (patch: Partial<JobSeekerJourney>) => void;
  updateStep3: (patch: Partial<JobSeekerJourney["step3"]>) => void;
  activateSubscription: () => void;
  validateBronze: () => void;
  login: (role?: UserRole, options?: EnterpriseLoginOptions) => void;
  logout: () => void;
  resetPrototype: () => void;
  isHydrated: boolean;
  updateEnterpriseProfile: (patch: Partial<EnterpriseProfile>) => void;
  submitEnterpriseProfile: () => void;
  subscribeEnterprise: () => void;
  schedulePremiumRdv: (date: string, time: string) => void;
  advancePremiumTunnel: () => void;
  activatePremium: () => void;
  setDiagnosticMethod: (method: EnterpriseState["diagnosticMethod"]) => void;
  completeDiagnostic: () => void;
  addEnterpriseCandidate: (c: Omit<EnterpriseCandidate, "id">) => void;
  addEnterpriseEmployee: (e: Omit<EnterpriseEmployee, "id" | "matricule"> & { matricule?: string }) => void;
  sendEvaluationSheet: (sheetId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultAppState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Purge legacy persisted state — session lives in memory only for this tab
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setIsHydrated(true);
  }, []);

  const persist = useCallback((updater: (prev: AppState) => AppState) => {
    setState(updater);
  }, []);

  const addToCart = useCallback((item: CartItem) => {
    persist((prev) => {
      const exists = prev.cart.some((c) => c.type === item.type && c.id === item.id);
      if (exists) return prev;
      return { ...prev, cart: [...prev.cart, item] };
    });
  }, [persist]);

  const removeFromCart = useCallback((index: number) => {
    persist((prev) => ({
      ...prev,
      cart: prev.cart.filter((_, i) => i !== index),
    }));
  }, [persist]);

  const clearCart = useCallback(() => {
    persist((prev) => ({ ...prev, cart: [] }));
  }, [persist]);

  const isInCart = useCallback(
    (type: CartItem["type"], id: string) =>
      state.cart.some((c) => c.type === type && c.id === id),
    [state.cart]
  );

  const simulateDirect = useCallback((item: CartItem) => {
    const user = currentUser;
    const record: SimulationRecord = {
      id: `sim-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      itemTitle: cartItemTitle(item),
      formationId: item.type === "formation" ? item.id : undefined,
      catalogueId: item.type === "catalogue" ? item.id : undefined,
      partnerId: item.type === "catalogue" ? item.partnerId : undefined,
      status: "simulation",
      createdAt: new Date().toISOString(),
    };

    persist((prev) => ({
      ...prev,
      simulations: [record, ...prev.simulations],
    }));

    return record;
  }, [persist]);

  const simulateCart = useCallback(() => {
    const user = currentUser;
    const records: SimulationRecord[] = state.cart.map((item, i) => ({
      id: `sim-${Date.now()}-${i}`,
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      itemTitle: cartItemTitle(item),
      formationId: item.type === "formation" ? item.id : undefined,
      catalogueId: item.type === "catalogue" ? item.id : undefined,
      partnerId: item.type === "catalogue" ? item.partnerId : undefined,
      status: "simulation" as const,
      createdAt: new Date().toISOString(),
    }));

    persist((prev) => ({
      ...prev,
      simulations: [...records, ...prev.simulations],
    }));

    return records;
  }, [state.cart, persist]);

  const updateJourney = useCallback((patch: Partial<JobSeekerJourney>) => {
    persist((prev) => ({
      ...prev,
      journey: { ...prev.journey, ...patch },
    }));
  }, [persist]);

  const updateStep3 = useCallback((patch: Partial<JobSeekerJourney["step3"]>) => {
    persist((prev) => ({
      ...prev,
      journey: {
        ...prev.journey,
        step3: { ...prev.journey.step3, ...patch },
      },
    }));
  }, [persist]);

  const activateSubscription = useCallback(() => {
    const expires = new Date();
    expires.setFullYear(expires.getFullYear() + 1);
    persist((prev) => ({
      ...prev,
      journey: {
        ...prev.journey,
        subscriptionActive: true,
        subscriptionExpiresAt: expires.toISOString(),
      },
    }));
  }, [persist]);

  const validateBronze = useCallback(() => {
    persist((prev) => ({
      ...prev,
      journey: { ...prev.journey, bronzeValidated: true },
    }));
  }, [persist]);

  const resetPrototype = useCallback(() => {
    setState(defaultAppState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const login = useCallback((role: UserRole = "job_seeker", options?: EnterpriseLoginOptions) => {
    const userId =
      role === "enterprise" ? "u1"
      : role === "project_holder" ? "u3"
      : role === "consultant" ? "u4"
      : "u2";
    setState({
      ...defaultAppState,
      session: { isAuthenticated: true, userId, role },
      enterprise: role === "enterprise" ? createEnterpriseSession(options) : defaultAppState.enterprise,
      consultant: role === "consultant" ? createConsultantSession() : defaultAppState.consultant,
    });
  }, []);

  const updateEnterpriseProfile = useCallback((patch: Partial<EnterpriseProfile>) => {
    persist((prev) => ({
      ...prev,
      enterprise: { ...prev.enterprise, profile: { ...prev.enterprise.profile, ...patch } },
    }));
  }, [persist]);

  const submitEnterpriseProfile = useCallback(() => {
    persist((prev) => ({
      ...prev,
      enterprise: { ...prev.enterprise, profile: { ...prev.enterprise.profile, submitted: true } },
    }));
  }, [persist]);

  const subscribeEnterprise = useCallback(() => {
    const expires = new Date();
    expires.setFullYear(expires.getFullYear() + 1);
    persist((prev) => ({
      ...prev,
      enterprise: {
        ...prev.enterprise,
        subscriptionActive: true,
        subscriptionExpiresAt: expires.toISOString(),
      },
    }));
  }, [persist]);

  const schedulePremiumRdv = useCallback((date: string, time: string) => {
    persist((prev) => ({
      ...prev,
      enterprise: {
        ...prev.enterprise,
        premiumStatus: "rdv_scheduled",
        premiumRdv: { date, time },
        premiumTunnelStep: Math.max(prev.enterprise.premiumTunnelStep, 1),
      },
    }));
  }, [persist]);

  const advancePremiumTunnel = useCallback(() => {
    persist((prev) => {
      const next = Math.min(prev.enterprise.premiumTunnelStep + 1, 5);
      return {
        ...prev,
        enterprise: {
          ...prev.enterprise,
          premiumTunnelStep: next,
          premiumStatus: next >= 5 ? "active" : prev.enterprise.premiumStatus,
        },
      };
    });
  }, [persist]);

  const activatePremium = useCallback(() => {
    persist((prev) => ({
      ...prev,
      enterprise: {
        ...prev.enterprise,
        premiumStatus: "active",
        premiumTunnelStep: 5,
        diagnosticComplete: false,
        trainingPlanValidated: false,
      },
    }));
  }, [persist]);

  const setDiagnosticMethod = useCallback((method: EnterpriseState["diagnosticMethod"]) => {
    persist((prev) => ({
      ...prev,
      enterprise: { ...prev.enterprise, diagnosticMethod: method },
    }));
  }, [persist]);

  const completeDiagnostic = useCallback(() => {
    persist((prev) => ({
      ...prev,
      enterprise: {
        ...prev.enterprise,
        diagnosticComplete: true,
        trainingPlanValidated: true,
      },
    }));
  }, [persist]);

  const addEnterpriseCandidate = useCallback((c: Omit<EnterpriseCandidate, "id">) => {
    persist((prev) => ({
      ...prev,
      enterprise: {
        ...prev.enterprise,
        candidates: [...prev.enterprise.candidates, { ...c, id: `c-${Date.now()}` }],
      },
    }));
  }, [persist]);

  const addEnterpriseEmployee = useCallback((e: Omit<EnterpriseEmployee, "id" | "matricule"> & { matricule?: string }) => {
    persist((prev) => {
      const matricule = e.matricule || `EMP-${String(prev.enterprise.employees.length + 1).padStart(4, "0")}`;
      const employee: EnterpriseEmployee = { ...e, id: `e-${Date.now()}`, matricule };
      return {
        ...prev,
        enterprise: {
          ...prev.enterprise,
          employees: [...prev.enterprise.employees, employee],
        },
      };
    });
  }, [persist]);

  const sendEvaluationSheet = useCallback((sheetId: string) => {
    persist((prev) => ({
      ...prev,
      consultant: {
        ...prev.consultant,
        evaluationSheets: prev.consultant.evaluationSheets.map((s) =>
          s.id === sheetId
            ? { ...s, status: "envoyee" as const, sentAt: new Date().toISOString() }
            : s
        ),
      },
    }));
  }, [persist]);

  const logout = useCallback(() => {
    setState(defaultAppState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({
      state,
      cartCount: state.cart.length,
      addToCart,
      removeFromCart,
      clearCart,
      isInCart,
      simulateCart,
      simulateDirect,
      updateJourney,
      updateStep3,
      activateSubscription,
      validateBronze,
      login,
      logout,
      resetPrototype,
      isHydrated,
      updateEnterpriseProfile,
      submitEnterpriseProfile,
      subscribeEnterprise,
      schedulePremiumRdv,
      advancePremiumTunnel,
      activatePremium,
      setDiagnosticMethod,
      completeDiagnostic,
      addEnterpriseCandidate,
      addEnterpriseEmployee,
      sendEvaluationSheet,
    }),
    [
      state,
      addToCart,
      removeFromCart,
      clearCart,
      isInCart,
      simulateCart,
      simulateDirect,
      updateJourney,
      updateStep3,
      activateSubscription,
      validateBronze,
      login,
      logout,
      resetPrototype,
      isHydrated,
      updateEnterpriseProfile,
      submitEnterpriseProfile,
      subscribeEnterprise,
      schedulePremiumRdv,
      advancePremiumTunnel,
      activatePremium,
      setDiagnosticMethod,
      completeDiagnostic,
      addEnterpriseCandidate,
      addEnterpriseEmployee,
      sendEvaluationSheet,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppStore must be used within AppProvider");
  return ctx;
}

export function useAppStoreOptional() {
  return useContext(AppContext);
}
