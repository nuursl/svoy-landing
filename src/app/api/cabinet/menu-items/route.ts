import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";
import { menuItemSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET() {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const [categories, items] = await Promise.all([
    db.category.findMany({
      where: { tenantId: ctx.tenant.id },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
    db.menuItem.findMany({
      where: { tenantId: ctx.tenant.id },
      include: {
        modifierGroups: {
          orderBy: { sortOrder: "asc" },
          include: { modifiers: { orderBy: { sortOrder: "asc" } } },
        },
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
  ]);

  return NextResponse.json({ categories, items });
}

export async function POST(request: Request) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = menuItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте поля блюда." },
      { status: 400 }
    );
  }

  const category = await db.category.findFirst({
    where: { id: parsed.data.categoryId, tenantId: ctx.tenant.id },
    select: { id: true },
  });
  if (!category) {
    return NextResponse.json({ error: "Категория не найдена" }, { status: 404 });
  }

  const item = await db.menuItem.create({
    data: {
      tenantId: ctx.tenant.id,
      categoryId: category.id,
      name: parsed.data.name,
      description: parsed.data.description,
      price: parsed.data.price,
      weight: parsed.data.weight,
      imageUrl: parsed.data.imageUrl || "/images/menu-burger.jpg",
      available: parsed.data.available ?? true,
      sortOrder: parsed.data.sortOrder ?? 0,
      ...(parsed.data.modifierGroups?.length
        ? {
            modifierGroups: {
              create: parsed.data.modifierGroups.map((g, gIdx) => ({
                tenantId: ctx.tenant!.id,
                name: g.name,
                required: g.required,
                multiSelect: g.multiSelect,
                sortOrder: gIdx,
                modifiers: {
                  create: g.modifiers.map((m, mIdx) => ({
                    name: m.name,
                    priceDelta: m.priceDelta,
                    sortOrder: mIdx,
                  })),
                },
              })),
            },
          }
        : {}),
    },
    include: {
      modifierGroups: {
        include: { modifiers: true },
      },
    },
  });

  return NextResponse.json({ item }, { status: 201 });
}
