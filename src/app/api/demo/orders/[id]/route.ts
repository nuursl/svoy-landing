import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { DEMO_TENANT_SLUG } from "@/lib/demo-data";
import { updateOrderStatusSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const tenant = await db.tenant.findUnique({ where: { slug: DEMO_TENANT_SLUG } });
  if (!tenant) return NextResponse.json({ error: "Демо не найдено" }, { status: 404 });

  const order = await db.order.findFirst({
    where: { id, tenantId: tenant.id },
    include: { items: true },
  });
  if (!order) return NextResponse.json({ error: "Заказ не найден" }, { status: 404 });

  return NextResponse.json({ order, tenant });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const tenant = await db.tenant.findUnique({ where: { slug: DEMO_TENANT_SLUG } });
  if (!tenant) return NextResponse.json({ error: "Демо не найдено" }, { status: 404 });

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
    where: { id, tenantId: tenant.id },
    select: { id: true },
  });
  if (!existing) return NextResponse.json({ error: "Заказ не найден" }, { status: 404 });

  const updated = await db.order.update({
    where: { id: existing.id },
    data: { status: parsed.data.status },
    include: { items: true },
  });

  return NextResponse.json({ order: updated });
}
