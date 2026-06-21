"use client";
import { Medal } from "lucide-react";
import { BadgeLevel } from "@/lib/data";

const badgeConfig = {
  bronze: { bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-200", icon: "text-amber-600", label: "Bronze" },
  silver: { bg: "bg-gray-100", text: "text-gray-700", border: "border-gray-300", icon: "text-gray-500", label: "Argent" },
  or: { bg: "bg-yellow-50", text: "text-yellow-800", border: "border-yellow-300", icon: "text-yellow-600", label: "Or" },
};

export function BadgeChip({ level, size = "sm" }: { level: BadgeLevel; size?: "sm" | "lg" }) {
  const c = badgeConfig[level];
  const pad = size === "lg" ? "px-4 py-2 text-sm" : "px-2.5 py-0.5 text-xs";
  const iconSize = size === "lg" ? 16 : 13;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${c.bg} ${c.text} ${c.border} ${pad}`}>
      <Medal size={iconSize} className={c.icon} strokeWidth={2} />
      {c.label}
    </span>
  );
}

export function BadgeIcon({ level }: { level: BadgeLevel }) {
  const c = badgeConfig[level];
  return (
    <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${c.bg} ${c.border}`}>
      <Medal size={28} className={c.icon} strokeWidth={1.75} />
    </div>
  );
}
