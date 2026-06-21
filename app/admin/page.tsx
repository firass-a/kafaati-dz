import { adminStats, users, formations, partners, statusLabels } from "@/lib/data";
import StatCard from "@/components/ui/StatCard";
import { Users, BookOpen, UserCheck, Award, TrendingUp, DollarSign, Activity } from "lucide-react";
import Link from "next/link";

const recentEnrollments = users.flatMap((u) =>
  u.enrollments.map((e) => ({
    user: u.name,
    formationId: e.formationId,
    status: e.status,
    progress: e.progress,
  }))
).slice(0, 6);

export default function AdminDashboardPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900">Vue d&apos;ensemble</h1>
        <p className="text-gray-500 text-sm mt-1">Tableau de bord administrateur · KAFAATI.DZ</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<Users size={20} />} value={adminStats.totalUsers.toLocaleString()} label="Utilisateurs totaux" />
        <StatCard icon={<BookOpen size={20} />} value={adminStats.totalFormations} label="Formations actives" color="#7c3aed" />
        <StatCard icon={<UserCheck size={20} />} value={adminStats.totalConsultants} label="Consultants" color="#065f46" />
        <StatCard icon={<Award size={20} />} value={adminStats.badgesAwarded} label="Badges attribués" color="#d97706" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<Activity size={20} />} value={adminStats.activeEnrollments} label="Inscriptions actives" color="#0891b2" />
        <StatCard icon={<DollarSign size={20} />} value={adminStats.revenue} label="Chiffre d'affaires" color="#16a34a" />
        <StatCard icon={<TrendingUp size={20} />} value={adminStats.completionRate} label="Taux de complétion" color="#7c3aed" />
        <StatCard icon={<Users size={20} />} value={`+${adminStats.newUsersThisMonth}`} label="Nouveaux ce mois" color="#0891b2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-4">Inscriptions récentes</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs text-gray-400 font-medium pb-2">Utilisateur</th>
                  <th className="text-left text-xs text-gray-400 font-medium pb-2">Formation</th>
                  <th className="text-left text-xs text-gray-400 font-medium pb-2">Statut</th>
                  <th className="text-left text-xs text-gray-400 font-medium pb-2">Progression</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentEnrollments.map((e, i) => {
                  const f = formations.find((x) => x.id === e.formationId);
                  return (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="py-2.5 font-medium text-gray-700">{e.user}</td>
                      <td className="py-2.5 text-gray-500 max-w-32 truncate">{f?.title || "-"}</td>
                      <td className="py-2.5">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          e.status === "termine" ? "bg-green-100 text-green-700" :
                          e.status === "inscrit" ? "bg-blue-100 text-blue-700" :
                          e.status === "simulation" ? "bg-yellow-100 text-yellow-700" :
                          "bg-orange-100 text-orange-700"
                        }`}>
                          {statusLabels[e.status]}
                        </span>
                      </td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-[#047857] rounded-full" style={{ width: `${e.progress}%` }} />
                          </div>
                          <span className="text-xs text-gray-400">{e.progress}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Link href="/admin/users" className="block text-center text-xs text-[#047857] mt-4 hover:underline">Voir tous les utilisateurs →</Link>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-4">Partenaires institutionnels</h2>
          <div className="space-y-3">
            {partners.map((p) => (
              <Link key={p.id} href="/admin/partners" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="text-2xl">{p.logo}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-700">{p.shortName}</div>
                  <div className="text-xs text-gray-400 truncate">{p.role}</div>
                </div>
                <div className="text-xs text-gray-400">{p.stats[0].value}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
