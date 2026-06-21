"use client";

import Link from "next/link";
import Image from "next/image";
import { useAppStore } from "@/lib/store/AppProvider";
import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import Button from "@/components/ui/Button";

const navLinks = [
  { href: "/formations", label: "Formations" },
  { href: "/chercheur-emploi", label: "Chercheur d'emploi" },
  { href: "/entreprise", label: "Entreprise" },
  { href: "/#partners", label: "Partenaires" },
  { href: "/#pricing", label: "Tarifs" },
];

const VITRINE = "#3e8a88";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cartCount } = useAppStore();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/logo-kafaati-transparent.png"
              alt="Kafaati DZ"
              width={200}
              height={200}
              className="h-[4.75rem] sm:h-[5.25rem] w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-[#047857] hover:bg-emerald-50 transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/dashboard/cart" className="relative p-2 text-gray-600 hover:text-[#047857] hover:bg-emerald-50 rounded-lg transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#047857] text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="/auth/login">
              <Button
                variant="outline"
                size="sm"
                style={{ color: VITRINE, borderColor: VITRINE }}
                className="hover:bg-[#3e8a88]/10"
              >
                Connexion
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button
                size="sm"
                style={{ backgroundColor: VITRINE, color: "white", borderColor: "transparent" }}
                className="hover:opacity-90"
              >
                Commencer
              </Button>
            </Link>
          </div>

          <button type="button" className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-1">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-[#047857]"
              onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-3 border-t border-gray-100">
            <Link href="/auth/login">
              <Button
                variant="outline"
                className="w-full hover:bg-[#3e8a88]/10"
                style={{ color: VITRINE, borderColor: VITRINE }}
              >
                Connexion
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button
                className="w-full hover:opacity-90"
                style={{ backgroundColor: VITRINE, color: "white", borderColor: "transparent" }}
              >
                Commencer
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
