"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { cn } from "@/shared/lib/utils";

interface AdminLayoutProps {
  children: React.ReactNode;
  tenantName: string;
  userName: string;
  userRole: string;
}

export function AdminLayout({
  children,
  tenantName,
  userName,
  userRole,
}: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
          currentPath={pathname}
        />
      </div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed left-0 top-0 z-50 h-full lg:hidden">
            <Sidebar
              collapsed={false}
              onToggle={() => setMobileOpen(false)}
              currentPath={pathname}
            />
          </div>
        </>
      )}

      <div
        className={cn(
          "transition-all duration-300",
          collapsed ? "lg:ml-[72px]" : "lg:ml-[256px]"
        )}
      >
        <Topbar
          userName={userName}
          userEmail={userName}
          userRole={userRole}
          tenantName={tenantName}
          onMenuToggle={() => setMobileOpen(!mobileOpen)}
        />
        <main className="p-4 sm:p-6 lg:p-8 max-w-[1440px]">{children}</main>
      </div>
    </div>
  );
}
