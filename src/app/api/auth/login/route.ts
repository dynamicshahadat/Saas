import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { authenticateUser } from "@/shared/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  subdomain: z.string().min(1).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    const ipAddress = request.headers.get("x-forwarded-for") ?? "127.0.0.1";
    const userAgent = request.headers.get("user-agent") ?? "unknown";

    const result = await authenticateUser(email, password, ipAddress, userAgent);

    if ("error" in result && result.error) {
      return NextResponse.json({ error: result.error }, { status: 401 });
    }

    const subdomain = parsed.data.subdomain ?? "demo";
    const redirectPath = `/admin`;

    return NextResponse.json({
      success: true,
      user: result.user,
      redirect: redirectPath,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
