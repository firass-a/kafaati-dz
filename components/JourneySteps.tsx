"use client";

import {
  FileText,
  Award,
  IdCard,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const VITRINE = "#3e8a88";

const STEPS: {
  step: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  panelClass: string;
}[] = [
  {
    step: "01",
    title: "Déposez votre CV",
    desc: "Inscription gratuite. Évaluation de votre CV par nos formateurs experts.",
    icon: FileText,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-700",
    panelClass: "border-slate-200 bg-white",
  },
  {
    step: "02",
    title: "Obtenez le Badge Bronze",
    desc: "Test présentiel à l'Academy. Certification gratuite de votre première compétence.",
    icon: Award,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-800",
    panelClass: "border-amber-200 bg-white",
  },
  {
    step: "03",
    title: "Débloquez votre Passeport",
    desc: "1 000 DA/an pour partager votre passeport sur LinkedIn, WhatsApp et auprès des recruteurs.",
    icon: IdCard,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-800",
    panelClass: "border-blue-200 bg-white",
  },
  {
    step: "04",
    title: "Badges Argent & Or",
    desc: "Formations certifiantes avec Sonatrach, Sonelgaz, Cevital. De 45 000 à 50 000 DA.",
    icon: Trophy,
    iconBg: "bg-teal-100",
    iconColor: "text-teal-800",
    panelClass: "border-teal-200 bg-white",
  },
];

export default function JourneySteps() {
  return (
    <div className="max-w-3xl mx-auto relative">
      <div className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-gray-200" aria-hidden />

      <div className="space-y-16">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <ScrollReveal key={step.step}>
              <div className="relative flex gap-5 sm:gap-6 pl-14 sm:pl-16">
                <div
                  className="absolute left-0 top-1 w-10 h-10 sm:w-12 sm:h-12 rounded-full text-white flex items-center justify-center text-xs sm:text-sm font-black shadow-sm ring-4 ring-white"
                  style={{ backgroundColor: VITRINE }}
                >
                  {step.step}
                </div>

                <div className={`flex-1 rounded-xl border p-5 sm:p-6 shadow-sm ${step.panelClass}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-lg ${step.iconBg} flex items-center justify-center shrink-0`}>
                      <Icon size={22} className={step.iconColor} strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
                        Étape {step.step}
                      </p>
                      <h3 className="text-lg font-black text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}
