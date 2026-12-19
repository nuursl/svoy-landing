import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  attachSessionCookie,
  createSession,
  verifyPassword,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`login:${ip}`, 15, 60_000 * 5);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Слишком много попыток входа. Попробуйте через 5 минут." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте email и пароль." },
      { status: 400 }
    );
  }

  const user = await db.user.findUnique({
    where: { email: parsed.data.email },
    include: {
      memberships: {
        include: { tenant: true },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!user) {
    return NextResponse.json({ error: "Неверный email или пароль." }, { status: 401 });
  }

  const valid = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "Неверный email или пароль." }, { status: 401 });
  }

  const { rawToken, expiresAt } = await createSession(user.id);
  const tenant = user.memberships[0]?.tenant;
  const redirectTo =
    user.role === "ADMIN"
      ? "/admin"
      : tenant && !tenant.onboardingCompleted
        ? "/onboarding"
        : "/cabinet";

  const res = NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    redirectTo,
  });
  attachSessionCookie(res, rawToken, expiresAt);
  return res;
}
