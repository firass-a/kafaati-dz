"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { users, formations, roleLabels, bronzeCompetences } from "@/lib/data";
import { useAppStore } from "@/lib/store/AppProvider";
import { BadgeChip, BadgeIcon } from "@/components/ui/Badge";
import { CheckCircle, ExternalLink } from "lucide-react";

export default function PublicPasseportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const user = users.find((u) => u.id === id);
  if (!user) notFound();

  const { state } = useAppStore();
  const isOwner = id === "u2";
  const unlocked = isOwner ? state.journey.subscriptionActive : false;
  const journey = isOwner ? state.journey : null;

  if (isOwner && !unlocked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-md text-center bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <h1 className="text-xl font-black text-gray-900 mb-2">Passeport non public</h1>
          <p className="text-sm text-gray-500 mb-6">Ce passeport n&apos;est pas encore partageable. L&apos;abonnement 1 000 DA/an est requis.</p>
          <Link href="/dashboard/parcours" className="text-[#047857] font-semibold text-sm hover:underline">
            Débloquer mon passeport →
          </Link>
        </div>
      </div>
    );
  }

  const bronzeComp = journey?.competenceId
    ? bronzeCompetences.find((c) => c.id === journey.competenceId)
    : null;
  const journeyBadge =
    journey?.bronzeValidated && bronzeComp
      ? { level: "bronze" as const, formation: bronzeComp.label, date: new Date().toISOString() }
      : null;
  const badges = journeyBadge ? [journeyBadge, ...user.badges] : user.badges;

  const completed = user.enrollments
    .filter((e) => e.status === "termine")
    .map((e) => formations.find((f) => f.id === e.formationId)!)
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Passeport Digital Vérifié</p>
          <h1 className="text-2xl font-black text-gray-900">KAFAATI.DZ</h1>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-[#022c22] rounded-2xl p-7 text-white mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-[#047857] rounded-full flex items-center justify-center text-xl font-black">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <h2 className="text-xl font-black">{user.name}</h2>
              <p className="text-gray-400 text-sm">{roleLabels[user.role]}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-green-400">
            <CheckCircle size={14} /> Certifié · KDZ-{user.id.toUpperCase()}-2025
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-4">
          <h3 className="font-bold text-gray-900 mb-4">Badges certifiés</h3>
          <div className="space-y-3">
            {badges.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <BadgeIcon level={b.level} />
                <div>
                  <BadgeChip level={b.level} />
                  <div className="text-sm text-gray-700 mt-0.5">{b.formation}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {completed.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-4">
            <h3 className="font-bold text-gray-900 mb-3">Formations complétées</h3>
            {completed.map((f) => (
              <div key={f.id} className="text-sm text-gray-600 py-1">{f.title}</div>
            ))}
          </div>
        )}

        <div className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
          <ExternalLink size={12} />
          Vérification publique · Cabinet CMSN · Conforme ISO 10015
        </div>
      </div>
    </div>
  );
}
