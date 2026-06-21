"use client";

import Link from "next/link";
import { useAppStore } from "@/lib/store/AppProvider";
import { users } from "@/lib/data";
import { ShoppingCart, LogOut } from "lucide-react";

export default function DashboardHeader() {
  const { cartCount, logout, state } = useAppStore();
  const role = state.session.role;
  const isEnterprise = role === "enterprise";
  const isConsultant = role === "consultant";
  const user = users.find((u) => u.id === state.session.userId) ?? users[1];

  return (
    <header className="relative h-14 shrink-0 bg-white border-b border-gray-200 px-6 flex items-center justify-between gap-4">
      <div className="min-w-0 text-sm text-gray-500 truncate">
        {!isEnterprise && !isConsultant && (
          <span className="text-gray-900 font-medium">{user.name}</span>
        )}
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {!isEnterprise && !isConsultant && (
          <Link
            href="/dashboard/cart"
            className="relative flex items-center gap-2 px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-100"
          >
            <ShoppingCart size={17} />
            <span className="hidden sm:inline">Panier</span>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 sm:static text-xs bg-gray-900 text-white px-1.5 py-0.5 rounded min-w-[1.25rem] text-center">
                {cartCount}
              </span>
            )}
          </Link>
        )}
        <button
          type="button"
          onClick={() => {
            logout();
            window.location.href = "/auth/login";
          }}
          className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-100"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Déconnexion</span>
        </button>
      </div>
    </header>
  );
}
