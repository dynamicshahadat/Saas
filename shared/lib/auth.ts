import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq, and, gt } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { db } from "./db";
import { sessions, users, tenants } from "./schema";
import type { TenantContext } from "./tenant-guard";

const SESSION_COOKIE = "session_token";
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
  tenantId: string;
}

export async function hashPassword(
  password: string
): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSession(
  userId: string,
  ipAddress: string,
  userAgent: string
): Promise<void> {
  const token = randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  await db.insert(sessions).values({
    userId,
    token,
    ipAddress,
    userAgent,
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: Math.floor(SESSION_DURATION_MS / 1000),
    path: "/",
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return;

  await db.delete(sessions).where(eq(sessions.token, token));
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const now = new Date();
  const result = await db
    .select({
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
        eq(users.status, "active")
      )
    )
    .limit(1);

  if (result.length === 0) return null;

  return {
    id: result[0].user.id,
    email: result[0].user.email,
    fullName: result[0].user.fullName,
    role: result[0].user.role,
    tenantId: result[0].tenant.id,
  };
}

export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function authenticateUser(
  email: string,
  password: string,
  ipAddress: string,
  userAgent: string
): Promise<{ user: AuthUser; error?: string }> {
  const result = await db
    .select({ user: users, tenant: tenants })
    .from(users)
    .innerJoin(tenants, eq(users.tenantId, tenants.id))
    .where(
      and(
        eq(users.email, email),
        eq(tenants.status, "active")
      )
    )
    .limit(1);

  if (result.length === 0) {
    return { user: undefined, error: "Invalid credentials" } as never;
  }

  const { user: userRow, tenant } = result[0];

  const valid = await verifyPassword(password, userRow.passwordHash);
  if (!valid) {
    return { user: undefined, error: "Invalid credentials" } as never;
  }

  if (userRow.status !== "active") {
    return { user: undefined, error: "Account is suspended" } as never;
  }

  await createSession(userRow.id, ipAddress, userAgent);

  // Update last login
  await db
    .update(users)
    .set({ lastLoginAt: new Date() })
    .where(eq(users.id, userRow.id));

  return {
    user: {
      id: userRow.id,
      email: userRow.email,
      fullName: userRow.fullName,
      role: userRow.role,
      tenantId: tenant.id,
    },
  };
}
