import { redirect } from "next/navigation";
import { requireTenantContext } from "@/shared/lib/tenant-guard";
import { AdminLayout } from "@/shared/components/layout/admin-layout";

export default async function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await requireTenantContext();

  return (
    <AdminLayout
      tenantName={ctx.tenantName}
      userName={ctx.userEmail}
      userRole={ctx.userRole}
    >
      {children}
    </AdminLayout>
  );
}
