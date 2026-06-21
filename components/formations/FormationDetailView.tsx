"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { BadgeChip } from "@/components/ui/Badge";
import { formations, categoryLabels, levelLabels, typeLabels, consultants } from "@/lib/data";
import { useAppStore } from "@/lib/store/AppProvider";
import {
  Clock, Users, Star, CheckCircle, BookOpen, Award,
  ShoppingCart, Play, ChevronRight, BarChart3, User, ArrowLeft,
} from "lucide-react";

type Props = {
  id: string;
  basePath?: string;
  embedded?: boolean;
};

export default function FormationDetailView({ id, basePath = "/formations", embedded = false }: Props) {
  const formation = formations.find((f) => f.id === id);
  if (!formation) notFound();

  const instructor = consultants.find((c) => c.name === formation.instructor);
  const { addToCart, isInCart, simulateDirect } = useAppStore();
  const inCart = isInCart("formation", formation.id);
  const [simulated, setSimulated] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart({ type: "formation", id: formation.id });
    setAdded(true);
  };

  const handleSimulate = () => {
    simulateDirect({ type: "formation", id: formation.id });
    setSimulated(true);
  };

  const listHref = basePath;
  const cartHref = embedded ? "/dashboard/cart" : "/dashboard/cart";
  const partnersHref = embedded ? "/admin/partners" : "/admin/partners";

  return (
    <div className={embedded ? "" : "min-h-screen flex flex-col"}>
      <section className={`relative text-white overflow-hidden ${embedded ? "rounded-t-xl" : ""}`}>
        <div className={`absolute inset-0 ${embedded ? "min-h-[280px]" : ""}`}>
          <Image src={formation.coverImage} alt="" fill className="object-cover object-center" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/85 to-gray-900/70" />
        </div>
        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${embedded ? "py-8" : "py-14"}`}>
          <div className="flex items-center gap-2 text-sm text-white/70 mb-4">
            {embedded && (
              <Link href="/dashboard/chercheur-emploi" className="hover:text-white flex items-center gap-1 mr-2">
                <ArrowLeft size={14} /> Parcours
              </Link>
            )}
            <Link href={listHref} className="hover:text-white">Formations</Link>
            <ChevronRight size={14} />
            <span className="text-white truncate">{formation.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">{categoryLabels[formation.category]}</span>
                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">{levelLabels[formation.level]}</span>
                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">{typeLabels[formation.type]}</span>
              </div>
              <h1 className={`font-black mb-4 text-balance ${embedded ? "text-2xl lg:text-3xl" : "text-3xl lg:text-4xl"}`}>{formation.title}</h1>
              <p className="text-white/80 text-lg leading-relaxed mb-6">{formation.shortDesc}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1.5">
                  <Star size={16} className="text-yellow-300 fill-yellow-300" />
                  <span className="font-bold">{formation.rating}</span>
                  <span className="text-white/60">({formation.enrolledCount} inscrits)</span>
                </div>
                <div className="flex items-center gap-1.5"><Clock size={16} /><span>{formation.duration}</span></div>
                <div className="flex items-center gap-1.5"><User size={16} /><span>{formation.instructor}</span></div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 text-gray-900">
              <BadgeChip level={formation.badge} size="lg" />
              <div className="mt-4">
                <div className="text-3xl font-black">{formation.price.toLocaleString("fr-DZ")} DA</div>
                {formation.hasSubscription && <div className="text-sm text-gray-500 mt-1">ou inclus dans l&apos;abonnement</div>}
              </div>
              <div className="mt-6 space-y-3">
                {simulated ? (
                  <div className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-lg p-3 text-center">
                    Simulation enregistrée — <Link href={partnersHref} className="underline font-semibold">dashboard partenaire</Link>
                  </div>
                ) : (
                  <>
                    <Button className="w-full" size="lg" onClick={handleAdd} disabled={inCart}>
                      <ShoppingCart size={18} /> {inCart || added ? "Dans votre panier" : "Ajouter au panier"}
                    </Button>
                    {(inCart || added) && !simulated && (
                      <Link href={cartHref}>
                        <Button variant="outline" className="w-full" size="md">Aller au panier →</Button>
                      </Link>
                    )}
                    <Button variant="outline" className="w-full" size="lg" onClick={handleSimulate}>
                      <Play size={16} /> Simuler l&apos;accès
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 w-full ${embedded ? "bg-white" : "flex-1"}`}>
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <BookOpen size={20} className="text-[#047857]" /> Description
            </h2>
            <p className="text-gray-600 leading-relaxed">{formation.description}</p>
          </section>
          <section className="bg-emerald-50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Ce que vous apprendrez</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {formation.objectives.map((o) => (
                <div key={o} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle size={16} className="text-[#047857] mt-0.5 shrink-0" /><span>{o}</span>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Activités & Évaluations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {formation.activities.map((a, i) => (
                <div key={a} className="flex items-center gap-3 border border-gray-100 rounded-xl p-4">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500">{i + 1}</div>
                  <span className="text-sm font-medium text-gray-700">{a}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="space-y-5">
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><BarChart3 size={18} className="text-[#047857]" /> Compétences</h3>
            <div className="flex flex-wrap gap-2">
              {formation.skills.map((s) => (
                <span key={s} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">{s}</span>
              ))}
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Award size={18} className="text-[#047857]" /> Badge</h3>
            <BadgeChip level={formation.badge} size="lg" />
          </div>
          {instructor && (
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
              <h3 className="font-bold text-gray-900 mb-4">Formateur</h3>
              <div className="font-semibold text-sm">{instructor.name}</div>
              <p className="text-sm text-gray-600 mt-2">{instructor.bio}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
