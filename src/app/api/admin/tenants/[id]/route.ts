import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { forbiddenResponse, getSessionUser, unauthorizedResponse } from "@/lib/auth";
import { adminUpdateTenantSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return unauthorizedResponse();
  if (user.role !== "ADMIN") return forbiddenResponse();

  const { id } = await params;
  const existing = await db.tenant.findUnique({
    where: { id },
    include: { subscription: true },
  });
  if (!existing) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = adminUpdateTenantSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некорректные данные" }, { status: 400 });
  }

  const { status, plan, extendTrialDays, notes } = parsed.data;
  const baseDate =
    existing.trialEndsAt && existing.trialEndsAt.getTime() > Date.now()
      ? existing.trialEndsAt
      : new Date();
  const nextTrialEndsAt = extendTrialDays
    ? new Date(baseDate.getTime() + extendTrialDays * 86_400_000)
    : undefined;

  const updated = await db.$transaction(async (tx) => {
    const t = await tx.tenant.update({
      where: { id: existing.id },
      data: {
        ...(status ? { status } : {}),
        ...(notes !== undefined ? { notes } : {}),
        ...(nextTrialEndsAt ? { trialEndsAt: nextTrialEndsAt } : {}),
      },
    });

    if (plan || status || nextTrialEndsAt) {
      await tx.subscription.upsert({
        where: { tenantId: existing.id },
        update: {
          ...(plan ? { plan } : {}),
          ...(status ? { status: status === "SUSPENDED" ? "PAST_DUE" : status } : {}),
          ...(nextTrialEndsAt ? { trialEndsAt: nextTrialEndsAt } : {}),
        },
        create: {
          tenantId: existing.id,
          plan: plan || "PRO",
          status: status === "SUSPENDED" ? "PAST_DUE" : status || "TRIAL",
          trialEndsAt: nextTrialEndsAt || null,
        },
      });
    }

    return tx.tenant.findUnique({
      where: { id: t.id },
      include: {
        subscription: true,
        _count: { select: { orders: true, menuItems: true, guests: true } },
      },
    });
  });

  return NextResponse.json({ tenant: updated });
}
