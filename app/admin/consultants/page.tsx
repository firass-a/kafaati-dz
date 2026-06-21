import { consultants, formations } from "@/lib/data";
import { Star, CheckCircle, XCircle, Plus } from "lucide-react";
import Button from "@/components/ui/Button";

export default function AdminConsultantsPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Consultants & Formateurs</h1>
          <p className="text-gray-500 text-sm mt-1">{consultants.length} consultants enregistrés</p>
        </div>
        <Button size="sm" className="flex items-center gap-1.5">
          <Plus size={16} /> Ajouter un consultant
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {consultants.map((c) => {
          const cFormations = c.formations.map((id) => formations.find((f) => f.id === id)).filter(Boolean);
          return (
            <div key={c.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#047857] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {c.name.split(" ").filter((_, i) => i > 0).map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{c.name}</div>
                    <div className="text-xs text-gray-500">{c.email}</div>
                  </div>
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${c.available ? "text-green-600" : "text-gray-400"}`}>
                  {c.available ? <CheckCircle size={14} /> : <XCircle size={14} />}
                  {c.available ? "Disponible" : "Indisponible"}
                </div>
              </div>

              <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">{c.bio}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {c.specialty.map((s) => (
                  <span key={s} className="text-xs bg-emerald-50 text-[#047857] px-2 py-0.5 rounded-full border border-emerald-100 font-medium">
                    {s}
                  </span>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                <div className="flex items-center gap-1 text-sm font-bold text-gray-800">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  {c.rating}
                </div>
                <div className="text-xs text-gray-400">{cFormations.length} formation{cFormations.length !== 1 ? "s" : ""}</div>
              </div>

              <div className="mt-3 space-y-1">
                {cFormations.map((f) => f && (
                  <div key={f.id} className="text-xs text-gray-500 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-[#047857] rounded-full" />
                    {f.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
