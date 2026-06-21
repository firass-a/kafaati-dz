"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { currentUser, formations, roleLabels } from "@/lib/data";
import { bronzeCompetences } from "@/lib/data";
import { useAppStore } from "@/lib/store/AppProvider";
import { BadgeChip, BadgeIcon } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import { FileText, Share2, Download, CheckCircle, ExternalLink, Lock, Copy } from "lucide-react";

function LockedBlock({ label, unlocked }: { label: string; unlocked: boolean }) {
  if (unlocked) return null;
  return (
    <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] rounded-xl flex items-center justify-center z-10">
      <div className="text-center px-4">
        <Lock size={20} className="mx-auto text-gray-400 mb-2" />
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-xs text-[#047857] font-medium mt-1">Débloquer avec abonnement 1 000 DA/an</p>
      </div>
    </div>
  );
}

export default function PasseportClient() {
  const { state } = useAppStore();
  const { journey } = state;
  const user = currentUser;
  const unlocked = journey.subscriptionActive;
  const [copied, setCopied] = useState(false);

  const bronzeComp = bronzeCompetences.find((c) => c.id === journey.competenceId);
  const journeyBadge = journey.bronzeValidated && bronzeComp
    ? { level: "bronze" as const, formation: bronzeComp.label, date: new Date().toISOString() }
    : null;

  const allBadges = journeyBadge
    ? [journeyBadge, ...user.badges.filter((b) => b.formation !== bronzeComp?.label)]
    : user.badges;

  const completedFormations = user.enrollments
    .filter((e) => e.status === "termine")
    .map((e) => formations.find((f) => f.id === e.formationId)!)
    .filter(Boolean);

  const allSkills = [...new Set(completedFormations.flatMap((f) => f.skills))];
  const [publicUrl, setPublicUrl] = useState(`/passeport/${user.id}`);

  useEffect(() => {
    setPublicUrl(`${window.location.origin}/passeport/${user.id}`);
  }, [user.id]);

  const copyLink = async () => {
    if (!unlocked) return;
    await navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    if (!unlocked) return;
    window.open(`https://wa.me/?text=${encodeURIComponent(`Mon passeport KAFAATI.DZ : ${publicUrl}`)}`, "_blank");
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-xl font-black text-gray-900 flex items-center gap-2">
          <FileText size={22} className="text-[#047857]" />
          Mon Passeport Digital
        </h1>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" className="flex items-center gap-1.5" onClick={copyLink} disabled={!unlocked}>
            <Copy size={14} /> {copied ? "Copié !" : "Copier le lien"}
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-1.5" onClick={shareWhatsApp} disabled={!unlocked}>
            <Share2 size={14} /> WhatsApp
          </Button>
          <Button size="sm" className="flex items-center gap-1.5" disabled={!unlocked}>
            <Download size={14} /> PDF
          </Button>
        </div>
      </div>

      {!unlocked && journey.bronzeValidated && (
        <div className="mb-6 bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-800">
          Badge Bronze actif. Les fonctions de partage sont verrouillées —{" "}
          <Link href="/dashboard/chercheur-emploi" className="font-semibold underline">débloquer le passeport (1 000 DA/an)</Link>.
        </div>
      )}

      <div className="bg-gradient-to-br from-gray-900 to-[#022c22] rounded-2xl p-7 text-white mb-6">
        <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#047857] rounded-full flex items-center justify-center text-2xl font-black">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <h2 className="text-2xl font-black">{user.name}</h2>
              <p className="text-gray-400 text-sm">{roleLabels[user.role]}</p>
              <p className="text-gray-500 text-xs mt-1">{user.email}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500 mb-1">ID Passeport</div>
            <div className="text-sm font-mono text-gray-300">KDZ-{user.id.toUpperCase()}-2025</div>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-green-400">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              {unlocked ? "Actif & Partageable" : journey.bronzeValidated ? "Bronze · Partage verrouillé" : "En cours"}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center border-t border-white/10 pt-5">
          <div>
            <div className="text-2xl font-black">{completedFormations.length}</div>
            <div className="text-xs text-gray-400">Formations complétées</div>
          </div>
          <div>
            <div className="text-2xl font-black">{allBadges.length}</div>
            <div className="text-xs text-gray-400">Badges obtenus</div>
          </div>
          <div>
            <div className="text-2xl font-black">{allSkills.length}</div>
            <div className="text-xs text-gray-400">Compétences</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-4">Badges numériques</h3>
          {allBadges.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">Aucun badge encore — <Link href="/dashboard/parcours" className="text-[#047857] underline">commencer le parcours</Link></p>
          ) : (
            <div className="space-y-4">
              {allBadges.map((b, i) => (
                <div key={i} className="flex items-center gap-4 border border-gray-100 rounded-xl p-3">
                  <BadgeIcon level={b.level} />
                  <div>
                    <BadgeChip level={b.level} />
                    <div className="text-sm font-medium text-gray-700 mt-1">{b.formation}</div>
                    <div className="text-xs text-gray-400">{new Date(b.date).toLocaleDateString("fr-DZ", { day: "numeric", month: "long", year: "numeric" })}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <LockedBlock label="Édition CV & GAP" unlocked={unlocked} />
          <h3 className="font-bold text-gray-900 mb-4">Compétences & GAP</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {allSkills.map((s) => (
              <span key={s} className="inline-flex items-center gap-1 text-xs bg-emerald-50 text-[#047857] border border-emerald-100 px-3 py-1 rounded-full font-medium">
                <CheckCircle size={11} /> {s}
              </span>
            ))}
          </div>
          <div className="space-y-3">
            {user.skills.map((s) => (
              <ProgressBar key={s.name} value={s.current} max={s.required} color={s.current >= s.required ? "#065f46" : "#047857"} label={s.name} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 relative bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <LockedBlock label="Projet Portfolio & parcours détaillé" unlocked={unlocked} />
          <h3 className="font-bold text-gray-900 mb-4">Parcours de formation</h3>
          {completedFormations.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">Aucune formation terminée</p>
          ) : (
            <div className="space-y-3">
              {completedFormations.map((f) => (
                <div key={f.id} className="flex items-center gap-4 border border-gray-100 rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <CheckCircle size={20} className="text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-gray-900">{f.title}</div>
                    <div className="text-xs text-gray-400">{f.instructor} · {f.duration}</div>
                  </div>
                  <BadgeChip level={f.badge} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <ExternalLink size={18} className="text-blue-600 shrink-0 mt-0.5" />
        <div className="text-sm">
          <div className="font-semibold text-blue-800 mb-1">URL publique</div>
          {unlocked ? (
            <Link href={`/passeport/${user.id}`} className="text-blue-600 text-xs underline break-all">{publicUrl}</Link>
          ) : (
            <p className="text-blue-600 text-xs">Disponible après abonnement passeport (1 000 DA/an)</p>
          )}
        </div>
      </div>
    </div>
  );
}
