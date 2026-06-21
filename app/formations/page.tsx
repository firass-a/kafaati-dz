"use client";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FormationsCatalog from "@/components/formations/FormationsCatalog";

export default function FormationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="py-20 text-center text-gray-400">Chargement…</div>}>
        <FormationsCatalog basePath="/formations" />
      </Suspense>
      <Footer />
    </div>
  );
}
