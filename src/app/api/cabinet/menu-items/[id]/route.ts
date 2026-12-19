import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";
import { menuItemSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const { id } = await params;
  const existing = await db.menuItem.findFirst({
    where: { id, tenantId: ctx.tenant.id },
    select: { id: true },
  });
  if (!existing) return NextResponse.json({ error: "Блюдо не найдено" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = menuItemSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте поля блюда." },
      { status: 400 }
    );
  }

  if (parsed.data.categoryId) {
    const cat = await db.category.findFirst({
      where: { id: parsed.data.categoryId, tenantId: ctx.tenant.id },
      select: { id: true },
    });
    if (!cat) return NextResponse.json({ error: "Категория не найдена" }, { status: 404 });
  }

  const { modifierGroups, ...fields } = parsed.data;

  const item = await db.$transaction(async (tx) => {
    if (modifierGroups !== undefined) {
      await tx.modifierGroup.deleteMany({
        where: { menuItemId: existing.id, tenantId: ctx.tenant!.id },
      });
    }

    return tx.menuItem.update({
      where: { id: existing.id },
      data: {
        ...fields,
        ...(modifierGroups !== undefined
          ? {
              modifierGroups: {
                create: modifierGroups.map((g, gIdx) => ({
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
          orderBy: { sortOrder: "asc" },
          include: { modifiers: { orderBy: { sortOrder: "asc" } } },
        },
      },
    });
  });

  return NextResponse.json({ item });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const { id } = await params;
  const existing = await db.menuItem.findFirst({
    where: { id, tenantId: ctx.tenant.id },
    select: { id: true },
  });
  if (!existing) return NextResponse.json({ error: "Блюдо не найдено" }, { status: 404 });

  await db.menuItem.delete({ where: { id: existing.id } });
  return NextResponse.json({ ok: true });
}
