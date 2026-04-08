"use client"

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith('/auth');
  const isAdminPage = pathname?.startsWith('/admin');
  const showNav = !isAuthPage && !isAdminPage;

  return (
    <div className="relative flex min-h-screen flex-col">
      {showNav && <Header />}
      <main className={showNav ? "flex-1 pb-24 pt-20" : "flex-1"}>
        {children}
      </main>
      {showNav && <BottomNav />}
    </div>
  );
}
