"use client";
import Link from "next/link";
import Image from "next/image";
import { Clock, Star, Users, ArrowRight } from "lucide-react";
import { Formation, categoryLabels, levelLabels, typeLabels } from "@/lib/data";
import { BadgeChip } from "@/components/ui/Badge";

const categoryColors: Record<string, string> = {
  entreprise: "bg-blue-100 text-blue-700",
  chercheur_emploi: "bg-emerald-100 text-emerald-700",
  porteur_projet: "bg-purple-100 text-purple-700",
  cadre: "bg-orange-100 text-orange-700",
};

const levelColors: Record<string, string> = {
  debutant: "bg-green-100 text-green-700",
  intermediaire: "bg-amber-100 text-amber-700",
  expert: "bg-red-100 text-red-700",
};

export default function FormationCard({
  formation,
  basePath = "/formations",
}: {
  formation: Formation;
  basePath?: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group">
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <Image
          src={formation.coverImage}
          alt={formation.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-3">
          <BadgeChip level={formation.badge} />
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
          <Star size={11} className="fill-yellow-400 text-yellow-400" />
          {formation.rating}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex flex-wrap gap-1.5">
          <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${categoryColors[formation.category]}`}>
            {categoryLabels[formation.category]}
          </span>
          <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${levelColors[formation.level]}`}>
            {levelLabels[formation.level]}
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-gray-100 text-gray-600">
            {typeLabels[formation.type]}
          </span>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 leading-snug text-sm group-hover:text-[#047857] transition-colors">
            {formation.title}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{formation.instructor}</p>
        </div>

        <p className="text-sm text-gray-500 line-clamp-2 flex-1">{formation.shortDesc}</p>

        <div className="flex items-center gap-3 text-xs text-gray-400 border-t border-gray-100 pt-3">
          <span className="flex items-center gap-1"><Clock size={12} /> {formation.duration}</span>
          <span className="flex items-center gap-1"><Users size={12} /> {formation.enrolledCount}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-gray-900">{formation.price.toLocaleString("fr-DZ")} DA</span>
            {formation.hasSubscription && <div className="text-xs text-gray-400">ou abonnement</div>}
          </div>
          <Link href={`${basePath}/${formation.id}`} className="flex items-center gap-1 text-sm font-semibold text-[#047857] hover:gap-2 transition-all">
            Voir <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
