"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import Button from "@/components/ui/Button";
import AuthCard from "@/components/auth/AuthCard";
import { useAppStore } from "@/lib/store/AppProvider";
import { Eye, EyeOff } from "lucide-react";

const inputClass =
  "w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#047857]/25 focus:border-[#047857]";

function LoginForm() {
  const [show, setShow] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAppStore();
  const redirectParam = searchParams.get("redirect");
  const defaultRedirect = "/dashboard/chercheur-emploi";

  const handleSubmit = (e: React.FormEvent, role: "job_seeker" | "enterprise" | "consultant" = "job_seeker", demo = false) => {
    e.preventDefault();
    login(role, role === "enterprise" && demo ? { demo: true } : undefined);
    const dest = redirectParam || (
      role === "enterprise" ? "/dashboard/entreprise/salaries"
      : role === "consultant" ? "/dashboard/consultant/groupes"
      : defaultRedirect
    );
    router.push(dest);
  };

  return (
    <AuthCard title="Connexion" subtitle="Accédez à votre espace personnel" compact>
      <form className="space-y-3" onSubmit={(e) => handleSubmit(e, "job_seeker")}>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Adresse email</label>
          <input type="email" defaultValue="lina.meziane@gmail.com" placeholder="vous@exemple.dz" className={inputClass} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Mot de passe</label>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              defaultValue="password123"
              placeholder="••••••••"
              className={`${inputClass} pr-9`}
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {show ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>
        <Button type="submit" className="w-full" size="sm">Se connecter</Button>
        <p className="text-center text-xs text-gray-500">
          Pas de compte ?{" "}
          <Link href="/auth/register" className="text-[#047857] font-medium hover:underline">Créer un compte</Link>
        </p>
      </form>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-[10px] text-gray-400 mb-2 text-center uppercase tracking-wide">Connexion rapide (démo)</p>
        <div className="grid grid-cols-2 gap-1.5">
          <button type="button" onClick={(e) => handleSubmit(e, "job_seeker")} className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white hover:bg-gray-50 text-gray-600">
            Chercheur d&apos;emploi
          </button>
          <button type="button" onClick={(e) => handleSubmit(e, "enterprise", true)} className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white hover:bg-gray-50 text-gray-600">
            Entreprise (démo)
          </button>
          <button type="button" onClick={(e) => handleSubmit(e, "consultant")} className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white hover:bg-gray-50 text-gray-600">
            Consultant (démo)
          </button>
          <Link href="/admin">
            <button type="button" className="w-full text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white hover:bg-gray-50 text-gray-600">Admin</button>
          </Link>
          <Link href="/admin/partners" className="col-span-2">
            <button type="button" className="w-full text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white hover:bg-gray-50 text-gray-600">Partenaire ANEM</button>
          </Link>
        </div>
      </div>
    </AuthCard>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="h-dvh flex items-center justify-center text-gray-400 text-sm">Chargement…</div>}>
      <LoginForm />
    </Suspense>
  );
}
