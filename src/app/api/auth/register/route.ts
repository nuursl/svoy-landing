import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  attachSessionCookie,
  createSession,
  hashPassword,
  normalizePhone,
  slugify,
} from "@/lib/auth";
import { registerSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`register:${ip}`, 8, 60_000 * 10);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Слишком много попыток регистрации. Подождите пару минут." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте поля регистрации." },
      { status: 400 }
    );
  }

  const { name, phone, email, password } = parsed.data;
  const normalizedPhone = normalizePhone(phone);

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "Пользователь с таким email уже зарегистрирован." },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(password);
  const trialEndsAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  const baseSlug = slugify(name) || "zavedenie";
  const uniqueSlug = `${baseSlug}-${Math.random().toString(36).slice(2, 6)}`;

  const { user, tenant } = await db.$transaction(async (tx) => {
    const u = await tx.user.create({
      data: {
        name,
        phone: normalizedPhone,
        email,
        passwordHash,
        role: "OWNER",
      },
    });

    const t = await tx.tenant.create({
      data: {
        slug: uniqueSlug,
        name: `Кафе ${name}`,
        phone: normalizedPhone,
        whatsapp: normalizedPhone.replace(/\D/g, ""),
        status: "TRIAL",
        trialEndsAt,
        onboardingStep: 1,
        onboardingCompleted: false,
      },
    });

    await tx.membership.create({
      data: {
        userId: u.id,
        tenantId: t.id,
        role: "OWNER",
      },
    });

    await tx.subscription.create({
      data: {
        tenantId: t.id,
        plan: "PRO",
        status: "TRIAL",
        trialEndsAt,
      },
    });

    return { user: u, tenant: t };
  });

  const { rawToken, expiresAt } = await createSession(user.id);
  const res = NextResponse.json(
    {
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      tenant: { id: tenant.id, slug: tenant.slug, onboardingCompleted: tenant.onboardingCompleted },
      redirectTo: "/onboarding",
    },
    { status: 201 }
  );
  attachSessionCookie(res, rawToken, expiresAt);
  return res;
}
