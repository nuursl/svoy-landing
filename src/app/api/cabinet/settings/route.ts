import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, normalizePhone, unauthorizedResponse } from "@/lib/auth";
import { tenantSettingsSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

const RESERVED_SLUGS = new Set([
  "admin", "api", "cabinet", "demo", "login", "register", "onboarding",
  "pricing", "how-it-works", "contacts", "privacy", "terms", "case", "s",
]);

export async function GET() {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  return NextResponse.json({
    tenant: {
      ...ctx.tenant,
      deliveryZones: JSON.parse(ctx.tenant.deliveryZones || "[]"),
      paymentMethods: JSON.parse(ctx.tenant.paymentMethods || "[]"),
    },
  });
}

export async function PATCH(request: Request) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = tenantSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте поля настроек." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.slug && data.slug !== ctx.tenant.slug) {
    if (RESERVED_SLUGS.has(data.slug)) {
      return NextResponse.json({ error: "Этот адрес зарезервирован системой." }, { status: 409 });
    }
    const clash = await db.tenant.findFirst({
      where: { slug: data.slug, id: { not: ctx.tenant.id } },
      select: { id: true },
    });
    if (clash) {
      return NextResponse.json({ error: "Этот адрес уже занят." }, { status: 409 });
    }
  }

  const updated = await db.tenant.update({
    where: { id: ctx.tenant.id },
    data: {
      ...(data.name !== undefined ? { name: data.name } : {}),
      ...(data.city !== undefined ? { city: data.city } : {}),
      ...(data.address !== undefined ? { address: data.address } : {}),
      ...(data.phone !== undefined ? { phone: normalizePhone(data.phone) } : {}),
      ...(data.whatsapp !== undefined ? { whatsapp: data.whatsapp.replace(/\D/g, "") } : {}),
      ...(data.instagram !== undefined ? { instagram: data.instagram } : {}),
      ...(data.cuisine !== undefined ? { cuisine: data.cuisine } : {}),
      ...(data.description !== undefined ? { description: data.description } : {}),
      ...(data.hours !== undefined ? { hours: data.hours } : {}),
      ...(data.deliveryEnabled !== undefined ? { deliveryEnabled: data.deliveryEnabled } : {}),
      ...(data.pickupEnabled !== undefined ? { pickupEnabled: data.pickupEnabled } : {}),
      ...(data.dineInEnabled !== undefined ? { dineInEnabled: data.dineInEnabled } : {}),
      ...(data.deliveryZones !== undefined ? { deliveryZones: JSON.stringify(data.deliveryZones) } : {}),
      ...(data.minOrder !== undefined ? { minOrder: data.minOrder } : {}),
      ...(data.deliveryFee !== undefined ? { deliveryFee: data.deliveryFee } : {}),
      ...(data.avgPrepMinutes !== undefined ? { avgPrepMinutes: data.avgPrepMinutes } : {}),
      ...(data.paymentMethods !== undefined ? { paymentMethods: JSON.stringify(data.paymentMethods) } : {}),
      ...(data.telegramChatId !== undefined ? { telegramChatId: data.telegramChatId } : {}),
      ...(data.slug !== undefined ? { slug: data.slug } : {}),
    },
  });

  return NextResponse.json({
    tenant: {
      ...updated,
      deliveryZones: JSON.parse(updated.deliveryZones || "[]"),
      paymentMethods: JSON.parse(updated.paymentMethods || "[]"),
    },
  });
}
