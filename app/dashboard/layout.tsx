import type { ReactNode } from "react";
import { TopNav } from "@/components/dashboard/TopNav";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#e9edf3] p-3 sm:p-6">
      <div className="mx-auto max-w-6xl rounded-[28px] bg-white p-5 shadow-md sm:p-8">
        <TopNav />
        <main className="mt-7">{children}</main>
      </div>
    </div>
  );
}
