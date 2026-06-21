import AdminPartnersClient from "@/components/admin/AdminPartnersClient";

export default function AdminPartnersPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900">Partenaires Institutionnels</h1>
        <p className="text-gray-500 text-sm mt-1">Tableaux de bord par partenaire · Suivi des inscriptions et badges (mis à jour en direct)</p>
      </div>
      <AdminPartnersClient />
    </div>
  );
}
