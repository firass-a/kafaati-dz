import { formations, categoryLabels, levelLabels, typeLabels } from "@/lib/data";
import { BadgeChip } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { Plus, Star, Users } from "lucide-react";

export default function AdminFormationsPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Formations</h1>
          <p className="text-gray-500 text-sm mt-1">{formations.length} formations dans le catalogue</p>
        </div>
        <Button size="sm" className="flex items-center gap-1.5">
          <Plus size={16} /> Ajouter une formation
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {["Formation", "Catégorie", "Niveau", "Type", "Prix", "Badge", "Inscrits", "Note", ""].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs text-gray-400 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {formations.map((f) => (
              <tr key={f.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="font-semibold text-gray-800 max-w-48 truncate">{f.title}</div>
                  <div className="text-xs text-gray-400">{f.instructor}</div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                    {categoryLabels[f.category]}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600 text-xs">{levelLabels[f.level]}</td>
                <td className="px-4 py-3 text-gray-600 text-xs">{typeLabels[f.type]}</td>
                <td className="px-4 py-3 font-medium text-gray-800 text-xs whitespace-nowrap">{f.price.toLocaleString("fr-DZ")} DA</td>
                <td className="px-4 py-3"><BadgeChip level={f.badge} /></td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Users size={12} /> {f.enrolledCount}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-1 text-xs font-medium">
                    <Star size={12} className="text-yellow-500" /> {f.rating}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/formations/${f.id}`}>
                    <Button variant="ghost" size="sm" className="text-xs">Voir</Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
