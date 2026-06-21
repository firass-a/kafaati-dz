"use client";

import Image from "next/image";
import Link from "next/link";
import { formations, categoryLabels, levelLabels, typeLabels } from "@/lib/data";
import Button from "@/components/ui/Button";
import EnterprisePanel from "@/components/entreprise/EnterprisePanel";

const enterpriseFormations = formations.filter((f) => f.category === "entreprise" || f.category === "cadre");

export default function EnterpriseCatalogueView() {
  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <Link href="/dashboard/formations?category=entreprise">
          <Button variant="outline" size="sm">Voir tout le catalogue</Button>
        </Link>
      </div>
      {enterpriseFormations.map((f) => (
        <EnterprisePanel key={f.id} className="p-4 flex gap-4 flex-wrap items-start">
          <div className="relative w-20 h-14 rounded-md overflow-hidden shrink-0 bg-gray-100">
            <Image src={f.coverImage} alt="" fill className="object-cover" sizes="80px" />
          </div>
          <div className="flex-1 min-w-[200px]">
            <div className="flex flex-wrap gap-1.5 mb-1">
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{categoryLabels[f.category]}</span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{levelLabels[f.level]}</span>
            </div>
            <h3 className="font-medium text-gray-900">{f.title}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 mt-0.5">{f.shortDesc}</p>
            <p className="text-xs text-gray-400 mt-1">{f.duration} · {typeLabels[f.type]}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-semibold text-gray-900">{f.price.toLocaleString("fr-DZ")} DA HT</div>
            <Link href={`/dashboard/formations/${f.id}`}>
              <Button size="sm" variant="outline" className="mt-2">Demander un devis</Button>
            </Link>
          </div>
        </EnterprisePanel>
      ))}
    </div>
  );
}
