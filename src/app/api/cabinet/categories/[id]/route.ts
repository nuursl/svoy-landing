import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";
import { categorySchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const { id } = await params;
  const existing = await db.category.findFirst({
    where: { id, tenantId: ctx.tenant.id },
    select: { id: true },
  });
  if (!existing) return NextResponse.json({ error: "Категория не найдена" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = categorySchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некорректные данные" }, { status: 400 });
  }

  const updated = await db.category.update({
    where: { id: existing.id },
    data: parsed.data,
  });

  return NextResponse.json({ category: updated });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const { id } = await params;
  const existing = await db.category.findFirst({
    where: { id, tenantId: ctx.tenant.id },
    select: { id: true },
  });
  if (!existing) return NextResponse.json({ error: "Категория не найдена" }, { status: 404 });

  await db.category.delete({ where: { id: existing.id } });
  return NextResponse.json({ ok: true });
}
