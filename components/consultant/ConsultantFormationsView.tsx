"use client";

import Image from "next/image";
import Link from "next/link";
import { formations, consultants } from "@/lib/data";
import { useAppStore } from "@/lib/store/AppProvider";
import DashboardPanel from "@/components/layout/DashboardPanel";
import { categoryLabels, levelLabels, typeLabels } from "@/lib/data";
import { Star, Users } from "lucide-react";

export default function ConsultantFormationsView() {
  const { consultantId, groups } = useAppStore().state.consultant;
  const consultant = consultants.find((c) => c.id === consultantId) ?? consultants[0];
  const myFormations = formations.filter((f) => consultant.formations.includes(f.id));

  return (
    <div className="space-y-4">
      <DashboardPanel accent="emerald" className="p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-[#047857] mb-1">Profil formateur</p>
        <p className="text-sm text-gray-600 leading-relaxed">{consultant.bio}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {consultant.specialty.map((s) => (
            <span key={s} className="text-xs bg-emerald-50 text-[#047857] px-2.5 py-0.5 rounded-full font-medium border border-emerald-100">
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1 mt-3 text-sm font-bold text-gray-800">
          <Star size={15} className="text-yellow-500 fill-yellow-500" />
          {consultant.rating} · {myFormations.length} formation{myFormations.length !== 1 ? "s" : ""}
        </div>
      </DashboardPanel>

      {myFormations.map((f) => {
        const groupCount = groups.filter((g) => g.formationId === f.id).length;
        const learnerTotal = groups.filter((g) => g.formationId === f.id).reduce((s, g) => s + g.learnersCount, 0);
        return (
          <DashboardPanel key={f.id} className="p-4 flex gap-4 flex-wrap items-start">
            <div className="relative w-28 h-20 rounded-lg overflow-hidden shrink-0 bg-gray-100">
              <Image src={f.coverImage} alt="" fill className="object-cover" sizes="112px" />
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="flex flex-wrap gap-1.5 mb-1">
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{categoryLabels[f.category]}</span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{levelLabels[f.level]}</span>
              </div>
              <h3 className="font-black text-gray-900">{f.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mt-0.5">{f.shortDesc}</p>
              <p className="text-xs text-gray-400 mt-1">{f.duration} · {typeLabels[f.type]}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Users size={13} /> {learnerTotal} apprenant{learnerTotal !== 1 ? "s" : ""}</span>
                <span>{groupCount} groupe{groupCount !== 1 ? "s" : ""} actif{groupCount !== 1 ? "s" : ""}</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-black text-[#047857]">{f.price.toLocaleString("fr-DZ")} DA</div>
              <Link href={`/dashboard/formations/${f.id}`} className="text-xs text-[#047857] font-semibold hover:underline mt-2 inline-block">
                Voir la fiche →
              </Link>
            </div>
          </DashboardPanel>
        );
      })}
    </div>
  );
}
