import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq, and, gt, sql } from "drizzle-orm";
import { db } from "./db";
import { sessions, users, tenants } from "./schema";

export interface TenantContext {
  tenantId: string;
  tenantName: string;
  userId: string;
  userEmail: string;
  userRole: string;
}

const SESSION_COOKIE = "session_token";

export async function resolveTenantFromHost(
  hostname: string
): Promise<{ tenantId: string; subdomain: string } | null> {
  const parts = hostname.replace(/^www\./, "").split(".");

  if (parts.length < 2) return null;

  const subdomain = parts[0];
  const platform = parts.slice(1).join(".");

  let query;
  if (platform.startsWith("admin.")) {
    query = db
      .select({ id: tenants.id, subdomain: tenants.subdomain })
      .from(tenants)
      .where(eq(tenants.subdomain, subdomain))
      .limit(1);
  } else {
    query = db
      .select({ id: tenants.id, subdomain: tenants.subdomain })
      .from(tenants)
      .where(
        and(
          eq(tenants.subdomain, subdomain),
          eq(tenants.status, "active")
        )
      )
      .limit(1);
  }

  const rows = await query;
  if (rows.length === 0) return null;

  return { tenantId: rows[0].id, subdomain: rows[0].subdomain };
}

export async function getTenantContext(): Promise<TenantContext | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const now = new Date();
  const result = await db
    .select({
      session: sessions,
      user: users,
      tenant: tenants,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .innerJoin(tenants, eq(users.tenantId, tenants.id))
    .where(
      and(
        eq(sessions.token, token),
        gt(sessions.expiresAt, now),
        eq(users.status, "active"),
        eq(tenants.status, "active")
      )
    )
    .limit(1);

  if (result.length === 0) return null;

  const { user, tenant } = result[0];
  return {
    tenantId: tenant.id,
    tenantName: tenant.name,
    userId: user.id,
    userEmail: user.email,
    userRole: user.role,
  };
}

export async function requireTenantContext(): Promise<TenantContext> {
  const ctx = await getTenantContext();
  if (!ctx) {
    redirect("/login");
  }
  return ctx;
}
