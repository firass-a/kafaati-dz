"use client";

import { use } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FormationDetailView from "@/components/formations/FormationDetailView";

export default function FormationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <FormationDetailView id={id} basePath="/formations" embedded={false} />
      <Footer />
    </div>
  );
}
