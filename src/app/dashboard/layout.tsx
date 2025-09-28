import { DashboardHeader } from "@/components/dashboard-header";
import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader />
      <main className="flex-1">{children}</main>
    </div>
  );
}
