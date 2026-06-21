"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store/AppProvider";
import MetierApp from "@/components/entreprise/MetierApp";

export default function MetierPage() {
  const router = useRouter();
  const { state, isHydrated } = useAppStore();
  const { premiumStatus } = state.enterprise;
  const isEnterprise = state.session.role === "enterprise";

  useEffect(() => {
    if (!isHydrated) return;
    if (!isEnterprise) {
      router.replace("/dashboard");
      return;
    }
    if (premiumStatus !== "active") {
      router.replace("/dashboard/entreprise/premium");
    }
  }, [isHydrated, isEnterprise, premiumStatus, router]);

  if (!isHydrated || premiumStatus !== "active" || !isEnterprise) {
    return (
      <div className="py-16 text-center text-sm text-gray-400">Chargement…</div>
    );
  }

  return <MetierApp />;
}
