"use client";

import { use } from "react";
import FormationDetailView from "@/components/formations/FormationDetailView";

export default function DashboardFormationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <FormationDetailView id={id} basePath="/dashboard/formations" embedded />;
}
