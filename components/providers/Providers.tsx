"use client";

import { AppProvider } from "@/lib/store/AppProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <AppProvider>{children}</AppProvider>;
}
