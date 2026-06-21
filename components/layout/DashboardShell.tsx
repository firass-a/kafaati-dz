"use client";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import DashboardAuthGate from "@/components/layout/DashboardAuthGate";

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#f4f6f5]">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardAuthGate>
          <DashboardHeader />
          <main className="flex-1 overflow-auto">{children}</main>
        </DashboardAuthGate>
      </div>
    </div>
  );
}
