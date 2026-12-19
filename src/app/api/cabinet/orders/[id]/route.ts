import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";
import { updateOrderStatusSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const { id } = await params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = updateOrderStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некорректный статус" }, { status: 400 });
  }

  const existing = await db.order.findFirst({
    where: { id, tenantId: ctx.tenant.id },
    select: { id: true },
  });
  if (!existing) {
    return NextResponse.json({ error: "Заказ не найден" }, { status: 404 });
  }

  const updated = await db.order.update({
    where: { id: existing.id },
    data: { status: parsed.data.status },
    include: { items: true },
  });

  return NextResponse.json({ order: updated });
}
