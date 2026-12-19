import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, normalizePhone, unauthorizedResponse } from "@/lib/auth";
import { onboardingSchema } from "@/lib/validators";

const RESERVED_SLUGS = new Set([
  "admin",
  "api",
  "cabinet",
  "demo",
  "login",
  "register",
  "onboarding",
  "pricing",
  "how-it-works",
  "contacts",
  "privacy",
  "terms",
  "case",
  "s",
  "gril-i-doner",
  "burger-na-raione",
]);

export async function POST(request: Request) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) {
    return NextResponse.json({ error: "Заведение не найдено." }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON." }, { status: 400 });
  }

  const parsed = onboardingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте заполнение шагов." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (RESERVED_SLUGS.has(data.slug) && data.slug !== ctx.tenant.slug) {
    return NextResponse.json(
      { error: "Этот адрес занят системой. Выберите другой slug." },
      { status: 409 }
    );
  }

  const clash = await db.tenant.findFirst({
    where: { slug: data.slug, id: { not: ctx.tenant.id } },
    select: { id: true },
  });
  if (clash) {
    return NextResponse.json(
      { error: "Этот адрес уже занят другим заведением." },
      { status: 409 }
    );
  }

  const phone = normalizePhone(data.phone);
  const wa = (data.whatsapp || phone).replace(/\D/g, "");

  const updated = await db.$transaction(async (tx) => {
    const t = await tx.tenant.update({
      where: { id: ctx.tenant!.id },
      data: {
        name: data.name,
        city: data.city,
        address: data.address,
        phone,
        whatsapp: wa,
        instagram: data.instagram,
        cuisine: data.cuisine,
        deliveryEnabled: data.deliveryEnabled,
        pickupEnabled: data.pickupEnabled,
        dineInEnabled: data.dineInEnabled,
        deliveryZones: JSON.stringify(data.deliveryZones),
        minOrder: data.minOrder,
        deliveryFee: data.deliveryFee,
        avgPrepMinutes: data.avgPrepMinutes,
        onboardingMenuSource: data.onboardingMenuSource,
        slug: data.slug,
        onboardingStep: 4,
        onboardingCompleted: true,
      },
    });

    // Создадим стартовую категорию, если меню ещё пустое
    const catCount = await tx.category.count({ where: { tenantId: t.id } });
    if (catCount === 0) {
      await tx.category.create({
        data: { tenantId: t.id, name: "Основное меню", sortOrder: 0 },
      });
    }

    return t;
  });

  return NextResponse.json({
    ok: true,
    tenant: {
      id: updated.id,
      slug: updated.slug,
      name: updated.name,
      onboardingCompleted: updated.onboardingCompleted,
    },
    redirectTo: "/cabinet",
  });
}
