import { users, roleLabels, statusLabels, formations } from "@/lib/data";
import { BadgeChip } from "@/components/ui/Badge";
import { Search } from "lucide-react";

export default function AdminUsersPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900">Utilisateurs</h1>
        <p className="text-gray-500 text-sm mt-1">{users.length} utilisateurs (données de démonstration)</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un utilisateur..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#047857]/30 focus:border-[#047857]"
            />
          </div>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {["Utilisateur", "Rôle", "Organisation", "Formations", "Badges", "Inscrit le"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs text-gray-400 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#047857] rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {u.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">{u.name}</div>
                      <div className="text-xs text-gray-400">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-purple-100 text-purple-700">
                    {roleLabels[u.role]}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">{u.organization || "—"}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {u.enrollments.map((e) => {
                      const f = formations.find((x) => x.id === e.formationId);
                      return f ? (
                        <span key={e.formationId} className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                          e.status === "termine" ? "bg-green-100 text-green-700" :
                          e.status === "inscrit" ? "bg-blue-100 text-blue-700" :
                          e.status === "simulation" ? "bg-yellow-100 text-yellow-700" :
                          "bg-orange-100 text-orange-700"
                        }`}>
                          {statusLabels[e.status]}
                        </span>
                      ) : null;
                    })}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {u.badges.map((b, i) => <BadgeChip key={i} level={b.level} />)}
                    {u.badges.length === 0 && <span className="text-xs text-gray-400">—</span>}
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">
                  {new Date(u.joinDate).toLocaleDateString("fr-DZ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
