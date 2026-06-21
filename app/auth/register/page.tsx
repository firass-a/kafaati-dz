"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import Button from "@/components/ui/Button";
import AuthCard from "@/components/auth/AuthCard";
import { useAppStore } from "@/lib/store/AppProvider";
import { UserRole, roleLabels } from "@/lib/data";
import { Eye, EyeOff } from "lucide-react";

const inputClass =
  "w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#047857]/25 focus:border-[#047857]";

function RegisterForm() {
  const [selectedRole, setSelectedRole] = useState<UserRole>("job_seeker");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const router = useRouter();
  const { login } = useAppStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === "enterprise") {
      login("enterprise", {
        organization,
        contactName: `${firstName} ${lastName}`.trim(),
        email,
      });
      router.push("/dashboard/entreprise/profil");
    } else {
      login(selectedRole);
      router.push("/dashboard/chercheur-emploi");
    }
  };

  return (
    <AuthCard title="Créer votre compte" subtitle="Commencez votre parcours de formation" scrollable>
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-2">Je suis …</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {(["job_seeker", "cadre", "enterprise", "project_holder", "consultant"] as UserRole[]).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setSelectedRole(role)}
              className={`flex items-center justify-center gap-2 p-3 rounded-lg border text-sm font-medium transition-all bg-white ${
                selectedRole === role
                  ? "border-[#047857] bg-emerald-50 text-[#047857]"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              <span className="truncate">{roleLabels[role]}</span>
            </button>
          ))}
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Prénom</label>
            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Lina" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom</label>
            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Meziane" className={inputClass} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.dz" className={inputClass} />
        </div>

        {selectedRole === "enterprise" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom de l&apos;entreprise *</label>
            <input
              type="text"
              required
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Ex : Sonatrach, Cevital, Ma société…"
              className={inputClass}
            />
            <p className="text-xs text-gray-400 mt-1">Ce nom apparaîtra dans votre espace entreprise.</p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Mot de passe</label>
          <input type="password" placeholder="Min. 8 caractères" className={inputClass} />
        </div>

        <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">
          <input type="checkbox" required className="mt-0.5 accent-[#047857]" />
          <span>
            J&apos;accepte les{" "}
            <a href="#" className="text-[#047857] hover:underline">conditions d&apos;utilisation</a>
            {" "}et la{" "}
            <a href="#" className="text-[#047857] hover:underline">politique de confidentialité</a>
          </span>
        </label>

        <Button type="submit" className="w-full" size="md">Créer mon compte</Button>

        <p className="text-center text-sm text-gray-500">
          Déjà un compte ?{" "}
          <Link href="/auth/login" className="text-[#047857] font-medium hover:underline">Se connecter</Link>
        </p>
      </form>
    </AuthCard>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="h-dvh flex items-center justify-center text-gray-400 text-sm">Chargement…</div>}>
      <RegisterForm />
    </Suspense>
  );
}
