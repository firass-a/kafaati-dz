"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, Users, UserCheck, Building2, Shield, ChevronLeft } from "lucide-react";

const links = [
  { href: "/admin", icon: LayoutDashboard, label: "Vue d'ensemble" },
  { href: "/admin/formations", icon: BookOpen, label: "Formations" },
  { href: "/admin/users", icon: Users, label: "Utilisateurs" },
  { href: "/admin/consultants", icon: UserCheck, label: "Consultants" },
  { href: "/admin/partners", icon: Building2, label: "Partenaires" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 bg-gray-900 text-gray-300 min-h-screen flex flex-col">
      <div className="p-5 border-b border-gray-800">
        <Link href="/admin" className="flex items-center gap-3 group">
          <Image
            src="/logo-icon-transparent.png"
            alt="Kafaati DZ"
            width={48}
            height={48}
            className="h-11 w-11 object-contain shrink-0"
            priority
          />
          <span className="font-black text-white tracking-tight group-hover:text-emerald-400 transition-colors">
            KAFAATI<span className="text-[#047857]">.DZ</span>
          </span>
        </Link>
        <div className="flex items-center gap-1.5 mt-2 px-1">
          <Shield size={12} className="text-[#047857]" />
          <span className="text-xs text-gray-400 font-medium">Administration</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active ? "bg-[#047857] text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}>
              <Icon size={18} />{label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-[#047857] flex items-center justify-center text-white text-xs font-bold">AD</div>
          <div>
            <div className="text-sm font-medium text-white">Administrateur</div>
            <div className="text-xs text-gray-500">Super Admin</div>
          </div>
        </div>
        <Link href="/" className="flex items-center gap-2 mt-3 px-3 py-2 text-xs text-gray-500 hover:text-gray-300 rounded-lg hover:bg-gray-800">
          <ChevronLeft size={14} /> Retour au site
        </Link>
      </div>
    </aside>
  );
}
