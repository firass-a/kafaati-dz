"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAppStore } from "@/lib/store/AppProvider";

export default function DashboardAuthGate({ children }: { children: React.ReactNode }) {
  const { state, isHydrated } = useAppStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isHydrated) return;
    if (!state.session.isAuthenticated) {
      router.replace(`/auth/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isHydrated, state.session.isAuthenticated, router, pathname]);

  if (!isHydrated) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm min-h-[50vh]">
        Chargement de votre session…
      </div>
    );
  }

  if (!state.session.isAuthenticated) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm min-h-[50vh]">
        Redirection…
      </div>
    );
  }

  return <>{children}</>;
}
