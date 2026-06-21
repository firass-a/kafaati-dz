"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import FormationCard from "@/components/FormationCard";
import {
  formations,
  categoryLabels,
  levelLabels,
  typeLabels,
  FormationCategory,
  FormationLevel,
  FormationType,
} from "@/lib/data";
import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";

type Props = {
  basePath?: string;
  defaultCategory?: FormationCategory;
  compact?: boolean;
};

export default function FormationsCatalog({
  basePath = "/formations",
  defaultCategory,
  compact = false,
}: Props) {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") as FormationCategory | null;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<FormationCategory | "">("");
  const [level, setLevel] = useState<FormationLevel | "">("");
  const [type, setType] = useState<FormationType | "">("");

  useEffect(() => {
    const initial = urlCategory || defaultCategory || "";
    if (initial && Object.keys(categoryLabels).includes(initial)) {
      setCategory(initial);
    }
  }, [urlCategory, defaultCategory]);

  const filtered = formations.filter((f) => {
    const q = search.toLowerCase();
    const matchSearch = !q || f.title.toLowerCase().includes(q) || f.shortDesc.toLowerCase().includes(q);
    const matchCat = !category || f.category === category;
    const matchLevel = !level || f.level === level;
    const matchType = !type || f.type === type;
    return matchSearch && matchCat && matchLevel && matchType;
  });

  return (
    <div className={compact ? "" : "min-h-full"}>
      {!compact && (
        <div className="bg-white border-b border-gray-100 px-6 py-5">
          {basePath.startsWith("/dashboard") && (
            <Link href="/dashboard/chercheur-emploi" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#047857] mb-3">
              <ArrowLeft size={14} /> Retour à mon parcours
            </Link>
          )}
          <h1 className="text-2xl font-black text-gray-900">Catalogue formations</h1>
          <p className="text-sm text-gray-500 mt-1">
            {formations.length} programmes · Ajoutez au panier sans quitter votre session
          </p>
        </div>
      )}

      <div className={`${compact ? "" : "px-6 py-6"} max-w-7xl ${compact ? "" : "mx-auto w-full"}`}>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6 flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-48">
            <label className="text-xs text-gray-500 font-medium mb-1 block">Recherche</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Titre ou mot-clé..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#047857]/30 focus:border-[#047857]"
              />
            </div>
          </div>

          {[
            { label: "Catégorie", value: category, onChange: (v: string) => setCategory(v as FormationCategory | ""), options: Object.entries(categoryLabels) },
            { label: "Niveau", value: level, onChange: (v: string) => setLevel(v as FormationLevel | ""), options: Object.entries(levelLabels) },
            { label: "Type", value: type, onChange: (v: string) => setType(v as FormationType | ""), options: Object.entries(typeLabels) },
          ].map((f) => (
            <div key={f.label} className="min-w-40">
              <label className="text-xs text-gray-500 font-medium mb-1 block">{f.label}</label>
              <select
                value={f.value}
                onChange={(e) => f.onChange(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#047857]/30 bg-white"
              >
                <option value="">Tous</option>
                {f.options.map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
          ))}

          {(search || category || level || type) && (
            <button type="button" onClick={() => { setSearch(""); setCategory(""); setLevel(""); setType(""); }} className="text-sm text-[#047857] hover:underline font-medium">
              Réinitialiser
            </button>
          )}
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">{filtered.length} formation{filtered.length !== 1 ? "s" : ""}</span>
          <Link href="/dashboard/cart" className="text-sm text-[#047857] font-medium hover:underline">
            Voir mon panier →
          </Link>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <SlidersHorizontal size={40} className="mx-auto mb-4 opacity-40" />
            <p className="font-medium text-gray-600">Aucune formation trouvée</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((f) => (
              <FormationCard key={f.id} formation={f} basePath={basePath} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
