"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  BookOpen, FileText, ShoppingCart, UserCircle,
  Users, Calendar, CreditCard, Building2, BarChart3, Lock,
  GraduationCap, ClipboardList,
} from "lucide-react";
import { useAppStore } from "@/lib/store/AppProvider";
import { users } from "@/lib/data";

function isNavActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type NavItem = { href: string; icon: typeof Users; label: string; showCount?: boolean };

function NavGroup({ label, items, pathname, cartCount }: { label: string; items: NavItem[]; pathname: string; cartCount: number }) {
  return (
    <div>
      <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-400">{label}</p>
      <div className="space-y-0.5">
        {items.map(({ href, icon: Icon, label, showCount }) => {
          const active = isNavActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-[#047857] text-white font-semibold shadow-sm"
                  : "text-gray-600 hover:bg-emerald-50 hover:text-[#047857]"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon size={16} className="shrink-0 opacity-80" />
                <span className="truncate">{label}</span>
              </span>
              {showCount && cartCount > 0 && (
                <span className={`text-xs px-1.5 py-0.5 rounded min-w-[1.25rem] text-center ${
                  active ? "bg-white/20 text-white" : "bg-gray-200 text-gray-700"
                }`}>
                  {cartCount}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function DashboardSidebar() {
  const pathname = usePathname();
  const { cartCount, state } = useAppStore();
  const role = state.session.role;
  const isEnterprise = role === "enterprise";
  const isConsultant = role === "consultant";
  const premiumActive = state.enterprise.premiumStatus === "active";
  const user = users.find((u) => u.id === state.session.userId) ?? users[1];
  const enterpriseName = state.enterprise.profile.raisonSociale || "Entreprise";
  const enterpriseInitials = enterpriseName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const jobSeekerLinks: NavItem[] = [
    { href: "/dashboard/chercheur-emploi", icon: UserCircle, label: "Mon parcours" },
    { href: "/dashboard/formations", icon: BookOpen, label: "Formations" },
    { href: "/dashboard/passeport", icon: FileText, label: "Mon Passeport" },
    { href: "/dashboard/cart", icon: ShoppingCart, label: "Mon Panier", showCount: true },
  ];

  const consultantLinks: NavItem[] = [
    { href: "/dashboard/consultant/groupes", icon: Users, label: "Mes groupes" },
    { href: "/dashboard/consultant/formations", icon: GraduationCap, label: "Mes formations" },
    { href: "/dashboard/consultant/sessions", icon: Calendar, label: "Sessions programmées" },
    { href: "/dashboard/consultant/evaluations", icon: ClipboardList, label: "Fiches d'évaluation" },
  ];

  const homeHref = isEnterprise
    ? "/dashboard/entreprise/salaries"
    : isConsultant
      ? "/dashboard/consultant/groupes"
      : "/dashboard/chercheur-emploi";

  return (
    <aside className="w-60 bg-white border-r border-gray-200 min-h-screen flex flex-col shrink-0">
      <div className="h-1 bg-[#047857] shrink-0" />
      <div className="px-4 py-5 border-b border-gray-100">
        <Link href={homeHref} className="inline-flex items-center gap-3 group">
          <Image
            src="/logo-icon.png"
            alt="Kafaati DZ"
            width={64}
            height={64}
            className="h-14 w-14 object-contain shrink-0"
            priority
          />
          <span className="text-base font-black text-gray-900 tracking-tight group-hover:text-[#047857] transition-colors">
            KAFAATI<span className="text-[#047857]">.DZ</span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        {isEnterprise ? (
          <>
            <NavGroup
              label="Équipe"
              pathname={pathname}
              cartCount={cartCount}
              items={[
                { href: "/dashboard/entreprise/salaries", icon: Users, label: "Salariés" },
                { href: "/dashboard/entreprise/sessions", icon: Calendar, label: "Formations" },
              ]}
            />
            <NavGroup
              label="Compte"
              pathname={pathname}
              cartCount={cartCount}
              items={[
                { href: "/dashboard/entreprise/profil", icon: Building2, label: "Profil" },
                { href: "/dashboard/entreprise/abonnement", icon: CreditCard, label: "Abonnement" },
                { href: "/dashboard/entreprise/premium", icon: Lock, label: "Premium" },
              ]}
            />
            {premiumActive && (
              <NavGroup
                label="Premium"
                pathname={pathname}
                cartCount={cartCount}
                items={[
                  { href: "/dashboard/entreprise/metier", icon: BarChart3, label: "Application Métier" },
                ]}
              />
            )}
          </>
        ) : isConsultant ? (
          <NavGroup label="Espace formateur" pathname={pathname} cartCount={cartCount} items={consultantLinks} />
        ) : (
          <NavGroup label="Menu" pathname={pathname} cartCount={cartCount} items={jobSeekerLinks} />
        )}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-xs font-bold text-[#047857]">
            {isEnterprise ? enterpriseInitials : user.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-gray-900 truncate">{isEnterprise ? enterpriseName : user.name}</div>
            <div className="text-xs text-gray-400">
              {isEnterprise ? "Entreprise" : isConsultant ? "Consultant / Formateur" : "Chercheur d'emploi"}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
